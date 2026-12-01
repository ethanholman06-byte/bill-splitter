-- Bill splitter: saved splits for each signed-in user.
-- Run this in the Supabase SQL Editor.

create table if not exists public.splits (
id uuid primary key default gen_random_uuid(),
user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
created_at timestamptz not null default now(),
bill_total numeric(10, 2) not null check (bill_total >= 0),
tip_percent numeric(5, 2) not null check (tip_percent between 0 and 100),
people integer not null check (people between 1 and 50),
tip_amount numeric(10, 2) not null,
total_with_tip numeric(10, 2) not null,
per_person numeric(10, 2) not null
);

create index if not exists splits_user_id_created_at_idx on public.splits (user_id, created_at desc);

-- Let signed-in users reach the table through the Data API (new Supabase projects don't do this automatically).
grant select, insert, delete on table public.splits to authenticated;

-- Row Level Security: each user can only see, add, and delete their own splits.
alter table public.splits enable row level security;

create policy "Users can view their own splits" on public.splits for select to authenticated using (auth.uid() = user_id);

create policy "Users can add their own splits" on public.splits for insert to authenticated with check (auth.uid() = user_id);

create policy "Users can delete their own splits" on public.splits for delete to authenticated using (auth.uid() = user_id);
