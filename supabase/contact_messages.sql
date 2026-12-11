-- CodeNest Solutions contact form database
-- Run this SQL in your Supabase project's SQL Editor.

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null check (char_length(trim(name)) between 1 and 120),
  email text not null check (char_length(trim(email)) between 3 and 254),
  company text,
  project_type text not null check (char_length(trim(project_type)) between 1 and 100),
  message text not null check (char_length(trim(message)) between 20 and 5000)
);

alter table public.contact_messages enable row level security;

-- Public visitors can submit enquiries, but cannot read stored messages.
grant insert on table public.contact_messages to anon;

drop policy if exists "Public can submit contact messages" on public.contact_messages;
create policy "Public can submit contact messages"
on public.contact_messages
for insert
to anon
with check (
  char_length(trim(name)) between 1 and 120
  and char_length(trim(email)) between 3 and 254
  and char_length(trim(project_type)) between 1 and 100
  and char_length(trim(message)) between 20 and 5000
);
