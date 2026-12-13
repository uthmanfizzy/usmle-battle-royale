-- Run once in Supabase. Only the Medvale server (service role) accesses notes.
create table if not exists public.question_notes (
  bank text not null check (length(bank) between 1 and 64),
  question_id text not null check (length(question_id) between 1 and 160),
  author text not null,
  body text not null check (length(trim(body)) between 1 and 3000),
  shared boolean not null default false,
  primary key (bank, question_id, author)
);
alter table public.question_notes enable row level security;
revoke all on public.question_notes from public, anon, authenticated;
grant select, insert, update, delete on public.question_notes to service_role;
