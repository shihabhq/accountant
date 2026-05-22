-- ─── PraticaMente — Initial Schema ──────────────────────────────────────────
-- Run this in the Supabase SQL editor or via supabase db push.

-- 1. Services
create table if not exists services (
  id              uuid primary key default gen_random_uuid(),
  slug            text not null unique,
  name            text not null,
  description     text not null default '',
  long_description text not null default '',
  duration_minutes int  not null check (duration_minutes between 15 and 240),
  price_hint      text,
  meeting_types   text[] not null default '{in_person,video,phone}',
  display_order   int  not null default 0,
  is_active       bool not null default true,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

-- 2. Weekly availability rules
create table if not exists availability_rules (
  id           uuid primary key default gen_random_uuid(),
  day_of_week  int  not null check (day_of_week between 0 and 6),
  start_time   time not null,
  end_time     time not null,
  is_active    bool not null default true,
  created_at   timestamptz not null default now(),
  check (start_time < end_time)
);

-- 3. Day overrides
create table if not exists availability_overrides (
  id           uuid primary key default gen_random_uuid(),
  date         date not null unique,
  start_time   time,
  end_time     time,
  is_blocked   bool not null default false,
  reason       text,
  created_at   timestamptz not null default now(),
  check (
    (is_blocked = true and start_time is null and end_time is null)
    or (is_blocked = false and start_time is not null and end_time is not null and start_time < end_time)
  )
);

-- 4. Appointments
create type if not exists appointment_status as enum (
  'pending','confirmed','cancelled','completed','no_show'
);
create type if not exists meeting_type as enum (
  'in_person','video','phone'
);

create table if not exists appointments (
  id            uuid primary key default gen_random_uuid(),
  service_id    uuid not null references services(id) on delete restrict,
  client_name   text not null,
  client_email  text not null,
  client_phone  text,
  starts_at     timestamptz not null,
  ends_at       timestamptz not null,
  meeting_type  meeting_type not null default 'video',
  notes         text,
  status        appointment_status not null default 'confirmed',
  cancellation_reason text,
  ics_uid       text not null default gen_random_uuid()::text,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now(),
  check (ends_at > starts_at)
);

create index if not exists appointments_starts_at_idx on appointments (starts_at);
create unique index if not exists appointments_no_overlap_idx
  on appointments (starts_at)
  where status in ('pending','confirmed');

-- 5. Chat
create table if not exists chat_sessions (
  id           uuid primary key default gen_random_uuid(),
  visitor_id   text not null,
  created_at   timestamptz not null default now()
);

create table if not exists chat_messages (
  id           uuid primary key default gen_random_uuid(),
  session_id   uuid not null references chat_sessions(id) on delete cascade,
  role         text not null check (role in ('user','assistant','system')),
  content      text not null,
  created_at   timestamptz not null default now()
);

-- ─── RLS ─────────────────────────────────────────────────────────────────────
alter table services enable row level security;
alter table availability_rules enable row level security;
alter table availability_overrides enable row level security;
alter table appointments enable row level security;
alter table chat_sessions enable row level security;
alter table chat_messages enable row level security;

-- Services: public read active; service-role full access
create policy "public_read_active_services" on services
  for select using (is_active = true);

-- Appointments: public insert only; service-role full access
create policy "public_insert_appointments" on appointments
  for insert with check (true);

-- (Admin / service-role bypasses RLS by default in Supabase)
