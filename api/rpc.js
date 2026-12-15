'use strict';

/**
 * api/rpc.js — Backend Serverless Vercel + Supabase PostgreSQL & Storage
 * Portal Formulir Dinamis BAN PDM Provinsi Nusa Tenggara Timur
 */

const crypto = require('crypto');

const TIMEZONE = 'Asia/Jakarta';
const SESSION_TTL_SEC = 300; // Maksimal 5 menit idle tanpa aktivitas
const PDF_BUCKET = 'form-pdfs';
const IMAGE_BUCKET = 'form-images';
const MAX_PDF_BYTES = 1 * 1024 * 1024;    // Maksimal 1 MB
const MAX_IMAGE_BYTES = 300 * 1024;       // Maksimal 300 KB
const ALLOWED_THEMES = ['ntt-sabana', 'ntt-komodo', 'ntt-kelimutu', 'ntt-malam-waerebo', 'ntt-tenun-laut'];

/* ============================================================================
 * SUPABASE REST & STORAGE CLIENT HELPERS (ZERO DEPENDENCIES)
 * ============================================================================ */

function getSupabaseConfig() {
  const url = String(process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL || '').trim().replace(/\/+$/, '');
  const key = String(process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SECRET_KEY || '').trim();
  if (!url || !key) {
    throw new Error('Database Supabase belum dikonfigurasi. Tambahkan SUPABASE_URL dan SUPABASE_SERVICE_ROLE_KEY di Environment Variables Vercel.');
  }
  return { url, key };
}

function buildSupabaseAuthHeaders(key) {
  const cleanKey = String(key || '').trim();
  const headers = { apikey: cleanKey };
  // Kunci JWT lama (eyJ...) wajib Authorization: Bearer; kunci baru (sb_secret_...) cukup di header apikey.
  if (!cleanKey.startsWith('sb_secret_') && cleanKey.split('.').length === 3) {
    headers.Authorization = 'Bearer ' + cleanKey;
  }
  return headers;
}

async function sbRest(pathAndQuery, options = {}) {
  const cfg = getSupabaseConfig();
  const method = options.method || 'GET';
  const headers = Object.assign(
    buildSupabaseAuthHeaders(cfg.key),
    { 'Content-Type': 'application/json' },
    options.headers || {}
  );

  const resp = await fetch(cfg.url + '/rest/v1/' + pathAndQuery, {
    method,
    headers,
    body: options.body !== undefined ? JSON.stringify(options.body) : undefined
  });

  const text = await resp.text();
  let data = null;
  if (text) {
    try {
      data = JSON.parse(text);
    } catch (e) {
      data = text;
    }
  }

  if (!resp.ok) {
    const errMsg = (data && data.message) ? data.message : ('Supabase REST error HTTP ' + resp.status);
    const err = new Error(errMsg);
    err.status = resp.status;
    err.code = data && data.code ? data.code : '';
    throw err;
  }
  return data;
}

async function sbSelect(table, queryStr) {
  return sbRest(table + (queryStr ? '?' + queryStr : ''), { method: 'GET' });
}

async function sbSelectAll(table, queryStr) {
  const all = [];
  let offset = 0;
  const pageSize = 1000;
  while (true) {
    const sep = queryStr ? '&' : '';
    const batch = await sbSelect(table, (queryStr || '') + sep + 'limit=' + pageSize + '&offset=' + offset);
    if (!Array.isArray(batch) || !batch.length) break;
    all.push(...batch);
    if (batch.length < pageSize) break;
    offset += pageSize;
  }
  return all;
}

async function sbUpsert(table, rows, onConflict) {
  const query = onConflict ? ('?on_conflict=' + encodeURIComponent(onConflict)) : '';
  return sbRest(table + query, {
    method: 'POST',
    headers: { Prefer: 'resolution=merge-duplicates,return=representation' },
    body: rows
  });
}

async function sbInsert(table, rows) {
  return sbRest(table, {
    method: 'POST',
    headers: { Prefer: 'return=representation' },
    body: rows
  });
}

async function sbUpdate(table, filterQuery, patchObj) {
  return sbRest(table + '?' + filterQuery, {
    method: 'PATCH',
    headers: { Prefer: 'return=representation' },
    body: patchObj
  });
}

async function sbDelete(table, filterQuery) {
  return sbRest(table + '?' + filterQuery, { method: 'DELETE' });
}

async function createSignedStorageUploadUrl(bucket, objectPath) {
  const cfg = getSupabaseConfig();
  const encodedPath = objectPath.split('/').map(encodeURIComponent).join('/');
  const resp = await fetch(
    cfg.url + '/storage/v1/object/upload/sign/' + bucket + '/' + encodedPath,
    {
      method: 'POST',
      headers: Object.assign(buildSupabaseAuthHeaders(cfg.key), { 'Content-Type': 'application/json' }),
      body: JSON.stringify({})
    }
  );
  const data = await resp.json().catch(() => null);
  if (!resp.ok || !data || !data.url) {
    throw new Error((data && data.message) ? data.message : 'Gagal membuat tautan unggah file ke Supabase Storage.');
  }
  const rel = String(data.url);
  const signedUploadUrl = rel.startsWith('http')
    ? rel
    : (rel.startsWith('/storage/v1') ? (cfg.url + rel) : (cfg.url + '/storage/v1' + (rel.startsWith('/') ? '' : '/') + rel));
  const publicFileUrl = cfg.url + '/storage/v1/object/public/' + bucket + '/' + encodedPath;
  return { signedUploadUrl, publicFileUrl, objectPath };
}

async function uploadBufferToStorage(bucket, objectPath, base64Data, contentType) {
  const cfg = getSupabaseConfig();
  const encodedPath = objectPath.split('/').map(encodeURIComponent).join('/');
  const buffer = Buffer.from(base64Data, 'base64');
  const resp = await fetch(
    cfg.url + '/storage/v1/object/' + bucket + '/' + encodedPath,
    {
      method: 'POST',
      headers: Object.assign(buildSupabaseAuthHeaders(cfg.key), {
        'Content-Type': contentType || 'application/octet-stream',
        'x-upsert': 'true'
      }),
      body: buffer
    }
  );
  if (!resp.ok) {
    const errText = await resp.text().catch(() => '');
    throw new Error('Gagal mengunggah file ke Supabase Storage: ' + (errText || resp.status));
  }
  return cfg.url + '/storage/v1/object/public/' + bucket + '/' + encodedPath;
}

async function deleteStorageFolder(bucket, folderPrefix) {
  try {
    const cfg = getSupabaseConfig();
    const listResp = await fetch(cfg.url + '/storage/v1/object/list/' + bucket, {
      method: 'POST',
      headers: Object.assign(buildSupabaseAuthHeaders(cfg.key), { 'Content-Type': 'application/json' }),
      body: JSON.stringify({ prefix: folderPrefix + '/', limit: 1000, offset: 0 })
    });
    if (!listResp.ok) return;
    const files = await listResp.json().catch(() => []);
    if (!Array.isArray(files) || !files.length) return;
    const paths = files.filter((f) => f && f.name).map((f) => folderPrefix + '/' + f.name);
    if (!paths.length) return;
    await fetch(cfg.url + '/storage/v1/object/' + bucket, {
      method: 'DELETE',
      headers: Object.assign(buildSupabaseAuthHeaders(cfg.key), { 'Content-Type': 'application/json' }),
      body: JSON.stringify({ prefixes: paths })
    });
  } catch (err) {
    console.error('deleteStorageFolder error:', err && err.message ? err.message : err);
  }
}

/* ============================================================================
 * GENERAL UTILITIES, SANITIZE, HASHING & TIMEZONE
 * ============================================================================ */

function formatJakartaTime(dateObj) {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: TIMEZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false
  }).formatToParts(dateObj || new Date());
  const map = {};
  for (const p of parts) map[p.type] = p.value;
  const hh = map.hour === '24' ? '00' : map.hour;
  return `${map.year}-${map.month}-${map.day} ${hh}:${map.minute}:${map.second}`;
}

function getJakartaCompactDate(dateObj, includeDay) {
  const s = formatJakartaTime(dateObj || new Date());
  const ym = s.slice(0, 7).replace('-', '');
  return includeDay ? (ym + s.slice(8, 10)) : ym;
}

function sanitizePlainText(val, maxLen) {
  const s = String(val == null ? '' : val).replace(/[\r\n\t]+/g, ' ').trim();
  return (maxLen && s.length > maxLen) ? s.slice(0, maxLen) : s;
}

function normalizeFieldType(tipe) {
  const allowed = ['text', 'textarea', 'number', 'date', 'email', 'tel', 'select', 'radio', 'checkbox', 'signature', 'pdf', 'image'];
  const t = String(tipe || 'text').toLowerCase().trim();
  return allowed.includes(t) ? t : 'text';
}

function normalizeThemeId(rawTheme) {
  const t = String(rawTheme || '').trim().toLowerCase();
  return ALLOWED_THEMES.includes(t) ? t : 'ntt-sabana';
}

function sanitizeCellValue(rawVal, tipe) {
  if (Array.isArray(rawVal)) rawVal = rawVal.join(', ');
  const s = String(rawVal == null ? '' : rawVal).trim();
  if (!s) return '';
  if (tipe === 'signature') return s;
  if (tipe === 'number') return Number(s);
  const firstCh = s.charAt(0);
  if (firstCh === '=' || firstCh === '+' || firstCh === '-' || firstCh === '@') {
    return "'" + s;
  }
  return s;
}

function computeSha256Hex(inputStr) {
  return crypto.createHash('sha256').update(String(inputStr), 'utf8').digest('hex');
}

