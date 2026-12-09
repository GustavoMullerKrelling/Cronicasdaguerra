create table if not exists public.cdg_publication_codes (
 scope text primary key, digest text not null, created_at timestamptz not null,
 expires_at timestamptz not null, attempts integer not null default 0, used boolean not null default false,
 window_started timestamptz not null default now(), sends integer not null default 0
);
alter table public.cdg_publication_codes enable row level security;
revoke all on public.cdg_publication_codes from anon, authenticated;
grant select, insert, update, delete on public.cdg_publication_codes to service_role;

alter table public.cdg_publication_codes add column if not exists window_started timestamptz not null default now();
alter table public.cdg_publication_codes add column if not exists sends integer not null default 0;
