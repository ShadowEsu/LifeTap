-- LifeTap Supabase schema
-- Run in Supabase SQL editor or: supabase db push

create table if not exists emergency_contacts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  name text not null,
  phone text not null,
  created_at timestamptz default now()
);

create table if not exists alert_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  source text check (source in ('hardware', 'app')) not null,
  latitude double precision,
  longitude double precision,
  message text,
  created_at timestamptz default now()
);

create table if not exists safety_cache (
  id uuid primary key default gen_random_uuid(),
  lat_rounded numeric,
  lng_rounded numeric,
  crime_score numeric,
  disaster_alerts jsonb,
  news_headlines jsonb,
  summary text,
  panic_probability numeric,
  fetched_at timestamptz default now()
);

alter table emergency_contacts enable row level security;
alter table alert_logs enable row level security;
alter table safety_cache enable row level security;

create policy "Users manage own contacts"
  on emergency_contacts for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Users read own alert logs"
  on alert_logs for select
  using (auth.uid() = user_id);

create policy "Users insert own alert logs"
  on alert_logs for insert
  with check (auth.uid() = user_id);

create policy "Authenticated read safety cache"
  on safety_cache for select
  to authenticated
  using (true);
