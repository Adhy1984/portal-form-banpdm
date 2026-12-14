/**
 * code.gs — Backend Controller & Data API
 * Portal Formulir Dinamis BAN PDM
 */

/**
 * Mengembalikan definisi skema database dan pemetaan indeks kolom (0-based).
 * Didefinisikan dalam fungsi agar aman terhadap urutan evaluasi file di Google Apps Script.
 */
function getAppSchema_() {
  return {
    TIMEZONE: 'Asia/Jakarta',
    SHEETS: {
      MASTER_FORM: 'MasterForm',
      PENGATURAN: 'PengaturanSistem',
      PENGGUNA: 'PenggunaSistem',
      RIWAYAT: 'RiwayatAktivitas'
    },
    HEADERS: {
      MASTER_FORM: [
        'FormId',
        'JudulForm',
        'Kategori',
        'Deskripsi',
        'Status',
        'NamaSheetRespon',
        'KonfigurasiKolom',
        'DibuatPada',
        'DiperbaruiPada',
        'BatasWaktu'
      ],
      PENGATURAN: ['Kunci', 'Nilai', 'DiperbaruiPada'],
      PENGGUNA: [
        'UserId',
        'Username',
        'NamaLengkap',
        'Role',
        'PinSalt',
        'PinHash',
        'Status',
        'EmailGoogle',
        'DibuatPada',
        'DiperbaruiPada'
      ],
      RIWAYAT: ['LogId', 'Waktu', 'Aktor', 'Peran', 'Aksi', 'Target', 'Detail']
    },
    COL_FORM: {
      FORM_ID: 0,
      JUDUL: 1,
      KATEGORI: 2,
      DESKRIPSI: 3,
      STATUS: 4,
      NAMA_SHEET: 5,
      KONFIG_KOLOM: 6,
      DIBUAT_PADA: 7,
      DIPERBARUI_PADA: 8,
      BATAS_WAKTU: 9
    },
    COL_SETTING: {
      KUNCI: 0,
      NILAI: 1,
      DIPERBARUI_PADA: 2
    },
    COL_USER: {
      USER_ID: 0,
      USERNAME: 1,
      NAMA_LENGKAP: 2,
      ROLE: 3,
      PIN_SALT: 4,
      PIN_HASH: 5,
      STATUS: 6,
      EMAIL_GOOGLE: 7,
      DIBUAT_PADA: 8,
      DIPERBARUI_PADA: 9
    },
    COL_LOG: {
      LOG_ID: 0,
      WAKTU: 1,
      AKTOR: 2,
      PERAN: 3,
      AKSI: 4,
      TARGET: 5,
      DETAIL: 6
    },
    COL_RESPON: {
      SUBMISI_ID: 0,
      WAKTU_ISI: 1
    }
  };
}

/**
 * Entry point Web App Google Apps Script.
 */
function doGet(e) {
  var requestedFormId = '';
  var requestedAdmin = '';
  var requestedTab = '';
  if (e && e.parameter) {
    if (e.parameter.form) requestedFormId = String(e.parameter.form).trim();
    if (e.parameter.admin) requestedAdmin = String(e.parameter.admin).trim();
    if (e.parameter.tab) requestedTab = String(e.parameter.tab).trim();
  }

  var template = HtmlService.createTemplateFromFile('index');
  template.initialFormIdJson = JSON.stringify(requestedFormId);
  template.initialAdminFlagJson = JSON.stringify(requestedAdmin);
  template.initialAdminTabJson = JSON.stringify(requestedTab);
  template.webAppUrlJson = JSON.stringify(getWebAppBaseUrl_());

  return template
    .evaluate()
    .setTitle('Portal Formulir Dinamis BAN PDM Provinsi NTT')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

/**
 * Endpoint REST/JSON API untuk frontend eksternal (seperti Vercel).
 * Menerima body text/plain berisi JSON { action, arg } agar bebas kendala CORS preflight.
 */
function doPost(e) {
  var responsePayload = { ok: false, error: 'Permintaan tidak valid.' };

  try {
    var rawBody = (e && e.postData && e.postData.contents) ? e.postData.contents : '{}';
    var parsed = JSON.parse(rawBody);
    var action = String(parsed.action || '').trim();
    var hasArg = parsed.hasOwnProperty('arg');
    var arg = parsed.arg;

    var actionHandlers = {
      getPublicBootstrap: getPublicBootstrap,
      submitFormResponse: submitFormResponse,
      checkAdminAuthStatus: checkAdminAuthStatus,
      setupInitialAdminPin: setupInitialAdminPin,
      loginAdmin: loginAdmin,
      loginWithGoogleToken: loginWithGoogleToken,
      pingAdminSession: pingAdminSession,
      logoutAdmin: logoutAdmin,
      changeAdminPin: changeAdminPin,
      getAdminDashboardData: getAdminDashboardData,
      saveFormConfig: saveFormConfig,
      toggleFormStatus: toggleFormStatus,
      getFormResponses: getFormResponses,
      exportFormResponsesAll: exportFormResponsesAll,
      deleteFormResponse: deleteFormResponse,
      saveSystemSettings: saveSystemSettings,
      listUsers: listUsers,
      saveUserAccount: saveUserAccount,
      toggleUserStatus: toggleUserStatus,
      deleteUserAccount: deleteUserAccount,
      getActivityLogs: getActivityLogs
    };

    if (!actionHandlers.hasOwnProperty(action)) {
      throw new Error('Aksi API tidak dikenali: ' + action);
    }

    var result = hasArg ? actionHandlers[action](arg) : actionHandlers[action]();
    responsePayload = { ok: true, result: result };
  } catch (err) {
    responsePayload = {
      ok: false,
      error: (err && err.message) ? err.message : String(err || 'Terjadi kesalahan pada server.')
    };
  }

  return ContentService
    .createTextOutput(JSON.stringify(responsePayload))
    .setMimeType(ContentService.MimeType.JSON);
}

/**
 * Mengambil data awal publik: pengaturan instansi (logo/judul) & daftar form aktif.
 */
function getPublicBootstrap(requestedFormId) {
  var ss = getActiveSpreadsheetSafe_();
  ensureBaseInitializedIfEmpty_(ss);
  autoCloseExpiredForms_(ss);

  var settings = readSystemSettings_(ss);
  var allForms = readAllForms_(ss);
  var activeForms = [];
  var selectedForm = null;
  var reqId = requestedFormId ? String(requestedFormId).trim() : '';

  for (var i = 0; i < allForms.length; i++) {
    var form = allForms[i];
    if (form.status === 'Aktif') {
      activeForms.push(toPublicFormView_(form));
    }
    if (reqId && form.formId === reqId) {
      selectedForm = (form.status === 'Aktif')
        ? toPublicFormView_(form)
        : { formId: form.formId, judul: form.judul, status: form.status };
    }
  }

  return {
    success: true,
    settings: settings,
    activeForms: activeForms,
    selectedForm: selectedForm,
    requestedFormId: reqId,
    serverNowMs: new Date().getTime(),
    webAppUrl: getWebAppBaseUrl_(),
    isPinConfigured: isAdminPinConfigured_(),
    isUsernameConfigured: isAdminUsernameConfigured_()
  };
}

/**
 * Mengirimkan jawaban peserta ke Google Sheets dengan LockService dan ID sekuensial.
 */
function submitFormResponse(payload) {
  if (!payload || typeof payload !== 'object') {
    throw new Error('Data pengiriman tidak valid.');
  }

  var formId = String(payload.formId || '').trim();
  var answers = payload.answers || {};
  if (!formId) {
    throw new Error('ID formulir wajib disertakan.');
  }

  var lock = LockService.getScriptLock();
  lock.waitLock(15000);

  try {
    var ss = getActiveSpreadsheetSafe_();
    var schema = getAppSchema_();
    var form = findFormById_(ss, formId);

    if (!form) {
      throw new Error('Formulir tidak ditemukan.');
    }
    if (isFormDeadlinePassed_(form.batasWaktu)) {
      if (form.status === 'Aktif') {
        autoCloseExpiredForms_(ss);
      }
      throw new Error('Waktu pengisian formulir ini telah habis dan formulir otomatis ditutup.');
    }
    if (form.status !== 'Aktif') {
      throw new Error('Formulir ini sedang ditutup atau tidak aktif.');
    }

    var sheetName = sanitizeSheetName_(form.namaSheetRespon);
    var headers = buildResponseSheetHeaders_(form.kolom);
    ensureSheetWithHeaders_(ss, sheetName, headers);

    var responSheet = ss.getSheetByName(sheetName);
    if (!responSheet) {
      throw new Error('Lembar penyimpanan respon tidak dapat dibuka.');
    }

    // Validasi setiap kolom & hitung panjang baris
    var maxColIdx = schema.COL_RESPON.WAKTU_ISI;
    for (var i = 0; i < form.kolom.length; i++) {
      var col = form.kolom[i];
      if (col.colIndex > maxColIdx) {
        maxColIdx = col.colIndex;
      }
      var rawVal = answers.hasOwnProperty(col.id) ? answers[col.id] : '';
      validateFieldValue_(col, rawVal);
    }

    var now = new Date();
    var nowStr = formatJakartaTime_(now);
    var dateKey = Utilities.formatDate(now, schema.TIMEZONE, 'yyyyMMdd');
    var submisiId = generateNextSequentialId_(responSheet, schema.COL_RESPON.SUBMISI_ID, 'SUB-' + dateKey + '-');

    var rowValues = [];
    for (var c = 0; c <= maxColIdx; c++) {
      rowValues.push('');
    }
    rowValues[schema.COL_RESPON.SUBMISI_ID] = submisiId;
    rowValues[schema.COL_RESPON.WAKTU_ISI] = nowStr;

    for (var j = 0; j < form.kolom.length; j++) {
      var field = form.kolom[j];
      var inputVal = answers.hasOwnProperty(field.id) ? answers[field.id] : '';
      if (field.tipe === 'pdf') {
        rowValues[field.colIndex] = inputVal
          ? savePdfToDrive_(inputVal, form.formId, submisiId, field.label)
          : '';
      } else {
        rowValues[field.colIndex] = sanitizeCellForSheet_(inputVal, field.tipe);
      }
    }

    responSheet.appendRow(rowValues);
    SpreadsheetApp.flush();

    return {
      success: true,
      submisiId: submisiId,
      waktuIsi: nowStr,
      judulForm: form.judul
    };
  } finally {
    lock.releaseLock();
  }
}

/* ============================================================================
 * OTENTIKASI & KEAMANAN PIN ADMIN (ScriptProperties + CacheService)
 * ============================================================================ */

function checkAdminAuthStatus(token) {
  var sess = getValidAdminSession_(token, false);
  var authed = Boolean(sess);
  return {
    success: true,
    isPinConfigured: isAdminPinConfigured_(),
    isUsernameConfigured: isAdminUsernameConfigured_(),
    isAuthenticated: authed,
    username: authed ? (sess.user || getAdminUsername_()) : '',
    role: authed ? (sess.role || 'Admin') : ''
  };
}

function setupInitialAdminPin(payload) {
  var cleanUser = '';
  var cleanPin = '';
  if (payload && typeof payload === 'object') {
    cleanUser = sanitizePlainText_(payload.username || '', 40);
    cleanPin = String(payload.pin || '').trim();
  } else {
    cleanPin = String(payload || '').trim();
  }

  if (cleanUser.length < 3 || cleanUser.length > 40 || /\s/.test(cleanUser)) {
    throw new Error('Username Admin minimal 3 karakter, maksimal 40 karakter, dan tanpa spasi.');
  }
  if (cleanPin.length < 4 || cleanPin.length > 32) {
    throw new Error('PIN Admin minimal 4 karakter dan maksimal 32 karakter.');
  }

  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var hasPin = isAdminPinConfigured_();
    var hasUser = isAdminUsernameConfigured_();

    if (hasPin && hasUser) {
      throw new Error('Akun Admin sudah pernah diatur. Silakan masuk menggunakan Username dan PIN yang berlaku.');
    }

    if (hasPin && !hasUser) {
      assertLoginNotRateLimited_();
      // Migrasi mulus bagi akun lama yang baru memiliki PIN: wajib cocok dengan PIN lama
      if (!verifyHashedAdminPin_(cleanPin)) {
        recordFailedLoginAttempt_();
        throw new Error('PIN Admin saat ini tidak cocok. Masukkan PIN Anda yang berlaku untuk memasang Username.');
      }
      clearFailedLoginAttempts_();
      saveAdminUsername_(cleanUser);
    } else {
      saveAdminUsername_(cleanUser);
      saveHashedAdminPin_(cleanPin);
    }

    var sess = createAdminSessionToken_('setup', getAdminUsername_(), 'Admin');
    appendActivityLog_(ss, getAdminUsername_(), 'Admin', 'Setup Akun Admin', getAdminUsername_(), 'Inisialisasi Username & PIN Admin');
    return {
      success: true,
      token: sess.token,
      sessionExpiresAt: sess.expiresAt,
      sessionTtlSec: sess.ttlSec,
      username: getAdminUsername_(),
      role: 'Admin',
      message: 'Akun Admin berhasil disiapkan.'
    };
  } finally {
    lock.releaseLock();
  }
}

