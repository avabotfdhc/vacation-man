-- Vacation Man LLC (thevacationman.com): waitlist + contact/owner inquiries.
-- INSERT-only for anon/authenticated; reads via dashboard or service role.
create extension if not exists pgcrypto;

create table if not exists public.vm_subscribers (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  email       text not null unique check (char_length(email) <= 200),
  name        text check (char_length(name) <= 120),
  interest    text check (char_length(interest) <= 60),
  source_path text check (char_length(source_path) <= 300)
);

create table if not exists public.vm_inquiries (
  id            uuid primary key default gen_random_uuid(),
  created_at    timestamptz not null default now(),
  kind          text not null default 'contact' check (kind in ('contact','list_property')),
  name          text not null check (char_length(name) <= 120),
  email         text not null check (char_length(email) <= 200),
  phone         text check (char_length(phone) <= 40),
  property_location text check (char_length(property_location) <= 200),
  message       text check (char_length(message) <= 4000),
  source_path   text check (char_length(source_path) <= 300),
  status        text not null default 'new' check (status in ('new','replied','closed','spam'))
);

create index if not exists vm_inquiries_created_idx on public.vm_inquiries (created_at desc);

alter table public.vm_subscribers enable row level security;
alter table public.vm_inquiries  enable row level security;

drop policy if exists "anon insert vm_subscribers" on public.vm_subscribers;
drop policy if exists "anon insert vm_inquiries"  on public.vm_inquiries;
create policy "anon insert vm_subscribers" on public.vm_subscribers for insert to anon, authenticated with check (true);
create policy "anon insert vm_inquiries"  on public.vm_inquiries  for insert to anon, authenticated with check (status = 'new');

revoke all on public.vm_subscribers, public.vm_inquiries from anon, authenticated;
grant insert on public.vm_subscribers, public.vm_inquiries to anon, authenticated;
