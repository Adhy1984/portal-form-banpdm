# PRD: Portal Formulir Dinamis BAN PDM

<!-- ZONA ATAS: SPESIFIKASI KEBUTUHAN PRODUK (BLUEPRINT AWAL) -->

## 1. Nama Projek & Problem Statement
- **Nama Projek:** Portal Formulir Dinamis BAN PDM *(nama dapat diubah sesuai keinginan pengguna)*
- **Masalah yang Diselesaikan:**
  Kebutuhan pembuatan dan pengelolaan berbagai jenis formulir (seperti **Form Biodata**, **Daftar Hadir Kegiatan**, registrasi peserta, dan formulir lainnya) secara fleksibel tanpa harus membuat aplikasi baru atau mengedit kode setiap kali kolom pertanyaan berubah. Seluruh data hasil pengisian harus tersimpan otomatis ke **Google Sheets**, memiliki tampilan sederhana yang rapi dengan identitas **Logo BAN PDM**, nyaman dibuka di HP maupun PC, serta mudah dibagikan melalui link khusus maupun QR Code.

---

## 2. Peran Pengguna
1. **Peserta / Pengisi Formulir (Publik)**
   - Mengakses formulir melalui link khusus kegiatan (`?form=FRM-...`) atau memilih dari daftar formulir aktif di beranda.
   - Mengisi kolom formulir (teks, pilihan, tanggal, tanda tangan digital, dll.) tanpa perlu login.
   - Mendapatkan konfirmasi bukti pengisian setelah data tersimpan.
   - Tidak memiliki akses ke pengaturan formulir maupun rekap data peserta lain.

2. **Admin / Panitia BAN PDM**
   - Masuk ke **Panel Admin** menggunakan **PIN/Password Admin**.
   - Membuat formulir baru, mengatur judul/kategori/status aktif, serta merakit kolom-kolom pertanyaan secara dinamis.
   - Membagikan formulir menggunakan **Link Khusus** dan **QR Code otomatis**.
   - Memantau rekap isian peserta, mencari & menyaring data, mengekspor ke **CSV (Excel)**, serta mencetak **Daftar Hadir siap PDF** berlogo BAN PDM.
   - Mengunggah/mengganti **Logo BAN PDM**, mengatur nama instansi, dan mengubah PIN Admin.

---

## 3. Arsitektur & Lingkungan Kerja
- **Platform Utama:** Google Apps Script (GAS) Web App + Google Sheets sebagai database.
- **Saran Arsitektur:** **Monolith (3 Berkas Utama: `code.gs`, `setup.gs`, `index.html`)**.
  - *Alasan:* Paling sederhana dan praktis bagi pengguna untuk dipasang langsung ke Google Apps Script Editor (cukup 3 berkas, tanpa proses build eksternal atau sewa server), namun tetap terstruktur rapi di dalam masing-masing berkas. Jika di masa depan fitur bertambah besar, struktur dapat ditingkatkan menjadi Modular (`css.html`, `js.html`, modul backend terpisah).
- **Perangkat Target:** Responsif Penuh (Mobile HP & Desktop PC/Laptop).
- **Gaya Visual:** Clean & Modern (Anti-AI) — latar terang bersih (Slate/White), aksen **Biru Navy** resmi lembaga, spasi lapang, kartu bersudut halus, serta ikon vektor SVG tajam.

---

## 4. Alur Kerja Aplikasi (User Flow)

### A. Alur Peserta Mengisi Formulir
1. Peserta membuka link Web App (langsung menuju form tertentu lewat `?form=FRM-YYYYMM-XXX` atau memilih dari beranda form aktif).
2. Tampil header resmi dengan **Logo BAN PDM**, judul instansi, serta judul dan deskripsi formulir.
3. Peserta mengisi seluruh kolom sesuai tipe input yang dirancang Admin (kolom wajib diberi penanda jelas).
4. Jika terdapat kolom **Tanda Tangan Digital**, peserta menandatangani langsung di kanvas layar HP/PC (tersedia tombol *Bersihkan* untuk mengulang).
5. Peserta menekan tombol **Kirim Formulir** -> tombol terkunci sementara dengan indikator proses agar tidak terjadi kirim ganda -> backend menyimpan data ke sheet respon milik formulir tersebut dengan penguncian `LockService` -> tampil kartu **Berhasil Dikirim** beserta nomor bukti pengisian (`SUB-YYYYMMDD-XXX`).