function verifySaltedHash(salt, plainPin, expectedHash) {
  if (!salt || !expectedHash || !plainPin) return false;
  return computeSha256Hex(String(salt) + ':' + String(plainPin)) === String(expectedHash);
}

function isFormDeadlinePassed(batasWaktuStr) {
  if (!batasWaktuStr) return false;
  const ms = new Date(String(batasWaktuStr).trim()).getTime();
  if (Number.isNaN(ms)) return false;
  return Date.now() >= ms;
}

async function generateNextSequentialId(table, idCol, prefix) {
  const rows = await sbSelect(
    table,
    'select=' + encodeURIComponent(idCol) + '&' + encodeURIComponent(idCol) + '=like.' + encodeURIComponent(prefix + '*')
  );
  let maxSeq = 0;
  for (const r of (rows || [])) {
    const val = String(r[idCol] || '').trim();
    if (val.startsWith(prefix)) {
      const n = parseInt(val.slice(prefix.length), 10);
      if (!Number.isNaN(n) && n > maxSeq) maxSeq = n;
    }
  }
  const nextNum = maxSeq + 1;
  const padded = nextNum > 999 ? String(nextNum) : ('000' + nextNum).slice(-3);
  return prefix + padded;
}

function getClientIp(req) {
  const xf = req && req.headers ? String(req.headers['x-forwarded-for'] || '') : '';
  const firstIp = xf.split(',')[0].trim();
  return firstIp || 'global';
}

/* ============================================================================
 * SETTINGS, ADMIN SECRETS, RATE LIMIT & SESSION TOKEN (POSTGRES)
 * ============================================================================ */

async function readSecurityMap() {
  const rows = await sbSelect('keamanan_admin', 'select=kunci,nilai');
  const map = {};
  for (const r of (rows || [])) map[r.kunci] = r.nilai;
  return map;
}

async function upsertSecurityKey(kunci, nilai) {
  await sbUpsert('keamanan_admin', [{
    kunci,
    nilai: String(nilai == null ? '' : nilai),
    diperbarui_pada: new Date().toISOString()
  }], 'kunci');
}

async function readSystemSettings() {
  const rows = await sbSelect('pengaturan_sistem', 'select=kunci,nilai');
  const result = {
    namaInstansi: 'BAN PDM PROVINSI NUSA TENGGARA TIMUR',
    subjudulInstansi: 'Portal Formulir & Daftar Hadir Digital',
    logoData: '',
    temaAktif: 'ntt-sabana',
    googleClientId: ''
  };
  for (const r of (rows || [])) {
    if (r.kunci === 'NamaInstansi' && r.nilai) result.namaInstansi = r.nilai;
    if (r.kunci === 'SubjudulInstansi') result.subjudulInstansi = r.nilai;
    if (r.kunci === 'LogoData') result.logoData = r.nilai;
    if (r.kunci === 'TemaAktif' && r.nilai) result.temaAktif = normalizeThemeId(r.nilai);
    if (r.kunci === 'GoogleClientId') result.googleClientId = String(r.nilai || '').trim();
  }
  if (!result.googleClientId && process.env.GOOGLE_CLIENT_ID) {
    result.googleClientId = String(process.env.GOOGLE_CLIENT_ID).trim();
  }
  return result;
}

async function getAdminSessionEpoch(secMap) {
  const m = secMap || await readSecurityMap();
  return String(m.ADMIN_SESSION_EPOCH || '1');
}

async function bumpAdminSessionEpoch() {
  const current = parseInt(await getAdminSessionEpoch(), 10) || 1;
  const next = String(current + 1);
  await upsertSecurityKey('ADMIN_SESSION_EPOCH', next);
  return next;
}

function getAllowedGoogleEmailsList(secMap) {
  const raw = String((secMap && secMap.ADMIN_GOOGLE_EMAILS) || process.env.ADMIN_GOOGLE_EMAILS || '');
  const parts = raw.split(/[,\n;]+/);
  const list = [];
  for (const p of parts) {
    const em = String(p || '').trim().toLowerCase();
    if (em && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em) && !list.includes(em)) {
      list.push(em);
    }
  }
  return list;
}

async function saveAdminGoogleEmails(rawInput) {
  const parts = String(rawInput || '').split(/[,\n;]+/);
  const clean = [];
  for (const p of parts) {
    const em = String(p || '').trim().toLowerCase();
    if (!em) continue;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) {
      throw new Error('Format email Google Admin tidak valid: ' + em);
    }
    if (!clean.includes(em)) clean.push(em);
  }
  await upsertSecurityKey('ADMIN_GOOGLE_EMAILS', clean.join(','));
}

async function assertLoginNotRateLimited(ipKey) {
  const key = 'ip:' + ipKey;
  const rows = await sbSelect('rate_limit_login', 'select=fail_count,locked_until&kunci=eq.' + encodeURIComponent(key));
  if (rows && rows.length && rows[0].locked_until) {
    const lockMs = new Date(rows[0].locked_until).getTime();
    if (Date.now() < lockMs) {
      throw new Error('Terlalu banyak percobaan login gagal. Silakan tunggu 5 menit sebelum mencoba lagi.');
    }
  }
}

async function recordFailedLoginAttempt(ipKey) {
  const key = 'ip:' + ipKey;
  const rows = await sbSelect('rate_limit_login', 'select=fail_count&kunci=eq.' + encodeURIComponent(key));
  const nextCount = ((rows && rows.length) ? Number(rows[0].fail_count || 0) : 0) + 1;
  const nowIso = new Date().toISOString();
  if (nextCount >= 5) {
    const lockUntil = new Date(Date.now() + SESSION_TTL_SEC * 1000).toISOString();
    await sbUpsert('rate_limit_login', [{ kunci: key, fail_count: 0, locked_until: lockUntil, updated_at: nowIso }], 'kunci');
  } else {
    await sbUpsert('rate_limit_login', [{ kunci: key, fail_count: nextCount, locked_until: null, updated_at: nowIso }], 'kunci');
  }
}

async function clearFailedLoginAttempts(ipKey) {
  const key = 'ip:' + ipKey;
  await sbDelete('rate_limit_login', 'kunci=eq.' + encodeURIComponent(key)).catch(() => {});
}

async function createAdminSessionToken(authMethod, actorLabel, role) {
  const token = crypto.randomUUID();
  const epoch = await getAdminSessionEpoch();
  const nowMs = Date.now();
  const expiresAtIso = new Date(nowMs + SESSION_TTL_SEC * 1000).toISOString();
  const nowIso = new Date(nowMs).toISOString();
  const cleanRole = (role === 'User') ? 'User' : 'Admin';

  // Bersihkan sesi kedaluwarsa secara berkala (non-blocking)
  sbDelete('sesi_admin', 'expires_at=lt.' + encodeURIComponent(nowIso)).catch(() => {});

  await sbInsert('sesi_admin', [{
    token,
    epoch,
    username: String(actorLabel || ''),
    role: cleanRole,
    method: String(authMethod || 'pin'),
    issued_at: nowIso,
    last_active_at: nowIso,
    expires_at: expiresAtIso
  }]);

  return {
    token,
    expiresAt: nowMs + SESSION_TTL_SEC * 1000,
    ttlSec: SESSION_TTL_SEC
  };
}

async function getValidAdminSession(token, refreshMode) {
  if (!token) return null;
  const rows = await sbSelect('sesi_admin', 'select=*&token=eq.' + encodeURIComponent(String(token)));
  if (!rows || !rows.length) return null;
  const sess = rows[0];
  const currentEpoch = await getAdminSessionEpoch();
  if (String(sess.epoch || '') !== currentEpoch) return null;

  const nowMs = Date.now();
  const expMs = new Date(sess.expires_at).getTime();
  if (nowMs > expMs) {
    await sbDelete('sesi_admin', 'token=eq.' + encodeURIComponent(sess.token)).catch(() => {});
    return null;
  }

  let outExpMs = expMs;
  if (refreshMode) {
    const lastActMs = new Date(sess.last_active_at).getTime();
    if (refreshMode === 'force' || (nowMs - lastActMs) >= 20000) {
      outExpMs = nowMs + SESSION_TTL_SEC * 1000;
      await sbUpdate('sesi_admin', 'token=eq.' + encodeURIComponent(sess.token), {
        last_active_at: new Date(nowMs).toISOString(),
        expires_at: new Date(outExpMs).toISOString()
      });
    }
  }

  return {
    token: sess.token,
    user: sess.username,
    role: sess.role || 'Admin',
    method: sess.method || 'pin',
    expiresAt: outExpMs
  };
}

async function requireAdminToken(token, forceRefresh, requiredRole) {
  const sess = await getValidAdminSession(token, forceRefresh ? 'force' : true);
  if (!sess) {
    throw new Error('Sesi Admin telah berakhir (batas 5 menit). Silakan login kembali.');
  }
  if (requiredRole === 'Admin' && (sess.role || 'Admin') !== 'Admin') {
    throw new Error('Akses ditolak. Menu atau fitur ini hanya dapat diakses oleh Admin.');
  }
  return sess;
}

async function appendActivityLog(aktor, peran, aksi, target, detail) {
  try {
    const now = new Date();
    const waktuStr = formatJakartaTime(now);
    const dateKey = getJakartaCompactDate(now, true);
    const logId = await generateNextSequentialId('riwayat_aktivitas', 'log_id', 'LOG-' + dateKey + '-');
    await sbInsert('riwayat_aktivitas', [{
      log_id: logId,
      waktu: now.toISOString(),
      waktu_str: waktuStr,
      aktor: sanitizePlainText(aktor || '-', 80),
      peran: sanitizePlainText(peran || '-', 30),
      aksi: sanitizePlainText(aksi || '-', 80),
      target: sanitizePlainText(target || '-', 100),
      detail: sanitizePlainText(detail || '', 260)
    }]);
  } catch (err) {
    console.error('appendActivityLog error:', err && err.message ? err.message : err);
  }
}

