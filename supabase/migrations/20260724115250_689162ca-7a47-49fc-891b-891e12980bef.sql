
-- Drop policies that reference has_role so we can move the function
drop policy if exists "Admins can manage roles" on public.user_roles;
drop policy if exists "Admins can insert site content" on public.site_content;
drop policy if exists "Admins can update site content" on public.site_content;
drop policy if exists "Admins can delete site content" on public.site_content;
drop trigger if exists on_auth_user_created_assign_role on auth.users;
drop function if exists public.has_role(uuid, public.app_role);
drop function if exists public.bootstrap_first_admin();

create schema if not exists private;
revoke all on schema private from public;
grant usage on schema private to authenticated, service_role;

create or replace function private.has_role(_user_id uuid, _role public.app_role)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.user_roles
    where user_id = _user_id and role = _role
  )
$$;
revoke all on function private.has_role(uuid, public.app_role) from public;
grant execute on function private.has_role(uuid, public.app_role) to authenticated, service_role;

create or replace function private.bootstrap_first_admin()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if not exists (select 1 from public.user_roles where role = 'admin') then
    insert into public.user_roles (user_id, role) values (new.id, 'admin');
  else
    insert into public.user_roles (user_id, role) values (new.id, 'user')
    on conflict do nothing;
  end if;
  return new;
end;
$$;
revoke all on function private.bootstrap_first_admin() from public;

create trigger on_auth_user_created_assign_role
  after insert on auth.users
  for each row execute function private.bootstrap_first_admin();

create policy "Admins can manage roles"
  on public.user_roles for all
  to authenticated
  using (private.has_role(auth.uid(), 'admin'))
  with check (private.has_role(auth.uid(), 'admin'));

create policy "Admins can insert site content"
  on public.site_content for insert
  to authenticated
  with check (private.has_role(auth.uid(), 'admin'));

create policy "Admins can update site content"
  on public.site_content for update
  to authenticated
  using (private.has_role(auth.uid(), 'admin'))
  with check (private.has_role(auth.uid(), 'admin'));

create policy "Admins can delete site content"
  on public.site_content for delete
  to authenticated
  using (private.has_role(auth.uid(), 'admin'));
