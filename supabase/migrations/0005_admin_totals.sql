-- Pregled za admina: samo ukupni brojevi, bez imena i bez podataka o pojedincu. Admin se ne računa.
-- Aktivan je ko je tog dana otvorio aplikaciju ili uradio vežbu. Izvrši PRE objavljivanja nove stranice.
create function public.admin_totals() returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare d date := private.today(); w date := date_trunc('week', private.today()::timestamp)::date; r jsonb;
begin
  if not private.is_admin() then raise exception 'not_admin' using errcode = '42501'; end if;
  with p as (select id, created_at from public.profiles where id not in (select user_id from private.admins)),
  act as (select u.user_id, u.day from private.usage u join p on p.id = u.user_id
    union select a.user_id, a.day from public.attempts a join p on p.id = a.user_id where a.item_id is not null)
  select jsonb_build_object(
    'people', (select count(*) from p),
    'new7', (select count(*) from p where (created_at at time zone 'Europe/Vienna')::date > d - 7),
    'today', (select count(*) from act where day = d),
    'd7', (select count(distinct user_id) from act where day > d - 7),
    'd30', (select count(distinct user_id) from act where day > d - 30),
    'days', (select jsonb_agg(jsonb_build_object('d', g.x, 'n', (select count(*) from act where day = g.x)) order by g.x)
      from (select d - s as x from generate_series(0, 13) s) g),
    'weeks', (select jsonb_agg(jsonb_build_object('d', g.x, 'n',
        (select count(distinct user_id) from act where day >= g.x and day < g.x + 7)) order by g.x)
      from (select w - 7 * s as x from generate_series(0, 7) s) g)) into r;
  return r;
end $$;
revoke all on function public.admin_totals() from public, anon, authenticated;
grant execute on function public.admin_totals() to authenticated;
