-- Nalozi, bodovanje i rang lista. Bodove računa isključivo baza; aplikacija šalje samo vežbu i broj grešaka.
create schema if not exists private;
revoke all on schema private from public, anon, authenticated;

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  nick text not null check (char_length(nick) between 3 and 20),
  nick_key text not null unique,
  created_at timestamptz not null default now()
);

create table private.recovery (
  user_id uuid primary key references auth.users(id) on delete cascade,
  code_hash text not null
);
-- brojač pokušaja registracije i vraćanja lozinke (ključ je heš, ne IP adresa)
create table private.throttle (
  key text not null,
  at timestamptz not null default now()
);
create index throttle_key_at on private.throttle(key, at);

-- kind: order (red reči), tense (vremena), story (pitanje uz priču), gram (gramatički kviz)
create table public.items (
  id text primary key,
  kind text not null check (kind in ('order','tense','story','gram')),
  base int not null check (base > 0),
  grp text                       -- priča kojoj pitanje pripada, zbog bonusa za celu priču
);
create index items_grp on public.items(grp) where grp is not null;

create table public.attempts (
  id bigint generated always as identity primary key,
  user_id uuid not null references public.profiles(id) on delete cascade,
  client_id uuid,
  item_id text references public.items(id),
  bonus text,                    -- 'streak' ili 'story:sN'; tada je item_id null
  mistakes int not null default 0,
  points int not null,
  counted boolean not null,      -- false: ista vežba ponovljena istog dana
  day date not null,
  created_at timestamptz not null default now(),
  unique (user_id, client_id),
  check ((item_id is null) <> (bonus is null))
);
create index attempts_user_item on public.attempts(user_id, item_id, day);
create index attempts_day on public.attempts(day, user_id);
create unique index attempts_streak_once on public.attempts(user_id, day) where bonus = 'streak';
create unique index attempts_story_once on public.attempts(user_id, bonus) where bonus like 'story:%';

alter table public.profiles enable row level security;
alter table public.items enable row level security;
alter table public.attempts enable row level security;
alter table private.recovery enable row level security;
alter table private.throttle enable row level security;
revoke all on public.profiles, public.items, public.attempts from anon, authenticated;
grant select on public.profiles, public.attempts to authenticated;
create policy own_profile on public.profiles for select to authenticated using (id = (select auth.uid()));
create policy own_attempts on public.attempts for select to authenticated using (user_id = (select auth.uid()));
grant select, insert, update, delete on public.profiles to service_role;

create function private.today() returns date language sql stable set search_path = '' as
$$ select (now() at time zone 'Europe/Vienna')::date $$;

-- koliko procenata bodova ostaje posle n grešaka
create function private.factor(kind text, mistakes int) returns numeric language sql immutable set search_path = '' as $$
  select case when kind in ('story','gram')
    then case mistakes when 0 then 1.0 when 1 then 0.5 else 0.1 end   -- tri ponuđena odgovora
    else greatest(0.2, 1.0 - 0.2 * mistakes) end                      -- slaganje reči
$$;

-- niz dana zaredom; važi i ako današnja vežba još nije urađena
create function private.streak(uid uuid) returns int language sql stable set search_path = '' as $$
  with d as (select distinct day from public.attempts where user_id = uid and item_id is not null),
  g as (select day, day - (row_number() over (order by day))::int as k from d)
  select coalesce((select count(*)::int from g where k =
    (select k from g order by day desc limit 1)
    and (select max(day) from d) >= private.today() - 1), 0)
$$;

create function public.submit_attempts(batch jsonb) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  uid uuid := auth.uid(); d date := private.today(); r record; it public.items;
  m int; pts int; prev_days int; same_day boolean; tense_today int; cnt boolean;
  out jsonb := '[]'; bonus_pts int := 0; n int; s int; ins int;