### B. Alur Admin Mengelola Formulir & Rekap
1. Pengguna menekan tombol **Panel Admin** di bilah navigasi atas -> muncul modal login **PIN Admin**.
2. Setelah terverifikasi di backend, tampil Dashboard Admin berisi kartu ringkasan (Grid 2–3 kolom) dan tab navigasi:
   - **Tab Kelola Form:** Daftar formulir, tombol *Buat Form Baru*, *Edit Kolom*, *Aktifkan/Nonaktifkan*, dan *Bagikan (Link + QR Code)*.
   - **Tab Rekap & Cetak:** Pilih formulir -> pencarian kata kunci, filter tanggal, dan paginasi di backend -> lihat tabel data (termasuk pratinjau tanda tangan) -> tombol **Unduh CSV** dan **Cetak Daftar Hadir (PDF)**.
   - **Tab Pengaturan:** Unggah gambar **Logo BAN PDM** (atau tempel URL gambar), ubah nama/subjudul instansi, dan ubah PIN Admin.

---

## 5. Desain Basis Data (Google Sheets)
Seluruh nama tab sheet dibuat **tanpa karakter underscore (`_`)** dan pembacaan kolom menggunakan **pemetaan indeks kolom tetap** (`COL.NAMA_KOLOM`).

### Tab 1: `MasterForm`
Menyimpan daftar definisi setiap formulir dan konfigurasi kolom dinamisnya.
| Indeks | Kolom | Nama Header | Tipe Data | Contoh Isi |
| :---: | :---: | :--- | :--- | :--- |
| 0 | A | FormId | String (Unik) | `FRM-202612-001` |
| 1 | B | JudulForm | String | `Daftar Hadir Rapat Koordinasi BAN PDM` |
| 2 | C | Kategori | String | `Daftar Hadir` |
| 3 | D | Deskripsi | String | `Mohon isi kehadiran sesuai surat tugas.` |
| 4 | E | Status | String | `Aktif` |
| 5 | F | NamaSheetRespon | String | `ResponFRM202612001` |
| 6 | G | KonfigurasiKolom | JSON String | `[{"id":"fld1","colIndex":2,"label":"Nama Lengkap","tipe":"text","wajib":true,"opsi":[]}]` |
| 7 | H | DibuatPada | String Tanggal | `2026-12-13 11:00:00` |
| 8 | I | DiperbaruiPada | String Tanggal | `2026-12-13 11:00:00` |

### Tab 2: `PengaturanSistem`
Menyimpan pengaturan identitas visual aplikasi (kunci sensitif/PIN Admin disimpan di `ScriptProperties`, bukan di sel spreadsheet).
| Indeks | Kolom | Nama Header | Tipe Data | Contoh Isi |
| :---: | :---: | :--- | :--- | :--- |
| 0 | A | Kunci | String | `NamaInstansi` / `SubjudulInstansi` / `LogoData` |
| 1 | B | Nilai | String | `BAN PDM` / `Badan Akreditasi Nasional...` / `data:image/png;base64,...` |
| 2 | C | DiperbaruiPada | String Tanggal | `2026-12-13 11:00:00` |

### Tab 3+: `ResponFRM...` (Satu Tab per Formulir, contoh: `ResponFRM202612001`)
Menyimpan seluruh jawaban peserta untuk formulir terkait dengan struktur header yang rapi langsung di Google Sheets.
| Indeks | Kolom | Nama Header | Tipe Data | Contoh Isi |
| :---: | :---: | :--- | :--- | :--- |
| 0 | A | SubmisiId | String (Unik) | `SUB-20261213-001` |
| 1 | B | WaktuIsi | String Tanggal | `2026-12-13 11:15:30` |
| 2+ | C..N | *(Sesuai Kolom Dinamis)* | String / DataURL | `Dr. Ahmad Fauzi` / `081234567890` / `data:image/png;base64,...` |