function loginAdmin(payload) {
  assertLoginNotRateLimited_();

  var cleanUser = '';
  var cleanPin = '';
  if (payload && typeof payload === 'object') {
    cleanUser = String(payload.username || '').trim();
    cleanPin = String(payload.pin || '').trim();
  } else {
    cleanPin = String(payload || '').trim();
  }

  if (!isAdminPinConfigured_() || !isAdminUsernameConfigured_()) {
    throw new Error('Akun Admin belum lengkap. Silakan lengkapi Username & PIN terlebih dahulu.');
  }

  var ss = getActiveSpreadsheetSafe_();

  // 1. Cek Admin Utama (ScriptProperties)
  if (verifyAdminUsername_(cleanUser) && verifyHashedAdminPin_(cleanPin)) {
    clearFailedLoginAttempts_();
    var adminUser = getAdminUsername_();
    var sessAdmin = createAdminSessionToken_('pin', adminUser, 'Admin');
    appendActivityLog_(ss, adminUser, 'Admin', 'Login Admin', adminUser, 'Login menggunakan Username & PIN');
    return {
      success: true,
      token: sessAdmin.token,
      sessionExpiresAt: sessAdmin.expiresAt,
      sessionTtlSec: sessAdmin.ttlSec,
      username: adminUser,
      role: 'Admin'
    };
  }

  // 2. Cek User Operator pada sheet PenggunaSistem
  var matchedUser = findUserByUsername_(ss, cleanUser);
  if (matchedUser) {
    if (matchedUser.status !== 'Aktif') {
      throw new Error('Akun User "' + matchedUser.username + '" sedang dinonaktifkan oleh Admin.');
    }
    if (verifySaltedHash_(matchedUser.pinSalt, cleanPin, matchedUser.pinHash)) {
      clearFailedLoginAttempts_();
      var sessUser = createAdminSessionToken_('pin', matchedUser.username, 'User');
      appendActivityLog_(ss, matchedUser.username, 'User', 'Login User', matchedUser.username, 'Login Operator menggunakan Username & PIN');
      return {
        success: true,
        token: sessUser.token,
        sessionExpiresAt: sessUser.expiresAt,
        sessionTtlSec: sessUser.ttlSec,
        username: matchedUser.username,
        namaLengkap: matchedUser.namaLengkap,
        role: 'User'
      };
    }
  }

  recordFailedLoginAttempt_();
  appendActivityLog_(ss, cleanUser || '-', 'Tamu', 'Login Gagal', cleanUser || '-', 'Username atau PIN tidak cocok');
  throw new Error('Username atau PIN tidak cocok. Silakan periksa kembali.');
}

/**
 * Login Panel Admin menggunakan ID Token dari Google Identity Services.
 * Memverifikasi token lewat endpoint tokeninfo Google + whitelist email Admin di ScriptProperties.
 */
function loginWithGoogleToken(payload) {
  var idToken = String((payload && payload.idToken) || '').trim();
  if (!idToken) {
    throw new Error('Token Google tidak ditemukan. Silakan coba login ulang.');
  }

  var ss = getActiveSpreadsheetSafe_();
  var settings = readSystemSettings_(ss);
  var expectedClientId = String(settings.googleClientId || '').trim();
  if (!expectedClientId) {
    throw new Error('Google OAuth Client ID belum diatur di Pengaturan Admin.');
  }

  var resp = UrlFetchApp.fetch(
    'https://oauth2.googleapis.com/tokeninfo?id_token=' + encodeURIComponent(idToken),
    { muteHttpExceptions: true }
  );
  if (resp.getResponseCode() !== 200) {
    throw new Error('Verifikasi akun Google gagal atau sesi Google sudah kedaluwarsa.');
  }

  var tokenInfo = safeParseJson_(resp.getContentText(), null);
  if (!tokenInfo || tokenInfo.error_description) {
    throw new Error('Token Google tidak valid.');
  }
  if (String(tokenInfo.email_verified) !== 'true') {
    throw new Error('Email akun Google Anda belum terverifikasi.');
  }
  if (String(tokenInfo.aud || '').trim() !== expectedClientId) {
    throw new Error('Google Client ID pada token tidak sesuai dengan pengaturan aplikasi.');
  }

  var email = String(tokenInfo.email || '').trim().toLowerCase();
  var allowedAdminEmails = getAdminGoogleEmailsList_();
  if (email && allowedAdminEmails.indexOf(email) !== -1) {
    var sessAdminG = createAdminSessionToken_('google', getAdminUsername_() || email, 'Admin');
    appendActivityLog_(ss, getAdminUsername_() || email, 'Admin', 'Login Google', email, 'Login Admin via Akun Google');
    return {
      success: true,
      token: sessAdminG.token,
      sessionExpiresAt: sessAdminG.expiresAt,
      sessionTtlSec: sessAdminG.ttlSec,
      username: getAdminUsername_() || email,
      email: email,
      role: 'Admin',
      nama: String(tokenInfo.name || '').trim()
    };
  }

  // Cek apakah email terdaftar sebagai User Operator aktif di PenggunaSistem
  var userByEmail = email ? findUserByGoogleEmail_(ss, email) : null;
  if (userByEmail) {
    if (userByEmail.status !== 'Aktif') {
      throw new Error('Akun User (' + email + ') sedang dinonaktifkan oleh Admin.');
    }
    var sessUserG = createAdminSessionToken_('google', userByEmail.username, 'User');
    appendActivityLog_(ss, userByEmail.username, 'User', 'Login Google', email, 'Login User via Akun Google');
    return {
      success: true,
      token: sessUserG.token,
      sessionExpiresAt: sessUserG.expiresAt,
      sessionTtlSec: sessUserG.ttlSec,
      username: userByEmail.username,
      email: email,
      role: 'User',
      nama: userByEmail.namaLengkap || String(tokenInfo.name || '').trim()
    };
  }

  appendActivityLog_(ss, email || '-', 'Tamu', 'Login Google Ditolak', email || '-', 'Email Google tidak terdaftar sebagai Admin maupun User');
  throw new Error('Akun Google (' + (email || 'tidak diketahui') + ') tidak terdaftar sebagai Admin maupun User yang diizinkan.');
}

function pingAdminSession(payload) {
  var tok = (payload && typeof payload === 'object') ? payload.token : payload;
  var sess = requireAdminToken_(tok, true);
  return {
    success: true,
    sessionExpiresAt: sess.expiresAt,
    sessionTtlSec: getAdminSessionTtlSec_(),
    role: sess.role || 'Admin'
  };
}

function logoutAdmin(payload) {
  var tok = (payload && typeof payload === 'object') ? payload.token : payload;
  var reason = (payload && typeof payload === 'object' && payload.reason) ? String(payload.reason) : 'Manual';
  if (tok) {
    var existingSess = getValidAdminSession_(tok, false);
    if (existingSess) {
      try {
        var ss = getActiveSpreadsheetSafe_();
        appendActivityLog_(ss, existingSess.user || '-', existingSess.role || 'Admin', reason === 'idle' ? 'Auto-Logout 5 Menit' : 'Logout', existingSess.user || '-', 'Sesi ditutup (' + reason + ')');
      } catch (e) {}
    }
    CacheService.getScriptCache().remove('ADMIN_TOKEN_' + String(tok));
  }
  return { success: true };
}

