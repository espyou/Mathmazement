-- Math-mazement Supabase Schema
-- Run this in the Supabase SQL Editor: Dashboard → SQL Editor → New query

-- ─────────────────────────────────────────
-- TABLE: profiles
-- Extends Supabase Auth users with a display name.
-- ─────────────────────────────────────────
create table if not exists public.profiles (
  id          uuid primary key references auth.users(id) on delete cascade,
  username    text not null,
  created_at  timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "Users can view their own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users can update their own profile"
  on public.profiles for update
  using (auth.uid() = id);

-- Auto-create a profile row when a new user signs up
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, username)
  values (new.id, new.raw_user_meta_data->>'username');
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();


-- ─────────────────────────────────────────
-- TABLE: progress
-- One row per user. Upserted on every save.
-- ─────────────────────────────────────────
create table if not exists public.progress (
  id                uuid primary key default gen_random_uuid(),
  user_id           uuid not null references auth.users(id) on delete cascade,
  speed_setting     text not null check (speed_setting in ('easy', 'medium', 'hard')) default 'easy',
  current_world     int  not null default 1 check (current_world between 1 and 7),
  current_level     int  not null default 1 check (current_level between 1 and 5),
  worlds_completed  int[]  not null default '{}',
  levels_completed  jsonb  not null default '{}',
  powers_unlocked   text[] not null default '{}',
  trophies_earned   int[]  not null default '{}',
  completion_speed  jsonb  not null default '{}',
  updated_at        timestamptz not null default now(),
  unique (user_id)
);

alter table public.progress enable row level security;

create policy "Users can view their own progress"
  on public.progress for select
  using (auth.uid() = user_id);

create policy "Users can insert their own progress"
  on public.progress for insert
  with check (auth.uid() = user_id);

create policy "Users can update their own progress"
  on public.progress for update
  using (auth.uid() = user_id);

-- Auto-update updated_at on every save
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists set_progress_updated_at on public.progress;
create trigger set_progress_updated_at
  before update on public.progress
  for each row execute procedure public.set_updated_at();
