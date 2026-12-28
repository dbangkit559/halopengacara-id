-- =============================================================
-- Tabel glossary_terms untuk pembaruan otomatis Pustaka Istilah
-- Jalankan di Supabase SQL Editor (aman dijalankan berulang kali)
-- =============================================================

create table if not exists public.glossary_terms (
  id text primary key,
  term text not null unique,
  category text not null,
  definition text not null,
  example text,
  "legalBasis" text,
  created_at timestamp with time zone default timezone('utc'::text, now())
);

-- Nonaktifkan RLS agar kompatibel dengan anon/publishable key (aktifkan policy admin saat rilis RLS)
alter table public.glossary_terms disable row level security;

-- Aktifkan Realtime secara idempoten
do $$
begin
  if not exists (
    select 1
    from pg_publication_tables
    where pubname = 'supabase_realtime'
      and schemaname = 'public'
      and tablename = 'glossary_terms'
  ) then
    alter publication supabase_realtime add table public.glossary_terms;
  end if;
end $$;