function changeAdminPin(payload) {
  var sess = requireAdminToken_(payload && payload.token, false, 'Admin');

  var oldPin = String((payload && payload.oldPin) || '').trim();
  var newPin = String((payload && payload.newPin) || '').trim();
  var newUsername = sanitizePlainText_((payload && payload.newUsername) || '', 40);

  if (!verifyHashedAdminPin_(oldPin)) {
    throw new Error('PIN saat ini salah.');
  }
  if (!newPin && !newUsername) {
    throw new Error('Isi Username baru atau PIN baru yang ingin diubah.');
  }
  if (newUsername) {
    if (newUsername.length < 3 || /\s/.test(newUsername)) {
      throw new Error('Username baru minimal 3 karakter dan tanpa spasi.');
    }
    saveAdminUsername_(newUsername);
  }
  if (newPin) {
    if (newPin.length < 4 || newPin.length > 32) {
      throw new Error('PIN baru minimal 4 karakter dan maksimal 32 karakter.');
    }
    saveHashedAdminPin_(newPin);
  }

  // Hanguskan seluruh token sesi lama & terbitkan token rotasi baru
  bumpAdminSessionEpoch_();
  var rotated = createAdminSessionToken_('pin-rotate', getAdminUsername_(), 'Admin');
  var ss = getActiveSpreadsheetSafe_();
  appendActivityLog_(ss, sess.user || getAdminUsername_(), 'Admin', 'Ubah Kredensial Admin', getAdminUsername_(), newPin ? 'Username/PIN Admin diperbarui' : 'Username Admin diperbarui');

  return {
    success: true,
    token: rotated.token,
    sessionExpiresAt: rotated.expiresAt,
    sessionTtlSec: rotated.ttlSec,
    username: getAdminUsername_(),
    role: 'Admin',
    message: 'Kredensial Admin berhasil diperbarui.'
  };
}

/* ============================================================================
 * PANEL ADMIN API (WAJIB TOKEN VALID)
 * ============================================================================ */

/**
 * Mengambil daftar formulir (dengan search, filter status, dan pagination di backend)
 * serta metrik ringkas dashboard.
 */
function getAdminDashboardData(payload) {
  var sess = requireAdminToken_(payload && payload.token);
  var role = sess.role || 'Admin';

  var ss = getActiveSpreadsheetSafe_();
  ensureBaseInitializedIfEmpty_(ss);
  autoCloseExpiredForms_(ss);

  var allForms = readAllForms_(ss);
  var settings = readSystemSettings_(ss);

  var search = String((payload && payload.search) || '').trim().toLowerCase();
  var statusFilter = String((payload && payload.statusFilter) || 'ALL').trim();
  var limit = Math.max(1, Math.min(50, Number((payload && payload.limit) || 12)));
  var offset = Math.max(0, Number((payload && payload.offset) || 0));

  var schema = getAppSchema_();
  var activeCount = 0;
  var totalSubmissions = 0;
  var filteredForms = [];
  var categoryMap = {};
  var dailySeries = buildLast7DaysSeries_(schema.TIMEZONE);
  var dailyCountMap = {};
  for (var d = 0; d < dailySeries.length; d++) {
    dailyCountMap[dailySeries[d].date] = 0;
  }

  for (var i = 0; i < allForms.length; i++) {
    var form = allForms[i];
    if (form.status === 'Aktif') {
      activeCount++;
    }
    var stats = collectFormAnalytics_(ss, form.namaSheetRespon, schema, dailyCountMap);
    var count = stats.totalRespon;
    form.totalRespon = count;
    totalSubmissions += count;

    var catName = form.kategori || 'Lainnya';
    if (!categoryMap.hasOwnProperty(catName)) {
      categoryMap[catName] = 0;
    }
    categoryMap[catName] += count;

    var matchStatus = (statusFilter === 'ALL' || form.status === statusFilter);
    var matchSearch = !search ||
      form.judul.toLowerCase().indexOf(search) !== -1 ||
      form.kategori.toLowerCase().indexOf(search) !== -1 ||
      form.formId.toLowerCase().indexOf(search) !== -1;

    if (matchStatus && matchSearch) {
      filteredForms.push(form);
    }
  }

  for (var ds = 0; ds < dailySeries.length; ds++) {
    dailySeries[ds].count = dailyCountMap[dailySeries[ds].date] || 0;
  }

  var categoryBreakdown = [];
  for (var catKey in categoryMap) {
    if (categoryMap.hasOwnProperty(catKey)) {
      categoryBreakdown.push({ label: catKey, count: categoryMap[catKey] });
    }
  }
  categoryBreakdown.sort(function (a, b) { return b.count - a.count; });

  // Urutkan terbaru di atas
  filteredForms.reverse();

  var pagedForms = filteredForms.slice(offset, offset + limit);

  return {
    success: true,
    metrics: {
      totalForms: allForms.length,
      activeForms: activeCount,
      totalSubmissions: totalSubmissions
    },
    analytics: {
      dailyTrend: dailySeries,
      categoryBreakdown: categoryBreakdown
    },
    forms: pagedForms,
    allFormsSummary: allForms.map(function (f) {
      return {
        formId: f.formId,
        judul: f.judul,
        kategori: f.kategori,
        status: f.status,
        totalRespon: f.totalRespon
      };
    }),
    filteredTotal: filteredForms.length,
    limit: limit,
    offset: offset,
    settings: settings,
    serverNowMs: new Date().getTime(),
    webAppUrl: getWebAppBaseUrl_(),
    adminUsername: sess.user || getAdminUsername_(),
    role: role,
    adminGoogleEmails: (role === 'Admin') ? getAdminGoogleEmails_() : '',
    users: (role === 'Admin') ? readAllUsersPublic_(ss) : []
  };
}

function buildLast7DaysSeries_(tz) {
  var months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  var result = [];
  var nowMs = new Date().getTime();
  for (var offset = 6; offset >= 0; offset--) {
    var dt = new Date(nowMs - offset * 86400000);
    var iso = Utilities.formatDate(dt, tz, 'yyyy-MM-dd');
    var dayNum = Utilities.formatDate(dt, tz, 'dd');
    var monthIdx = parseInt(Utilities.formatDate(dt, tz, 'MM'), 10) - 1;
    result.push({
      date: iso,
      label: dayNum + ' ' + (months[monthIdx] || ''),
      count: 0
    });
  }
  return result;
}

function collectFormAnalytics_(ss, rawSheetName, schema, dailyCountMap) {
  var sheet = ss.getSheetByName(sanitizeSheetName_(rawSheetName));
  if (!sheet || sheet.getLastRow() < 2) {
    return { totalRespon: 0 };
  }
  var lastRow = sheet.getLastRow();
  var dates = sheet.getRange(2, schema.COL_RESPON.WAKTU_ISI + 1, lastRow - 1, 1).getDisplayValues();
  for (var i = 0; i < dates.length; i++) {
    var dStr = String(dates[i][0] || '').trim().slice(0, 10);
    if (dStr && dailyCountMap.hasOwnProperty(dStr)) {
      dailyCountMap[dStr]++;
    }
  }
  return { totalRespon: lastRow - 1 };
}

/**
 * Menyimpan formulir baru atau memperbarui konfigurasi kolom formulir yang ada.
 * Penambahan kolom baru selalu ditambahkan di sebelah kanan sheet respon (Safe Migration).
 */
function saveFormConfig(payload) {
  var sess = requireAdminToken_(payload && payload.token);

  if (!payload || !payload.judul || !String(payload.judul).trim()) {
    throw new Error('Judul formulir wajib diisi.');
  }
  if (!payload.kolom || !payload.kolom.length) {
    throw new Error('Minimal harus ada 1 kolom pertanyaan.');
  }

  var lock = LockService.getScriptLock();
  lock.waitLock(15000);

  try {
    var ss = getActiveSpreadsheetSafe_();
    ensureBaseInitializedIfEmpty_(ss);

    var schema = getAppSchema_();
    var masterSheet = ss.getSheetByName(schema.SHEETS.MASTER_FORM);
    var now = new Date();
    var nowStr = formatJakartaTime_(now);

    var editFormId = String(payload.formId || '').trim();
    var judul = sanitizePlainText_(payload.judul, 180);
    var kategori = sanitizePlainText_(payload.kategori || 'Lainnya', 80);
    var deskripsi = sanitizePlainText_(payload.deskripsi || '', 600);
    var status = (payload.status === 'Nonaktif') ? 'Nonaktif' : 'Aktif';
    var batasWaktu = sanitizePlainText_(payload.batasWaktu || '', 40);

    if (batasWaktu) {
      var parsedDeadline = new Date(batasWaktu).getTime();
      if (isNaN(parsedDeadline)) {
        throw new Error('Format tanggal & jam timer batas waktu tidak valid.');
      }
      if (status === 'Aktif' && parsedDeadline <= now.getTime()) {
        throw new Error('Batas waktu timer harus lebih besar dari waktu saat ini jika status formulir Aktif.');
      }
    }

    var existingRowNumber = -1;
    var existingForm = null;

    if (editFormId && masterSheet.getLastRow() >= 2) {
      var rows = masterSheet.getRange(2, 1, masterSheet.getLastRow() - 1, schema.HEADERS.MASTER_FORM.length).getDisplayValues();
      for (var r = 0; r < rows.length; r++) {
        if (rows[r][schema.COL_FORM.FORM_ID] === editFormId) {
          existingRowNumber = r + 2;
          existingForm = parseFormRow_(rows[r], schema);
          break;
        }
      }
      if (!existingForm) {
        throw new Error('Formulir yang ingin diubah tidak ditemukan.');
      }
    }

    var formId = existingForm
      ? existingForm.formId
      : generateNextSequentialId_(
          masterSheet,
          schema.COL_FORM.FORM_ID,
          'FRM-' + Utilities.formatDate(now, schema.TIMEZONE, 'yyyyMM') + '-'
        );

    var namaSheetRespon = existingForm
      ? sanitizeSheetName_(existingForm.namaSheetRespon)
      : 'Respon' + formId.replace(/[^A-Za-z0-9]/g, '');

    // Petakan colIndex permanen agar data lama pada sheet respon tidak pernah bergeser
    var existingColMap = {};
    var maxUsedColIndex = schema.COL_RESPON.WAKTU_ISI;
    if (existingForm && existingForm.kolom) {
      for (var ec = 0; ec < existingForm.kolom.length; ec++) {
        var oldField = existingForm.kolom[ec];
        existingColMap[oldField.id] = oldField.colIndex;
        if (oldField.colIndex > maxUsedColIndex) {
          maxUsedColIndex = oldField.colIndex;
        }
      }
    }

    var normalizedFields = [];
    for (var k = 0; k < payload.kolom.length; k++) {
      var rawCol = payload.kolom[k];
      var fLabel = sanitizePlainText_(rawCol.label || ('Kolom ' + (k + 1)), 120);
      if (!fLabel) {
        throw new Error('Label kolom tidak boleh kosong.');
      }
      var fId = rawCol.id ? String(rawCol.id).replace(/[^A-Za-z0-9]/g, '') : '';
      if (!fId) {
        fId = 'fld' + (new Date().getTime().toString(36)) + k;
      }

      var assignedColIndex;
      if (existingColMap.hasOwnProperty(fId)) {
        assignedColIndex = existingColMap[fId];
      } else {
        maxUsedColIndex++;
        assignedColIndex = maxUsedColIndex;
      }

      var cleanOptions = [];
      if (rawCol.opsi && rawCol.opsi.length) {
        for (var o = 0; o < rawCol.opsi.length; o++) {
          var optText = sanitizePlainText_(rawCol.opsi[o], 120);
          if (optText) cleanOptions.push(optText);
        }
      }

      normalizedFields.push({
        id: fId,
        colIndex: assignedColIndex,
        label: fLabel,
        tipe: normalizeFieldType_(rawCol.tipe),
        wajib: Boolean(rawCol.wajib),
        opsi: cleanOptions,
        placeholder: sanitizePlainText_(rawCol.placeholder || '', 140)
      });
    }

    // Pastikan sheet respon dibuat / ditambahkan header baru di posisi kanan yang sesuai
    ensureResponseSheetColumnsByIndex_(ss, namaSheetRespon, normalizedFields, existingForm ? existingForm.kolom : []);

    var rowData = [
      sanitizeCellForSheet_(formId, 'text'),
      sanitizeCellForSheet_(judul, 'text'),
      sanitizeCellForSheet_(kategori, 'text'),
      sanitizeCellForSheet_(deskripsi, 'text'),
      status,
      namaSheetRespon,
      JSON.stringify(normalizedFields),
      existingForm ? existingForm.dibuatPada : nowStr,
      nowStr,
      batasWaktu
    ];

    if (existingRowNumber > 0) {
      masterSheet.getRange(existingRowNumber, 1, 1, rowData.length).setValues([rowData]);
    } else {
      masterSheet.appendRow(rowData);
    }

    SpreadsheetApp.flush();
    appendActivityLog_(ss, sess.user || '-', sess.role || 'Admin', existingForm ? 'Ubah Formulir' : 'Buat Formulir', formId, judul);

    return {
      success: true,
      form: parseFormRow_(rowData, schema)
    };
  } finally {
    lock.releaseLock();
  }
}