begin
  if uid is null or not exists (select 1 from public.profiles where id = uid) then
    raise exception 'no_profile'; end if;
  if jsonb_typeof(batch) <> 'array' or jsonb_array_length(batch) > 100 then
    raise exception 'bad_batch'; end if;
  perform pg_advisory_xact_lock(hashtextextended(uid::text, 0));
  select count(*) into n from public.attempts
    where user_id = uid and item_id is not null and created_at > now() - interval '1 hour';
  if n + jsonb_array_length(batch) > 400 then raise exception 'too_fast'; end if;

  for r in select (e->>'id')::uuid cid, e->>'item' item, (e->>'mistakes')::int mistakes
           from jsonb_array_elements(batch) e loop
    select * into it from public.items where id = r.item;
    if not found or r.cid is null then continue; end if;
    -- već primljeno (ponovno slanje posle prekida veze)
    select points into pts from public.attempts where user_id = uid and client_id = r.cid;
    if found then out := out || jsonb_build_object('id', r.cid, 'points', pts, 'counted', true); continue; end if;

    m := least(greatest(coalesce(r.mistakes, 0), 0), 99);
    select count(distinct day) filter (where day < d), coalesce(bool_or(day = d), false)
      into prev_days, same_day from public.attempts where user_id = uid and item_id = it.id;
    cnt := not same_day;
    pts := 0;
    if cnt then
      pts := greatest(1, round(it.base * private.factor(it.kind, m)
        * case prev_days when 0 then 1.0 when 1 then 0.5 else 0.25 end));
      if it.kind = 'tense' then   -- zadaci su nasumični: posle 20 dnevno nose po 1 bod
        select count(*) into tense_today from public.attempts a join public.items i on i.id = a.item_id
          where a.user_id = uid and a.day = d and i.kind = 'tense' and a.counted;
        if tense_today >= 20 then pts := 1; end if;
      end if;
    end if;
    insert into public.attempts(user_id, client_id, item_id, mistakes, points, counted, day)
      values (uid, r.cid, it.id, m, pts, cnt, d);
    out := out || jsonb_build_object('id', r.cid, 'points', pts, 'counted', cnt);

    if it.grp is not null and not exists (
      select 1 from public.items i where i.grp = it.grp
        and not exists (select 1 from public.attempts a where a.user_id = uid and a.item_id = i.id)) then
      insert into public.attempts(user_id, bonus, points, counted, day)
        values (uid, 'story:' || it.grp, 10, false, d) on conflict do nothing;
      get diagnostics ins = row_count; bonus_pts := bonus_pts + 10 * ins;
    end if;
  end loop;

  if exists (select 1 from public.attempts where user_id = uid and day = d and item_id is not null) then
    s := private.streak(uid);
    insert into public.attempts(user_id, bonus, points, counted, day)
      values (uid, 'streak', 2 * least(s, 10), false, d) on conflict do nothing;
    get diagnostics ins = row_count; bonus_pts := bonus_pts + 2 * least(s, 10) * ins;
  end if;
  return jsonb_build_object('results', out, 'bonus', bonus_pts, 'me', public.my_stats());
end $$;

create function public.my_stats() returns jsonb language sql stable security definer set search_path = '' as $$
  select jsonb_build_object(
    'nick', p.nick,
    'points', coalesce((select sum(points) from public.attempts where user_id = p.id), 0),
    'week', coalesce((select sum(points) from public.attempts where user_id = p.id
             and day >= date_trunc('week', private.today()::timestamp)::date), 0),
    'streak', private.streak(p.id),
    'done', coalesce((select jsonb_agg(distinct item_id) from public.attempts
             where user_id = p.id and item_id is not null and item_id not like 't:%'), '[]'))
  from public.profiles p where p.id = auth.uid()
$$;

-- period: 'week' (od ponedeljka), 'month' ili 'all'. Vraća prvih 50 i red onoga ko pita.
create function public.leaderboard(period text default 'week')
returns table(place bigint, nick text, points bigint, first_try int, streak int, me boolean)
language sql stable security definer set search_path = '' as $$
  with t as (
    select a.user_id, sum(a.points)::bigint pts,
      count(*) filter (where a.counted) c, count(*) filter (where a.counted and a.mistakes = 0) ok
    from public.attempts a
    where a.day >= case period when 'week' then date_trunc('week', private.today()::timestamp)::date
      when 'month' then date_trunc('month', private.today()::timestamp)::date else date '2000-01-01' end
    group by a.user_id),
  q as (select t.*, case when c > 0 then round(100.0 * ok / c)::int else 0 end acc from t),
  k as (select q.*, rank() over (order by pts desc, acc desc) pl from q)
  select k.pl, p.nick, k.pts, k.acc, private.streak(k.user_id), k.user_id = auth.uid()
  from k join public.profiles p on p.id = k.user_id
  where auth.uid() is not null and (k.pl <= 50 or k.user_id = auth.uid())
  order by k.pl, p.nick limit 60
$$;

-- pomoćne funkcije koje poziva samo Edge funkcija "account"
create function public.svc_throttle(k text, max_n int, win interval) returns boolean
language plpgsql security definer set search_path = '' as $$
declare n int; begin
  delete from private.throttle where at < now() - interval '1 day';
  perform pg_advisory_xact_lock(hashtextextended(k, 1));
  select count(*) into n from private.throttle where key = k and at > now() - win;
  if n >= max_n then return false; end if;
  insert into private.throttle(key) values (k); return true;
end $$;
create function public.svc_create_profile(uid uuid, n text, nk text, ch text) returns void
language plpgsql security definer set search_path = '' as $$ begin
  insert into public.profiles(id, nick, nick_key) values (uid, n, nk);
  insert into private.recovery(user_id, code_hash) values (uid, ch);
end $$;
create function public.svc_check_recovery(nk text, ch text) returns uuid
language sql stable security definer set search_path = '' as $$
  select p.id from public.profiles p join private.recovery r on r.user_id = p.id
  where p.nick_key = nk and r.code_hash = ch $$;
create function public.svc_set_recovery(uid uuid, ch text) returns void
language sql security definer set search_path = '' as $$
  update private.recovery set code_hash = ch where user_id = uid $$;

revoke all on all functions in schema public from public, anon, authenticated;
revoke all on all functions in schema private from public, anon, authenticated;
grant execute on function public.submit_attempts(jsonb), public.my_stats(), public.leaderboard(text) to authenticated;
grant execute on function public.svc_throttle(text,int,interval), public.svc_create_profile(uuid,text,text,text),
  public.svc_check_recovery(text,text), public.svc_set_recovery(uuid,text) to service_role;