*Aturan Safe Migration Kolom Dinamis:*
Setiap kolom baru yang ditambahkan Admin ke formulir yang sudah memiliki data akan mendapatkan `colIndex` baru di posisi **paling kanan** pada sheet responnya, tanpa menggeser, menimpa, atau menghapus data lama yang sudah tersimpan.

---

## 6. Aturan Validasi & Logika Khusus
1. **Penomoran Sekuensial Anti-Tabrakan:**
   - ID Form (`FRM-YYYYMM-XXX`) dan ID Submisi (`SUB-YYYYMMDD-XXX`) dihitung di backend menggunakan `MAX + 1` pada periode berjalan (bukan `rowCount + 1`) dan dilindungi `LockService.getScriptLock()`.
2. **Keamanan PIN Admin & Sesi:**
   - PIN Admin disimpan di `PropertiesService.getScriptProperties()` (PIN awal default diset saat `setupDatabase()` dijalankan dan wajib segera diganti Admin di menu Pengaturan).
   - Validasi PIN dilakukan di backend dan menghasilkan token sesi sementara di `CacheService` (kedaluwarsa otomatis 2 jam).
3. **Tipe Kolom Dinamis yang Didukung:**
   - Teks Singkat (`text`), Paragraf (`textarea`), Angka (`number`), Tanggal (`date`), Email (`email`), Nomor HP/WA (`tel`), Pilihan Dropdown (`select`), Pilihan Tunggal (`radio`), Kotak Centang (`checkbox`), dan **Tanda Tangan Digital** (`signature`).
4. **Penanganan Teknis Tanda Tangan Digital & Logo (Gas Iframe Friendly):**
   - Tanda tangan digambar pada kanvas HTML5 (tanpa akses kamera yang terblokir iframe) dan dikompresi otomatis menjadi PNG DataURL ringan (< 20 KB) agar jauh di bawah batas 50.000 karakter per sel Google Sheets.
   - Logo BAN PDM yang diunggah Admin dikompresi otomatis di sisi klien (maks. lebar 240px PNG/WebP transparan) sebelum disimpan agar cepat dimuat.
5. **Integritas & Keandalan Ekosistem GAS:**
   - Seluruh operasi tulis diakhiri `SpreadsheetApp.flush()`.
   - Seluruh pembacaan data memakai `getDisplayValues()` untuk mencegah pergeseran zona waktu.
   - Format waktu baku `Utilities.formatDate(new Date(), 'Asia/Jakarta', 'yyyy-MM-dd HH:mm:ss')`.
   - Sanitasi input anti-Formula Injection Google Sheets (menjaga teks yang diawali `=`, `+`, `-`, `@` agar aman).
   - Pencarian, filter tanggal, dan paginasi (`limit` & `offset`) dieksekusi di backend, dipadukan dengan *In-Memory Cache* & *Optimistic UI* di frontend.

---

## 7. Rencana Antarmuka
1. **Bilah Navigasi Atas (Sticky Header):**
   - Logo **BAN PDM** + Nama Instansi + Subjudul.
   - Menu utama: **Isi Formulir** & **Panel Admin** (pada layar HP otomatis ringkas dengan tombol menu/drawer yang mudah disentuh).
2. **Tampilan Beranda / Daftar Form Publik:**
   - Daftar kartu formulir yang berstatus **Aktif** (Biodata, Daftar Hadir, dll.) lengkap dengan kategori dan tombol *Isi Formulir*.
3. **Tampilan Pengisian Formulir:**
   - Kartu formulir bersih di tengah layar (fokus penuh tanpa distraksi), label jelas, indikator wajib (`*`), kanvas Tanda Tangan Digital, tombol kirim anti-freeze, dan layar konfirmasi Sukses.