/**
 * Mengubah status formulir (Aktif / Nonaktif).
 */
function toggleFormStatus(payload) {
  var sess = requireAdminToken_(payload && payload.token);
  var formId = String((payload && payload.formId) || '').trim();
  if (!formId) {
    throw new Error('Form ID diperlukan.');
  }

  var lock = LockService.getScriptLock();
  lock.waitLock(10000);

  try {
    var ss = getActiveSpreadsheetSafe_();
    var schema = getAppSchema_();
    var masterSheet = ss.getSheetByName(schema.SHEETS.MASTER_FORM);
    if (!masterSheet || masterSheet.getLastRow() < 2) {
      throw new Error('Data formulir tidak ditemukan.');
    }

    var rows = masterSheet.getRange(2, 1, masterSheet.getLastRow() - 1, schema.HEADERS.MASTER_FORM.length).getDisplayValues();
    for (var i = 0; i < rows.length; i++) {
      if (rows[i][schema.COL_FORM.FORM_ID] === formId) {
        var newStatus = (rows[i][schema.COL_FORM.STATUS] === 'Aktif') ? 'Nonaktif' : 'Aktif';
        var nowStr = formatJakartaTime_(new Date());
        masterSheet.getRange(i + 2, schema.COL_FORM.STATUS + 1).setValue(newStatus);
        masterSheet.getRange(i + 2, schema.COL_FORM.DIPERBARUI_PADA + 1).setValue(nowStr);
        SpreadsheetApp.flush();
        appendActivityLog_(ss, sess.user || '-', sess.role || 'Admin', 'Ubah Status Formulir', formId, 'Status menjadi ' + newStatus);
        return {
          success: true,
          formId: formId,
          status: newStatus
        };
      }
    }

    throw new Error('Formulir tidak ditemukan.');
  } finally {
    lock.releaseLock();
  }
}

/**
 * Mengambil rekap respon formulir dengan Search, Date Filter, dan Pagination murni di backend.
 */
function getFormResponses(payload) {
  requireAdminToken_(payload && payload.token);

  var formId = String((payload && payload.formId) || '').trim();
  if (!formId) {
    throw new Error('Pilih formulir terlebih dahulu.');
  }

  var ss = getActiveSpreadsheetSafe_();
  var form = findFormById_(ss, formId);
  if (!form) {
    throw new Error('Formulir tidak ditemukan.');
  }

  var search = String((payload && payload.search) || '').trim().toLowerCase();
  var dateFrom = String((payload && payload.dateFrom) || '').trim();
  var dateTo = String((payload && payload.dateTo) || '').trim();
  var limit = Math.max(1, Math.min(100, Number((payload && payload.limit) || 15)));
  var offset = Math.max(0, Number((payload && payload.offset) || 0));

  var filtered = queryResponseRows_(ss, form, search, dateFrom, dateTo);
  var paged = filtered.rows.slice(offset, offset + limit);

  return {
    success: true,
    form: form,
    rows: paged,
    totalCount: filtered.totalCount,
    filteredCount: filtered.rows.length,
    limit: limit,
    offset: offset
  };
}

/**
 * Mengambil seluruh baris terfilter (untuk Export CSV atau Cetak Daftar Hadir PDF).
 */
function exportFormResponsesAll(payload) {
  var sess = requireAdminToken_(payload && payload.token);

  var formId = String((payload && payload.formId) || '').trim();
  if (!formId) {
    throw new Error('Pilih formulir terlebih dahulu.');
  }

  var ss = getActiveSpreadsheetSafe_();
  var form = findFormById_(ss, formId);
  if (!form) {
    throw new Error('Formulir tidak ditemukan.');
  }

  var search = String((payload && payload.search) || '').trim().toLowerCase();
  var dateFrom = String((payload && payload.dateFrom) || '').trim();
  var dateTo = String((payload && payload.dateTo) || '').trim();

  var filtered = queryResponseRows_(ss, form, search, dateFrom, dateTo);
  var cappedRows = filtered.rows.slice(0, 1500);
  var logType = String((payload && payload.logType) || '').trim().toLowerCase();
  if (logType === 'excel' || logType === 'pdf') {
    appendActivityLog_(
      ss,
      sess.user || '-',
      sess.role || 'Admin',
      logType === 'excel' ? 'Export Excel' : 'Cetak PDF',
      formId,
      form.judul + ' (' + cappedRows.length + ' baris)'
    );
  }

  return {
    success: true,
    form: form,
    rows: cappedRows,
    totalCount: filtered.totalCount,
    filteredCount: filtered.rows.length
  };
}

/**
 * Menghapus satu baris respon berdasarkan SubmisiId.
 */
function deleteFormResponse(payload) {
  var sess = requireAdminToken_(payload && payload.token);

  var formId = String((payload && payload.formId) || '').trim();
  var submisiId = String((payload && payload.submisiId) || '').trim();
  if (!formId || !submisiId) {
    throw new Error('Form ID dan ID Submisi wajib diisi.');
  }

  var lock = LockService.getScriptLock();
  lock.waitLock(10000);

  try {
    var ss = getActiveSpreadsheetSafe_();
    var schema = getAppSchema_();
    var form = findFormById_(ss, formId);
    if (!form) {
      throw new Error('Formulir tidak ditemukan.');
    }

    var sheet = ss.getSheetByName(sanitizeSheetName_(form.namaSheetRespon));
    if (!sheet || sheet.getLastRow() < 2) {
      throw new Error('Data respon tidak ditemukan.');
    }

    var idColumnValues = sheet.getRange(2, 1, sheet.getLastRow() - 1, 1).getDisplayValues();
    for (var i = 0; i < idColumnValues.length; i++) {
      if (idColumnValues[i][schema.COL_RESPON.SUBMISI_ID] === submisiId) {
        sheet.deleteRow(i + 2);
        SpreadsheetApp.flush();
        appendActivityLog_(ss, sess.user || '-', sess.role || 'Admin', 'Hapus Respon', submisiId, 'Form ' + formId);
        return { success: true, submisiId: submisiId };
      }
    }

    throw new Error('Baris submisi tidak ditemukan.');
  } finally {
    lock.releaseLock();
  }
}

/**
 * Menyimpan pengaturan identitas (Nama Instansi, Subjudul, Logo BAN PDM, Tema, dan Login Google).
 */
function saveSystemSettings(payload) {
  var sess = requireAdminToken_(payload && payload.token, false, 'Admin');

  var namaInstansi = sanitizePlainText_(payload.namaInstansi || 'BAN PDM PROVINSI NUSA TENGGARA TIMUR', 100);
  var subjudulInstansi = sanitizePlainText_(payload.subjudulInstansi || '', 160);
  var logoData = String(payload.logoData || '').trim();
  var temaAktif = normalizeThemeId_(payload.temaAktif);
  var googleClientId = sanitizePlainText_(payload.googleClientId || '', 180);

  if (googleClientId && /\s/.test(googleClientId)) {
    throw new Error('Google OAuth Client ID tidak boleh mengandung spasi.');
  }

  if (logoData) {
    var isAllowedDataUri = (
      logoData.indexOf('data:image/png;base64,') === 0 ||
      logoData.indexOf('data:image/jpeg;base64,') === 0 ||
      logoData.indexOf('data:image/webp;base64,') === 0
    );
    var isValidHttps = logoData.indexOf('https://') === 0;
    if (!isAllowedDataUri && !isValidHttps) {
      throw new Error('Format logo harus berupa gambar PNG/JPG/WEBP atau URL https:// yang valid.');
    }
    if (logoData.length > 48000) {
      throw new Error('Ukuran gambar logo terlalu besar. Gunakan gambar beresolusi lebih kecil.');
    }
  }

  var lock = LockService.getScriptLock();
  lock.waitLock(10000);

  try {
    var ss = getActiveSpreadsheetSafe_();
    var schema = getAppSchema_();
    ensureSheetWithHeaders_(ss, schema.SHEETS.PENGATURAN, schema.HEADERS.PENGATURAN);
    var sheet = ss.getSheetByName(schema.SHEETS.PENGATURAN);
    var nowStr = formatJakartaTime_(new Date());

    upsertSettingRow_(sheet, schema, 'NamaInstansi', namaInstansi, nowStr);
    upsertSettingRow_(sheet, schema, 'SubjudulInstansi', subjudulInstansi, nowStr);
    upsertSettingRow_(sheet, schema, 'LogoData', logoData, nowStr);
    upsertSettingRow_(sheet, schema, 'TemaAktif', temaAktif, nowStr);
    upsertSettingRow_(sheet, schema, 'GoogleClientId', googleClientId, nowStr);

    if (payload && payload.hasOwnProperty('adminGoogleEmails')) {
      saveAdminGoogleEmails_(payload.adminGoogleEmails);
    }

    SpreadsheetApp.flush();
    appendActivityLog_(ss, sess.user || '-', 'Admin', 'Simpan Pengaturan', namaInstansi, 'Tema: ' + temaAktif);

    return {
      success: true,
      settings: {
        namaInstansi: namaInstansi,
        subjudulInstansi: subjudulInstansi,
        logoData: logoData,
        temaAktif: temaAktif,
        googleClientId: googleClientId
      },
      adminGoogleEmails: getAdminGoogleEmails_()
    };
  } finally {
    lock.releaseLock();
  }
}

