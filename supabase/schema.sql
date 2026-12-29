-- SkillPet AI - Supabase PostgreSQL Schema

-- 1. Profiles table (extends auth.users)
create table if not exists public.profiles (
  id uuid references auth.users on delete cascade primary key,
  email text not null,
  full_name text not null default 'Learner',
  pet_id text not null default 'rexi',
  pet_level integer not null default 1,
  xp integer not null default 0,
  gems integer not null default 0,
  hearts integer not null default 3,
  streak_days integer not null default 0,
  weekly_activity jsonb not null default '[false, false, false, false, false, false, false]'::jsonb,
  email_reminders boolean not null default true,
  show_on_leaderboard boolean not null default true,
  plan_tier text not null default 'free' check (plan_tier in ('free', 'monthly', 'yearly')),
  last_sign_in_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

drop policy if exists "Users can view their own profile" on public.profiles;
create policy "Users can view their own profile"
  on public.profiles for select
  to authenticated
  using ( (select auth.uid()) = id );

drop policy if exists "Users can update their own profile" on public.profiles;
create policy "Users can update their own profile"
  on public.profiles for update
  to authenticated
  using ( (select auth.uid()) = id )
  with check ( (select auth.uid()) = id );

drop policy if exists "Public leaderboard profiles are readable" on public.profiles;
create policy "Public leaderboard profiles are readable"
  on public.profiles for select
  to anon, authenticated
  using ( show_on_leaderboard = true );

-- 2. Courses table
create table if not exists public.courses (
  id uuid default gen_random_uuid() primary key,
  slug text unique not null,
  title text not null,
  description text not null,
  difficulty text not null check (difficulty in ('Beginner', 'Intermediate', 'Advanced')),
  duration_minutes integer not null default 60,
  is_free boolean not null default true,
  cover_theme text not null default 'indigo',
  created_at timestamptz not null default now()
);

alter table public.courses enable row level security;
drop policy if exists "Courses are publicly readable" on public.courses;
create policy "Courses are publicly readable"
  on public.courses for select
  to anon, authenticated
  using ( true );

-- 3. Chapters table
create table if not exists public.chapters (
  id uuid default gen_random_uuid() primary key,
  course_id uuid references public.courses on delete cascade not null,
  order_index integer not null,
  title text not null,
  description text not null,
  icon text not null default 'pencil',
  steps jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);

alter table public.chapters enable row level security;
drop policy if exists "Chapters are publicly readable" on public.chapters;
create policy "Chapters are publicly readable"
  on public.chapters for select
  to anon, authenticated
  using ( true );

-- 4. User Course Enrollments & Progress
create table if not exists public.user_course_progress (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.profiles on delete cascade not null,
  course_slug text not null,
  enrolled boolean not null default true,
  completed_chapters jsonb not null default '[]'::jsonb,
  progress_percent integer not null default 0,
  updated_at timestamptz not null default now(),
  unique(user_id, course_slug)
);

alter table public.user_course_progress enable row level security;

drop policy if exists "Users can manage their own course progress" on public.user_course_progress;
create policy "Users can view their own course progress"
  on public.user_course_progress for select
  to authenticated
  using ( (select auth.uid()) = user_id );

create policy "Users can insert their own course progress"
  on public.user_course_progress for insert
  to authenticated
  with check ( (select auth.uid()) = user_id );

create policy "Users can update their own course progress"
  on public.user_course_progress for update
  to authenticated
  using ( (select auth.uid()) = user_id )
  with check ( (select auth.uid()) = user_id );

-- 5. Auto-create profile on signup trigger
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, email, full_name)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1))
  );
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