4. **Panel Admin:**
   - **Ringkasan Metrik (Grid 3 Kolom):** Total Form, Form Aktif, Total Submisi Masuk.
   - **Builder Formulir (Modal/Drawer):** Input judul, kategori, deskripsi, serta daftar kolom dinamis (tambah kolom, ubah tipe, atur wajib/opsional, geser urutan naik/turun, atur pilihan opsi).
   - **Modal Bagikan (QR Code & Link):** Menampilkan QR Code tajam yang siap di-scan atau diunduh (PNG), serta tombol *Salin Link Khusus Form*.
   - **Rekap Data & Cetak:** Dropdown pilih form, kolom cari & filter tanggal, kontrol paginasi, tabel data responsif (*baris gendut rapi tanpa teks penting terpotong*), modal pratinjau tanda tangan, tombol **Export CSV**, dan tombol **Cetak Daftar Hadir (PDF)** ber-kop BAN PDM.
   - **Pengaturan Instansi & Keamanan:** Unggah/ganti Logo BAN PDM, ubah teks instansi, dan ganti PIN Admin.

---

## 8. Kriteria Pengujian
- [ ] Menjalankan `setupDatabase()` di `setup.gs` berhasil membuat tab `MasterForm`, `PengaturanSistem`, serta 2 form contoh (*Form Biodata* dan *Daftar Hadir*) beserta tab responnya tanpa menghapus data jika dijalankan ulang.
- [ ] Halaman publik menampilkan Logo BAN PDM dan daftar form aktif; membuka link khusus `?form=FRM-...` langsung membuka form tersebut.
- [ ] Mengisi form (termasuk tanda tangan digital) berhasil menyimpan baris baru ke Google Sheets dengan `SubmisiId` berurutan dan waktu `Asia/Jakarta` yang akurat.
- [ ] Masuk ke Panel Admin meminta PIN yang valid; PIN salah ditolak.
- [ ] Menambah form baru dan menambah/mengedit kolom dinamis berhasil mengubah tampilan form publik dan menambah header baru di sisi kanan sheet respon tanpa merusak data lama.
- [ ] Modal Bagikan menampilkan QR Code yang benar mengarah ke link khusus form tersebut.
- [ ] Pencarian, filter, paginasi, Export CSV, dan Cetak Daftar Hadir (PDF) menampilkan seluruh data & tanda tangan dengan rapi.
- [ ] Mengganti Logo BAN PDM di menu Pengaturan langsung memperbarui logo di seluruh halaman dan hasil cetak.

---

<!-- ZONA BAWAH: MASTER CONTEXT & LOGIKA SISTEM TERKINI (LIVING CONTEXT) -->

## MASTER CONTEXT & LOGIKA SISTEM TERKINI
- **Status Arsitektur & Lingkungan Aktif:**
  - Fase: **Implementasi v1.0 Selesai** (`setup.gs`, `code.gs`, `index.html`).
  - Lingkungan Target: Google Apps Script Web App & **Vercel** (Hybrid Dual-Mode: `index.html` di Vercel terhubung via `fetch` ke `doPost` JSON API `code.gs`, sekaligus tetap kompatibel dijalankan langsung di GAS), Database Google Sheets (`Script ID: 1TPo6_g7_AyjrgNq48uZqLL_9fTyvt9xVwx_n2h4pwSvKM82uzJ2Wat8n`, Timezone `Asia/Makassar`). Terhubung ke GitHub (`Adhy1984/portal-form-banpdm`) dan `clasp` (`clasp.cmd push --watch`).
- **Skema Kolom Database Terkini:**
  - `MasterForm`: `FormId` (0), `JudulForm` (1), `Kategori` (2), `Deskripsi` (3), `Status` (4), `NamaSheetRespon` (5), `KonfigurasiKolom` (6), `DibuatPada` (7), `DiperbaruiPada` (8), `BatasWaktu` (9 — opsional ISO ber-offset zona waktu untuk timer tutup otomatis).
  - `PengaturanSistem`: `Kunci` (0), `Nilai` (1), `DiperbaruiPada` (2) — menyimpan `NamaInstansi` (default `BAN PDM PROVINSI NUSA TENGGARA TIMUR`), `SubjudulInstansi`, `LogoData`, `TemaAktif`, dan `GoogleClientId`.
  - `PenggunaSistem`: `UserId` (`USR-XXX`, 0), `Username` (1), `NamaLengkap` (2), `Role` (`User`, 3), `PinSalt` (4), `PinHash` (5), `Status` (6), `EmailGoogle` (7), `DibuatPada` (8), `DiperbaruiPada` (9).
  - `RiwayatAktivitas`: `LogId` (`LOG-YYYYMMDD-XXX`, 0), `Waktu` (1), `Aktor` (2), `Peran` (3), `Aksi` (4), `Target` (5), `Detail` (6).
  - `ResponFRM...` (per form, tanpa `_`): `SubmisiId` (0), `WaktuIsi` (1), diikuti kolom dinamis berindeks tetap (`colIndex >= 2`).