/* ============================================================================
 * MANAJEMEN USER (KHUSUS ADMIN) & RIWAYAT AKTIVITAS
 * ============================================================================ */

function listUsers(payload) {
  requireAdminToken_(payload && payload.token, false, 'Admin');
  var ss = getActiveSpreadsheetSafe_();
  return {
    success: true,
    users: readAllUsersPublic_(ss)
  };
}

function saveUserAccount(payload) {
  var sess = requireAdminToken_(payload && payload.token, false, 'Admin');

  var editUserId = String((payload && payload.userId) || '').trim();
  var username = sanitizePlainText_((payload && payload.username) || '', 40);
  var namaLengkap = sanitizePlainText_((payload && payload.namaLengkap) || '', 100);
  var plainPin = String((payload && payload.pin) || '').trim();
  var emailGoogle = sanitizePlainText_((payload && payload.emailGoogle) || '', 120).toLowerCase();
  var status = (payload && payload.status === 'Nonaktif') ? 'Nonaktif' : 'Aktif';

  if (username.length < 3 || username.length > 40 || /\s/.test(username)) {
    throw new Error('Username User minimal 3 karakter, maksimal 40 karakter, dan tanpa spasi.');
  }
  if (!namaLengkap) {
    throw new Error('Nama lengkap User wajib diisi.');
  }
  if (!editUserId && (plainPin.length < 4 || plainPin.length > 32)) {
    throw new Error('PIN User baru minimal 4 karakter dan maksimal 32 karakter.');
  }
  if (editUserId && plainPin && (plainPin.length < 4 || plainPin.length > 32)) {
    throw new Error('PIN baru minimal 4 karakter dan maksimal 32 karakter.');
  }
  if (emailGoogle && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailGoogle)) {
    throw new Error('Format Email Google User tidak valid.');
  }
  if (getAdminUsername_().toLowerCase() === username.toLowerCase()) {
    throw new Error('Username tidak boleh sama dengan Username Admin Utama.');
  }

  var lock = LockService.getScriptLock();
  lock.waitLock(10000);

  try {
    var ss = getActiveSpreadsheetSafe_();
    var schema = getAppSchema_();
    ensureSheetWithHeaders_(ss, schema.SHEETS.PENGGUNA, schema.HEADERS.PENGGUNA);
    var sheet = ss.getSheetByName(schema.SHEETS.PENGGUNA);
    var existing = readAllUsersRaw_(ss);
    var nowStr = formatJakartaTime_(new Date());

    var targetRow = -1;
    var oldUser = null;
    for (var i = 0; i < existing.length; i++) {
      var u = existing[i];
      if (editUserId && u.userId === editUserId) {
        targetRow = u.rowNumber;
        oldUser = u;
      } else {
        if (u.username.toLowerCase() === username.toLowerCase()) {
          throw new Error('Username "' + username + '" sudah dipakai oleh user lain.');
        }
        if (emailGoogle && u.emailGoogle && u.emailGoogle.toLowerCase() === emailGoogle) {
          throw new Error('Email Google "' + emailGoogle + '" sudah terdaftar pada user lain.');
        }
      }
    }

    if (editUserId && !oldUser) {
      throw new Error('Akun User yang ingin diubah tidak ditemukan.');
    }

    var userId = oldUser ? oldUser.userId : generateNextSequentialId_(sheet, schema.COL_USER.USER_ID, 'USR-');
    var pinSalt = oldUser ? oldUser.pinSalt : '';
    var pinHash = oldUser ? oldUser.pinHash : '';
    if (plainPin) {
      pinSalt = Utilities.getUuid();
      pinHash = computeSha256Hex_(pinSalt + ':' + plainPin);
    }

    var rowData = [
      userId,
      username,
      namaLengkap,
      'User',
      pinSalt,
      pinHash,
      status,
      emailGoogle,
      oldUser ? oldUser.dibuatPada : nowStr,
      nowStr
    ];

    if (targetRow > 0) {
      sheet.getRange(targetRow, 1, 1, rowData.length).setValues([rowData]);
    } else {
      sheet.appendRow(rowData);
    }
    SpreadsheetApp.flush();

    appendActivityLog_(
      ss,
      sess.user || '-',
      'Admin',
      oldUser ? 'Ubah User' : 'Tambah User',
      userId,
      username + ' (' + namaLengkap + ')'
    );

    return {
      success: true,
      users: readAllUsersPublic_(ss)
    };
  } finally {
    lock.releaseLock();
  }
}

function toggleUserStatus(payload) {
  var sess = requireAdminToken_(payload && payload.token, false, 'Admin');
  var userId = String((payload && payload.userId) || '').trim();
  if (!userId) {
    throw new Error('ID User diperlukan.');
  }

  var lock = LockService.getScriptLock();
  lock.waitLock(10000);

  try {
    var ss = getActiveSpreadsheetSafe_();
    var schema = getAppSchema_();
    var sheet = ss.getSheetByName(schema.SHEETS.PENGGUNA);
    if (!sheet || sheet.getLastRow() < 2) {
      throw new Error('Data pengguna tidak ditemukan.');
    }
    var users = readAllUsersRaw_(ss);
    for (var i = 0; i < users.length; i++) {
      if (users[i].userId === userId) {
        var nextStatus = (users[i].status === 'Aktif') ? 'Nonaktif' : 'Aktif';
        var nowStr = formatJakartaTime_(new Date());
        sheet.getRange(users[i].rowNumber, schema.COL_USER.STATUS + 1).setValue(nextStatus);
        sheet.getRange(users[i].rowNumber, schema.COL_USER.DIPERBARUI_PADA + 1).setValue(nowStr);
        SpreadsheetApp.flush();
        appendActivityLog_(ss, sess.user || '-', 'Admin', 'Ubah Status User', userId, users[i].username + ' -> ' + nextStatus);
        return { success: true, users: readAllUsersPublic_(ss) };
      }
    }
    throw new Error('User tidak ditemukan.');
  } finally {
    lock.releaseLock();
  }
}

function deleteUserAccount(payload) {
  var sess = requireAdminToken_(payload && payload.token, false, 'Admin');
  var userId = String((payload && payload.userId) || '').trim();
  if (!userId) {
    throw new Error('ID User diperlukan.');
  }

  var lock = LockService.getScriptLock();
  lock.waitLock(10000);

  try {
    var ss = getActiveSpreadsheetSafe_();
    var schema = getAppSchema_();
    var sheet = ss.getSheetByName(schema.SHEETS.PENGGUNA);
    if (!sheet || sheet.getLastRow() < 2) {
      throw new Error('Data pengguna tidak ditemukan.');
    }
    var users = readAllUsersRaw_(ss);
    for (var i = 0; i < users.length; i++) {
      if (users[i].userId === userId) {
        var delUsername = users[i].username;
        sheet.deleteRow(users[i].rowNumber);
        SpreadsheetApp.flush();
        appendActivityLog_(ss, sess.user || '-', 'Admin', 'Hapus User', userId, delUsername);
        return { success: true, users: readAllUsersPublic_(ss) };
      }
    }
    throw new Error('User tidak ditemukan.');
  } finally {
    lock.releaseLock();
  }
}

function getActivityLogs(payload) {
  requireAdminToken_(payload && payload.token, false, 'Admin');

  var ss = getActiveSpreadsheetSafe_();
  var schema = getAppSchema_();
  ensureSheetWithHeaders_(ss, schema.SHEETS.RIWAYAT, schema.HEADERS.RIWAYAT);
  var sheet = ss.getSheetByName(schema.SHEETS.RIWAYAT);

  var search = String((payload && payload.search) || '').trim().toLowerCase();
  var roleFilter = String((payload && payload.roleFilter) || 'ALL').trim();
  var dateFrom = String((payload && payload.dateFrom) || '').trim();
  var dateTo = String((payload && payload.dateTo) || '').trim();
  var limit = Math.max(1, Math.min(100, Number((payload && payload.limit) || 20)));
  var offset = Math.max(0, Number((payload && payload.offset) || 0));

  if (!sheet || sheet.getLastRow() < 2) {
    return { success: true, logs: [], totalCount: 0, filteredCount: 0, limit: limit, offset: offset };
  }

  var rawRows = sheet.getRange(2, 1, sheet.getLastRow() - 1, schema.HEADERS.RIWAYAT.length).getDisplayValues();
  var matched = [];

  for (var i = rawRows.length - 1; i >= 0; i--) {
    var r = rawRows[i];
    var logId = r[schema.COL_LOG.LOG_ID] || '';
    var waktu = r[schema.COL_LOG.WAKTU] || '';
    var aktor = r[schema.COL_LOG.AKTOR] || '';
    var peran = r[schema.COL_LOG.PERAN] || '';
    var aksi = r[schema.COL_LOG.AKSI] || '';
    var target = r[schema.COL_LOG.TARGET] || '';
    var detail = r[schema.COL_LOG.DETAIL] || '';
    if (!logId && !waktu) continue;

    if (roleFilter !== 'ALL' && peran !== roleFilter) continue;
    var rowDate = waktu.slice(0, 10);
    if (dateFrom && rowDate < dateFrom) continue;
    if (dateTo && rowDate > dateTo) continue;

    if (search) {
      var hay = [logId, waktu, aktor, peran, aksi, target, detail].join(' ').toLowerCase();
      if (hay.indexOf(search) === -1) continue;
    }

    matched.push({
      logId: logId,
      waktu: waktu,
      aktor: aktor,
      peran: peran,
      aksi: aksi,
      target: target,
      detail: detail
    });
  }

  var paged = matched.slice(offset, offset + limit);
  return {
    success: true,
    logs: paged,
    totalCount: rawRows.length,
    filteredCount: matched.length,
    limit: limit,
    offset: offset
  };
}

