-- Travelgram demo schema for Supabase
-- Run this in Supabase SQL Editor.
-- Demo policy note: these RLS policies are intentionally permissive for the prototype.
-- Before any real launch, replace them with authenticated user policies.

create extension if not exists pgcrypto;

create table if not exists public.travelgram_users (
  id text primary key,
  role text not null check (role in ('fan', 'influencer', 'sponsor', 'admin')),
  name text not null,
  handle text,
  country text,
  followers integer,
  wallet integer not null default 0,
  verified boolean not null default false,
  connected_instagram boolean not null default false,
  joined_campaigns text[] not null default '{}',
  created_at timestamptz not null default now()
);

create table if not exists public.campaigns (
  id text primary key,
  influencer_id text not null references public.travelgram_users(id),
  sponsor text not null default 'Travelgram Miles',
  title text not null,
  subtitle text,
  location text,
  image text not null default 'concert',
  pool_total integer not null default 0,
  pool_remaining integer not null default 0,
  likes integer not null default 0,
  comments integer not null default 0,
  shares integer not null default 0,
  status text not null default 'active',
  created_at timestamptz not null default now()
);

create table if not exists public.reward_rules (
  id uuid primary key default gen_random_uuid(),
  campaign_id text not null references public.campaigns(id) on delete cascade,
  action text not null check (action in ('like', 'comment', 'challenge')),
  label text not null,
  miles integer not null check (miles > 0),
  created_at timestamptz not null default now()
);

create table if not exists public.ledger_transactions (
  id text primary key,
  user_id text not null references public.travelgram_users(id),
  campaign_id text references public.campaigns(id),
  action text not null,
  amount integer not null,
  status text not null default 'approved',
  created_at timestamptz not null default now()
);

alter table public.travelgram_users enable row level security;
alter table public.campaigns enable row level security;
alter table public.reward_rules enable row level security;
alter table public.ledger_transactions enable row level security;

drop policy if exists "demo read users" on public.travelgram_users;
drop policy if exists "demo write users" on public.travelgram_users;
drop policy if exists "demo read campaigns" on public.campaigns;
drop policy if exists "demo write campaigns" on public.campaigns;
drop policy if exists "demo read rewards" on public.reward_rules;
drop policy if exists "demo write rewards" on public.reward_rules;
drop policy if exists "demo read ledger" on public.ledger_transactions;
drop policy if exists "demo write ledger" on public.ledger_transactions;

create policy "demo read users" on public.travelgram_users for select using (true);
create policy "demo write users" on public.travelgram_users for all using (true) with check (true);
create policy "demo read campaigns" on public.campaigns for select using (true);
create policy "demo write campaigns" on public.campaigns for all using (true) with check (true);
create policy "demo read rewards" on public.reward_rules for select using (true);
create policy "demo write rewards" on public.reward_rules for all using (true) with check (true);
create policy "demo read ledger" on public.ledger_transactions for select using (true);
create policy "demo write ledger" on public.ledger_transactions for all using (true) with check (true);

insert into public.travelgram_users (
  id, role, name, handle, country, wallet, joined_campaigns
) values (
  'fan-001', 'fan', 'Nadia', '@nadiatravel', 'Espana', 1240, array['campaign-001']
) on conflict (id) do update set
  name = excluded.name,
  handle = excluded.handle,
  country = excluded.country,
  wallet = excluded.wallet,
  joined_campaigns = excluded.joined_campaigns;

insert into public.travelgram_users (
  id, role, name, handle, country, followers, wallet, verified
) values (
  'influencer-001', 'influencer', 'Luna Vega', '@lunavega.music', 'Global', 18400000, 500000, true
) on conflict (id) do update set
  name = excluded.name,
  handle = excluded.handle,
  country = excluded.country,
  followers = excluded.followers,
  wallet = excluded.wallet,
  verified = excluded.verified;

insert into public.campaigns (
  id, influencer_id, sponsor, title, subtitle, location, image,
  pool_total, pool_remaining, likes, comments, shares, status
) values (
  'campaign-001',
  'influencer-001',
  'Travelgram Miles',
  'Gana millas para mi proximo concierto',
  'Participa desde Travelgram y desbloquea recompensas de viaje.',
  'Madrid, Mexico City, Miami',
  'concert',
  500000,
  438920,
  61240,
  15880,
  8420,
  'active'
) on conflict (id) do update set
  title = excluded.title,
  subtitle = excluded.subtitle,
  location = excluded.location,
  pool_total = excluded.pool_total,
  pool_remaining = excluded.pool_remaining,
  likes = excluded.likes,
  comments = excluded.comments,
  shares = excluded.shares,
  status = excluded.status;

delete from public.reward_rules where campaign_id = 'campaign-001';
insert into public.reward_rules (campaign_id, action, label, miles) values
  ('campaign-001', 'like', 'Like verificado', 1),
  ('campaign-001', 'comment', 'Comentario valido', 5),
  ('campaign-001', 'challenge', 'Reto fan', 100);

insert into public.ledger_transactions (
  id, user_id, campaign_id, action, amount, status, created_at
) values
  ('tx-001', 'fan-001', 'campaign-001', 'welcome', 1200, 'approved', now() - interval '1 day'),
  ('tx-002', 'fan-001', 'campaign-001', 'like', 40, 'approved', now() - interval '1 hour')
on conflict (id) do nothing;
