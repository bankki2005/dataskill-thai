-- =========================================================================
-- Supabase Migration: Create Learning Progress Tables and RLS Policies
-- Location: supabase/migrations/002_create_learning_progress.sql
-- =========================================================================

-- 1. Create course_enrollments table
create table public.course_enrollments (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  course_slug text not null,
  enrolled_at timestamp with time zone default timezone('utc'::text, now()) not null,
  
  -- Prevent duplicate enrollments for the same user and course
  constraint unique_user_course unique(user_id, course_slug)
);

-- 2. Create lesson_progress table
create table public.lesson_progress (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  lesson_slug text not null,
  course_slug text not null,
  status text default 'in_progress' not null, -- 'not_started', 'in_progress', 'completed'
  completed_at timestamp with time zone,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null,
  
  -- Prevent duplicate lesson progress records for the same user and lesson
  constraint unique_user_lesson unique(user_id, lesson_slug),
  constraint check_status check (status in ('not_started', 'in_progress', 'completed'))
);

-- 3. Create challenge_attempts table
create table public.challenge_attempts (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  challenge_slug text not null,
  course_slug text not null,
  is_correct boolean not null,
  score integer default 0 not null,
  submitted_answer text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 4. Enable Row Level Security (RLS) on all tables
alter table public.course_enrollments enable row level security;
alter table public.lesson_progress enable row level security;
alter table public.challenge_attempts enable row level security;

-- 5. Define RLS Policies for course_enrollments
create policy "Allow users to read their own enrollments"
  on public.course_enrollments for select
  using (auth.uid() = user_id);

create policy "Allow users to insert their own enrollments"
  on public.course_enrollments for insert
  with check (auth.uid() = user_id);

-- 6. Define RLS Policies for lesson_progress
create policy "Allow users to read their own lesson progress"
  on public.lesson_progress for select
  using (auth.uid() = user_id);

create policy "Allow users to insert their own lesson progress"
  on public.lesson_progress for insert
  with check (auth.uid() = user_id);

create policy "Allow users to update their own lesson progress"
  on public.lesson_progress for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- 7. Define RLS Policies for challenge_attempts
create policy "Allow users to read their own challenge attempts"
  on public.challenge_attempts for select
  using (auth.uid() = user_id);

create policy "Allow users to insert their own challenge attempts"
  on public.challenge_attempts for insert
  with check (auth.uid() = user_id);

-- 8. Create optimized indexes for faster queries
create index idx_enrollments_user_id on public.course_enrollments(user_id);
create index idx_lesson_progress_user_id on public.lesson_progress(user_id);
create index idx_challenge_attempts_user_id on public.challenge_attempts(user_id);
