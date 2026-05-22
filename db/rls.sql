-- ─── Run this ONCE in Supabase SQL Editor after prisma db push ───────────────
-- Prisma handles table creation. This file adds RLS + the partial unique index.

-- Enable RLS on all tables
alter table services enable row level security;
alter table availability_rules enable row level security;
alter table availability_overrides enable row level security;
alter table appointments enable row level security;
alter table chat_sessions enable row level security;
alter table chat_messages enable row level security;

-- Services: anyone can read active services (public booking page)
create policy "public_read_active_services" on services
  for select using (is_active = true);

-- Appointments: anyone can insert (anonymous booking); admin reads via service role key
create policy "public_insert_appointments" on appointments
  for insert with check (true);

-- Prevent double-booking: only one confirmed/pending appointment per start time
create unique index if not exists appointments_no_overlap_idx
  on appointments (starts_at)
  where status in ('pending', 'confirmed');
