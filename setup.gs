/**
 * setup.gs — Inisialisasi Database & Safe Migration (Idempoten & Non-Destruktif)
 * Portal Formulir Dinamis BAN PDM
 *
 * Cara penggunaan pertama kali:
 * 1. Buka Google Sheets target -> Extensions -> Apps Script.
 * 2. Jalankan fungsi setupDatabase() satu kali dan beri izin akses.
 * 3. Aman dijalankan berulang kali saat ada pembaruan versi (Safe Migration).
 */

/**
 * Menjalankan inisialisasi seluruh sheet inti dan formulir contoh secara aman.
 * Tidak akan menghapus atau menimpa data pengguna yang sudah ada.
 */
function setupDatabase() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!ss) {
    throw new Error('Script ini harus terikat (bound) pada Google Sheets atau gunakan SpreadsheetApp.openById().');
  }

  var schema = getAppSchema_();
  var nowStr = formatJakartaTime_(new Date());

  // 1. Safe Migration Tab MasterForm
  var masterCreatedEmpty = ensureSheetWithHeaders_(
    ss,
    schema.SHEETS.MASTER_FORM,
    schema.HEADERS.MASTER_FORM
  );

  // 2. Safe Migration Tab PengaturanSistem
  var settingsCreatedEmpty = ensureSheetWithHeaders_(
    ss,
    schema.SHEETS.PENGATURAN,
    schema.HEADERS.PENGATURAN
  );

  // 2b. Safe Migration Tab PenggunaSistem & RiwayatAktivitas
  ensureSheetWithHeaders_(
    ss,
    schema.SHEETS.PENGGUNA,
    schema.HEADERS.PENGGUNA
  );
  ensureSheetWithHeaders_(
    ss,
    schema.SHEETS.RIWAYAT,
    schema.HEADERS.RIWAYAT
  );

  if (settingsCreatedEmpty) {
    var settingsSheet = ss.getSheetByName(schema.SHEETS.PENGATURAN);
    settingsSheet.getRange(2, 1, 3, 3).setValues([
      ['NamaInstansi', 'BAN PDM PROVINSI NUSA TENGGARA TIMUR', nowStr],
      ['SubjudulInstansi', 'Portal Formulir & Daftar Hadir Digital', nowStr],
      ['LogoData', '', nowStr]
    ]);
    formatHeaderRow_(settingsSheet, schema.HEADERS.PENGATURAN.length);
  }

  // 3. Isi 2 Formulir Contoh HANYA jika MasterForm benar-benar masih kosong
  if (masterCreatedEmpty) {
    var masterSheet = ss.getSheetByName(schema.SHEETS.MASTER_FORM);
    var sampleForms = buildDefaultSampleForms_(nowStr);

    for (var i = 0; i < sampleForms.length; i++) {
      var item = sampleForms[i];
      masterSheet.appendRow([
        item.formId,
        item.judul,
        item.kategori,
        item.deskripsi,
        item.status,
        item.namaSheetRespon,
        JSON.stringify(item.kolom),
        nowStr,
        nowStr
      ]);

      // Buat tab respon masing-masing form contoh (tanpa karakter '_')
      var responHeaders = ['SubmisiId', 'WaktuIsi'];
      for (var k = 0; k < item.kolom.length; k++) {
        responHeaders.push(item.kolom[k].label);
      }
      ensureSheetWithHeaders_(ss, item.namaSheetRespon, responHeaders);
    }
    formatHeaderRow_(masterSheet, schema.HEADERS.MASTER_FORM.length);
  } else {
    // Jika MasterForm sudah ada datanya, pastikan setiap tab respon yang terdaftar tetap sinkron
    syncExistingResponseSheets_(ss);
  }

  SpreadsheetApp.flush();
  Logger.log('setupDatabase selesai dengan aman pada: ' + nowStr);
  return {
    success: true,
    message: 'Database Google Sheets berhasil disiapkan dengan aman (Safe Migration).'
  };
}

/**
 * SAKELAR DARURAT EDITOR:
 * Biarkan tetap false agar fungsi reset tidak bisa dipanggil dari console browser (google.script.run).
 * Ubah ke true HANYA sementara di Apps Script Editor saat perlu reset darurat, lalu kembalikan ke false.
 */
var IZINKAN_AKSES_EDITOR_DARURAT_ = false;

/**
 * Helper darurat jika Admin lupa Username atau PIN: jalankan fungsi ini di Apps Script Editor
 * setelah mengubah IZINKAN_AKSES_EDITOR_DARURAT_ menjadi true sementara.
 */
