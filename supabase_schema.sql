
-- 1. Create Tables (Safe to run multiple times)

create table if not exists lawyers (
  id text primary key,
  role text default 'LAWYER',
  email text,
  name text,
  username text,
  password text,
  title text,
  specialization text[],
  location text,
  "experienceYears" numeric,
  rating numeric,
  "reviewCount" numeric,
  "hourlyRate" numeric,
  "imageUrl" text,
  about text,
  summary text,
  "isVerified" boolean default false,
  "isFeatured" boolean default false,
  education text[],
  languages text[],
  address text,
  reviews jsonb[], 
  created_at timestamp with time zone default timezone('utc'::text, now())
);

create table if not exists clients (
  id text primary key,
  role text default 'CLIENT',
  name text,
  email text,
  phone text,
  address text,
  password text,
  avatar text,
  status text default 'PENDING',
  created_at timestamp with time zone default timezone('utc'::text, now())
);

create table if not exists bookings (
  id text primary key,
  "lawyerId" text references lawyers(id),
  "clientId" text references clients(id),
  "clientName" text,
  "lawyerName" text,
  date text,
  time text,
  status text,
  type text,
  notes text,
  "meetingLink" text,
  created_at timestamp with time zone default timezone('utc'::text, now())
);

create table if not exists articles (
  id text primary key,
  slug text,
  title text,
  excerpt text,
  content text,
  summary text,
  category text,
  "authorId" text,
  "authorName" text,
  "authorImageUrl" text,
  author text,
  "authorRole" text,
  "publishedAt" text,
  date text,
  "readTime" text,
  "imageUrl" text,
  keywords text[],
  sources jsonb default '[]'::jsonb,
  "aiAssisted" boolean default false,
  "sourcesUnverified" boolean default false,
  likes numeric default 0,
  views numeric default 0,
  status text default 'PUBLISHED',
  created_at timestamp with time zone default timezone('utc'::text, now())
);

create unique index if not exists articles_slug_unique_idx
  on public.articles (slug)
  where slug is not null and slug <> '';

create table if not exists registrations (
  id text primary key,
  name text,
  email text,
  specialization text,
  status text default 'PENDING',
  "requestDate" text,
  metadata jsonb,
  created_at timestamp with time zone default timezone('utc'::text, now())
);

-- 2. DISABLE Row Level Security (Fixes "policy violation" error)
alter table lawyers disable row level security;
alter table clients disable row level security;
alter table bookings disable row level security;
alter table articles disable row level security;
alter table registrations disable row level security;

-- 3. Enable Realtime (idempoten & kompatibel dengan PostgreSQL/Supabase)
do $$
declare
  tbl text;
begin
  foreach tbl in array array['lawyers', 'clients', 'bookings', 'articles', 'registrations']
  loop
    if not exists (
      select 1
      from pg_publication_tables
      where pubname = 'supabase_realtime'
        and schemaname = 'public'
        and tablename = tbl
    ) then
      execute format('alter publication supabase_realtime add table public.%I', tbl);
    end if;
  end loop;
end $$;