/* ============================================================================
 * FORM & RESPONSE HELPERS
 * ============================================================================ */

function mapFormRow(r) {
  return {
    formId: r.form_id,
    judul: r.judul,
    kategori: r.kategori || 'Lainnya',
    deskripsi: r.deskripsi || '',
    status: r.status || 'Aktif',
    namaSheetRespon: 'SupabaseDB',
    kolom: Array.isArray(r.kolom) ? r.kolom : [],
    dibuatPada: r.dibuat_pada_str || '',
    diperbaruiPada: r.diperbarui_pada_str || '',
    batasWaktu: r.batas_waktu || ''
  };
}

function toPublicFormView(form) {
  if (!form) return null;
  return {
    formId: form.formId,
    judul: form.judul,
    kategori: form.kategori,
    deskripsi: form.deskripsi,
    status: form.status,
    kolom: form.kolom,
    dibuatPada: form.dibuatPada,
    diperbaruiPada: form.diperbaruiPada,
    batasWaktu: form.batasWaktu
  };
}

async function autoCloseExpiredForms() {
  const activeRows = await sbSelect('master_form', 'select=form_id,batas_waktu&status=eq.Aktif');
  const nowStr = formatJakartaTime(new Date());
  const nowIso = new Date().toISOString();
  for (const r of (activeRows || [])) {
    if (r.batas_waktu && isFormDeadlinePassed(r.batas_waktu)) {
      await sbUpdate('master_form', 'form_id=eq.' + encodeURIComponent(r.form_id), {
        status: 'Nonaktif',
        diperbarui_pada: nowIso,
        diperbarui_pada_str: nowStr
      }).catch(() => {});
    }
  }
}

async function ensureDefaultSampleFormsIfEmpty() {
  const existing = await sbSelect('master_form', 'select=form_id&limit=1');
  if (existing && existing.length > 0) return;

  const now = new Date();
  const nowStr = formatJakartaTime(now);
  const ym = getJakartaCompactDate(now, false);
  const id1 = 'FRM-' + ym + '-001';
  const id2 = 'FRM-' + ym + '-002';

  await sbInsert('master_form', [
    {
      form_id: id1,
      judul: 'Form Biodata Peserta BAN PDM',
      kategori: 'Biodata',
      deskripsi: 'Silakan lengkapi biodata diri Anda secara benar untuk keperluan pendataan resmi BAN PDM.',
      status: 'Aktif',
      kolom: [
        { id: 'fld1', colIndex: 2, label: 'Nama Lengkap & Gelar', tipe: 'text', wajib: true, opsi: [], placeholder: 'Contoh: Dr. Siti Aminah, M.Pd.' },
        { id: 'fld2', colIndex: 3, label: 'NIP / NIK', tipe: 'text', wajib: true, opsi: [], placeholder: 'Masukkan nomor identitas' },
        { id: 'fld3', colIndex: 4, label: 'Asal Lembaga / Sekolah / Instansi', tipe: 'text', wajib: true, opsi: [], placeholder: 'Nama sekolah atau instansi' },
        { id: 'fld4', colIndex: 5, label: 'Jabatan / Unsur', tipe: 'select', wajib: true, opsi: ['Asesor BAN PDM', 'Kepala Sekolah / Madrasah', 'Operator / Guru', 'Pengawas / Dinas Pendidikan', 'Lainnya'], placeholder: '' },
        { id: 'fld5', colIndex: 6, label: 'Nomor WhatsApp Aktif', tipe: 'tel', wajib: true, opsi: [], placeholder: '08xxxxxxxxxx' },
        { id: 'fld6', colIndex: 7, label: 'Email Aktif', tipe: 'email', wajib: false, opsi: [], placeholder: 'nama@email.com' }
      ],
      batas_waktu: '',
      dibuat_pada: now.toISOString(),
      dibuat_pada_str: nowStr,
      diperbarui_pada: now.toISOString(),
      diperbarui_pada_str: nowStr
    },
    {
      form_id: id2,
      judul: 'Daftar Hadir Kegiatan BAN PDM',
      kategori: 'Daftar Hadir',
      deskripsi: 'Mohon isi daftar hadir dan bubuhkan tanda tangan digital pada kolom yang tersedia.',
      status: 'Aktif',
      kolom: [
        { id: 'fld1', colIndex: 2, label: 'Nama Lengkap', tipe: 'text', wajib: true, opsi: [], placeholder: 'Sesuai daftar undangan' },
        { id: 'fld2', colIndex: 3, label: 'Unit Kerja / Instansi', tipe: 'text', wajib: true, opsi: [], placeholder: 'Nama instansi / sekolah' },
        { id: 'fld3', colIndex: 4, label: 'Kabupaten / Kota', tipe: 'text', wajib: true, opsi: [], placeholder: 'Contoh: Kota Kupang' },
        { id: 'fld4', colIndex: 5, label: 'Nomor HP / WhatsApp', tipe: 'tel', wajib: true, opsi: [], placeholder: '08xxxxxxxxxx' },
        { id: 'fld5', colIndex: 6, label: 'Keterangan Kehadiran', tipe: 'radio', wajib: true, opsi: ['Hadir Luring (Tatap Muka)', 'Hadir Daring (Online)'], placeholder: '' },
        { id: 'fld6', colIndex: 7, label: 'Tanda Tangan Digital', tipe: 'signature', wajib: true, opsi: [], placeholder: '' }
      ],
      batas_waktu: '',
      dibuat_pada: now.toISOString(),
      dibuat_pada_str: nowStr,
      diperbarui_pada: now.toISOString(),
      diperbarui_pada_str: nowStr
    }
  ]).catch(() => {});
}

function validateFieldValue(col, rawVal) {
  if (col.tipe === 'pdf' || col.tipe === 'image') {
    const isImg = (col.tipe === 'image');
    const hasUrl = Boolean(rawVal && typeof rawVal === 'object' && rawVal.url && String(rawVal.url).startsWith('https://'));
    const hasDataUrl = Boolean(rawVal && typeof rawVal === 'object' && rawVal.dataUrl);
    if (col.wajib && !hasUrl && !hasDataUrl) {
      throw new Error((isImg ? 'Foto/Gambar' : 'File PDF') + ' pada kolom "' + col.label + '" wajib diunggah.');
    }
    if (!hasUrl && !hasDataUrl) return;
    if (hasDataUrl) {
      const dataUrl = String(rawVal.dataUrl || '');
      const validPrefix = isImg
        ? /^data:image\/(jpeg|jpg|png|webp);base64,/i.test(dataUrl)
        : dataUrl.startsWith('data:application/pdf;base64,');
      if (!validPrefix) {
        throw new Error(
          isImg
            ? 'File pada "' + col.label + '" harus berformat gambar JPG, PNG, atau WEBP.'
            : 'File pada "' + col.label + '" harus berformat PDF (.pdf).'
        );
      }
      const b64Part = dataUrl.slice(dataUrl.indexOf('base64,') + 7);
      const byteLen = Buffer.byteLength(b64Part, 'base64');
      const maxBytes = isImg ? MAX_IMAGE_BYTES : MAX_PDF_BYTES;
      if (byteLen > maxBytes) {
        throw new Error(
          isImg
            ? 'Ukuran gambar pada "' + col.label + '" melebihi batas maksimal 300 KB.'
            : 'Ukuran file PDF pada "' + col.label + '" melebihi batas maksimal 1 MB.'
        );
      }
    }
    return;
  }

  const strVal = Array.isArray(rawVal) ? rawVal.join(', ').trim() : String(rawVal == null ? '' : rawVal).trim();
  if (col.wajib && !strVal) {
    throw new Error('Kolom "' + col.label + '" wajib diisi.');
  }
  if (!strVal) return;

  if (col.tipe === 'email') {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(strVal)) {
      throw new Error('Format email pada "' + col.label + '" tidak valid.');
    }
  } else if (col.tipe === 'number') {
    if (Number.isNaN(Number(strVal))) {
      throw new Error('Kolom "' + col.label + '" harus berupa angka.');
    }
  } else if (col.tipe === 'signature') {
    if (!strVal.startsWith('data:image/png;base64,')) {
      throw new Error('Format tanda tangan pada "' + col.label + '" tidak valid.');
    }
    if (strVal.length > 48000) {
      throw new Error('Ukuran tanda tangan terlalu besar, silakan ulangi goresan.');
    }
  } else if (strVal.length > 5000) {
    throw new Error('Isian pada "' + col.label + '" terlalu panjang (maks. 5000 karakter).');
  }
}

function buildLast7DaysSeries() {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  const result = [];
  const nowMs = Date.now();
  for (let offset = 6; offset >= 0; offset--) {
    const dt = new Date(nowMs - offset * 86400000);
    const jkt = formatJakartaTime(dt);
    const iso = jkt.slice(0, 10);
    const dayNum = jkt.slice(8, 10);
    const monthIdx = parseInt(jkt.slice(5, 7), 10) - 1;
    result.push({
      date: iso,
      label: dayNum + ' ' + (months[monthIdx] || ''),
      count: 0
    });
  }
  return result;
}

function mapUserPublic(u) {
  return {
    userId: u.user_id,
    username: u.username,
    namaLengkap: u.nama_lengkap,
    role: u.role || 'User',
    status: u.status || 'Aktif',
    emailGoogle: u.email_google || '',
    dibuatPada: u.dibuat_pada_str || '',
    diperbaruiPada: u.diperbarui_pada_str || ''
  };
}