/* ============================================================================
 * INTERNAL HELPERS (SAFE DATA ACCESS, LOCK, SANITIZE, INDEX MAPPING)
 * ============================================================================ */

function getActiveSpreadsheetSafe_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!ss) {
    throw new Error('Spreadsheet aktif tidak ditemukan. Pastikan script terikat pada Google Sheets.');
  }
  return ss;
}

function getWebAppBaseUrl_() {
  try {
    return ScriptApp.getService().getUrl() || '';
  } catch (err) {
    return '';
  }
}

function ensureBaseInitializedIfEmpty_(ss) {
  var schema = getAppSchema_();
  var master = ss.getSheetByName(schema.SHEETS.MASTER_FORM);
  var settings = ss.getSheetByName(schema.SHEETS.PENGATURAN);
  if (!master || !settings) {
    setupDatabase();
    return;
  }
  if (!ss.getSheetByName(schema.SHEETS.PENGGUNA)) {
    ensureSheetWithHeaders_(ss, schema.SHEETS.PENGGUNA, schema.HEADERS.PENGGUNA);
    SpreadsheetApp.flush();
  }
  if (!ss.getSheetByName(schema.SHEETS.RIWAYAT)) {
    ensureSheetWithHeaders_(ss, schema.SHEETS.RIWAYAT, schema.HEADERS.RIWAYAT);
    SpreadsheetApp.flush();
  }
  // Safe Migration otomatis jika ada penambahan kolom baru di MasterForm (mis. BatasWaktu)
  if (master.getLastColumn() < schema.HEADERS.MASTER_FORM.length) {
    ensureSheetWithHeaders_(ss, schema.SHEETS.MASTER_FORM, schema.HEADERS.MASTER_FORM);
    SpreadsheetApp.flush();
  }
}

function isFormDeadlinePassed_(batasWaktuStr) {
  if (!batasWaktuStr) return false;
  var ms = new Date(String(batasWaktuStr).trim()).getTime();
  if (isNaN(ms)) return false;
  return new Date().getTime() >= ms;
}

function autoCloseExpiredForms_(ss) {
  var schema = getAppSchema_();
  var master = ss.getSheetByName(schema.SHEETS.MASTER_FORM);
  if (!master || master.getLastRow() < 2) return;

  var totalCols = Math.max(master.getLastColumn(), schema.HEADERS.MASTER_FORM.length);
  var rows = master.getRange(2, 1, master.getLastRow() - 1, totalCols).getDisplayValues();
  var nowStr = formatJakartaTime_(new Date());
  var changed = false;

  for (var i = 0; i < rows.length; i++) {
    var status = rows[i][schema.COL_FORM.STATUS];
    var batasWaktu = rows[i][schema.COL_FORM.BATAS_WAKTU] || '';
    if (status === 'Aktif' && isFormDeadlinePassed_(batasWaktu)) {
      master.getRange(i + 2, schema.COL_FORM.STATUS + 1).setValue('Nonaktif');
      master.getRange(i + 2, schema.COL_FORM.DIPERBARUI_PADA + 1).setValue(nowStr);
      changed = true;
    }
  }

  if (changed) {
    SpreadsheetApp.flush();
  }
}

function readSystemSettings_(ss) {
  var schema = getAppSchema_();
  var sheet = ss.getSheetByName(schema.SHEETS.PENGATURAN);
  var defaultBrand = 'BAN PDM PROVINSI NUSA TENGGARA TIMUR';
  var result = {
    namaInstansi: defaultBrand,
    subjudulInstansi: 'Portal Formulir & Daftar Hadir Digital',
    logoData: '',
    temaAktif: 'ntt-sabana',
    googleClientId: ''
  };

  if (!sheet || sheet.getLastRow() < 2) {
    return result;
  }

  var rows = sheet.getRange(2, 1, sheet.getLastRow() - 1, schema.HEADERS.PENGATURAN.length).getDisplayValues();
  for (var i = 0; i < rows.length; i++) {
    var key = rows[i][schema.COL_SETTING.KUNCI];
    var val = rows[i][schema.COL_SETTING.NILAI];
    if (key === 'NamaInstansi' && val) result.namaInstansi = val;
    if (key === 'SubjudulInstansi') result.subjudulInstansi = val;
    if (key === 'LogoData') result.logoData = val;
    if (key === 'TemaAktif' && val) result.temaAktif = normalizeThemeId_(val);
    if (key === 'GoogleClientId') result.googleClientId = String(val || '').trim();
  }

  // Migrasi satu kali dari label default v1 ('BAN PDM') ke nama resmi provinsi NTT
  var props = PropertiesService.getScriptProperties();
  if (props.getProperty('MIGRATED_BRAND_NTT_V20') !== '1') {
    if (result.namaInstansi === 'BAN PDM') {
      result.namaInstansi = defaultBrand;
      try {
        upsertSettingRow_(sheet, schema, 'NamaInstansi', defaultBrand, formatJakartaTime_(new Date()));
        SpreadsheetApp.flush();
      } catch (e) {}
    }
    props.setProperty('MIGRATED_BRAND_NTT_V20', '1');
  }

  return result;
}

function normalizeThemeId_(rawTheme) {
  var allowed = ['ntt-sabana', 'ntt-komodo', 'ntt-kelimutu', 'ntt-malam-waerebo', 'ntt-tenun-laut'];
  var t = String(rawTheme || '').trim().toLowerCase();
  return (allowed.indexOf(t) !== -1) ? t : 'ntt-sabana';
}

function upsertSettingRow_(sheet, schema, key, value, nowStr) {
  var lastRow = sheet.getLastRow();
  if (lastRow >= 2) {
    var rows = sheet.getRange(2, 1, lastRow - 1, schema.HEADERS.PENGATURAN.length).getDisplayValues();
    for (var i = 0; i < rows.length; i++) {
      if (rows[i][schema.COL_SETTING.KUNCI] === key) {
        sheet.getRange(i + 2, 1, 1, 3).setValues([[key, value, nowStr]]);
        return;
      }
    }
  }
  sheet.appendRow([key, value, nowStr]);
}

function readAllForms_(ss) {
  var schema = getAppSchema_();
  var sheet = ss.getSheetByName(schema.SHEETS.MASTER_FORM);
  if (!sheet || sheet.getLastRow() < 2) {
    return [];
  }

  var rows = sheet.getRange(2, 1, sheet.getLastRow() - 1, schema.HEADERS.MASTER_FORM.length).getDisplayValues();
  var list = [];
  for (var i = 0; i < rows.length; i++) {
    if (!rows[i][schema.COL_FORM.FORM_ID]) continue;
    list.push(parseFormRow_(rows[i], schema));
  }
  return list;
}

function findFormById_(ss, formId) {
  var all = readAllForms_(ss);
  for (var i = 0; i < all.length; i++) {
    if (all[i].formId === formId) {
      return all[i];
    }
  }
  return null;
}

function parseFormRow_(row, schema) {
  return {
    formId: row[schema.COL_FORM.FORM_ID],
    judul: row[schema.COL_FORM.JUDUL],
    kategori: row[schema.COL_FORM.KATEGORI] || 'Lainnya',
    deskripsi: row[schema.COL_FORM.DESKRIPSI] || '',
    status: row[schema.COL_FORM.STATUS] || 'Aktif',
    namaSheetRespon: row[schema.COL_FORM.NAMA_SHEET],
    kolom: safeParseJson_(row[schema.COL_FORM.KONFIG_KOLOM], []),
    dibuatPada: row[schema.COL_FORM.DIBUAT_PADA] || '',
    diperbaruiPada: row[schema.COL_FORM.DIPERBARUI_PADA] || '',
    batasWaktu: (row.length > schema.COL_FORM.BATAS_WAKTU) ? (row[schema.COL_FORM.BATAS_WAKTU] || '') : ''
  };
}