function resetPinAdmin() {
  if (IZINKAN_AKSES_EDITOR_DARURAT_ !== true) {
    throw new Error('Fungsi reset darurat dikunci. Buka setup.gs di Apps Script Editor untuk mengaktifkan sementara.');
  }
  var props = PropertiesService.getScriptProperties();
  props.deleteProperty('ADMIN_USERNAME');
  props.deleteProperty('ADMIN_PIN_HASH');
  props.deleteProperty('ADMIN_PIN_SALT');
  if (typeof bumpAdminSessionEpoch_ === 'function') {
    bumpAdminSessionEpoch_();
  }
  Logger.log('Username & PIN Admin berhasil direset. Kembalikan IZINKAN_AKSES_EDITOR_DARURAT_ ke false sekarang.');
  return { success: true, message: 'Username & PIN Admin direset.' };
}

function resetAkunAdmin() {
  return resetPinAdmin();
}

/**
 * Jalankan fungsi ini 1 kali di Apps Script Editor setelah deploy fitur Upload PDF
 * agar Google Apps Script memiliki izin menyimpan file PDF ke Google Drive.
 */
function otorisasiDrive() {
  var folder = getOrCreatePdfFolder_('Upload Formulir BAN PDM');
  Logger.log('Izin Google Drive aktif. Folder PDF: ' + folder.getName() + ' (' + folder.getId() + ')');
  return { success: true, folderName: folder.getName() };
}

/**
 * Jalankan fungsi ini 1 kali di Apps Script Editor agar Google Apps Script
 * meminta izin UrlFetchApp (script.external_request) untuk verifikasi Login Google.
 */
function otorisasiLoginGoogle() {
  var resp = UrlFetchApp.fetch('https://oauth2.googleapis.com/tokeninfo', { muteHttpExceptions: true });
  Logger.log('Izin UrlFetchApp aktif untuk Login Google. HTTP status cek endpoint: ' + resp.getResponseCode());
  return { success: true };
}

/**
 * Opsional: jalankan di Apps Script Editor (dengan IZINKAN_AKSES_EDITOR_DARURAT_ = true)
 * atau panggil dengan adminToken yang valid.
 */
function setupGoogleAdmin(clientId, allowedEmailsCsv, adminToken) {
  if (IZINKAN_AKSES_EDITOR_DARURAT_ !== true) {
    requireAdminToken_(adminToken);
  }
  var ss = getActiveSpreadsheetSafe_();
  var schema = getAppSchema_();
  ensureSheetWithHeaders_(ss, schema.SHEETS.PENGATURAN, schema.HEADERS.PENGATURAN);
  var sheet = ss.getSheetByName(schema.SHEETS.PENGATURAN);
  var nowStr = formatJakartaTime_(new Date());

  if (clientId) {
    upsertSettingRow_(sheet, schema, 'GoogleClientId', String(clientId).trim(), nowStr);
  }
  if (allowedEmailsCsv) {
    saveAdminGoogleEmails_(allowedEmailsCsv);
  }
  SpreadsheetApp.flush();
  return {
    success: true,
    googleClientId: readSystemSettings_(ss).googleClientId,
    adminGoogleEmails: getAdminGoogleEmails_()
  };
}

/**
 * Ekspor seluruh data Google Sheets menjadi JSON untuk dimigrasikan ke Supabase.
 * Jalankan di Apps Script Editor (IZINKAN_AKSES_EDITOR_DARURAT_ = true) atau pakai adminToken valid.
 */
