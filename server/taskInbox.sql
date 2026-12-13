-- Run once in Supabase before deploying server/taskInbox.js.
create table public.task_links (
  owner text primary key,
  token text unique not null
);
create table public.task_requests (
  id uuid primary key,
  owner text not null references public.task_links(owner) on delete cascade,
  body text not null check (length(body) between 1 and 160),
  deadline timestamptz,
  created_at timestamptz not null default now(),
  minutes integer not null default 30 check (minutes in (0,5,15,30,60,120)),
  next_at timestamptz,
  reminded_at timestamptz,
  done boolean not null default false
);
create index task_requests_owner on public.task_requests(owner, created_at desc);
create index task_requests_due on public.task_requests(next_at) where next_at is not null;
create table public.task_devices (
  endpoint text primary key,
  owner text not null references public.task_links(owner) on delete cascade
);
create index task_devices_owner on public.task_devices(owner);
alter table public.task_links enable row level security;
alter table public.task_requests enable row level security;
alter table public.task_devices enable row level security;
revoke all on public.task_links, public.task_requests, public.task_devices from anon, authenticated;
grant all on public.task_links, public.task_requests, public.task_devices to service_role;
