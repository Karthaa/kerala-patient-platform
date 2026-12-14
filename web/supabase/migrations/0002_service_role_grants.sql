-- 0002: give the server-only service_role explicit access.
-- 0001 revoked execute from PUBLIC, which on some Supabase projects also removes
-- the service_role's access to create_enquiry. anon and authenticated stay blocked.
grant usage on schema public to service_role;
grant select, insert, update, delete on public.enquiry_ref_counters, public.enquiries, public.enquiry_events to service_role;
grant execute on function public.create_enquiry(jsonb, timestamptz) to service_role;