- **Logika Bisnis & Formula Hitung Berlaku:**
  - ID Form: `FRM-YYYYMM-XXX` (`MAX + 1` per bulan + `LockService`).
  - ID Submisi: `SUB-YYYYMMDD-XXX` (`MAX + 1` per hari per tab respon + `LockService`).
  - Keamanan Akun Admin: Username (`ADMIN_USERNAME`) + PIN Admin (`ADMIN_PIN_HASH`, `ADMIN_PIN_SALT`) + Whitelist Email Google (`ADMIN_GOOGLE_EMAILS`) + Epoch Sesi (`ADMIN_SESSION_EPOCH`) tersimpan di `ScriptProperties` (tanpa credential hardcoded di kode sumber) dengan token sesi JSON `CacheService` berbatas waktu **maksimal 5 menit idle (`300` detik)** + auto-logout frontend + rate limiting login (`ADMIN_LOGIN_LOCK`). Fungsi reset di `setup.gs` (`resetPinAdmin`, `resetAkunAdmin`, `setupGoogleAdmin`) dikunci oleh sakelar editor `IZINKAN_AKSES_EDITOR_DARURAT_ = false` agar aman dari pemanggilan `google.script.run`. Akses ke **Isi Formulir** dan **Panel Admin** dikelompokkan rapi di dalam satu dropdown tombol **Menu** pada navbar (selain pintasan `?admin=1`, klik Logo 5x, atau `Ctrl+Shift+A`).
  - Tanda tangan digital (Canvas PNG) & Logo BAN PDM (Upload PNG/JPEG atau HTTPS URL) dikompresi otomatis di frontend agar aman di sel Google Sheets. Unggahan file PDF (`tipe: 'pdf'`, maks. 5 MB) disimpan ke folder Google Drive `Upload Formulir BAN PDM` dan URL-nya disimpan ke Google Sheets.
