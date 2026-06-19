-- Run this in your Supabase SQL editor (Dashboard > SQL Editor > New query)

-- user_profiles (auto-created on signup via trigger)
create table if not exists user_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique not null,
  display_name text,
  headline text default '',
  created_at timestamptz not null default now()
);

-- case_studies
create table if not exists case_studies (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  slug text not null,
  title text not null,
  github_url text not null,
  github_data jsonb,
  status text not null default 'draft' check (status in ('draft', 'published')),
  ai_generations_used int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  published_at timestamptz,
  unique(user_id, slug)
);

-- case_study_sections
create table if not exists case_study_sections (
  id uuid primary key default gen_random_uuid(),
  case_study_id uuid references case_studies(id) on delete cascade not null,
  section_id text not null,
  content text not null default '',
  updated_at timestamptz not null default now(),
  unique(case_study_id, section_id)
);

-- Row Level Security
alter table user_profiles enable row level security;
alter table case_studies enable row level security;
alter table case_study_sections enable row level security;

-- user_profiles policies
create policy "Profiles are public" on user_profiles for select using (true);
create policy "Users manage own profile" on user_profiles for all using (auth.uid() = id);

-- case_studies policies
create policy "Own case studies" on case_studies for all using (auth.uid() = user_id);
create policy "Published studies are public" on case_studies for select using (status = 'published');

-- case_study_sections policies
create policy "Own sections" on case_study_sections for all
  using (case_study_id in (select id from case_studies where user_id = auth.uid()));
create policy "Public sections" on case_study_sections for select
  using (case_study_id in (select id from case_studies where status = 'published'));

-- Auto-update updated_at timestamps
create or replace function handle_updated_at()
returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end;
$$;

create trigger case_studies_updated_at before update on case_studies
  for each row execute function handle_updated_at();

create trigger sections_updated_at before update on case_study_sections
  for each row execute function handle_updated_at();

-- Auto-create profile when user signs up
-- Username = email prefix (e.g. "steve" from "steve@gmail.com")
create or replace function handle_new_user()
returns trigger language plpgsql security definer as $$
begin
  insert into user_profiles (id, username, display_name)
  values (
    new.id,
    regexp_replace(split_part(new.email, '@', 1), '[^a-z0-9_-]', '', 'g'),
    coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1))
  )
  on conflict (username) do update set username = excluded.username || '_' || substr(new.id::text, 1, 4);
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function handle_new_user();
