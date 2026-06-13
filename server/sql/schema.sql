create extension if not exists pgcrypto;

create table if not exists reservations (
  id uuid primary key default gen_random_uuid(),
  date_key date not null,
  name text not null,
  cpf text,
  birth_date date,
  phone text,
  email text not null,
  guests integer not null check (guests > 0),
  event_type text not null,
  status text not null default 'pending' check (status in ('pending', 'confirmed', 'rejected')),
  source text not null default 'site_form' check (source in ('site_form', 'excel_import', 'manual_admin')),
  admin_notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  confirmed_at timestamptz,
  rejected_at timestamptz
);

create unique index if not exists reservations_one_confirmed_date_idx
  on reservations (date_key)
  where status = 'confirmed';

create index if not exists reservations_date_idx on reservations (date_key);
create index if not exists reservations_status_idx on reservations (status);

create or replace function set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists reservations_set_updated_at on reservations;

create trigger reservations_set_updated_at
before update on reservations
for each row
execute function set_updated_at();
