-- Ulazak samo sa imenom, rang lista sa prvih 10, vreme u aplikaciji i pregled za admina.
alter table public.profiles drop constraint profiles_nick_check;
alter table public.profiles add constraint profiles_nick_check check (char_length(nick) between 2 and 20);
-- false: ušao samo sa imenom, nalog živi na jednom uređaju dok ne doda lozinku
alter table public.profiles add column has_password boolean not null default true;

create table private.admins (user_id uuid primary key references auth.users(id) on delete cascade);
create table private.usage (
  user_id uuid not null references public.profiles(id) on delete cascade,
  day date not null,
  minutes int not null default 0,
  seen_at timestamptz not null default now(),
  counted_at timestamptz,
  primary key (user_id, day)
);
alter table private.admins enable row level security;
alter table private.usage enable row level security;

create function private.is_admin() returns boolean language sql stable security definer set search_path = '' as
$$ select exists (select 1 from private.admins where user_id = auth.uid()) $$;

-- aplikacija javlja jednom u minutu dok je neko koristi; više uređaja odjednom ne računa se duplo
create function public.ping(active boolean) returns void language plpgsql security definer set search_path = '' as $$
begin
  if not exists (select 1 from public.profiles where id = auth.uid()) then return; end if;
  insert into private.usage as u (user_id, day, minutes, counted_at)
    values (auth.uid(), private.today(), case when active then 1 else 0 end, case when active then now() end)
  on conflict (user_id, day) do update set seen_at = now(),
    minutes = u.minutes + case when active and coalesce(u.counted_at < now() - interval '50 seconds', true) then 1 else 0 end,
    counted_at = case when active and coalesce(u.counted_at < now() - interval '50 seconds', true) then now() else u.counted_at end;
end $$;

create function public.admin_usage() returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare d date := private.today(); w date := date_trunc('week', private.today()::timestamp)::date; r jsonb;
begin
  if not private.is_admin() then raise exception 'not_admin' using errcode = '42501'; end if;
  select coalesce(jsonb_agg(x order by x->>'seen' desc), '[]') into r from (
    select jsonb_build_object(
      'nick', p.nick, 'joined', p.created_at, 'secured', p.has_password,
      'seen', greatest(p.created_at, u.seen, a.last), 'today', coalesce(greatest(u.day, a.day) = d, false),
      'days', (select count(*) from (select day from private.usage where user_id = p.id
               union select day from public.attempts where user_id = p.id) q),
      'min', coalesce(u.total, 0), 'min_week', coalesce(u.week, 0),
      'ex', coalesce(a.n, 0), 'ex_week', coalesce(a.week, 0), 'points', coalesce(a.pts, 0),
      'first', coalesce(a.acc, 0), 'streak', private.streak(p.id),
      'kinds', coalesce((select jsonb_object_agg(kind, c) from (select i.kind, count(*) c from public.attempts t
               join public.items i on i.id = t.item_id where t.user_id = p.id group by 1) k), '{}'),
      'last14', (select jsonb_agg(coalesce(g.minutes, 0) order by s) from generate_series(0, 13) s
               left join private.usage g on g.user_id = p.id and g.day = d - 13 + s)
    ) x
    from public.profiles p
    left join lateral (select max(seen_at) seen, max(day) as day, sum(minutes) total, sum(minutes) filter (where day >= w) week
      from private.usage where user_id = p.id) u on true
    left join lateral (select max(created_at) last, max(day) as day, sum(points) pts,
        count(*) filter (where item_id is not null) n, count(*) filter (where item_id is not null and day >= w) week,
        round(100.0 * count(*) filter (where counted and mistakes = 0) / nullif(count(*) filter (where counted), 0))::int acc
      from public.attempts where user_id = p.id) a on true) z;
  return r;
end $$;

-- prvih 10 i red onoga ko pita
create or replace function public.leaderboard(period text default 'week')
returns table(place bigint, nick text, points bigint, first_try int, streak int, me boolean)
language sql stable security definer set search_path = '' as $$
  with t as (
    select a.user_id, sum(a.points)::bigint pts,
      count(*) filter (where a.counted) c, count(*) filter (where a.counted and a.mistakes = 0) ok
    from public.attempts a
    where a.day >= case period when 'week' then date_trunc('week', private.today()::timestamp)::date
      when 'month' then date_trunc('month', private.today()::timestamp)::date else date '2000-01-01' end
    group by a.user_id),
  q as (select t.*, p.nick, case when c > 0 then round(100.0 * ok / c)::int else 0 end acc
        from t join public.profiles p on p.id = t.user_id),
  k as (select q.*, rank() over (order by pts desc, acc desc) pl,
          row_number() over (order by pts desc, acc desc, q.nick) rn from q)
  select k.pl, k.nick, k.pts, k.acc, private.streak(k.user_id), k.user_id = auth.uid()
  from k where auth.uid() is not null and (k.rn <= 10 or k.user_id = auth.uid())
  order by k.rn
$$;

create or replace function public.my_stats() returns jsonb language sql stable security definer set search_path = '' as $$
  select jsonb_build_object(
    'nick', p.nick, 'secured', p.has_password, 'admin', private.is_admin(),
    'saved', to_jsonb(p.saved),
    'points', coalesce((select sum(points) from public.attempts where user_id = p.id), 0),
    'week', coalesce((select sum(points) from public.attempts where user_id = p.id
             and day >= date_trunc('week', private.today()::timestamp)::date), 0),
    'streak', private.streak(p.id),
    'done', coalesce((select jsonb_agg(distinct item_id) from public.attempts
             where user_id = p.id and item_id is not null and item_id not like 't:%' and item_id not like 'a:%'), '[]'))
  from public.profiles p where p.id = auth.uid()
$$;

-- ch null: ulazak samo sa imenom, bez lozinke i rezervnog koda
drop function public.svc_create_profile(uuid, text, text, text);
create function public.svc_create_profile(uid uuid, n text, nk text, ch text default null) returns void
language plpgsql security definer set search_path = '' as $$ begin
  insert into public.profiles(id, nick, nick_key, has_password) values (uid, n, nk, ch is not null);
  if ch is not null then insert into private.recovery(user_id, code_hash) values (uid, ch); end if;
end $$;
create or replace function public.svc_set_recovery(uid uuid, ch text) returns void
language sql security definer set search_path = '' as $$
  insert into private.recovery(user_id, code_hash) values (uid, ch) on conflict (user_id) do update set code_hash = excluded.code_hash;
  update public.profiles set has_password = true where id = uid $$;

revoke all on function private.is_admin(), public.ping(boolean), public.admin_usage(),
  public.svc_create_profile(uuid, text, text, text) from public, anon, authenticated;
grant execute on function public.ping(boolean), public.admin_usage() to authenticated;
grant execute on function public.svc_create_profile(uuid, text, text, text) to service_role;