function exportMigrationBundle(adminToken) {
  if (IZINKAN_AKSES_EDITOR_DARURAT_ !== true) {
    requireAdminToken_(adminToken, false, 'Admin');
  }
  var ss = getActiveSpreadsheetSafe_();
  var schema = getAppSchema_();
  var props = PropertiesService.getScriptProperties();

  var settings = readSystemSettings_(ss);
  var forms = readAllForms_(ss);
  var users = readAllUsersRaw_(ss);
  var responses = [];

  for (var i = 0; i < forms.length; i++) {
    var f = forms[i];
    var q = queryResponseRows_(ss, f, '', '', '');
    for (var r = 0; r < q.rows.length; r++) {
      responses.push({
        formId: f.formId,
        submisiId: q.rows[r].submisiId,
        waktuIsi: q.rows[r].waktuIsi,
        answers: q.rows[r].values
      });
    }
  }

  var logs = [];
  var logSheet = ss.getSheetByName(schema.SHEETS.RIWAYAT);
  if (logSheet && logSheet.getLastRow() >= 2) {
    var logRows = logSheet.getRange(2, 1, logSheet.getLastRow() - 1, schema.HEADERS.RIWAYAT.length).getDisplayValues();
    for (var l = 0; l < logRows.length; l++) {
      var lr = logRows[l];
      if (!lr[0] && !lr[1]) continue;
      logs.push({
        logId: lr[0],
        waktuIsi: lr[1],
        aktor: lr[2],
        peran: lr[3],
        aksi: lr[4],
        target: lr[5],
        detail: lr[6]
      });
    }
  }

  var bundle = {
    exportedAt: formatJakartaTime_(new Date()),
    security: {
      ADMIN_USERNAME: props.getProperty('ADMIN_USERNAME') || '',
      ADMIN_PIN_SALT: props.getProperty('ADMIN_PIN_SALT') || '',
      ADMIN_PIN_HASH: props.getProperty('ADMIN_PIN_HASH') || '',
      ADMIN_GOOGLE_EMAILS: props.getProperty('ADMIN_GOOGLE_EMAILS') || '',
      ADMIN_SESSION_EPOCH: props.getProperty('ADMIN_SESSION_EPOCH') || '1'
    },
    settings: settings,
    forms: forms,
    responses: responses,
    users: users,
    logs: logs
  };

  Logger.log('Bundle migrasi siap: ' + forms.length + ' form, ' + responses.length + ' respon, ' + users.length + ' user.');
  return bundle;
}

/**
 * Memastikan sheet tersedia tanpa menghapus/mengosongkan sheet lama.
 * Jika sheet sudah ada dan ada kolom baru, kolom baru ditambahkan di paling kanan.
 * Mengembalikan true jika sheet baru dibuat atau belum memiliki baris data.
 */
function ensureSheetWithHeaders_(ss, rawSheetName, requiredHeaders) {
  var sheetName = sanitizeSheetName_(rawSheetName);
  var sheet = ss.getSheetByName(sheetName);
  var isNewOrEmpty = false;

  if (!sheet) {
    sheet = ss.insertSheet(sheetName);
    sheet.getRange(1, 1, 1, requiredHeaders.length).setValues([requiredHeaders]);
    formatHeaderRow_(sheet, requiredHeaders.length);
    sheet.setFrozenRows(1);
    isNewOrEmpty = true;
  } else {
    var lastRow = sheet.getLastRow();
    var lastCol = sheet.getLastColumn();

    if (lastRow === 0 || lastCol === 0) {
      sheet.getRange(1, 1, 1, requiredHeaders.length).setValues([requiredHeaders]);
      formatHeaderRow_(sheet, requiredHeaders.length);
      sheet.setFrozenRows(1);
      isNewOrEmpty = true;
    } else {
      // Safe Migration: tambah header yang belum ada di posisi paling kanan tanpa menggeser kolom lama
      var currentHeaders = sheet.getRange(1, 1, 1, lastCol).getDisplayValues()[0];
      var existingNormalized = {};
      for (var i = 0; i < currentHeaders.length; i++) {
        existingNormalized[String(currentHeaders[i]).trim().toLowerCase()] = true;
      }

      var missingHeaders = [];
      for (var j = 0; j < requiredHeaders.length; j++) {
        var req = String(requiredHeaders[j]).trim();
        if (!existingNormalized[req.toLowerCase()]) {
          missingHeaders.push(req);
        }
      }

      if (missingHeaders.length > 0) {
        sheet.getRange(1, lastCol + 1, 1, missingHeaders.length).setValues([missingHeaders]);
        formatHeaderRow_(sheet, lastCol + missingHeaders.length);
      }

      isNewOrEmpty = (lastRow < 2);
    }
  }

  return isNewOrEmpty;
}

/**
 * Menyinkronkan tab respon untuk seluruh form yang sudah terdaftar di MasterForm.
 */
function syncExistingResponseSheets_(ss) {
  var schema = getAppSchema_();
  var masterSheet = ss.getSheetByName(schema.SHEETS.MASTER_FORM);
  if (!masterSheet || masterSheet.getLastRow() < 2) {
    return;
  }
  var rows = masterSheet.getRange(2, 1, masterSheet.getLastRow() - 1, schema.HEADERS.MASTER_FORM.length).getDisplayValues();
  for (var i = 0; i < rows.length; i++) {
    var row = rows[i];
    var sheetName = row[schema.COL_FORM.NAMA_SHEET];
    var colsJson = row[schema.COL_FORM.KONFIG_KOLOM];
    if (!sheetName) continue;

    var cols = safeParseJson_(colsJson, []);
    var headers = buildResponseSheetHeaders_(cols);
    ensureSheetWithHeaders_(ss, sheetName, headers);
  }
}

