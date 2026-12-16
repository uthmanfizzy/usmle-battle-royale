-- Existing task inboxes only. Preserve tasks, links, subscriptions and due times.
begin;
alter table public.task_requests
  drop constraint if exists task_requests_minutes_check,
  add constraint task_requests_minutes_check check (minutes between 0 and 525600);
commit;
