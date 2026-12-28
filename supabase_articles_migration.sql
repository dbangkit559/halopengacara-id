-- =============================================================
-- Migrasi kolom SEO & sumber resmi untuk tabel articles
-- Jalankan di Supabase SQL Editor (aman dijalankan berulang kali)
-- =============================================================

alter table public.articles
  add column if not exists slug text,
  add column if not exists summary text,
  add column if not exists "authorId" text,
  add column if not exists "authorName" text,
  add column if not exists "authorImageUrl" text,
  add column if not exists "publishedAt" text,
  add column if not exists keywords text[],
  add column if not exists sources jsonb default '[]'::jsonb,
  add column if not exists "aiAssisted" boolean default false,
  add column if not exists "sourcesUnverified" boolean default false;

create unique index if not exists articles_slug_unique_idx
  on public.articles (slug)
  where slug is not null and slug <> '';
