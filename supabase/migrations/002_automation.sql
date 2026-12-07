create table editorial_editions (
 edition_date date not null,
 slot text not null,
 status text not null check(status in ('running','review','published','failed')),
 payload jsonb,
 error text,
 updated_at timestamptz default now(),
 primary key(edition_date,slot)
);
alter table editorial_editions enable row level security;
-- Server-only access via service role. No anonymous policies.
