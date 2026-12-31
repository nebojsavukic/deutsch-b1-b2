-- Izvrši POSLE objavljivanja nove stranice. Ukida pregled po osobi i briše izmerene minute i vreme poslednje posete.
-- Ostaje samo: ko je kog dana otvorio aplikaciju, zbog ukupnog broja korisnika.
drop function public.admin_usage();
create or replace function public.ping(active boolean) returns void language plpgsql security definer set search_path = '' as $$
begin
  if not exists (select 1 from public.profiles where id = auth.uid()) then return; end if;
  insert into private.usage (user_id, day) values (auth.uid(), private.today()) on conflict do nothing;
end $$;
alter table private.usage drop column minutes, drop column seen_at, drop column counted_at;