/* ============================================================================
 * API ACTION HANDLERS
 * ============================================================================ */

async function getPublicBootstrap(requestedFormId) {
  await ensureDefaultSampleFormsIfEmpty();
  await autoCloseExpiredForms();

  const [settings, formRows, secMap] = await Promise.all([
    readSystemSettings(),
    sbSelect('master_form', 'select=*&order=dibuat_pada.asc'),
    readSecurityMap()
  ]);

  const reqId = requestedFormId ? String(requestedFormId).trim() : '';
  const activeForms = [];
  let selectedForm = null;

  for (const r of (formRows || [])) {
    const form = mapFormRow(r);
    if (form.status === 'Aktif') activeForms.push(toPublicFormView(form));
    if (reqId && form.formId === reqId) {
      selectedForm = (form.status === 'Aktif')
        ? toPublicFormView(form)
        : { formId: form.formId, judul: form.judul, status: form.status };
    }
  }

  return {
    success: true,
    settings,
    activeForms,
    selectedForm,
    requestedFormId: reqId,
    serverNowMs: Date.now(),
    webAppUrl: '',
    isPinConfigured: Boolean(secMap.ADMIN_PIN_HASH && secMap.ADMIN_PIN_SALT),
    isUsernameConfigured: Boolean(secMap.ADMIN_USERNAME)
  };
}

async function createMediaUploadUrl(payload, mediaKind) {
  const isImg = (mediaKind === 'image');
  if (!payload || typeof payload !== 'object') {
    throw new Error('Permintaan unggah file tidak valid.');
  }
  const formId = String(payload.formId || '').trim();
  const fileSize = Number(payload.fileSize || 0);
  const maxBytes = isImg ? MAX_IMAGE_BYTES : MAX_PDF_BYTES;
  const maxLabel = isImg ? '300 KB' : '1 MB';
  if (!formId) throw new Error('ID formulir wajib disertakan.');
  if (fileSize <= 0 || fileSize > maxBytes) {
    throw new Error('Ukuran file ' + (isImg ? 'gambar' : 'PDF') + ' melebihi batas maksimal ' + maxLabel + '.');
  }

  const formRows = await sbSelect('master_form', 'select=form_id,status,batas_waktu&form_id=eq.' + encodeURIComponent(formId));
  if (!formRows || !formRows.length) throw new Error('Formulir tidak ditemukan.');
  const form = formRows[0];
  if (isFormDeadlinePassed(form.batas_waktu)) {
    await autoCloseExpiredForms();
    throw new Error('Waktu pengisian formulir ini telah habis dan formulir otomatis ditutup.');
  }
  if (form.status !== 'Aktif') {
    throw new Error('Formulir ini sedang ditutup atau tidak aktif.');
  }

  const fallbackName = isImg ? 'foto.jpg' : 'dokumen.pdf';
  const rawName = sanitizePlainText(payload.fileName || fallbackName, 80).replace(/[^A-Za-z0-9._-]/g, '_');
  let finalName = rawName;
  if (isImg) {
    if (!/\.(jpe?g|png|webp)$/i.test(finalName)) finalName += '.jpg';
  } else if (!finalName.toLowerCase().endsWith('.pdf')) {
    finalName += '.pdf';
  }

  const bucket = isImg ? IMAGE_BUCKET : PDF_BUCKET;
  const objectPath = formId.replace(/[^A-Za-z0-9-]/g, '') + '/' + crypto.randomUUID() + '-' + finalName;
  const signed = await createSignedStorageUploadUrl(bucket, objectPath);

  return {
    success: true,
    signedUploadUrl: signed.signedUploadUrl,
    publicFileUrl: signed.publicFileUrl,
    fileName: finalName
  };
}

async function createPdfUploadUrl(payload) {
  return createMediaUploadUrl(payload, 'pdf');
}

async function createImageUploadUrl(payload) {
  return createMediaUploadUrl(payload, 'image');
}

async function submitFormResponse(payload) {
  if (!payload || typeof payload !== 'object') {
    throw new Error('Data pengiriman tidak valid.');
  }
  const formId = String(payload.formId || '').trim();
  const answers = payload.answers || {};
  if (!formId) throw new Error('ID formulir wajib disertakan.');

  const formRows = await sbSelect('master_form', 'select=*&form_id=eq.' + encodeURIComponent(formId));
  if (!formRows || !formRows.length) throw new Error('Formulir tidak ditemukan.');
  const form = mapFormRow(formRows[0]);

  if (isFormDeadlinePassed(form.batasWaktu)) {
    if (form.status === 'Aktif') await autoCloseExpiredForms();
    throw new Error('Waktu pengisian formulir ini telah habis dan formulir otomatis ditutup.');
  }
  if (form.status !== 'Aktif') {
    throw new Error('Formulir ini sedang ditutup atau tidak aktif.');
  }

  for (const col of form.kolom) {
    const rawVal = Object.prototype.hasOwnProperty.call(answers, col.id) ? answers[col.id] : '';
    validateFieldValue(col, rawVal);
  }

  const now = new Date();
  const nowStr = formatJakartaTime(now);
  const dateKey = getJakartaCompactDate(now, true);
  let submisiId = await generateNextSequentialId('respon_form', 'submisi_id', 'SUB-' + dateKey + '-');

  const storedAnswers = {};
  for (const field of form.kolom) {
    const inputVal = Object.prototype.hasOwnProperty.call(answers, field.id) ? answers[field.id] : '';
    if (field.tipe === 'pdf' || field.tipe === 'image') {
      const isImg = (field.tipe === 'image');
      const targetBucket = isImg ? IMAGE_BUCKET : PDF_BUCKET;
      if (inputVal && typeof inputVal === 'object' && inputVal.url) {
        const expectedPrefix = getSupabaseConfig().url + '/storage/v1/object/public/' + targetBucket + '/';
        const cleanUrl = String(inputVal.url).trim();
        if (!cleanUrl.startsWith(expectedPrefix)) {
          throw new Error('Tautan ' + (isImg ? 'gambar' : 'file PDF') + ' tidak berasal dari penyimpanan resmi aplikasi.');
        }
        storedAnswers[field.id] = cleanUrl;
      } else if (inputVal && typeof inputVal === 'object' && inputVal.dataUrl) {
        const rawDataUrl = String(inputVal.dataUrl);
        const commaIdx = rawDataUrl.indexOf('base64,');
        const mimeMatch = rawDataUrl.match(/^data:([^;]+);base64,/i);
        const mime = mimeMatch ? mimeMatch[1].toLowerCase() : (isImg ? 'image/jpeg' : 'application/pdf');
        const b64 = commaIdx !== -1 ? rawDataUrl.slice(commaIdx + 7) : '';
        const rawName = sanitizePlainText(inputVal.fileName || (isImg ? 'foto.jpg' : 'dokumen.pdf'), 80).replace(/[^A-Za-z0-9._-]/g, '_');
        let fname = rawName;
        if (isImg) {
          if (!/\.(jpe?g|png|webp)$/i.test(fname)) fname += '.jpg';
        } else if (!fname.toLowerCase().endsWith('.pdf')) {
          fname += '.pdf';
        }
        const objPath = form.formId + '/' + crypto.randomUUID() + '-' + fname;
        storedAnswers[field.id] = await uploadBufferToStorage(targetBucket, objPath, b64, mime);
      } else {
        storedAnswers[field.id] = '';
      }
    } else {
      storedAnswers[field.id] = sanitizeCellValue(inputVal, field.tipe);
    }
  }

  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      await sbInsert('respon_form', [{
        submisi_id: submisiId,
        form_id: form.formId,
        waktu_isi: now.toISOString(),
        waktu_isi_str: nowStr,
        answers: storedAnswers
      }]);
      break;
    } catch (err) {
      if (attempt < 2 && (err.status === 409 || err.code === '23505')) {
        submisiId = await generateNextSequentialId('respon_form', 'submisi_id', 'SUB-' + dateKey + '-');
        continue;
      }
      throw err;
    }
  }

  return {
    success: true,
    submisiId,
    waktuIsi: nowStr,
    judulForm: form.judul
  };
}

async function resolveSessionDisplayName(sess, secMap) {
  if (!sess) return '';
  if ((sess.role || 'Admin') === 'User') {
    const uname = String(sess.user || '').trim();
    if (uname) {
      const rows = await sbSelect(
        'pengguna_sistem',
        'select=username,nama_lengkap&username=eq.' + encodeURIComponent(uname)
      ).catch(() => []);
      if (rows && rows.length && rows[0].nama_lengkap) {
        return String(rows[0].nama_lengkap).trim();
      }
    }
    return uname || 'User';
  }
  return String(sess.user || (secMap && secMap.ADMIN_USERNAME) || 'Admin').trim();
}

async function checkAdminAuthStatus(token) {
  const [secMap, sess] = await Promise.all([
    readSecurityMap(),
    getValidAdminSession(token, false)
  ]);
  const authed = Boolean(sess);
  const displayName = authed ? await resolveSessionDisplayName(sess, secMap) : '';
  return {
    success: true,
    isPinConfigured: Boolean(secMap.ADMIN_PIN_HASH && secMap.ADMIN_PIN_SALT),
    isUsernameConfigured: Boolean(secMap.ADMIN_USERNAME),
    isAuthenticated: authed,
    username: authed ? (sess.user || secMap.ADMIN_USERNAME || '') : '',
    displayName,
    role: authed ? (sess.role || 'Admin') : ''
  };
}

