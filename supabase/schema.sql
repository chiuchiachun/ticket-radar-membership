create table if not exists membership_applications (
  id uuid primary key default gen_random_uuid(),
  plan text not null check (plan in ('Plus', 'Pro')),
  amount integer not null,
  discord_user_id text not null,
  discord_username text not null,
  transfer_last5 text not null,
  note text,
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  created_at timestamptz not null default now(),
  reviewed_at timestamptz
);

create index if not exists idx_membership_applications_status_created_at
on membership_applications(status, created_at desc);
