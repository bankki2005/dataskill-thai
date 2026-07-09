-- =========================================================================
-- Supabase Migration: Create Profiles Table and Auto-Sync Triggers
-- Location: supabase/migrations/001_create_profiles.sql
-- =========================================================================

-- 1. Create public.profiles table
create table public.profiles (
  id uuid references auth.users on delete cascade primary key,
  display_name text,
  role text default 'student' not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null,
  
  -- Role validation constraint
  constraint check_role check (role in ('student', 'admin', 'instructor'))
);

-- 2. Enable Row Level Security (RLS)
alter table public.profiles enable row level security;

-- 3. Define RLS Policies
-- Allow users to read their own profile
create policy "Allow users to read their own profile"
  on public.profiles
  for select
  using (auth.uid() = id);

-- Allow users to insert their own profile
create policy "Allow users to insert their own profile"
  on public.profiles
  for insert
  with check (auth.uid() = id);

-- Allow users to update their own profile
create policy "Allow users to update their own profile"
  on public.profiles
  for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- 4. Create trigger to auto-generate profile when a new auth.user is created
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, display_name, role)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'display_name', split_part(new.email, '@', 1)),
    'student'
  );
  return new;
end;
$$;

-- Bind trigger
create or replace trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
