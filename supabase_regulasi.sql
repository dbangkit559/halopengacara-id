-- Tabel untuk menyimpan Ringkasan Regulasi terbaru yang diperbarui otomatis oleh GitHub Actions.
-- Jalankan sekali di SQL Editor Supabase (https://supabase.com/dashboard).

create table if not exists public.regulasi_briefs (
  id text primary key,
  title text not null,
  number text not null unique,
  category text not null,
  status text not null default 'Masih Berlaku',
  enacted_date text,
  effective_date text,
  summary text not null,
  who_is_affected jsonb not null default '[]'::jsonb,
  key_points jsonb not null default '[]'::jsonb,
  official_source_url text,
  official_source_label text default 'JDIH / Sumber Resmi',
  created_at timestamptz not null default now()
);

alter table public.regulasi_briefs enable row level security;

drop policy if exists "Public can read regulasi_briefs" on public.regulasi_briefs;
create policy "Public can read regulasi_briefs"
  on public.regulasi_briefs
  for select
  using (true);

drop policy if exists "Service role can insert regulasi_briefs" on public.regulasi_briefs;
create policy "Service role can insert regulasi_briefs"
  on public.regulasi_briefs
  for insert
  with check (true);