- **Log Pembaruan Resmi:**
  - `2026-12-13` — Implementasi awal v1.0: `setup.gs`, `code.gs`, dan `index.html` (Form Builder dinamis, Tanda Tangan Digital, QR Code + Link Khusus, Rekap Search/Filter/Pagination Backend, Export CSV, Cetak Daftar Hadir PDF, dan Pengaturan Logo BAN PDM + PIN Admin).
  - `2026-12-13` — Perbaikan v1.0.1 (`index.html`): Menghapus string literal `'<?='` di blok `<script>` (diganti pengecekan `charAt(0) === '<'`) untuk mencegah error `SyntaxError: Invalid or unexpected token` saat `HtmlService.createTemplateFromFile('index').evaluate()` di `code.gs`.
  - `2026-12-13` — Pembaruan Desain v1.0.2 (`index.html`): Menerapkan tema latar belakang atmosferik khas **Nusa Tenggara Timur (NTT)** (gradasi lembut biru Laut Flores, sabana hangat, aksen emas & terracotta tenun), tekstur pola geometris **Tenun Ikat NTT** via inline SVG pada `body::before`, pita tenun aksen pada `.navbar::before` & `.form-banner-top`, serta pembersihan latar pada `@media print`.
  - `2026-12-13` — Integrasi `clasp` & Auto-Push: Menghubungkan workspace ke Google Apps Script (`1TPo6_g7_AyjrgNq48uZqLL_9fTyvt9xVwx_n2h4pwSvKM82uzJ2Wat8n`) lewat `.clasp.json`, `.claspignore`, `appsscript.json`, dan skrip `auto-push.cmd` (`clasp.cmd push --watch` tanpa deployment).
  - `2026-12-13` — Arsitektur Hybrid Vercel + GitHub (`v1.1`): Menambahkan `doPost(e)` JSON API di `code.gs` (redeployed `@4`), Dual-Mode `fetch` bridge & link generator di `index.html`, serta konfigurasi `vercel.json` dan `.gitignore` untuk repository GitHub `Adhy1984/portal-form-banpdm` dan auto-deploy Vercel.
  - `2026-12-13` — Pipeline Deploy Otomatis Berurutan (`deploy-semua.ps1` / `deploy-semua.cmd`): Setiap revisi aplikasi yang disetujui otomatis dideploy berurutan ke **Apps Script** (`clasp push --force` + `clasp update-deployment AKfycbxrc7fyGHsmmA97CYyUz879QHhMRBBpL1VWAp4a5akpwjQNNi2Vdg2FTfDAsLIFA7M1`) -> **GitHub** (`git push origin main`) -> **Vercel** (auto-deploy terhubung ke repo).
  - `2026-12-13` — Revisi v1.2 (`setup.gs`, `code.gs`, `index.html`): Memperkaya background UI berwarna elegan khas **Nusa Tenggara Timur** (gradasi Laut Flores, Kelimutu, Tenun Timor-Sumba & motif Tenun Ikat yang lebih tegas), menambahkan tipe kolom **Upload File PDF** (tersimpan ke Google Drive folder `Upload Formulir BAN PDM`), serta menyembunyikan tombol Panel Admin dari navbar publik (akses via `?admin=1`, klik Logo 5x, atau `Ctrl+Shift+A`) dan menambahkan **Username** pada login & pengaturan Admin.
  - `2026-12-13` — Revisi v1.3 (`bg-ntt.jpg`, `index.html`, `.claspignore`): Memasang gambar ilustrasi NTT pilihan pengguna sebagai latar belakang halaman (`bg-ntt.jpg` lokal di Vercel & HTTPS mirror untuk GAS), menyesuaikan kontras teks judul luar kartu agar tetap tajam di atas latar terang, serta mempercantik tipografi judul form (`#publicFormTitle`) menggunakan Google Font `Outfit` / `Plus Jakarta Sans` dengan gradasi warna Deep Navy-Teal.
  - `2026-12-14` — Revisi v1.4 (`code.gs`, `index.html`): Menerapkan tema Cultural NTT **Terracotta, Gold & Sabana** sesuai referensi visual pengguna (vektor SVG murni Tenun Ikat, gelombang terracotta atas, Mbaru Niang, & Sasando, kartu bingkai emas, tombol gradasi terracotta-emas), memisahkan halaman Login Admin (`#adminLoginView`) dengan latar belakang bersih hanya tema NTT, serta menambahkan **Grafik Tren 7 Hari Terakhir** dan **Diagram Donat Proporsi Kategori** berbasis data riil Google Sheets di Dashboard Admin.
  - `2026-12-14` — Revisi v1.5 (`logo-banpdm.png`, `index.html`): Memecah latar vektor `.ntt-bg-layer` menjadi lapisan terjangkar (*anchored*) agar full dan presisi di layar desktop lebar maupun mode HP tanpa terpotong, menambahkan panel terracotta kontras di `.page-header` agar judul tidak tenggelam, serta mengganti logo default menjadi gambar resmi transparan **BAN-PDM** (`logo-banpdm.png`).
  - `2026-12-14` — Revisi v1.6 (`index.html`): Menambahkan animasi CSS + SVG vektor murni pada latar belakang Cultural NTT (3 burung sabana terbang mengepakkan sayap, 2 awan sabana melayang pelan, serta ilustrasi **Sasando** sudut kanan bawah yang lebih detail dan jelas dengan getaran senar emas, ayunan lembut, aksen bunga kamboja, dan notasi nada melayang).
  - `2026-12-14` — Revisi v1.7 (`code.gs`, `index.html`): Menambahkan **Timer Penutupan Otomatis Formulir** fleksibel per form (kolom baru `BatasWaktu` di `MasterForm` dengan Safe Migration otomatis, pengaturan di Form Builder Admin, tampilan countdown real-time di kartu & banner atas form peserta tersinkron `serverNowMs`, serta auto-close di frontend & backend saat waktu habis), sekaligus menambahkan animasi masuk bertahap, kilau *sheen* hover, *count-up* angka metrik, serta animasi batang/donat grafik pada kartu Dashboard Admin & Kartu Form.
  - `2026-12-14` — Revisi v1.8 (`index.html`): Merapikan bilah navigasi menjadi 1 tombol **Menu** di desktop maupun HP yang memuat pilihan **Isi Formulir** dan **Panel Admin** di dalam dropdown (tidak ada tombol menu di luar tombol Menu), serta penutupan otomatis dropdown saat klik di luar menu.
  - `2026-12-14` — Custom Domain (`Vercel`): Menghubungkan domain `formbanpdmntt.my.id` (IDCloudHost) ke projek Vercel `portal-form-banpdm` (`configurationStatus: configured-correctly`, `A Record -> 216.198.79.1`, proxy OFF, SSL otomatis diterbitkan Vercel).
  - `2026-12-14` — Revisi v1.9 (`setup.gs`, `code.gs`, `index.html`): Mendesain ulang kartu login Admin (`#adminLoginView`) sesuai mockup hangat BAN-PDM dengan ikon inline orang & kunci serta tombol gradasi terakota-amber, menambahkan opsi **Login Akun Google** (`Google Identity Services` + verifikasi token `UrlFetchApp` & whitelist `ADMIN_GOOGLE_EMAILS` di `ScriptProperties`), serta menghadirkan **5 tema latar belakang budaya NTT beranimasi** (`ntt-sabana`, `ntt-komodo`, `ntt-kelimutu`, `ntt-malam-waerebo`, `ntt-tenun-laut`) yang bisa dipilih dan disimpan langsung lewat menu **Pengaturan** Admin.
  - `2026-12-14` — Perbaikan v1.9.1 (`appsscript.json`, `setup.gs`): Menambahkan `oauthScopes` eksplisit (`spreadsheets`, `drive`, `script.external_request`) di `appsscript.json` dan fungsi `otorisasiLoginGoogle()` di `setup.gs` agar popup persetujuan izin `UrlFetchApp.fetch` langsung muncul saat dijalankan di Apps Script Editor.
  - `2026-12-14` — Keamanan & Auto-Logout v1.9.2 (`setup.gs`, `code.gs`, `index.html`): Mengunci fungsi reset/setup sensitif di `setup.gs` dari panggilan `google.script.run`, menambahkan rate limiting login & epoch rotasi token di `CacheService`, menyaring field internal form Nonaktif di `getPublicBootstrap`, memperketat validasi SVG/signature/CSV, serta menerapkan **Auto-Logout Admin maksimal 5 menit** (`300` detik idle timeout di server & timer + badge `Sesi: 05:00` di frontend).
  - `2026-12-14` — Revisi v2.0 (`setup.gs`, `code.gs`, `index.html`): Menambahkan manajemen akun **User (Operator)** & RBAC di server/UI (`PenggunaSistem`, hak akses User terbatas hanya Kelola Formulir + Rekap & Cetak Data; Pengaturan & Riwayat Aktivitas khusus Admin), memperbarui judul navbar dekat logo menjadi **`BAN PDM PROVINSI NUSA TENGGARA TIMUR`** (dengan migrasi otomatis 1x), mengubah **Export CSV** menjadi **Export Excel** (`.xlsx` via SheetJS + fallback `.xls` XML), menambahkan menu **Riwayat Aktivitas** (`RiwayatAktivitas` + filter/pagination backend), serta mendukung **Klik Kanan -> Open link in new tab** pada menu dropdown, sub-tab Admin, dan kartu formulir publik dengan sinkronisasi sesi antar-tab (`localStorage` + `CacheService` 5 menit).
  - `2026-12-14` — Perbaikan v2.0.1 (`index.html`): Memperbaiki tampilan mode HP (`<= 640px`) dengan `.badge { white-space: nowrap }` agar status/kategori tidak terpecah vertikal, mengubah tabel Kelola Formulir, Kelola User, & Riwayat Aktivitas menjadi kartu responsif penuh layar di HP agar tombol aksi tidak terpotong, menambahkan scroll horizontal sentuh pada tabel Rekap dinamis, serta merapikan grid 2x2 sub-tab Admin dan input toolbar full-width di HP.
