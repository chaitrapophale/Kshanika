-- KSHANIKA Waitlist Schema & Row Level Security
-- Run this SQL in your Supabase SQL Editor or via Supabase CLI migrations.

create extension if not exists pgcrypto;

create table if not exists public.registrations (
  id uuid primary key default gen_random_uuid(),
  full_name text not null check (char_length(trim(full_name)) >= 2 and char_length(trim(full_name)) <= 120),
  email text not null check (email = lower(trim(email)) and char_length(email) <= 254),
  created_at timestamptz not null default now(),
  constraint registrations_email_unique unique (email)
);

-- Index for admin dashboard chronological & date-range queries
create index if not exists registrations_created_at_idx
  on public.registrations (created_at desc);

-- Enable Row Level Security
alter table public.registrations enable row level security;

-- Revoke all default privileges from public/anon/authenticated roles.
-- All reads and writes go through server-side Next.js routes using the
-- service_role key after server-side validation and admin verification.
revoke all on table public.registrations from anon, authenticated;
