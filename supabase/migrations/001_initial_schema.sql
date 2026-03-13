-- Enable required extensions
create extension if not exists "postgis";

-- =====================
-- PROFILES
-- =====================
create table public.profiles (
  id uuid references auth.users on delete cascade primary key,
  username text unique,
  display_name text,
  avatar_url text,
  organisation text,
  created_at timestamptz default now() not null,
  updated_at timestamptz default now() not null
);

alter table public.profiles enable row level security;

create policy "Users can view all profiles"
  on public.profiles for select using (true);

create policy "Users can update own profile"
  on public.profiles for update using (auth.uid() = id);

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, display_name)
  values (new.id, new.raw_user_meta_data->>'full_name');
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- =====================
-- RUNS
-- =====================
create table public.runs (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  title text,
  started_at timestamptz not null,
  ended_at timestamptz,
  distance_metres numeric,
  duration_seconds integer,
  route jsonb, -- GeoJSON LineString of the GPS path
  notes text,
  is_public boolean default false,
  created_at timestamptz default now() not null
);

alter table public.runs enable row level security;

create policy "Users can view public runs"
  on public.runs for select using (is_public = true or auth.uid() = user_id);

create policy "Users can insert own runs"
  on public.runs for insert with check (auth.uid() = user_id);

create policy "Users can update own runs"
  on public.runs for update using (auth.uid() = user_id);

create policy "Users can delete own runs"
  on public.runs for delete using (auth.uid() = user_id);

-- =====================
-- RUBBISH LOGS
-- =====================
create type public.rubbish_category as enum (
  'plastic_bottle',
  'plastic_bag',
  'cigarette_butt',
  'food_packaging',
  'glass',
  'can',
  'paper',
  'other'
);

create table public.rubbish_logs (
  id uuid default gen_random_uuid() primary key,
  run_id uuid references public.runs(id) on delete cascade not null,
  user_id uuid references public.profiles(id) on delete cascade not null,
  category public.rubbish_category not null,
  quantity integer default 1 not null,
  photo_url text,
  latitude numeric,
  longitude numeric,
  logged_at timestamptz default now() not null
);

alter table public.rubbish_logs enable row level security;

create policy "Users can view rubbish logs for accessible runs"
  on public.rubbish_logs for select
  using (
    auth.uid() = user_id
    or exists (
      select 1 from public.runs r
      where r.id = run_id and r.is_public = true
    )
  );

create policy "Users can insert own rubbish logs"
  on public.rubbish_logs for insert with check (auth.uid() = user_id);

create policy "Users can update own rubbish logs"
  on public.rubbish_logs for update using (auth.uid() = user_id);

create policy "Users can delete own rubbish logs"
  on public.rubbish_logs for delete using (auth.uid() = user_id);

-- =====================
-- INDEXES
-- =====================
create index runs_user_id_idx on public.runs(user_id);
create index runs_started_at_idx on public.runs(started_at desc);
create index rubbish_logs_run_id_idx on public.rubbish_logs(run_id);
create index rubbish_logs_user_id_idx on public.rubbish_logs(user_id);