async function setupInitialAdminPin(payload, req) {
  const cleanUser = sanitizePlainText((payload && payload.username) || '', 40);
  const cleanPin = String((payload && payload.pin) || '').trim();
  const ipKey = getClientIp(req);

  if (cleanUser.length < 3 || cleanUser.length > 40 || /\s/.test(cleanUser)) {
    throw new Error('Username Admin minimal 3 karakter, maksimal 40 karakter, dan tanpa spasi.');
  }
  if (cleanPin.length < 4 || cleanPin.length > 32) {
    throw new Error('PIN Admin minimal 4 karakter dan maksimal 32 karakter.');
  }

  const secMap = await readSecurityMap();
  const hasPin = Boolean(secMap.ADMIN_PIN_HASH && secMap.ADMIN_PIN_SALT);
  const hasUser = Boolean(secMap.ADMIN_USERNAME);

  if (hasPin && hasUser) {
    throw new Error('Akun Admin sudah pernah diatur. Silakan masuk menggunakan Username dan PIN yang berlaku.');
  }

  if (hasPin && !hasUser) {
    await assertLoginNotRateLimited(ipKey);
    if (!verifySaltedHash(secMap.ADMIN_PIN_SALT, cleanPin, secMap.ADMIN_PIN_HASH)) {
      await recordFailedLoginAttempt(ipKey);
      throw new Error('PIN Admin saat ini tidak cocok. Masukkan PIN Anda yang berlaku untuk memasang Username.');
    }
    await clearFailedLoginAttempts(ipKey);
    await upsertSecurityKey('ADMIN_USERNAME', cleanUser);
  } else {
    const salt = crypto.randomUUID();
    const hash = computeSha256Hex(salt + ':' + cleanPin);
    await upsertSecurityKey('ADMIN_USERNAME', cleanUser);
    await upsertSecurityKey('ADMIN_PIN_SALT', salt);
    await upsertSecurityKey('ADMIN_PIN_HASH', hash);
  }

  const sess = await createAdminSessionToken('setup', cleanUser, 'Admin');
  await appendActivityLog(cleanUser, 'Admin', 'Setup Akun Admin', cleanUser, 'Inisialisasi Username & PIN Admin');

  return {
    success: true,
    token: sess.token,
    sessionExpiresAt: sess.expiresAt,
    sessionTtlSec: sess.ttlSec,
    username: cleanUser,
    role: 'Admin',
    message: 'Akun Admin berhasil disiapkan.'
  };
}

async function loginAdmin(payload, req) {
  const ipKey = getClientIp(req);
  await assertLoginNotRateLimited(ipKey);

  const cleanUser = String((payload && payload.username) || '').trim();
  const cleanPin = String((payload && payload.pin) || '').trim();
  const secMap = await readSecurityMap();

  if (!secMap.ADMIN_PIN_HASH || !secMap.ADMIN_PIN_SALT || !secMap.ADMIN_USERNAME) {
    throw new Error('Akun Admin belum lengkap. Silakan lengkapi Username & PIN terlebih dahulu.');
  }

  // 1. Cek Admin Utama
  if (cleanUser.toLowerCase() === String(secMap.ADMIN_USERNAME).trim().toLowerCase() &&
      verifySaltedHash(secMap.ADMIN_PIN_SALT, cleanPin, secMap.ADMIN_PIN_HASH)) {
    await clearFailedLoginAttempts(ipKey);
    const adminUser = String(secMap.ADMIN_USERNAME).trim();
    const sess = await createAdminSessionToken('pin', adminUser, 'Admin');
    await appendActivityLog(adminUser, 'Admin', 'Login Admin', adminUser, 'Login menggunakan Username & PIN');
    return {
      success: true,
      token: sess.token,
      sessionExpiresAt: sess.expiresAt,
      sessionTtlSec: sess.ttlSec,
      username: adminUser,
      displayName: adminUser,
      role: 'Admin'
    };
  }

  // 2. Cek User Operator pada tabel pengguna_sistem
  const allUsers = await sbSelect('pengguna_sistem', 'select=*');
  const targetUser = (allUsers || []).find(
    (u) => String(u.username || '').trim().toLowerCase() === cleanUser.toLowerCase()
  );
  if (targetUser) {
    if (targetUser.status !== 'Aktif') {
      throw new Error('Akun User "' + targetUser.username + '" sedang dinonaktifkan oleh Admin.');
    }
    if (verifySaltedHash(targetUser.pin_salt, cleanPin, targetUser.pin_hash)) {
      await clearFailedLoginAttempts(ipKey);
      const sessUser = await createAdminSessionToken('pin', targetUser.username, 'User');
      await appendActivityLog(targetUser.username, 'User', 'Login User', targetUser.username, 'Login Operator menggunakan Username & PIN');
      return {
        success: true,
        token: sessUser.token,
        sessionExpiresAt: sessUser.expiresAt,
        sessionTtlSec: sessUser.ttlSec,
        username: targetUser.username,
        namaLengkap: targetUser.nama_lengkap,
        displayName: targetUser.nama_lengkap || targetUser.username,
        role: 'User'
      };
    }
  }

  await recordFailedLoginAttempt(ipKey);
  await appendActivityLog(cleanUser || '-', 'Tamu', 'Login Gagal', cleanUser || '-', 'Username atau PIN tidak cocok');
  throw new Error('Username atau PIN tidak cocok. Silakan periksa kembali.');
}

async function loginWithGoogleToken(payload) {
  const idToken = String((payload && payload.idToken) || '').trim();
  if (!idToken) throw new Error('Token Google tidak ditemukan. Silakan coba login ulang.');

  const [settings, secMap] = await Promise.all([readSystemSettings(), readSecurityMap()]);
  const expectedClientId = String(settings.googleClientId || '').trim();
  if (!expectedClientId) throw new Error('Google OAuth Client ID belum diatur di Pengaturan Admin.');

  const resp = await fetch('https://oauth2.googleapis.com/tokeninfo?id_token=' + encodeURIComponent(idToken));
  if (!resp.ok) throw new Error('Verifikasi akun Google gagal atau sesi Google sudah kedaluwarsa.');
  const tokenInfo = await resp.json().catch(() => null);

  if (!tokenInfo || tokenInfo.error_description) throw new Error('Token Google tidak valid.');
  if (String(tokenInfo.email_verified) !== 'true') throw new Error('Email akun Google Anda belum terverifikasi.');
  if (String(tokenInfo.aud || '').trim() !== expectedClientId) {
    throw new Error('Google Client ID pada token tidak sesuai dengan pengaturan aplikasi.');
  }

  const email = String(tokenInfo.email || '').trim().toLowerCase();
  const allowedAdmins = getAllowedGoogleEmailsList(secMap);

  if (email && allowedAdmins.includes(email)) {
    const actor = secMap.ADMIN_USERNAME || email;
    const sessAdmin = await createAdminSessionToken('google', actor, 'Admin');
    await appendActivityLog(actor, 'Admin', 'Login Google', email, 'Login Admin via Akun Google');
    return {
      success: true,
      token: sessAdmin.token,
      sessionExpiresAt: sessAdmin.expiresAt,
      sessionTtlSec: sessAdmin.ttlSec,
      username: actor,
      email,
      role: 'Admin',
      nama: String(tokenInfo.name || '').trim(),
      displayName: String(tokenInfo.name || '').trim() || actor
    };
  }

  const users = await sbSelect('pengguna_sistem', 'select=*');
  const userByEmail = (users || []).find(
    (u) => u.email_google && String(u.email_google).trim().toLowerCase() === email
  );
  if (userByEmail) {
    if (userByEmail.status !== 'Aktif') {
      throw new Error('Akun User (' + email + ') sedang dinonaktifkan oleh Admin.');
    }
    const sessUser = await createAdminSessionToken('google', userByEmail.username, 'User');
    await appendActivityLog(userByEmail.username, 'User', 'Login Google', email, 'Login User via Akun Google');
    const resolvedUserDisplay = userByEmail.nama_lengkap || String(tokenInfo.name || '').trim() || userByEmail.username;
    return {
      success: true,
      token: sessUser.token,
      sessionExpiresAt: sessUser.expiresAt,
      sessionTtlSec: sessUser.ttlSec,
      username: userByEmail.username,
      email,
      role: 'User',
      nama: resolvedUserDisplay,
      displayName: resolvedUserDisplay
    };
  }

  await appendActivityLog(email || '-', 'Tamu', 'Login Google Ditolak', email || '-', 'Email Google tidak terdaftar sebagai Admin maupun User');
  throw new Error('Akun Google (' + (email || 'tidak diketahui') + ') tidak terdaftar sebagai Admin maupun User yang diizinkan.');
}

async function pingAdminSession(payload) {
  const tok = (payload && typeof payload === 'object') ? payload.token : payload;
  const sess = await requireAdminToken(tok, true);
  return {
    success: true,
    sessionExpiresAt: sess.expiresAt,
    sessionTtlSec: SESSION_TTL_SEC,
    role: sess.role || 'Admin'
  };
}

async function logoutAdmin(payload) {
  const tok = (payload && typeof payload === 'object') ? payload.token : payload;
  const reason = (payload && typeof payload === 'object' && payload.reason) ? String(payload.reason) : 'manual';
  if (tok) {
    const sess = await getValidAdminSession(tok, false);
    if (sess) {
      await appendActivityLog(
        sess.user || '-',
        sess.role || 'Admin',
        reason === 'idle' ? 'Auto-Logout 5 Menit' : 'Logout',
        sess.user || '-',
        'Sesi ditutup (' + reason + ')'
      );
    }
    await sbDelete('sesi_admin', 'token=eq.' + encodeURIComponent(String(tok))).catch(() => {});
  }
  return { success: true };
}

