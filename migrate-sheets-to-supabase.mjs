/**
 * migrate-sheets-to-supabase.mjs
 * Skrip opsional 1x pakai untuk mengimpor data lama Google Sheets (hasil exportMigrationBundle) ke Supabase.
 *
 * Cara pakai:
 *   $env:SUPABASE_URL="https://xxxx.supabase.co"
 *   $env:SUPABASE_SERVICE_ROLE_KEY="eyJ..."
 *   node migrate-sheets-to-supabase.mjs migration-bundle.json
 */

import fs from 'node:fs';

const SUPABASE_URL = String(process.env.SUPABASE_URL || '').trim().replace(/\/+$/, '');
const SERVICE_KEY = String(process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim();
const bundlePath = process.argv[2] || 'migration-bundle.json';

if (!SUPABASE_URL || !SERVICE_KEY) {
  console.error('Set SUPABASE_URL dan SUPABASE_SERVICE_ROLE_KEY terlebih dahulu.');
  process.exit(1);
}
if (!fs.existsSync(bundlePath)) {
  console.error('File bundle tidak ditemukan:', bundlePath);
  process.exit(1);
}

const bundle = JSON.parse(fs.readFileSync(bundlePath, 'utf8'));

async function sbUpsert(table, rows, onConflict) {
  if (!rows || !rows.length) return;
  const authHeaders = { apikey: SERVICE_KEY };
  if (!SERVICE_KEY.startsWith('sb_secret_') && SERVICE_KEY.split('.').length === 3) {
    authHeaders.Authorization = `Bearer ${SERVICE_KEY}`;
  }
  const resp = await fetch(`${SUPABASE_URL}/rest/v1/${table}?on_conflict=${encodeURIComponent(onConflict)}`, {
    method: 'POST',
    headers: {
      ...authHeaders,
      'Content-Type': 'application/json',
      Prefer: 'resolution=merge-duplicates'
    },
    body: JSON.stringify(rows)
  });
  if (!resp.ok) {
    throw new Error(`${table} upsert gagal (${resp.status}): ${await resp.text()}`);
  }
}

function toIsoJakarta(str) {
  if (!str || !/^\d{4}-\d{2}-\d{2}/.test(str)) return new Date().toISOString();
  const clean = str.trim().replace(' ', 'T');
  return /([+-]\d{2}:\d{2}|Z)$/.test(clean) ? clean : `${clean}+07:00`;
}

// 1. Keamanan Admin
if (bundle.security) {
  const secRows = Object.entries(bundle.security)
    .filter(([, v]) => v !== undefined && v !== null && String(v) !== '')
    .map(([kunci, nilai]) => ({ kunci, nilai: String(nilai) }));
  await sbUpsert('keamanan_admin', secRows, 'kunci');
  console.log('Migrasi keamanan_admin:', secRows.length, 'kunci');
}

// 2. Pengaturan Sistem
if (bundle.settings) {
  const s = bundle.settings;
  await sbUpsert('pengaturan_sistem', [
    { kunci: 'NamaInstansi', nilai: s.namaInstansi || 'BAN PDM PROVINSI NUSA TENGGARA TIMUR' },
    { kunci: 'SubjudulInstansi', nilai: s.subjudulInstansi || '' },
    { kunci: 'LogoData', nilai: s.logoData || '' },
    { kunci: 'TemaAktif', nilai: s.temaAktif || 'ntt-sabana' },
    { kunci: 'GoogleClientId', nilai: s.googleClientId || '' }
  ], 'kunci');
  console.log('Migrasi pengaturan_sistem selesai');
}

// 3. Master Form
if (Array.isArray(bundle.forms) && bundle.forms.length) {
  const formRows = bundle.forms.map((f) => ({
    form_id: f.formId,
    judul: f.judul,
    kategori: f.kategori || 'Lainnya',
    deskripsi: f.deskripsi || '',
    status: f.status || 'Aktif',
    kolom: Array.isArray(f.kolom) ? f.kolom : [],
    batas_waktu: f.batasWaktu || '',
    dibuat_pada: toIsoJakarta(f.dibuatPada),
    dibuat_pada_str: f.dibuatPada || '',
    diperbarui_pada: toIsoJakarta(f.diperbaruiPada),
    diperbarui_pada_str: f.diperbaruiPada || ''
  }));
  await sbUpsert('master_form', formRows, 'form_id');
  console.log('Migrasi master_form:', formRows.length, 'formulir');
}

// 4. Respon Form
if (Array.isArray(bundle.responses) && bundle.responses.length) {
  const resRows = bundle.responses.map((r) => ({
    submisi_id: r.submisiId,
    form_id: r.formId,
    waktu_isi: toIsoJakarta(r.waktuIsi),
    waktu_isi_str: r.waktuIsi || '',
    answers: r.answers || {}
  }));
  await sbUpsert('respon_form', resRows, 'submisi_id');
  console.log('Migrasi respon_form:', resRows.length, 'respon');
}

// 5. Pengguna Sistem
if (Array.isArray(bundle.users) && bundle.users.length) {
  const userRows = bundle.users.map((u) => ({
    user_id: u.userId,
    username: u.username,
    nama_lengkap: u.namaLengkap || u.username,
    role: u.role || 'User',
    pin_salt: u.pinSalt || '',
    pin_hash: u.pinHash || '',
    status: u.status || 'Aktif',
    email_google: u.emailGoogle || '',
    dibuat_pada_str: u.dibuatPada || '',
    diperbarui_pada_str: u.diperbaruiPada || ''
  }));
  await sbUpsert('pengguna_sistem', userRows, 'user_id');
  console.log('Migrasi pengguna_sistem:', userRows.length, 'user');
}

// 6. Riwayat Aktivitas
if (Array.isArray(bundle.logs) && bundle.logs.length) {
  const logRows = bundle.logs.map((l) => ({
    log_id: l.logId,
    waktu: toIsoJakarta(l.waktuIsi),
    waktu_str: l.waktuIsi || '',
    aktor: l.aktor || '-',
    peran: l.peran || '-',
    aksi: l.aksi || '-',
    target: l.target || '-',
    detail: l.detail || ''
  }));
  await sbUpsert('riwayat_aktivitas', logRows, 'log_id');
  console.log('Migrasi riwayat_aktivitas:', logRows.length, 'log');
}

console.log('MIGRASI_SELESAI!');
