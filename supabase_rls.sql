-- =============================================================
-- Halopengacara.id — RLS & role admin (jalankan di Supabase SQL Editor)
-- =============================================================

-- 1. Tabel role admin (user_id -> auth.users.id)
create table if not exists user_roles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  role text not null default 'ADMIN' check (role in ('ADMIN')),
  created_at timestamptz default now()
);

alter table user_roles enable row level security;

-- User hanya bisa membaca role miliknya sendiri
drop policy if exists "user_roles_select_self" on user_roles;
create policy "user_roles_select_self" on user_roles
  for select using (auth.uid() = user_id);

-- 2. Artikel: publik boleh baca PUBLISHED; hanya admin boleh menulis
alter table articles enable row level security;

drop policy if exists "articles_public_read" on articles;
create policy "articles_public_read" on articles
  for select using (status = 'PUBLISHED');

drop policy if exists "articles_admin_all" on articles;
create policy "articles_admin_all" on articles
  for all
  using (exists (select 1 from user_roles ur where ur.user_id = auth.uid() and ur.role = 'ADMIN'))
  with check (exists (select 1 from user_roles ur where ur.user_id = auth.uid() and ur.role = 'ADMIN'));

-- 3. Data advokat & pendaftaran: admin only (jangan terbuka ke publik)
alter table lawyers enable row level security;
alter table registrations enable row level security;
alter table clients enable row level security;
alter table bookings enable row level security;

drop policy if exists "lawyers_admin_all" on lawyers;
create policy "lawyers_admin_all" on lawyers
  for all
  using (exists (select 1 from user_roles ur where ur.user_id = auth.uid() and ur.role = 'ADMIN'))
  with check (exists (select 1 from user_roles ur where ur.user_id = auth.uid() and ur.role = 'ADMIN'));

drop policy if exists "registrations_admin_all" on registrations;
create policy "registrations_admin_all" on registrations
  for all
  using (exists (select 1 from user_roles ur where ur.user_id = auth.uid() and ur.role = 'ADMIN'))
  with check (exists (select 1 from user_roles ur where ur.user_id = auth.uid() and ur.role = 'ADMIN'));

drop policy if exists "clients_admin_all" on clients;
create policy "clients_admin_all" on clients
  for all
  using (exists (select 1 from user_roles ur where ur.user_id = auth.uid() and ur.role = 'ADMIN'))
  with check (exists (select 1 from user_roles ur where ur.user_id = auth.uid() and ur.role = 'ADMIN'));

-- 4. Cara membuat admin pertama (di luar SQL ini):
--    a. Supabase Dashboard -> Authentication -> Users -> Add user
--       (email admin + password, centang Auto Confirm)
--    b. Copy user id -> insert ke user_roles:
--       insert into user_roles (user_id, role) values ('<UUID_USER>', 'ADMIN');
