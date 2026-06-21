-- LifeTap v2: PostGIS risk events
create extension if not exists postgis;

create table if not exists risk_events (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  summary text,
  category text not null check (category in (
    'violence', 'theft', 'fire', 'weather', 'earthquake',
    'traffic', 'public_health', 'missing_person'
  )),
  location geography(point, 4326) not null,
  severity text check (severity in ('low', 'medium', 'high')) default 'medium',
  source_url text,
  published_at timestamptz not null default now(),
  created_at timestamptz default now()
);

create index if not exists risk_events_location_idx on risk_events using gist (location);
create index if not exists risk_events_published_idx on risk_events (published_at desc);

alter table risk_events enable row level security;

create policy "Public read risk events"
  on risk_events for select
  to anon, authenticated
  using (true);

-- Service role inserts via backend scraper

create table if not exists presses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  timestamp timestamptz not null default now(),
  latitude double precision,
  longitude double precision,
  accuracy double precision,
  duration_held_ms integer,
  cancelled boolean default false,
  fired boolean default false,
  battery_pct integer,
  network_type text,
  synced_from_client_id text
);

alter table presses enable row level security;

create policy "Users manage own presses"
  on presses for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
