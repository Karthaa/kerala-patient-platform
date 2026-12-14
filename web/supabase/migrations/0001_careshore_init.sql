-- CareShore database schema (Supabase / Postgres). Run once in the Supabase SQL editor.
-- Security model: Row Level Security is ON for every table and NO policies are granted
-- to the anon or authenticated roles. Only the server (service role key, never sent to
-- browsers) can read or write. Patient data is never exposed through the public API.

create table if not exists public.enquiry_ref_counters (
  year int primary key,
  last_seq int not null default 0
);

create table if not exists public.enquiries (
  ref text primary key,
  created_at timestamptz not null default now(),
  status text not null default 'new' check (status in ('new','contacted','consultation-booked','under-review','coordinating','date-confirmed','closed-won','closed-lost')),
  name text not null,
  country text not null,
  contact_method text not null,
  contact_value text not null,
  specialty text not null,
  plan_stage text not null,
  condition text not null default '',
  message text not null,
  services text[] not null default '{}',
  meeting_mode text not null,
  meeting_time text not null default '',
  travel_window text not null default '',
  budget text not null default 'Prefer not to say',
  language text not null,
  consent_at timestamptz not null,
  consent_version text not null,
  synthetic boolean not null default false
);
create index if not exists enquiries_created_at_idx on public.enquiries (created_at desc);
create index if not exists enquiries_status_idx on public.enquiries (status);

create table if not exists public.enquiry_events (
  id bigint generated always as identity primary key,
  enquiry_ref text not null references public.enquiries(ref) on delete cascade,
  kind text not null check (kind in ('note','communication','audit')),
  actor text not null,
  body text not null,
  channel text check (channel in ('WhatsApp','Email','Phone call')),
  direction text check (direction in ('in','out')),
  created_at timestamptz not null default now()
);
create index if not exists enquiry_events_ref_idx on public.enquiry_events (enquiry_ref, created_at);

alter table public.enquiry_ref_counters enable row level security;
alter table public.enquiries enable row level security;
alter table public.enquiry_events enable row level security;
revoke all on public.enquiry_ref_counters, public.enquiries, public.enquiry_events from anon, authenticated;

-- Creates an enquiry with the next yearly reference (CS-YYYY-NNNN) and its first audit entry, atomically.
create or replace function public.create_enquiry(p jsonb, p_now timestamptz default now())
returns public.enquiries
language plpgsql
security invoker
set search_path = public
as $$
declare
  y int := extract(year from p_now at time zone 'utc');
  seq int;
  row public.enquiries;
begin
  insert into enquiry_ref_counters (year, last_seq) values (y, 1)
  on conflict (year) do update set last_seq = enquiry_ref_counters.last_seq + 1
  returning last_seq into seq;

  insert into enquiries (ref, created_at, name, country, contact_method, contact_value, specialty, plan_stage,
    condition, message, services, meeting_mode, meeting_time, travel_window, budget, language,
    consent_at, consent_version, synthetic)
  values ('CS-' || y || '-' || lpad(seq::text, 4, '0'), p_now, p->>'name', p->>'country', p->>'contactMethod',
    p->>'contactValue', p->>'specialty', p->>'planStage', coalesce(p->>'condition',''), p->>'message',
    coalesce(array(select jsonb_array_elements_text(p->'services')), '{}'), p->>'meetingMode',
    coalesce(p->>'meetingTime',''), coalesce(p->>'travelWindow',''), coalesce(p->>'budget','Prefer not to say'),
    p->>'language', p_now, p->>'consentVersion', coalesce((p->>'synthetic')::boolean, false))
  returning * into row;

  insert into enquiry_events (enquiry_ref, kind, actor, body, created_at)
  values (row.ref, 'audit', 'website', 'Enquiry submitted with consent', p_now);
  return row;
end $$;
revoke all on function public.create_enquiry(jsonb, timestamptz) from public, anon, authenticated;
