-- Run once in the Supabase SQL editor.
-- Stops signed-in or anonymous users from making themselves admin through the public API.
-- The SQL editor and the service-role key can still set is_admin.
create or replace function public.protect_is_admin()
returns trigger
language plpgsql
as $$
begin
  if current_user in ('anon', 'authenticated') then
    if tg_op = 'INSERT' and coalesce(new.is_admin, false) then
      raise exception 'is_admin cannot be set by this role';
    end if;
    if tg_op = 'UPDATE' and new.is_admin is distinct from old.is_admin then
      raise exception 'is_admin cannot be changed by this role';
    end if;
  end if;
  return new;
end;
$$;

drop trigger if exists protect_is_admin on public.customers;
create trigger protect_is_admin
  before insert or update on public.customers
  for each row execute function public.protect_is_admin();

-- Afterwards, check who is currently an admin and remove anyone you do not recognise:
-- select id, email, created_at from public.customers where is_admin;
