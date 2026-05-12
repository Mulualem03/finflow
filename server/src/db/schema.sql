create extension if not exists pgcrypto;

create table if not exists businesses (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists users (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references businesses(id) on delete cascade,
  name text not null,
  email text not null unique,
  password_hash text not null,
  role text not null check (role in ('owner', 'finance_manager', 'viewer')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists accounts (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references businesses(id) on delete cascade,
  name text not null,
  account_number text not null,
  currency text not null default 'GBP',
  balance numeric(14, 2) not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists transactions (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references businesses(id) on delete cascade,
  account_id uuid not null references accounts(id) on delete cascade,
  type text not null check (type in ('credit', 'debit')),
  category text not null,
  description text not null,
  amount numeric(14, 2) not null,
  occurred_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

create table if not exists invoices (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references businesses(id) on delete cascade,
  client_name text not null,
  client_email text not null,
  amount numeric(14, 2) not null,
  status text not null check (status in ('draft', 'sent', 'paid', 'overdue', 'cancelled')),
  due_date date not null,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists approvals (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references businesses(id) on delete cascade,
  requested_by uuid not null references users(id),
  decided_by uuid references users(id),
  payee_name text not null,
  amount numeric(14, 2) not null,
  reason text not null,
  status text not null check (status in ('pending', 'approved', 'rejected')),
  decision_note text,
  decided_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists audit_logs (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references businesses(id) on delete cascade,
  user_id uuid not null references users(id),
  action text not null,
  entity_type text not null,
  entity_id uuid,
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists idx_users_business on users(business_id);
create index if not exists idx_accounts_business on accounts(business_id);
create index if not exists idx_transactions_business_date on transactions(business_id, occurred_at desc);
create index if not exists idx_invoices_business_status on invoices(business_id, status);
create index if not exists idx_approvals_business_status on approvals(business_id, status);
create index if not exists idx_audit_business_date on audit_logs(business_id, created_at desc);
