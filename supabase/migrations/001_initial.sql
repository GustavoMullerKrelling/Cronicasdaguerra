create extension if not exists pgcrypto;

create type content_status as enum ('idea','research','draft','review','scheduled','published','rejected');
create type war_code as enum ('ww1','ww2');

create table articles (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  war war_code not null,
  year int not null check (year between 1914 and 1945),
  status content_status not null default 'idea',
  published_at timestamptz,
  author_name text,
  reviewer_name text,
  hero_image_url text,
  hero_image_credit text,
  hero_image_license text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table article_translations (
  article_id uuid references articles(id) on delete cascade,
  locale text check (locale in ('pt','en')),
  title text not null,
  excerpt text not null,
  body_md text not null,
  meta_title text,
  meta_description text,
  primary key(article_id,locale)
);

create table sources (
  id uuid primary key default gen_random_uuid(),
  article_id uuid references articles(id) on delete cascade,
  url text,
  title text not null,
  publisher text,
  published_date date,
  source_type text,
  notes text,
  verified boolean not null default false
);

create table historical_events (
  id uuid primary key default gen_random_uuid(),
  war war_code not null,
  event_year int not null,
  event_month int not null check(event_month between 1 and 12),
  event_day int not null check(event_day between 1 and 31),
  importance smallint not null default 1 check(importance between 1 and 5),
  source_id uuid references sources(id),
  verified boolean not null default false
);

create table historical_event_translations (
  event_id uuid references historical_events(id) on delete cascade,
  locale text check(locale in ('pt','en')),
  title text not null,
  summary text not null,
  primary key(event_id,locale)
);

create table event_articles (
  event_id uuid references historical_events(id) on delete cascade,
  article_id uuid references articles(id) on delete cascade,
  primary key(event_id,article_id)
);

create table books (
  id uuid primary key default gen_random_uuid(),
  isbn text,
  author text not null,
  publication_year int,
  cover_url text,
  affiliate_url_pt text,
  affiliate_url_en text,
  active boolean not null default true
);

create table book_translations (
  book_id uuid references books(id) on delete cascade,
  locale text check(locale in ('pt','en')),
  title text not null,
  note text,
  primary key(book_id,locale)
);

create table editorial_jobs (
  id uuid primary key default gen_random_uuid(),
  job_type text not null,
  status text not null default 'queued',
  input jsonb not null default '{}'::jsonb,
  output jsonb,
  error text,
  created_at timestamptz not null default now(),
  finished_at timestamptz
);

create index historical_events_month_day_idx on historical_events(event_month,event_day) where verified=true;
create index articles_year_war_idx on articles(war,year,status);
create index articles_published_idx on articles(published_at desc) where status='published';