async function changeAdminPin(payload) {
  const sess = await requireAdminToken(payload && payload.token, false, 'Admin');
  const oldPin = String((payload && payload.oldPin) || '').trim();
  const newPin = String((payload && payload.newPin) || '').trim();
  const newUsername = sanitizePlainText((payload && payload.newUsername) || '', 40);

  const secMap = await readSecurityMap();
  if (!verifySaltedHash(secMap.ADMIN_PIN_SALT, oldPin, secMap.ADMIN_PIN_HASH)) {
    throw new Error('PIN saat ini salah.');
  }
  if (!newPin && !newUsername) {
    throw new Error('Isi Username baru atau PIN baru yang ingin diubah.');
  }

  let activeUser = String(secMap.ADMIN_USERNAME || '');
  if (newUsername) {
    if (newUsername.length < 3 || /\s/.test(newUsername)) {
      throw new Error('Username baru minimal 3 karakter dan tanpa spasi.');
    }
    await upsertSecurityKey('ADMIN_USERNAME', newUsername);
    activeUser = newUsername;
  }
  if (newPin) {
    if (newPin.length < 4 || newPin.length > 32) {
      throw new Error('PIN baru minimal 4 karakter dan maksimal 32 karakter.');
    }
    const salt = crypto.randomUUID();
    const hash = computeSha256Hex(salt + ':' + newPin);
    await upsertSecurityKey('ADMIN_PIN_SALT', salt);
    await upsertSecurityKey('ADMIN_PIN_HASH', hash);
  }

  await bumpAdminSessionEpoch();
  const rotated = await createAdminSessionToken('pin-rotate', activeUser, 'Admin');
  await appendActivityLog(sess.user || activeUser, 'Admin', 'Ubah Kredensial Admin', activeUser, newPin ? 'Username/PIN Admin diperbarui' : 'Username Admin diperbarui');

  return {
    success: true,
    token: rotated.token,
    sessionExpiresAt: rotated.expiresAt,
    sessionTtlSec: rotated.ttlSec,
    username: activeUser,
    role: 'Admin',
    message: 'Kredensial Admin berhasil diperbarui.'
  };
}

async function getAdminDashboardData(payload) {
  const sess = await requireAdminToken(payload && payload.token);
  const role = sess.role || 'Admin';

  await ensureDefaultSampleFormsIfEmpty();
  await autoCloseExpiredForms();

  const [formRows, responRows, settings, secMap, userRows] = await Promise.all([
    sbSelect('master_form', 'select=*&order=dibuat_pada.asc'),
    sbSelectAll('respon_form', 'select=form_id,waktu_isi_str'),
    readSystemSettings(),
    role === 'Admin' ? readSecurityMap() : Promise.resolve({}),
    role === 'Admin' ? sbSelect('pengguna_sistem', 'select=*&order=user_id.asc') : Promise.resolve([])
  ]);

  const search = String((payload && payload.search) || '').trim().toLowerCase();
  const statusFilter = String((payload && payload.statusFilter) || 'ALL').trim();
  const limit = Math.max(1, Math.min(50, Number((payload && payload.limit) || 12)));
  const offset = Math.max(0, Number((payload && payload.offset) || 0));

  const dailySeries = buildLast7DaysSeries();
  const dailyCountMap = {};
  for (const d of dailySeries) dailyCountMap[d.date] = 0;

  const countByForm = {};
  for (const rr of (responRows || [])) {
    countByForm[rr.form_id] = (countByForm[rr.form_id] || 0) + 1;
    const dStr = String(rr.waktu_isi_str || '').slice(0, 10);
    if (dStr && Object.prototype.hasOwnProperty.call(dailyCountMap, dStr)) {
      dailyCountMap[dStr]++;
    }
  }
  for (const ds of dailySeries) ds.count = dailyCountMap[ds.date] || 0;

  let activeCount = 0;
  let totalSubmissions = 0;
  const categoryMap = {};
  const allForms = [];
  const filteredForms = [];

  for (const row of (formRows || [])) {
    const form = mapFormRow(row);
    const cnt = countByForm[form.formId] || 0;
    form.totalRespon = cnt;
    allForms.push(form);

    if (form.status === 'Aktif') activeCount++;
    totalSubmissions += cnt;

    const cat = form.kategori || 'Lainnya';
    categoryMap[cat] = (categoryMap[cat] || 0) + cnt;

    const matchStatus = (statusFilter === 'ALL' || form.status === statusFilter);
    const matchSearch = !search ||
      form.judul.toLowerCase().includes(search) ||
      form.kategori.toLowerCase().includes(search) ||
      form.formId.toLowerCase().includes(search);
    if (matchStatus && matchSearch) filteredForms.push(form);
  }

  const categoryBreakdown = Object.keys(categoryMap)
    .map((label) => ({ label, count: categoryMap[label] }))
    .sort((a, b) => b.count - a.count);

  filteredForms.reverse();
  const pagedForms = filteredForms.slice(offset, offset + limit);

  return {
    success: true,
    metrics: {
      totalForms: allForms.length,
      activeForms: activeCount,
      totalSubmissions
    },
    analytics: {
      dailyTrend: dailySeries,
      categoryBreakdown
    },
    forms: pagedForms,
    allFormsSummary: allForms.map((f) => ({
      formId: f.formId,
      judul: f.judul,
      kategori: f.kategori,
      status: f.status,
      totalRespon: f.totalRespon
    })),
    filteredTotal: filteredForms.length,
    limit,
    offset,
    settings,
    serverNowMs: Date.now(),
    webAppUrl: '',
    adminUsername: sess.user || secMap.ADMIN_USERNAME || '',
    adminDisplayName: await resolveSessionDisplayName(sess, secMap),
    role,
    adminGoogleEmails: (role === 'Admin') ? getAllowedGoogleEmailsList(secMap).join(', ') : '',
    users: (role === 'Admin') ? (userRows || []).map(mapUserPublic) : []
  };
}

async function saveFormConfig(payload) {
  const sess = await requireAdminToken(payload && payload.token);
  if (!payload || !payload.judul || !String(payload.judul).trim()) {
    throw new Error('Judul formulir wajib diisi.');
  }
  if (!payload.kolom || !payload.kolom.length) {
    throw new Error('Minimal harus ada 1 kolom pertanyaan.');
  }

  const now = new Date();
  const nowStr = formatJakartaTime(now);
  const editFormId = String(payload.formId || '').trim();
  const judul = sanitizePlainText(payload.judul, 180);
  const kategori = sanitizePlainText(payload.kategori || 'Lainnya', 80);
  const deskripsi = sanitizePlainText(payload.deskripsi || '', 600);
  const status = (payload.status === 'Nonaktif') ? 'Nonaktif' : 'Aktif';
  const batasWaktu = sanitizePlainText(payload.batasWaktu || '', 40);

  if (batasWaktu) {
    const parsedDeadline = new Date(batasWaktu).getTime();
    if (Number.isNaN(parsedDeadline)) {
      throw new Error('Format tanggal & jam timer batas waktu tidak valid.');
    }
    if (status === 'Aktif' && parsedDeadline <= now.getTime()) {
      throw new Error('Batas waktu timer harus lebih besar dari waktu saat ini jika status formulir Aktif.');
    }
  }

  let existingForm = null;
  if (editFormId) {
    const found = await sbSelect('master_form', 'select=*&form_id=eq.' + encodeURIComponent(editFormId));
    if (!found || !found.length) throw new Error('Formulir yang ingin diubah tidak ditemukan.');
    existingForm = mapFormRow(found[0]);
  }

  const formId = existingForm
    ? existingForm.formId
    : await generateNextSequentialId('master_form', 'form_id', 'FRM-' + getJakartaCompactDate(now, false) + '-');

  const existingColMap = {};
  let maxUsedColIndex = 1;
  if (existingForm && existingForm.kolom) {
    for (const oldF of existingForm.kolom) {
      existingColMap[oldF.id] = oldF.colIndex;
      if (oldF.colIndex > maxUsedColIndex) maxUsedColIndex = oldF.colIndex;
    }
  }

  const normalizedFields = payload.kolom.map((rawCol, k) => {
    const fLabel = sanitizePlainText(rawCol.label || ('Kolom ' + (k + 1)), 120);
    if (!fLabel) throw new Error('Label kolom tidak boleh kosong.');
    let fId = rawCol.id ? String(rawCol.id).replace(/[^A-Za-z0-9]/g, '') : '';
    if (!fId) fId = 'fld' + (Date.now().toString(36)) + k;

    let assignedColIndex;
    if (Object.prototype.hasOwnProperty.call(existingColMap, fId)) {
      assignedColIndex = existingColMap[fId];
    } else {
      maxUsedColIndex++;
      assignedColIndex = maxUsedColIndex;
    }

    const cleanOptions = Array.isArray(rawCol.opsi)
      ? rawCol.opsi.map((o) => sanitizePlainText(o, 120)).filter(Boolean)
      : [];

    return {
      id: fId,
      colIndex: assignedColIndex,
      label: fLabel,
      tipe: normalizeFieldType(rawCol.tipe),
      wajib: Boolean(rawCol.wajib),
      opsi: cleanOptions,
      placeholder: sanitizePlainText(rawCol.placeholder || '', 140)
    };
  });

  let savedRow;
  if (existingForm) {
    const updated = await sbUpdate('master_form', 'form_id=eq.' + encodeURIComponent(formId), {
      judul,
      kategori,
      deskripsi,
      status,
      kolom: normalizedFields,
      batas_waktu: batasWaktu,
      diperbarui_pada: now.toISOString(),
      diperbarui_pada_str: nowStr
    });
    savedRow = updated[0];
  } else {
    const inserted = await sbInsert('master_form', [{
      form_id: formId,
      judul,
      kategori,
      deskripsi,
      status,
      kolom: normalizedFields,
      batas_waktu: batasWaktu,
      dibuat_pada: now.toISOString(),
      dibuat_pada_str: nowStr,
      diperbarui_pada: now.toISOString(),
      diperbarui_pada_str: nowStr
    }]);
    savedRow = inserted[0];
  }

  await appendActivityLog(sess.user || '-', sess.role || 'Admin', existingForm ? 'Ubah Formulir' : 'Buat Formulir', formId, judul);
  return { success: true, form: mapFormRow(savedRow) };
}