function toPublicFormView_(form) {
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

function countFormSubmissions_(ss, rawSheetName) {
  var sheet = ss.getSheetByName(sanitizeSheetName_(rawSheetName));
  if (!sheet) return 0;
  return Math.max(0, sheet.getLastRow() - 1);
}

function queryResponseRows_(ss, form, searchLower, dateFrom, dateTo) {
  var schema = getAppSchema_();
  var sheet = ss.getSheetByName(sanitizeSheetName_(form.namaSheetRespon));
  if (!sheet || sheet.getLastRow() < 2) {
    return { rows: [], totalCount: 0 };
  }

  var totalCols = Math.max(2, sheet.getLastColumn());
  var rawRows = sheet.getRange(2, 1, sheet.getLastRow() - 1, totalCols).getDisplayValues();
  var totalCount = rawRows.length;
  var matched = [];

  for (var i = rawRows.length - 1; i >= 0; i--) {
    var r = rawRows[i];
    var submisiId = r[schema.COL_RESPON.SUBMISI_ID] || '';
    var waktuIsi = r[schema.COL_RESPON.WAKTU_ISI] || '';
    if (!submisiId && !waktuIsi) continue;

    // Filter tanggal (yyyy-MM-dd)
    var rowDate = waktuIsi.slice(0, 10);
    if (dateFrom && rowDate < dateFrom) continue;
    if (dateTo && rowDate > dateTo) continue;

    var valuesMap = {};
    var textChunks = [submisiId, waktuIsi];
    for (var k = 0; k < form.kolom.length; k++) {
      var col = form.kolom[k];
      var cellVal = (col.colIndex < r.length) ? r[col.colIndex] : '';
      valuesMap[col.id] = cellVal;
      if (col.tipe !== 'signature' && cellVal && cellVal.indexOf('data:image/') !== 0) {
        textChunks.push(cellVal);
      }
    }

    if (searchLower) {
      var haystack = textChunks.join(' ').toLowerCase();
      if (haystack.indexOf(searchLower) === -1) {
        continue;
      }
    }

    matched.push({
      submisiId: submisiId,
      waktuIsi: waktuIsi,
      values: valuesMap
    });
  }

  return {
    rows: matched,
    totalCount: totalCount
  };
}

/**
 * Menjaga agar posisi colIndex setiap kolom di sheet respon selalu sinkron
 * dan kolom baru selalu ditambahkan di sisi kanan tanpa menggeser data lama.
 */
function ensureResponseSheetColumnsByIndex_(ss, rawSheetName, fields, previousFields) {
  var sheetName = sanitizeSheetName_(rawSheetName);
  var sheet = ss.getSheetByName(sheetName);
  var maxColIdx = 1;
  for (var i = 0; i < fields.length; i++) {
    if (fields[i].colIndex > maxColIdx) maxColIdx = fields[i].colIndex;
  }

  var headerRow = [];
  for (var c = 0; c <= maxColIdx; c++) {
    headerRow.push('');
  }
  headerRow[0] = 'SubmisiId';
  headerRow[1] = 'WaktuIsi';

  // Pertahankan label kolom terdahulu yang mungkin tidak lagi aktif di UI agar header sheet tetap terbaca
  if (previousFields && previousFields.length) {
    for (var p = 0; p < previousFields.length; p++) {
      var prev = previousFields[p];
      if (prev.colIndex <= maxColIdx && !headerRow[prev.colIndex]) {
        headerRow[prev.colIndex] = prev.label;
      }
    }
  }

  for (var f = 0; f < fields.length; f++) {
    headerRow[fields[f].colIndex] = fields[f].label;
  }

  if (!sheet) {
    sheet = ss.insertSheet(sheetName);
    sheet.getRange(1, 1, 1, headerRow.length).setValues([headerRow]);
    formatHeaderRow_(sheet, headerRow.length);
    sheet.setFrozenRows(1);
    return;
  }

  // Perbarui baris header sesuai posisi colIndex tanpa menyentuh baris data (>=2)
  sheet.getRange(1, 1, 1, headerRow.length).setValues([headerRow]);
  formatHeaderRow_(sheet, headerRow.length);
}

function buildResponseSheetHeaders_(fields) {
  var maxColIdx = 1;
  for (var i = 0; i < fields.length; i++) {
    if (fields[i].colIndex > maxColIdx) maxColIdx = fields[i].colIndex;
  }
  var headers = [];
  for (var c = 0; c <= maxColIdx; c++) {
    headers.push('Kolom' + (c + 1));
  }
  headers[0] = 'SubmisiId';
  headers[1] = 'WaktuIsi';
  for (var f = 0; f < fields.length; f++) {
    headers[fields[f].colIndex] = fields[f].label;
  }
  return headers;
}

/**
 * Generator ID Sekuensial (MAX + 1) untuk mencegah duplikasi jika baris sebelumnya dihapus.
 */
function generateNextSequentialId_(sheet, idColIndex, prefix) {
  var lastRow = sheet.getLastRow();
  var maxSeq = 0;

  if (lastRow >= 2) {
    var vals = sheet.getRange(2, idColIndex + 1, lastRow - 1, 1).getDisplayValues();
    for (var i = 0; i < vals.length; i++) {
      var idVal = String(vals[i][0] || '').trim();
      if (idVal.indexOf(prefix) === 0) {
        var numPart = parseInt(idVal.slice(prefix.length), 10);
        if (!isNaN(numPart) && numPart > maxSeq) {
          maxSeq = numPart;
        }
      }
    }
  }

  var nextNum = maxSeq + 1;
  var padded = ('000' + nextNum).slice(-3);
  if (nextNum > 999) {
    padded = String(nextNum);
  }
  return prefix + padded;
}

function validateFieldValue_(col, rawVal) {
  if (col.tipe === 'pdf') {
    var hasPdf = Boolean(rawVal && typeof rawVal === 'object' && rawVal.dataUrl);
    if (col.wajib && !hasPdf) {
      throw new Error('File PDF pada kolom "' + col.label + '" wajib diunggah.');
    }
    if (!hasPdf) return;

    var pdfDataUrl = String(rawVal.dataUrl || '');
    if (pdfDataUrl.indexOf('data:application/pdf;base64,') !== 0) {
      throw new Error('File pada "' + col.label + '" harus berformat PDF (.pdf).');
    }
    // Perkiraan ukuran biner dari base64 (~3/4 panjang karakter)
    var b64Len = pdfDataUrl.length - 'data:application/pdf;base64,'.length;
    if (b64Len > 7500000) {
      throw new Error('Ukuran file PDF pada "' + col.label + '" melebihi batas maksimal 5 MB.');
    }
    return;
  }

  var isArray = Array.isArray(rawVal);
  var strVal = isArray ? rawVal.join(', ').trim() : String(rawVal == null ? '' : rawVal).trim();

  if (col.wajib && !strVal) {
    throw new Error('Kolom "' + col.label + '" wajib diisi.');
  }
  if (!strVal) return;

  if (col.tipe === 'email') {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(strVal)) {
      throw new Error('Format email pada "' + col.label + '" tidak valid.');
    }
  } else if (col.tipe === 'number') {
    if (isNaN(Number(strVal))) {
      throw new Error('Kolom "' + col.label + '" harus berupa angka.');
    }
  } else if (col.tipe === 'signature') {
    if (strVal.indexOf('data:image/png;base64,') !== 0) {
      throw new Error('Format tanda tangan pada "' + col.label + '" tidak valid.');
    }
    if (strVal.length > 48000) {
      throw new Error('Ukuran tanda tangan terlalu besar, silakan ulangi goresan.');
    }
  } else if (strVal.length > 5000) {
    throw new Error('Isian pada "' + col.label + '" terlalu panjang (maks. 5000 karakter).');
  }
}

function getOrCreatePdfFolder_(folderName) {
  var folders = DriveApp.getFoldersByName(folderName);
  if (folders.hasNext()) {
    return folders.next();
  }
  return DriveApp.createFolder(folderName);
}

function savePdfToDrive_(pdfObj, formId, submisiId, fieldLabel) {
  var dataUrl = String((pdfObj && pdfObj.dataUrl) || '');
  var prefix = 'data:application/pdf;base64,';
  if (dataUrl.indexOf(prefix) !== 0) {
    throw new Error('Format file PDF tidak valid.');
  }
  var base64Part = dataUrl.slice(prefix.length);
  var rawName = sanitizePlainText_((pdfObj && pdfObj.fileName) || 'dokumen.pdf', 80).replace(/[^A-Za-z0-9._-]/g, '_');
  if (rawName.toLowerCase().slice(-4) !== '.pdf') {
    rawName += '.pdf';
  }
  var finalName = submisiId + '-' + formId + '-' + rawName;

  try {
    var bytes = Utilities.base64Decode(base64Part);
    var blob = Utilities.newBlob(bytes, 'application/pdf', finalName);
    var folder = getOrCreatePdfFolder_('Upload Formulir BAN PDM');
    var file = folder.createFile(blob);
    file.setDescription('Upload form ' + formId + ' (' + fieldLabel + ') - ' + submisiId);
    file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
    return file.getUrl();
  } catch (err) {
    throw new Error('Gagal menyimpan PDF ke Google Drive. Pastikan izin Drive sudah aktif (jalankan otorisasiDrive di Apps Script Editor). Detail: ' + (err.message || err));
  }
}

function sanitizeCellForSheet_(rawVal, tipe) {
  if (Array.isArray(rawVal)) {
    rawVal = rawVal.join(', ');
  }
  var s = String(rawVal == null ? '' : rawVal).trim();
  if (!s) return '';

  if (tipe === 'signature') {
    return s;
  }
  if (tipe === 'number') {
    return Number(s);
  }
  // Cegah formula injection Google Sheets (=, +, -, @) sekaligus menjaga nomor +62 tampil utuh
  var firstChar = s.charAt(0);
  if (firstChar === '=' || firstChar === '+' || firstChar === '-' || firstChar === '@') {
    return "'" + s;
  }
  return s;
}

function sanitizePlainText_(val, maxLen) {
  var s = String(val == null ? '' : val).replace(/[\r\n\t]+/g, ' ').trim();
  if (maxLen && s.length > maxLen) {
    return s.slice(0, maxLen);
  }
  return s;
}

function sanitizeSheetName_(rawName) {
  // Hapus karakter '_' dan karakter terlarang Google Sheets
  var clean = String(rawName || 'ResponForm').replace(/[_\[\]\*\?\/\\:]/g, '').trim();
  if (!clean) clean = 'ResponForm';
  return clean.slice(0, 90);
}

function normalizeFieldType_(tipe) {
  var allowed = ['text', 'textarea', 'number', 'date', 'email', 'tel', 'select', 'radio', 'checkbox', 'signature', 'pdf'];
  var t = String(tipe || 'text').toLowerCase().trim();
  return (allowed.indexOf(t) !== -1) ? t : 'text';
}

function formatJakartaTime_(dateObj) {
  return Utilities.formatDate(dateObj, getAppSchema_().TIMEZONE, 'yyyy-MM-dd HH:mm:ss');
}

function safeParseJson_(str, fallback) {
  try {
    if (!str) return fallback;
    return JSON.parse(str);
  } catch (e) {
    return fallback;
  }
}

/* ============================================================================
 * HASHING PIN & SESSION TOKEN HELPERS
 * ============================================================================ */

function isAdminPinConfigured_() {
  var props = PropertiesService.getScriptProperties();
  return Boolean(props.getProperty('ADMIN_PIN_HASH') && props.getProperty('ADMIN_PIN_SALT'));
}

function isAdminUsernameConfigured_() {
  var props = PropertiesService.getScriptProperties();
  return Boolean(props.getProperty('ADMIN_USERNAME'));
}

function getAdminUsername_() {
  return String(PropertiesService.getScriptProperties().getProperty('ADMIN_USERNAME') || '').trim();
}

function saveAdminUsername_(username) {
  PropertiesService.getScriptProperties().setProperty('ADMIN_USERNAME', String(username || '').trim());
}

function verifyAdminUsername_(inputUser) {
  var stored = getAdminUsername_().toLowerCase();
  var provided = String(inputUser || '').trim().toLowerCase();
  return Boolean(stored && provided && stored === provided);
}