/**
 * Memberi gaya visual rapi pada baris header Google Sheets.
 */
function formatHeaderRow_(sheet, totalCols) {
  if (totalCols < 1) return;
  var headerRange = sheet.getRange(1, 1, 1, totalCols);
  headerRange
    .setBackground('#1E3A8A')
    .setFontColor('#FFFFFF')
    .setFontWeight('bold')
    .setVerticalAlignment('middle');
  sheet.setRowHeight(1, 32);
}

/**
 * Membangun 2 contoh formulir bawaan (Biodata & Daftar Hadir) hanya saat inisialisasi awal.
 */
function buildDefaultSampleForms_(nowStr) {
  var ym = nowStr.slice(0, 7).replace('-', '');
  var formId1 = 'FRM-' + ym + '-001';
  var formId2 = 'FRM-' + ym + '-002';

  return [
    {
      formId: formId1,
      judul: 'Form Biodata Peserta BAN PDM',
      kategori: 'Biodata',
      deskripsi: 'Silakan lengkapi biodata diri Anda secara benar untuk keperluan pendataan resmi BAN PDM.',
      status: 'Aktif',
      namaSheetRespon: 'Respon' + formId1.replace(/[^A-Za-z0-9]/g, ''),
      kolom: [
        { id: 'fld1', colIndex: 2, label: 'Nama Lengkap & Gelar', tipe: 'text', wajib: true, opsi: [], placeholder: 'Contoh: Dr. Siti Aminah, M.Pd.' },
        { id: 'fld2', colIndex: 3, label: 'NIP / NIK', tipe: 'text', wajib: true, opsi: [], placeholder: 'Masukkan nomor identitas' },
        { id: 'fld3', colIndex: 4, label: 'Asal Lembaga / Sekolah / Instansi', tipe: 'text', wajib: true, opsi: [], placeholder: 'Nama sekolah atau instansi' },
        { id: 'fld4', colIndex: 5, label: 'Jabatan / Unsur', tipe: 'select', wajib: true, opsi: ['Asesor BAN PDM', 'Kepala Sekolah / Madrasah', 'Operator / Guru', 'Pengawas / Dinas Pendidikan', 'Lainnya'], placeholder: '' },
        { id: 'fld5', colIndex: 6, label: 'Nomor WhatsApp Aktif', tipe: 'tel', wajib: true, opsi: [], placeholder: '08xxxxxxxxxx' },
        { id: 'fld6', colIndex: 7, label: 'Email Aktif', tipe: 'email', wajib: false, opsi: [], placeholder: 'nama@email.com' }
      ]
    },
    {
      formId: formId2,
      judul: 'Daftar Hadir Kegiatan BAN PDM',
      kategori: 'Daftar Hadir',
      deskripsi: 'Mohon isi daftar hadir dan bubuhkan tanda tangan digital pada kolom yang tersedia.',
      status: 'Aktif',
      namaSheetRespon: 'Respon' + formId2.replace(/[^A-Za-z0-9]/g, ''),
      kolom: [
        { id: 'fld1', colIndex: 2, label: 'Nama Lengkap', tipe: 'text', wajib: true, opsi: [], placeholder: 'Sesuai daftar undangan' },
        { id: 'fld2', colIndex: 3, label: 'Unit Kerja / Instansi', tipe: 'text', wajib: true, opsi: [], placeholder: 'Nama instansi / sekolah' },
        { id: 'fld3', colIndex: 4, label: 'Kabupaten / Kota', tipe: 'text', wajib: true, opsi: [], placeholder: 'Contoh: Kota Bandung' },
        { id: 'fld4', colIndex: 5, label: 'Nomor HP / WhatsApp', tipe: 'tel', wajib: true, opsi: [], placeholder: '08xxxxxxxxxx' },
        { id: 'fld5', colIndex: 6, label: 'Keterangan Kehadiran', tipe: 'radio', wajib: true, opsi: ['Hadir Luring (Tatap Muka)', 'Hadir Daring (Online)'], placeholder: '' },
        { id: 'fld6', colIndex: 7, label: 'Tanda Tangan Digital', tipe: 'signature', wajib: true, opsi: [], placeholder: '' }
      ]
    }
  ];
}