async function toggleFormStatus(payload) {
  const sess = await requireAdminToken(payload && payload.token);
  const formId = String((payload && payload.formId) || '').trim();
  if (!formId) throw new Error('Form ID diperlukan.');

  const found = await sbSelect('master_form', 'select=form_id,status&form_id=eq.' + encodeURIComponent(formId));
  if (!found || !found.length) throw new Error('Data formulir tidak ditemukan.');

  const newStatus = found[0].status === 'Aktif' ? 'Nonaktif' : 'Aktif';
  const now = new Date();
  await sbUpdate('master_form', 'form_id=eq.' + encodeURIComponent(formId), {
    status: newStatus,
    diperbarui_pada: now.toISOString(),
    diperbarui_pada_str: formatJakartaTime(now)
  });

  await appendActivityLog(sess.user || '-', sess.role || 'Admin', 'Ubah Status Formulir', formId, 'Status menjadi ' + newStatus);
  return { success: true, formId, status: newStatus };
}

async function deleteForm(payload) {
  const sess = await requireAdminToken(payload && payload.token, false, 'Admin');
  const formId = String((payload && payload.formId) || '').trim();
  if (!formId) throw new Error('Form ID diperlukan.');

  const found = await sbSelect('master_form', 'select=form_id,judul&form_id=eq.' + encodeURIComponent(formId));
  if (!found || !found.length) throw new Error('Data formulir tidak ditemukan.');
  const judul = found[0].judul || formId;

  const cleanFolder = formId.replace(/[^A-Za-z0-9-]/g, '');
  if (cleanFolder) {
    await Promise.all([
      deleteStorageFolder(PDF_BUCKET, cleanFolder),
      deleteStorageFolder(IMAGE_BUCKET, cleanFolder)
    ]);
  }

  await sbDelete('master_form', 'form_id=eq.' + encodeURIComponent(formId));
  await appendActivityLog(sess.user || '-', 'Admin', 'Hapus Formulir', formId, 'Menghapus formulir "' + judul + '" beserta seluruh respon terkait');
  return { success: true, formId, judul };
}

async function queryResponsesFiltered(form, searchLower, dateFrom, dateTo) {
  const rawRows = await sbSelectAll(
    'respon_form',
    'select=submisi_id,waktu_isi_str,answers&form_id=eq.' + encodeURIComponent(form.formId) + '&order=waktu_isi.desc'
  );
  const list = rawRows || [];
  const totalCount = list.length;
  const matched = [];

  for (const r of list) {
    const submisiId = r.submisi_id || '';
    const waktuIsi = r.waktu_isi_str || '';
    const rowDate = waktuIsi.slice(0, 10);
    if (dateFrom && rowDate < dateFrom) continue;
    if (dateTo && rowDate > dateTo) continue;

    const ans = (r.answers && typeof r.answers === 'object') ? r.answers : {};
    const valuesMap = {};
    const textChunks = [submisiId, waktuIsi];

    for (const col of form.kolom) {
      const cellVal = Object.prototype.hasOwnProperty.call(ans, col.id) ? String(ans[col.id] == null ? '' : ans[col.id]) : '';
      valuesMap[col.id] = cellVal;
      if (col.tipe !== 'signature' && cellVal && !cellVal.startsWith('data:image/')) {
        textChunks.push(cellVal);
      }
    }

    if (searchLower && !textChunks.join(' ').toLowerCase().includes(searchLower)) {
      continue;
    }

    matched.push({ submisiId, waktuIsi, values: valuesMap });
  }

  return { rows: matched, totalCount };
}

async function getFormResponses(payload) {
  await requireAdminToken(payload && payload.token);
  const formId = String((payload && payload.formId) || '').trim();
  if (!formId) throw new Error('Pilih formulir terlebih dahulu.');

  const found = await sbSelect('master_form', 'select=*&form_id=eq.' + encodeURIComponent(formId));
  if (!found || !found.length) throw new Error('Formulir tidak ditemukan.');
  const form = mapFormRow(found[0]);

  const search = String((payload && payload.search) || '').trim().toLowerCase();
  const dateFrom = String((payload && payload.dateFrom) || '').trim();
  const dateTo = String((payload && payload.dateTo) || '').trim();
  const limit = Math.max(1, Math.min(100, Number((payload && payload.limit) || 15)));
  const offset = Math.max(0, Number((payload && payload.offset) || 0));

  const filtered = await queryResponsesFiltered(form, search, dateFrom, dateTo);
  return {
    success: true,
    form,
    rows: filtered.rows.slice(offset, offset + limit),
    totalCount: filtered.totalCount,
    filteredCount: filtered.rows.length,
    limit,
    offset
  };
}

async function exportFormResponsesAll(payload) {
  const sess = await requireAdminToken(payload && payload.token);
  const formId = String((payload && payload.formId) || '').trim();
  if (!formId) throw new Error('Pilih formulir terlebih dahulu.');

  const found = await sbSelect('master_form', 'select=*&form_id=eq.' + encodeURIComponent(formId));
  if (!found || !found.length) throw new Error('Formulir tidak ditemukan.');
  const form = mapFormRow(found[0]);

  const search = String((payload && payload.search) || '').trim().toLowerCase();
  const dateFrom = String((payload && payload.dateFrom) || '').trim();
  const dateTo = String((payload && payload.dateTo) || '').trim();

  const filtered = await queryResponsesFiltered(form, search, dateFrom, dateTo);
  const cappedRows = filtered.rows.slice(0, 1500);
  const logType = String((payload && payload.logType) || '').trim().toLowerCase();
  if (logType === 'excel' || logType === 'pdf') {
    await appendActivityLog(
      sess.user || '-',
      sess.role || 'Admin',
      logType === 'excel' ? 'Export Excel' : 'Cetak PDF',
      formId,
      form.judul + ' (' + cappedRows.length + ' baris)'
    );
  }

  return {
    success: true,
    form,
    rows: cappedRows,
    totalCount: filtered.totalCount,
    filteredCount: filtered.rows.length
  };
}

async function deleteFormResponse(payload) {
  const sess = await requireAdminToken(payload && payload.token);
  const formId = String((payload && payload.formId) || '').trim();
  const submisiId = String((payload && payload.submisiId) || '').trim();
  if (!formId || !submisiId) throw new Error('Form ID dan ID Submisi wajib diisi.');

  await sbDelete('respon_form', 'submisi_id=eq.' + encodeURIComponent(submisiId) + '&form_id=eq.' + encodeURIComponent(formId));
  await appendActivityLog(sess.user || '-', sess.role || 'Admin', 'Hapus Respon', submisiId, 'Form ' + formId);
  return { success: true, submisiId };
}

async function saveSystemSettings(payload) {
  const sess = await requireAdminToken(payload && payload.token, false, 'Admin');
  const namaInstansi = sanitizePlainText(payload.namaInstansi || 'BAN PDM PROVINSI NUSA TENGGARA TIMUR', 100);
  const subjudulInstansi = sanitizePlainText(payload.subjudulInstansi || '', 160);
  const logoData = String(payload.logoData || '').trim();
  const temaAktif = normalizeThemeId(payload.temaAktif);
  const googleClientId = sanitizePlainText(payload.googleClientId || '', 180);

  if (googleClientId && /\s/.test(googleClientId)) {
    throw new Error('Google OAuth Client ID tidak boleh mengandung spasi.');
  }
  if (logoData) {
    const isAllowedDataUri = (
      logoData.startsWith('data:image/png;base64,') ||
      logoData.startsWith('data:image/jpeg;base64,') ||
      logoData.startsWith('data:image/webp;base64,')
    );
    const isValidHttps = logoData.startsWith('https://');
    if (!isAllowedDataUri && !isValidHttps) {
      throw new Error('Format logo harus berupa gambar PNG/JPG/WEBP atau URL https:// yang valid.');
    }
    if (logoData.length > 48000) {
      throw new Error('Ukuran gambar logo terlalu besar. Gunakan gambar beresolusi lebih kecil.');
    }
  }

  const nowIso = new Date().toISOString();
  await sbUpsert('pengaturan_sistem', [
    { kunci: 'NamaInstansi', nilai: namaInstansi, diperbarui_pada: nowIso },
    { kunci: 'SubjudulInstansi', nilai: subjudulInstansi, diperbarui_pada: nowIso },
    { kunci: 'LogoData', nilai: logoData, diperbarui_pada: nowIso },
    { kunci: 'TemaAktif', nilai: temaAktif, diperbarui_pada: nowIso },
    { kunci: 'GoogleClientId', nilai: googleClientId, diperbarui_pada: nowIso }
  ], 'kunci');

  if (payload && Object.prototype.hasOwnProperty.call(payload, 'adminGoogleEmails')) {
    await saveAdminGoogleEmails(payload.adminGoogleEmails);
  }

  const secMap = await readSecurityMap();
  await appendActivityLog(sess.user || '-', 'Admin', 'Simpan Pengaturan', namaInstansi, 'Tema: ' + temaAktif);

  return {
    success: true,
    settings: { namaInstansi, subjudulInstansi, logoData, temaAktif, googleClientId },
    adminGoogleEmails: getAllowedGoogleEmailsList(secMap).join(', ')
  };
}