function saveHashedAdminPin_(plainPin) {
  var props = PropertiesService.getScriptProperties();
  var salt = Utilities.getUuid();
  var hash = computeSha256Hex_(salt + ':' + plainPin);
  props.setProperty('ADMIN_PIN_SALT', salt);
  props.setProperty('ADMIN_PIN_HASH', hash);
}

function verifyHashedAdminPin_(plainPin) {
  var props = PropertiesService.getScriptProperties();
  var salt = props.getProperty('ADMIN_PIN_SALT');
  var expectedHash = props.getProperty('ADMIN_PIN_HASH');
  if (!salt || !expectedHash) return false;
  var actualHash = computeSha256Hex_(salt + ':' + plainPin);
  return actualHash === expectedHash;
}

function computeSha256Hex_(inputStr) {
  var rawBytes = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, inputStr, Utilities.Charset.UTF_8);
  var hex = '';
  for (var i = 0; i < rawBytes.length; i++) {
    var byteVal = rawBytes[i];
    if (byteVal < 0) byteVal += 256;
    var part = byteVal.toString(16);
    if (part.length === 1) part = '0' + part;
    hex += part;
  }
  return hex;
}

function getAdminSessionTtlSec_() {
  return 300; // Maksimal 5 menit idle tanpa aktivitas Admin
}

function getAdminSessionEpoch_() {
  return String(PropertiesService.getScriptProperties().getProperty('ADMIN_SESSION_EPOCH') || '1');
}

function bumpAdminSessionEpoch_() {
  var nextEpoch = String((parseInt(getAdminSessionEpoch_(), 10) || 1) + 1);
  PropertiesService.getScriptProperties().setProperty('ADMIN_SESSION_EPOCH', nextEpoch);
  return nextEpoch;
}

function assertLoginNotRateLimited_() {
  if (CacheService.getScriptCache().get('ADMIN_LOGIN_LOCK') === '1') {
    throw new Error('Terlalu banyak percobaan login gagal. Silakan tunggu 5 menit sebelum mencoba lagi.');
  }
}

function recordFailedLoginAttempt_() {
  var cache = CacheService.getScriptCache();
  var count = (parseInt(cache.get('ADMIN_LOGIN_FAILS') || '0', 10) || 0) + 1;
  if (count >= 5) {
    cache.put('ADMIN_LOGIN_LOCK', '1', 300);
    cache.remove('ADMIN_LOGIN_FAILS');
  } else {
    cache.put('ADMIN_LOGIN_FAILS', String(count), 300);
  }
}

function clearFailedLoginAttempts_() {
  var cache = CacheService.getScriptCache();
  cache.remove('ADMIN_LOGIN_FAILS');
  cache.remove('ADMIN_LOGIN_LOCK');
}

function verifySaltedHash_(salt, plainPin, expectedHash) {
  if (!salt || !expectedHash || !plainPin) return false;
  return computeSha256Hex_(String(salt) + ':' + String(plainPin)) === String(expectedHash);
}

function readAllUsersRaw_(ss) {
  var schema = getAppSchema_();
  var sheet = ss.getSheetByName(schema.SHEETS.PENGGUNA);
  if (!sheet || sheet.getLastRow() < 2) return [];
  var rows = sheet.getRange(2, 1, sheet.getLastRow() - 1, schema.HEADERS.PENGGUNA.length).getDisplayValues();
  var list = [];
  for (var i = 0; i < rows.length; i++) {
    var r = rows[i];
    if (!r[schema.COL_USER.USER_ID] || !r[schema.COL_USER.USERNAME]) continue;
    list.push({
      rowNumber: i + 2,
      userId: r[schema.COL_USER.USER_ID],
      username: r[schema.COL_USER.USERNAME],
      namaLengkap: r[schema.COL_USER.NAMA_LENGKAP] || '',
      role: r[schema.COL_USER.ROLE] || 'User',
      pinSalt: r[schema.COL_USER.PIN_SALT] || '',
      pinHash: r[schema.COL_USER.PIN_HASH] || '',
      status: r[schema.COL_USER.STATUS] || 'Aktif',
      emailGoogle: r[schema.COL_USER.EMAIL_GOOGLE] || '',
      dibuatPada: r[schema.COL_USER.DIBUAT_PADA] || '',
      diperbaruiPada: r[schema.COL_USER.DIPERBARUI_PADA] || ''
    });
  }
  return list;
}

function readAllUsersPublic_(ss) {
  return readAllUsersRaw_(ss).map(function (u) {
    return {
      userId: u.userId,
      username: u.username,
      namaLengkap: u.namaLengkap,
      role: u.role,
      status: u.status,
      emailGoogle: u.emailGoogle,
      dibuatPada: u.dibuatPada,
      diperbaruiPada: u.diperbaruiPada
    };
  });
}

function findUserByUsername_(ss, username) {
  var target = String(username || '').trim().toLowerCase();
  if (!target) return null;
  var users = readAllUsersRaw_(ss);
  for (var i = 0; i < users.length; i++) {
    if (users[i].username.toLowerCase() === target) {
      return users[i];
    }
  }
  return null;
}

function findUserByGoogleEmail_(ss, email) {
  var target = String(email || '').trim().toLowerCase();
  if (!target) return null;
  var users = readAllUsersRaw_(ss);
  for (var i = 0; i < users.length; i++) {
    if (users[i].emailGoogle && users[i].emailGoogle.toLowerCase() === target) {
      return users[i];
    }
  }
  return null;
}

function appendActivityLog_(ss, aktor, peran, aksi, target, detail) {
  try {
    var schema = getAppSchema_();
    ensureSheetWithHeaders_(ss, schema.SHEETS.RIWAYAT, schema.HEADERS.RIWAYAT);
    var sheet = ss.getSheetByName(schema.SHEETS.RIWAYAT);
    var now = new Date();
    var nowStr = formatJakartaTime_(now);
    var dateKey = Utilities.formatDate(now, schema.TIMEZONE, 'yyyyMMdd');
    var logId = generateNextSequentialId_(sheet, schema.COL_LOG.LOG_ID, 'LOG-' + dateKey + '-');
    sheet.appendRow([
      logId,
      nowStr,
      sanitizeCellForSheet_(sanitizePlainText_(aktor || '-', 80), 'text'),
      sanitizeCellForSheet_(sanitizePlainText_(peran || '-', 30), 'text'),
      sanitizeCellForSheet_(sanitizePlainText_(aksi || '-', 80), 'text'),
      sanitizeCellForSheet_(sanitizePlainText_(target || '-', 100), 'text'),
      sanitizeCellForSheet_(sanitizePlainText_(detail || '', 260), 'text')
    ]);
    SpreadsheetApp.flush();
  } catch (err) {
    Logger.log('appendActivityLog_ gagal: ' + (err && err.message ? err.message : err));
  }
}

function createAdminSessionToken_(authMethod, actorLabel, role) {
  var token = Utilities.getUuid();
  var ttlSec = getAdminSessionTtlSec_();
  var nowMs = new Date().getTime();
  var expiresAt = nowMs + (ttlSec * 1000);
  var cleanRole = (role === 'User') ? 'User' : 'Admin';
  var payload = {
    epoch: getAdminSessionEpoch_(),
    user: String(actorLabel || ''),
    role: cleanRole,
    method: String(authMethod || 'pin'),
    issuedAt: nowMs,
    lastActiveAt: nowMs,
    expiresAt: expiresAt
  };
  CacheService.getScriptCache().put('ADMIN_TOKEN_' + token, JSON.stringify(payload), ttlSec);
  return {
    token: token,
    expiresAt: expiresAt,
    ttlSec: ttlSec
  };
}

function getValidAdminSession_(token, refreshMode) {
  if (!token) return null;
  var cacheKey = 'ADMIN_TOKEN_' + String(token);
  var cache = CacheService.getScriptCache();
  var raw = cache.get(cacheKey);
  if (!raw) return null;

  var session = safeParseJson_(raw, null);
  if (!session || typeof session !== 'object') return null;
  if (String(session.epoch || '') !== getAdminSessionEpoch_()) return null;

  var nowMs = new Date().getTime();
  if (nowMs > Number(session.expiresAt || 0)) {
    cache.remove(cacheKey);
    return null;
  }

  if (refreshMode) {
    var ttlSec = getAdminSessionTtlSec_();
    var sinceLastRefresh = nowMs - Number(session.lastActiveAt || 0);
    if (refreshMode === 'force' || sinceLastRefresh >= 20000) {
      session.lastActiveAt = nowMs;
      session.expiresAt = nowMs + (ttlSec * 1000);
      cache.put(cacheKey, JSON.stringify(session), ttlSec);
    }
  }

  return session;
}

function isValidAdminToken_(token) {
  return Boolean(getValidAdminSession_(token, false));
}

function requireAdminToken_(token, forceRefresh, requiredRole) {
  var sess = getValidAdminSession_(token, forceRefresh ? 'force' : true);
  if (!sess) {
    throw new Error('Sesi Admin telah berakhir (batas 5 menit). Silakan login kembali.');
  }
  if (requiredRole === 'Admin' && (sess.role || 'Admin') !== 'Admin') {
    throw new Error('Akses ditolak. Menu atau fitur ini hanya dapat diakses oleh Admin.');
  }
  return sess;
}

function getAdminGoogleEmailsList_() {
  var raw = String(PropertiesService.getScriptProperties().getProperty('ADMIN_GOOGLE_EMAILS') || '');
  var parts = raw.split(/[,\n;]+/);
  var list = [];
  for (var i = 0; i < parts.length; i++) {
    var em = String(parts[i] || '').trim().toLowerCase();
    if (em && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em) && list.indexOf(em) === -1) {
      list.push(em);
    }
  }
  return list;
}

function getAdminGoogleEmails_() {
  return getAdminGoogleEmailsList_().join(', ');
}

function saveAdminGoogleEmails_(rawInput) {
  var raw = String(rawInput || '');
  var parts = raw.split(/[,\n;]+/);
  var clean = [];
  for (var i = 0; i < parts.length; i++) {
    var em = String(parts[i] || '').trim().toLowerCase();
    if (!em) continue;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) {
      throw new Error('Format email Google Admin tidak valid: ' + em);
    }
    if (clean.indexOf(em) === -1) clean.push(em);
  }
  PropertiesService.getScriptProperties().setProperty('ADMIN_GOOGLE_EMAILS', clean.join(','));
}
