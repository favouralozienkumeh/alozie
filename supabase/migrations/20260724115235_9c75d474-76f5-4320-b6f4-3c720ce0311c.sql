
revoke execute on function public.has_role(uuid, public.app_role) from public;
grant execute on function public.has_role(uuid, public.app_role) to authenticated, service_role;

revoke execute on function public.bootstrap_first_admin() from public;
grant execute on function public.bootstrap_first_admin() to service_role;