async function listUsers(payload) {
  await requireAdminToken(payload && payload.token, false, 'Admin');
  const rows = await sbSelect('pengguna_sistem', 'select=*&order=user_id.asc');
  return { success: true, users: (rows || []).map(mapUserPublic) };
}

async function saveUserAccount(payload) {
  const sess = await requireAdminToken(payload && payload.token, false, 'Admin');

  const editUserId = String((payload && payload.userId) || '').trim();
  const username = sanitizePlainText((payload && payload.username) || '', 40);
  const namaLengkap = sanitizePlainText((payload && payload.namaLengkap) || '', 100);
  const plainPin = String((payload && payload.pin) || '').trim();
  const emailGoogle = sanitizePlainText((payload && payload.emailGoogle) || '', 120).toLowerCase();
  const status = (payload && payload.status === 'Nonaktif') ? 'Nonaktif' : 'Aktif';

  if (username.length < 3 || username.length > 40 || /\s/.test(username)) {
    throw new Error('Username User minimal 3 karakter, maksimal 40 karakter, dan tanpa spasi.');
  }
  if (!namaLengkap) throw new Error('Nama lengkap User wajib diisi.');
  if (!editUserId && (plainPin.length < 4 || plainPin.length > 32)) {
    throw new Error('PIN User baru minimal 4 karakter dan maksimal 32 karakter.');
  }
  if (editUserId && plainPin && (plainPin.length < 4 || plainPin.length > 32)) {
    throw new Error('PIN baru minimal 4 karakter dan maksimal 32 karakter.');
  }
  if (emailGoogle && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailGoogle)) {
    throw new Error('Format Email Google User tidak valid.');
  }

  const secMap = await readSecurityMap();
  if (String(secMap.ADMIN_USERNAME || '').toLowerCase() === username.toLowerCase()) {
    throw new Error('Username tidak boleh sama dengan Username Admin Utama.');
  }

  const existing = await sbSelect('pengguna_sistem', 'select=*&order=user_id.asc');
  let oldUser = null;
  for (const u of (existing || [])) {
    if (editUserId && u.user_id === editUserId) {
      oldUser = u;
    } else {
      if (String(u.username || '').toLowerCase() === username.toLowerCase()) {
        throw new Error('Username "' + username + '" sudah dipakai oleh user lain.');
      }
      if (emailGoogle && u.email_google && String(u.email_google).toLowerCase() === emailGoogle) {
        throw new Error('Email Google "' + emailGoogle + '" sudah terdaftar pada user lain.');
      }
    }
  }
  if (editUserId && !oldUser) throw new Error('Akun User yang ingin diubah tidak ditemukan.');

  const nowStr = formatJakartaTime(new Date());
  const userId = oldUser ? oldUser.user_id : await generateNextSequentialId('pengguna_sistem', 'user_id', 'USR-');
  let pinSalt = oldUser ? oldUser.pin_salt : '';
  let pinHash = oldUser ? oldUser.pin_hash : '';
  if (plainPin) {
    pinSalt = crypto.randomUUID();
    pinHash = computeSha256Hex(pinSalt + ':' + plainPin);
  }

  if (oldUser) {
    await sbUpdate('pengguna_sistem', 'user_id=eq.' + encodeURIComponent(userId), {
      username,
      nama_lengkap: namaLengkap,
      pin_salt: pinSalt,
      pin_hash: pinHash,
      status,
      email_google: emailGoogle,
      diperbarui_pada_str: nowStr
    });
  } else {
    await sbInsert('pengguna_sistem', [{
      user_id: userId,
      username,
      nama_lengkap: namaLengkap,
      role: 'User',
      pin_salt: pinSalt,
      pin_hash: pinHash,
      status,
      email_google: emailGoogle,
      dibuat_pada_str: nowStr,
      diperbarui_pada_str: nowStr
    }]);
  }

  await appendActivityLog(sess.user || '-', 'Admin', oldUser ? 'Ubah User' : 'Tambah User', userId, username + ' (' + namaLengkap + ')');
  const updatedRows = await sbSelect('pengguna_sistem', 'select=*&order=user_id.asc');
  return { success: true, users: (updatedRows || []).map(mapUserPublic) };
}

async function toggleUserStatus(payload) {
  const sess = await requireAdminToken(payload && payload.token, false, 'Admin');
  const userId = String((payload && payload.userId) || '').trim();
  if (!userId) throw new Error('ID User diperlukan.');

  const found = await sbSelect('pengguna_sistem', 'select=*&user_id=eq.' + encodeURIComponent(userId));
  if (!found || !found.length) throw new Error('User tidak ditemukan.');

  const nextStatus = found[0].status === 'Aktif' ? 'Nonaktif' : 'Aktif';
  await sbUpdate('pengguna_sistem', 'user_id=eq.' + encodeURIComponent(userId), {
    status: nextStatus,
    diperbarui_pada_str: formatJakartaTime(new Date())
  });

  await appendActivityLog(sess.user || '-', 'Admin', 'Ubah Status User', userId, found[0].username + ' -> ' + nextStatus);
  const updatedRows = await sbSelect('pengguna_sistem', 'select=*&order=user_id.asc');
  return { success: true, users: (updatedRows || []).map(mapUserPublic) };
}

async function deleteUserAccount(payload) {
  const sess = await requireAdminToken(payload && payload.token, false, 'Admin');
  const userId = String((payload && payload.userId) || '').trim();
  if (!userId) throw new Error('ID User diperlukan.');

  const found = await sbSelect('pengguna_sistem', 'select=user_id,username&user_id=eq.' + encodeURIComponent(userId));
  if (!found || !found.length) throw new Error('User tidak ditemukan.');

  await sbDelete('pengguna_sistem', 'user_id=eq.' + encodeURIComponent(userId));
  await appendActivityLog(sess.user || '-', 'Admin', 'Hapus User', userId, found[0].username);

  const updatedRows = await sbSelect('pengguna_sistem', 'select=*&order=user_id.asc');
  return { success: true, users: (updatedRows || []).map(mapUserPublic) };
}

async function getActivityLogs(payload) {
  await requireAdminToken(payload && payload.token, false, 'Admin');

  const search = String((payload && payload.search) || '').trim().toLowerCase();
  const roleFilter = String((payload && payload.roleFilter) || 'ALL').trim();
  const dateFrom = String((payload && payload.dateFrom) || '').trim();
  const dateTo = String((payload && payload.dateTo) || '').trim();
  const limit = Math.max(1, Math.min(100, Number((payload && payload.limit) || 20)));
  const offset = Math.max(0, Number((payload && payload.offset) || 0));

  const rows = await sbSelect('riwayat_aktivitas', 'select=*&order=waktu.desc&limit=1000');
  const list = rows || [];
  const matched = [];

  for (const r of list) {
    if (roleFilter !== 'ALL' && r.peran !== roleFilter) continue;
    const rowDate = String(r.waktu_str || '').slice(0, 10);
    if (dateFrom && rowDate < dateFrom) continue;
    if (dateTo && rowDate > dateTo) continue;

    if (search) {
      const hay = [r.log_id, r.waktu_str, r.aktor, r.peran, r.aksi, r.target, r.detail].join(' ').toLowerCase();
      if (!hay.includes(search)) continue;
    }

    matched.push({
      logId: r.log_id,
      waktu: r.waktu_str,
      aktor: r.aktor,
      peran: r.peran,
      aksi: r.aksi,
      target: r.target,
      detail: r.detail
    });
  }

  return {
    success: true,
    logs: matched.slice(offset, offset + limit),
    totalCount: list.length,
    filteredCount: matched.length,
    limit,
    offset
  };
}

/* ============================================================================
 * VERCEL SERVERLESS ENTRY POINT
 * ============================================================================ */

const ACTION_HANDLERS = {
  getPublicBootstrap,
  createPdfUploadUrl,
  createImageUploadUrl,
  submitFormResponse,
  checkAdminAuthStatus,
  setupInitialAdminPin,
  loginAdmin,
  loginWithGoogleToken,
  pingAdminSession,
  logoutAdmin,
  changeAdminPin,
  getAdminDashboardData,
  saveFormConfig,
  toggleFormStatus,
  deleteForm,
  getFormResponses,
  exportFormResponsesAll,
  deleteFormResponse,
  saveSystemSettings,
  listUsers,
  saveUserAccount,
  toggleUserStatus,
  deleteUserAccount,
  getActivityLogs
};

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed. Use POST.' });
  }

  try {
    let parsed = req.body;
    if (typeof parsed === 'string') {
      parsed = parsed.trim() ? JSON.parse(parsed) : {};
    }
    if (!parsed || typeof parsed !== 'object') {
      parsed = {};
    }

    const action = String(parsed.action || '').trim();
    if (!Object.prototype.hasOwnProperty.call(ACTION_HANDLERS, action)) {
      return res.status(400).json({ ok: false, error: 'Aksi API tidak dikenali: ' + action });
    }

    const result = await ACTION_HANDLERS[action](parsed.arg, req);
    return res.status(200).json({ ok: true, result });
  } catch (err) {
    return res.status(200).json({
      ok: false,
      error: (err && err.message) ? err.message : String(err || 'Terjadi kesalahan pada server.')
    });
  }
};
