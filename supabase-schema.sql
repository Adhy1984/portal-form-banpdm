-- ============================================================================
-- Skema Database PostgreSQL (Supabase) — Portal Formulir Dinamis BAN PDM NTT
-- Jalankan file ini 1 kali di Supabase Dashboard -> SQL Editor -> Run.
-- Aman dijalankan ulang (Idempoten / IF NOT EXISTS).
-- ============================================================================

-- 1. Tabel Keamanan Admin Utama (terisolasi dari pembacaan publik)
CREATE TABLE IF NOT EXISTS public.keamanan_admin (
  kunci TEXT PRIMARY KEY,
  nilai TEXT NOT NULL DEFAULT '',
  diperbarui_pada TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Tabel Pengaturan Sistem & Tema NTT
CREATE TABLE IF NOT EXISTS public.pengaturan_sistem (
  kunci TEXT PRIMARY KEY,
  nilai TEXT NOT NULL DEFAULT '',
  diperbarui_pada TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Tabel Sesi Login Admin / User (Batas waktu maksimal 5 menit idle)
CREATE TABLE IF NOT EXISTS public.sesi_admin (
  token TEXT PRIMARY KEY,
  epoch TEXT NOT NULL DEFAULT '1',
  username TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'Admin',
  method TEXT NOT NULL DEFAULT 'pin',
  issued_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  last_active_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  expires_at TIMESTAMPTZ NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_sesi_admin_expires ON public.sesi_admin (expires_at);

-- 4. Tabel Rate Limiting Anti-Brute-Force Login
CREATE TABLE IF NOT EXISTS public.rate_limit_login (
  kunci TEXT PRIMARY KEY,
  fail_count INTEGER NOT NULL DEFAULT 0,
  locked_until TIMESTAMPTZ,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. Tabel Master Formulir Dinamis
CREATE TABLE IF NOT EXISTS public.master_form (
  form_id TEXT PRIMARY KEY,
  judul TEXT NOT NULL,
  kategori TEXT NOT NULL DEFAULT 'Lainnya',
  deskripsi TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'Aktif',
  kolom JSONB NOT NULL DEFAULT '[]'::jsonb,
  batas_waktu TEXT NOT NULL DEFAULT '',
  dibuat_pada TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  dibuat_pada_str TEXT NOT NULL DEFAULT '',
  diperbarui_pada TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  diperbarui_pada_str TEXT NOT NULL DEFAULT ''
);
CREATE INDEX IF NOT EXISTS idx_master_form_status ON public.master_form (status);

-- 6. Tabel Respon Formulir Peserta (Mendukung kolom dinamis via JSONB)
CREATE TABLE IF NOT EXISTS public.respon_form (
  submisi_id TEXT PRIMARY KEY,
  form_id TEXT NOT NULL REFERENCES public.master_form(form_id) ON DELETE CASCADE,
  waktu_isi TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  waktu_isi_str TEXT NOT NULL,
  answers JSONB NOT NULL DEFAULT '{}'::jsonb
);
CREATE INDEX IF NOT EXISTS idx_respon_form_lookup ON public.respon_form (form_id, waktu_isi DESC);

-- 7. Tabel Pengguna Sistem (User / Operator yang dibuat Admin)
CREATE TABLE IF NOT EXISTS public.pengguna_sistem (
  user_id TEXT PRIMARY KEY,
  username TEXT NOT NULL UNIQUE,
  nama_lengkap TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'User',
  pin_salt TEXT NOT NULL,
  pin_hash TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'Aktif',
  email_google TEXT NOT NULL DEFAULT '',
  dibuat_pada_str TEXT NOT NULL DEFAULT '',
  diperbarui_pada_str TEXT NOT NULL DEFAULT ''
);

-- 8. Tabel Riwayat Aktivitas (Audit Log Admin & User)
CREATE TABLE IF NOT EXISTS public.riwayat_aktivitas (
  log_id TEXT PRIMARY KEY,
  waktu TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  waktu_str TEXT NOT NULL,
  aktor TEXT NOT NULL,
  peran TEXT NOT NULL,
  aksi TEXT NOT NULL,
  target TEXT NOT NULL DEFAULT '-',
  detail TEXT NOT NULL DEFAULT ''
);
CREATE INDEX IF NOT EXISTS idx_riwayat_waktu ON public.riwayat_aktivitas (waktu DESC);

-- ============================================================================
-- KEAMANAN ROW LEVEL SECURITY (RLS):
-- Aktifkan RLS di semua tabel TANPA policy publik (anon) agar database hanya
-- dapat diakses oleh backend server Vercel (/api/rpc) via service_role key.
-- ============================================================================
ALTER TABLE public.keamanan_admin ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pengaturan_sistem ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.sesi_admin ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.rate_limit_login ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.master_form ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.respon_form ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pengguna_sistem ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.riwayat_aktivitas ENABLE ROW LEVEL SECURITY;

-- Berikan izin akses eksplisit hanya kepada role server (service_role),
-- sementara role publik (anon) tetap tidak memiliki akses tabel apa pun.
GRANT USAGE ON SCHEMA public TO service_role;
GRANT ALL ON TABLE
  public.keamanan_admin,
  public.pengaturan_sistem,
  public.sesi_admin,
  public.rate_limit_login,
  public.master_form,
  public.respon_form,
  public.pengguna_sistem,
  public.riwayat_aktivitas
TO service_role;
REVOKE ALL ON TABLE
  public.keamanan_admin,
  public.pengaturan_sistem,
  public.sesi_admin,
  public.rate_limit_login,
  public.master_form,
  public.respon_form,
  public.pengguna_sistem,
  public.riwayat_aktivitas
FROM anon, authenticated;

-- ============================================================================
-- SUPABASE STORAGE BUCKET UNTUK UPLOAD PDF (Maks. 1 MB) & GAMBAR/FOTO (Maks. 300 KB)
-- ============================================================================
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES
  ('form-pdfs', 'form-pdfs', true, 1048576, ARRAY['application/pdf']),
  ('form-images', 'form-images', true, 307200, ARRAY['image/jpeg', 'image/png', 'image/webp'])
ON CONFLICT (id) DO UPDATE
SET public = EXCLUDED.public,
    file_size_limit = EXCLUDED.file_size_limit,
    allowed_mime_types = EXCLUDED.allowed_mime_types;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'storage' AND tablename = 'objects' AND policyname = 'Public Read Form PDFs'
  ) THEN
    CREATE POLICY "Public Read Form PDFs"
      ON storage.objects FOR SELECT
      USING (bucket_id = 'form-pdfs');
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'storage' AND tablename = 'objects' AND policyname = 'Public Read Form Images'
  ) THEN
    CREATE POLICY "Public Read Form Images"
      ON storage.objects FOR SELECT
      USING (bucket_id = 'form-images');
  END IF;
END $$;

-- ============================================================================
-- DATA AWAL PENGATURAN DEFAULT (Hanya mengisi jika kunci belum ada)
-- ============================================================================
INSERT INTO public.pengaturan_sistem (kunci, nilai)
VALUES
  ('NamaInstansi', 'BAN PDM PROVINSI NUSA TENGGARA TIMUR'),
  ('SubjudulInstansi', 'Portal Formulir & Daftar Hadir Digital'),
  ('LogoData', ''),
  ('TemaAktif', 'ntt-sabana'),
  ('GoogleClientId', '')
ON CONFLICT (kunci) DO NOTHING;

INSERT INTO public.keamanan_admin (kunci, nilai)
VALUES ('ADMIN_SESSION_EPOCH', '1')
ON CONFLICT (kunci) DO NOTHING;
