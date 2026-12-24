-- Sačuvane reči na nalogu i vežba der/die/das (kind 'art'). Vežbe se posle ovoga pune sa: node tools/items.js
alter table public.profiles add column saved text[] not null default '{}';
alter table public.items drop constraint items_kind_check;
alter table public.items add constraint items_kind_check check (kind in ('order','tense','story','gram','art'));

create or replace function private.factor(kind text, mistakes int) returns numeric language sql immutable set search_path = '' as $$
  select case when kind in ('story','gram','art')
    then case mistakes when 0 then 1.0 when 1 then 0.5 else 0.1 end   -- tri ponuđena odgovora
    else greatest(0.2, 1.0 - 0.2 * mistakes) end                      -- slaganje reči
$$;

create function public.set_saved(words text[]) returns void language plpgsql security definer set search_path = '' as $$
begin
  if coalesce(cardinality(words), 0) > 1000 or exists (select 1 from unnest(words) w where w is null or char_length(w) > 40) then
    raise exception 'bad_words'; end if;
  update public.profiles set saved = coalesce(words, '{}') where id = auth.uid();
end $$;
revoke all on function public.set_saved(text[]) from public, anon;
grant execute on function public.set_saved(text[]) to authenticated;

create or replace function public.my_stats() returns jsonb language sql stable security definer set search_path = '' as $$
  select jsonb_build_object(
    'nick', p.nick,
    'saved', to_jsonb(p.saved),
    'points', coalesce((select sum(points) from public.attempts where user_id = p.id), 0),
    'week', coalesce((select sum(points) from public.attempts where user_id = p.id
             and day >= date_trunc('week', private.today()::timestamp)::date), 0),
    'streak', private.streak(p.id),
    'done', coalesce((select jsonb_agg(distinct item_id) from public.attempts
             where user_id = p.id and item_id is not null and item_id not like 't:%' and item_id not like 'a:%'), '[]'))
  from public.profiles p where p.id = auth.uid()
$$;

create or replace function public.submit_attempts(batch jsonb) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  uid uuid := auth.uid(); d date := private.today(); r record; it public.items;
  m int; pts int; prev_days int; same_day boolean; kind_today int; cnt boolean;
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
      if it.kind in ('tense','art') then   -- brze vežbe: posle 20 dnevno po vrsti nose po 1 bod
        select count(*) into kind_today from public.attempts a join public.items i on i.id = a.item_id
          where a.user_id = uid and a.day = d and i.kind = it.kind and a.counted;
        if kind_today >= 20 then pts := 1; end if;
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
