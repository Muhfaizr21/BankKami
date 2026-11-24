# Spesifikasi Fitur & Struktur Navigasi Sidebar Bankami (Pilot V1)

**Versi:** 1.0 (Selaras 100% dengan `PRD.md`, `ARCHITECTURE.md`, dan Proposal Pilot)  
**Target Sistem:** Web Responsif (Desktop & Mobile ≥ 360px)  
**Prinsip Navigasi:** *Role-Based Sidebar Navigation* — Setiap pengguna yang login hanya melihat menu sidebar sesuai perannya (*role*), dan seluruh pembatasan menu dikunci kembali di level middleware API backend (`/api/v1`).

---

## 1. Komponen Navigasi Bersama (Semua Role)

Di luar menu spesifik per role, seluruh pengguna yang telah login memiliki elemen navigasi standar berikut di **Sidebar Bawah / Header**:

| Elemen | Lokasi | Fungsi & Aturan Bisnis | Kode FR |
| :--- | :--- | :--- | :--- |
| **Identitas Akun & Role Badge** | Header Sidebar | Menampilkan nama pengguna, badge peran (`Anggota` / `Pengurus` / `Koordinator` / `Superadmin`), serta unit Bank Sampah atau Wilayah RT/RW aktif. |, |
| **Notifikasi Dalam Aplikasi** | Topbar / Sidebar (`🔔`) | Menampilkan *badge* jumlah notifikasi belum dibaca (misal: status setoran berubah, koreksi disetujui, atau AI gagal klasifikasi). | Lingkup `5.1` |
| **Profil & Keamanan Akun** | Footer Sidebar (`⚙️`) | Halaman untuk melihat info akun dan **mengganti password sendiri** (validasi password lama & password baru). | |
| **Keluar (Logout)** | Footer Sidebar (`🚪`) | Menghapus sesi & *cookie* `HttpOnly` (access token & refresh token). | |

---

## 2. Role 1: Anggota (Warga)

**Persona:** Bu Sari (Warga pemilah sampah dari rumah)  
**Tujuan Utama:** Menyetor sampah terpilah dengan foto dari HP secara cepat, memantau status verifikasi pengurus, serta melihat tabungan saldo dan mutasi pribadinya secara transparan.

### 2.1 Visualisasi Sidebar Anggota (Warga)

```text
┌──────────────────────────────────────────┐
│  BANKAMI                        [🔔 (2)] │
│  Bu Sari • Anggota (Pos RW 04)           │
├──────────────────────────────────────────┤
│  MENU UTAMA                              │
│  🏠  Beranda & Ringkasan                 │
│  📸  Setoran Baru              [+ Setor] │
│  ⏳  Status & Antrean Setoran     (1)    │
│  📒  Saldo & Riwayat Mutasi              │
│  📖  Panduan Pilah & Foto                │
├──────────────────────────────────────────┤
│  AKUN                                    │
│  🔔  Notifikasi                   (2)    │
│  ⚙️  Pengaturan & Ganti Password         │
│  🚪  Keluar                              │
└──────────────────────────────────────────┘
```

### 2.2 Rincian Fitur per Menu Sidebar Anggota

#### 1. `🏠 Beranda & Ringkasan` (`/member/dashboard`)
* **Kartu Saldo Terkonfirmasi:** Menampilkan total saldo resmi warga saat ini (dihitung murni dari akumulasi entri `mutasi_saldo` yang sudah dikonfirmasi pengurus).
* **Status Setoran Terakhir:** Menampilkan *tracker* tahapan setoran terbaru (`Diunggah` $\rightarrow$ `Diklasifikasi` $\rightarrow$ `Menunggu Verifikasi` $\rightarrow$ `Dikonfirmasi` / `Dikoreksi` / `Ditolak`).
* **Tombol Aksi Cepat (CTA):** Tombol menuju halaman `+ Setoran Baru`.
* **Ringkasan Kontribusi Lingkungan:** Total berat (kg) sampah terpilah yang sudah disetor warga tersebut bulan ini.

#### 2. `📸 Setoran Baru` (`/member/deposits/new`)
* **Pilihan Pos & Sesi:** Dropdown memilih Bank Sampah (default: bank sampah tempat warga terdaftar) dan kategori awal/jadwal sesi penimbangan.
* **Unggah / Ambil Foto Sampah:**
  * Buka kamera ponsel langsung atau pilih dari galeri.
  * **Validasi Ketat:** Hanya menerima format `JPG`, `PNG`, atau `HEIC` dengan ukuran maksimal **5 MB**. Jika di luar ketentuan, langsung ditolak sebelum dikirim.
* **Proteksi Pengiriman:**
  * Mengirimkan header `Idempotency-Key` otomatis agar tombol kirim yang tertekan dua kali pada sinyal lemah tidak membuat setoran ganda.
  * Jika foto terdeteksi cocok dengan dataset publik (TrashNet), sistem langsung menolak otomatis.
* **Kartu Estimasi AI:** Setelah diunggah, menampilkan jenis material hasil bacaan kamera AI dan perkiraan berat yang wajib diberi label **"Estimasi (Menunggu Timbangan Fisik Pengurus)"**.

#### 3. `⏳ Status & Antrean Setoran` (`/member/deposits`)
* **Daftar Setoran Aktif & Riwayat Pengiriman:** Menampilkan semua setoran warga beserta status *real-time* / *polling* berkala:
  * `Diunggah`: Foto tersimpan, sedang dalam antrean worker AI.
  * `Diklasifikasi` / `Menunggu Verifikasi`: AI selesai membaca, menunggu ditimbang fisik oleh pengurus di pos.
  * `Gagal Klasifikasi`: Layanan AI timeout (>30 detik) atau gagal membaca.
  * `Dikonfirmasi`: Disetujui pengurus sesuai hasil.
  * `Dikoreksi`: Disetujui pengurus dengan perubahan jenis material atau berat timbangan fisik (alasan koreksi dari pengurus ditampilkan ke warga).
  * `Ditolak`: Ditolak pengurus beserta alasan penolakan tertulis.
* **Fitur Kirim Ulang:** Tombol **"Kirim Ulang Foto"** yang **hanya muncul** pada setoran berstatus `Gagal Klasifikasi`.
* **Kunci Data:** Setoran yang sudah dikirim **tidak memiliki tombol Edit atau Hapus** bagi warga.

#### 4. `📒 Saldo & Riwayat Mutasi` (`/member/ledger`)
* **Buku Tabungan Digital:** Daftar mutasi saldo warga dari tabel *append-only ledger* (`mutasi_saldo`).
* **Detail Baris Mutasi:** Menampilkan Tanggal/Waktu, Kode Referensi Setoran/Koreksi, Jenis Transaksi (`Setoran Terkonfirmasi` / `Setoran Dikoreksi` / `Koreksi Saldo Dua Orang`), Perubahan Berat/Nilai (`+` / `-`), Nama Pengurus Verifikator, dan Catatan Audit.

#### 5. `📖 Panduan Pilah & Foto` (`/member/guide`)
* **Panduan Foto (`Mitigasi Risiko PRD Bab 11`):** Cara memotret sampah agar akurasi AI tinggi (cahaya cukup, tidak dicampur dalam kantong gelap, botol sudah dibilas/dikeringkan).
* **Daftar Kategori Material:** Daftar jenis sampah yang diterima oleh pos bank sampah (Plastik PET, Kardus, Kertas, Logam/Kaleng, Kaca, dll.).

#### 6. Batasan Mutlak Sidebar Anggota
* Tidak ada menu untuk melihat data warga lain, antrean pos keseluruhan, ataupun mengubah saldo.

---

## 3. Role 2: Pengurus (Petugas Pos Bank Sampah)

**Persona:** Pak Dedi (Petugas meja timbang Pos RW 04)  
**Tujuan Utama:** Memverifikasi banyak setoran warga dengan cepat berdasarkan timbangan duduk fisik, mencatat setoran manual untuk warga tanpa ponsel, mengajukan koreksi salah catat, dan mengunduh laporan pos.

### 3.1 Visualisasi Sidebar Pengurus

```text
┌──────────────────────────────────────────┐
│  BANKAMI                        [🔔 (4)] │
│  Pak Dedi • Pengurus (Pos RW 04)         │
├──────────────────────────────────────────┤
│  OPERASIONAL POS                         │
│  📊  Ringkasan Pos Hari Ini              │
│  ⚖️  Antrean Verifikasi          [12]    │
│      ├── ⚠️ Perlu Perhatian       (3)    │
│      ├── 👯 Indikasi Duplikat     (1)    │
│      └── ✅ Siap Timbang          (8)    │
│  ✍️  Input Setoran Manual                │
│  📜  Riwayat Setoran Pos                 │
├──────────────────────────────────────────┤
│  PEMBUKUAN & PELAPORAN                   │
│  🔄  Pengajuan Koreksi Saldo             │
│  👥  Daftar Anggota Pos                  │
│  📥  Laporan Bulanan (CSV / PDF)         │
├──────────────────────────────────────────┤
│  AKUN                                    │
│  🔔  Notifikasi                   (4)    │
│  ⚙️  Pengaturan & Ganti Password         │
│  🚪  Keluar                              │
└──────────────────────────────────────────┘
```

### 3.2 Rincian Fitur per Menu Sidebar Pengurus

#### 1. `📊 Ringkasan Pos Hari Ini` (`/staff/dashboard`)
* **Metrik Harian Pos:** Jumlah antrean menunggu verifikasi, jumlah setoran selesai ditimbang hari ini, total berat (kg) terkumpul hari ini per kategori material, dan pengumuman status layanan AI (Aktif / Gangguan).

#### 2. `⚖️ Antrean Verifikasi` (`/staff/queue`)
* **Urutan Prioritas Otomatis (`Bab 7.2`):** Menampilkan antrean setoran khusus untuk bank sampah milik pengurus tersebut, dengan urutan prioritas di bagian paling atas:
  1. **⚠️ Perlu Perhatian:** Setoran dengan skor kepercayaan AI di bawah *confidence threshold* (`< 0.70`) atau `Gagal Klasifikasi`.
  2. **👯 Indikasi Duplikat:** Setoran yang terdeteksi memiliki kemiripan *perceptual hash* (`pHash`) atau hash `SHA-256` dengan foto setoran sebelumnya.
  3. **✅ Siap Timbang:** Setoran normal dengan skor kepercayaan AI tinggi (`≥ 0.70`).
* **Panel Pemeriksaan & Keputusan:**
  * Menampilkan foto asli warga, nama/kode anggota, hasil prediksi kategori AI, estimasi berat AI, skor kepercayaan, dan detail peringatan duplikat.
  * **4 Tombol Keputusan Pengurus:**
    1. **Konfirmasi:** Menyetujui kategori dan berat sesuai hasil (atau menginput berat timbangan fisik yang sesuai). Langsung menulis mutasi ke ledger dan menambah saldo warga.
    2. **Koreksi:** Mengubah jenis kategori material (termasuk memecah baris jika sampah campur ke `setoran_baris`) dan/atau memasukkan berat timbangan fisik yang berbeda dari estimasi AI. **Wajib mengisi alasan minimal 10 karakter**. Menambah saldo warga sesuai angka koreksi.
    3. **Tolak:** Menolak setoran (misal sampah basah/tidak layak/bukan warga pos). **Wajib mengisi alasan minimal 10 karakter**. Tidak menambah saldo.
    4. **Tetapkan Duplikat:** Menolak setoran karena terbukti memakai foto yang sama berulang kali. Untuk item yang ditandai indikasi duplikat oleh sistem, tombol Konfirmasi dikunci sampai pengurus memutuskan hasil pemeriksaan fisik.
* **Proteksi Konkurensi (`ARCHITECTURE Bab 4.3`):** Mengirim parameter `version` saat menyimpan keputusan; jika sudah diverifikasi pengurus lain beberapa detik sebelumnya, sistem menolak dengan `HTTP 409 Conflict` agar tidak terjadi kredit ganda.

#### 3. `✍️ Input Setoran Manual` (`/staff/deposits/manual`)
* **Formulir Tanpa Foto:** Digunakan saat warga lansia atau warga tanpa HP datang menyetor langsung ke meja timbang.
* **Input:** Pilih Anggota warga, pilih Kategori Material, masukkan Berat Timbangan Fisik (kg), dan catatan opsional.
* **Aturan Antrean & Verifikasi:** Setoran manual tetap masuk ke alur antrean verifikasi. Jika di pos bank sampah tersebut hanya terdaftar 1 pengurus, sistem otomatis memberi penanda audit `"tanpa verifikasi kedua"`.

#### 4. `📜 Riwayat Setoran Pos` (`/staff/deposits/history`)
* Daftar seluruh setoran yang sudah selesai diproses (`Dikonfirmasi`, `Dikoreksi`, `Ditolak`, `Duplikat`) di pos bank sampah tersebut, lengkap dengan filter tanggal, kategori material, status, dan nama pengurus yang memverifikasi.

#### 5. `🔄 Pengajuan Koreksi Saldo` (`/staff/balance-corrections`)
* **Formulir Pengajuan:** Jika terjadi kesalahan ketik berat setelah setoran terlanjur dikonfirmasi (karena ledger tidak bisa diedit/dihapus), pengurus mengajukan koreksi saldo di menu ini.
* **Input:** Pilih Anggota, pilih Setoran terkait (opsional), masukkan Nominal/Berat Koreksi (`+` atau `-`), dan **Alasan Tertulis Wajib**.
* **Daftar Status Pengajuan:** Memantau apakah pengajuan koreksi berstatus `Diajukan`, `Disetujui` (oleh Superadmin), atau `Ditolak`. Pengurus **tidak memiliki tombol setujui** untuk pengajuannya sendiri.

#### 6. `👥 Daftar Anggota Pos` (`/staff/members`)
* Melihat daftar warga yang terdaftar di unit bank sampahnya, status keaktifan menyetor, dan saldo total masing-masing anggota di pos tersebut untuk keperluan pelayanan di meja timbang.

#### 7. `📥 Laporan Bulanan (CSV / PDF)` (`/staff/reports`)
* **Unduh Laporan:** Memilih bulan dan tahun, melihat pratinjau rekapitulasi setoran dan mutasi pos, lalu mengunduh berkas laporan resmi dalam format **CSV** atau **PDF**.

---

## 4. Role 3: Koordinator RT/RW

**Persona:** Pak Hadi (Ketua RT / Koordinator RW)  
**Tujuan Utama:** Memantau dampak pengurangan sampah, keaktifan warga, dan performa bank sampah di wilayahnya secara kolektif (agregat) untuk laporan lingkungan/musyawarah warga tanpa melanggar privasi data pribadi warga.

### 4.1 Visualisasi Sidebar Koordinator RT/RW

```text
┌──────────────────────────────────────────┐
│  BANKAMI                        [🔔 (1)] │
│  Pak Hadi • Koordinator (Wilayah RW 04)  │
│  [🔒 Mode Privasi Agregat: Hanya-Baca]   │
├──────────────────────────────────────────┤
│  MONITORING WILAYAH                      │
│  📈  Dashboard Statistik Wilayah         │
│  🏛️  Daftar & Status Bank Sampah         │
│  📊  Tren & Komposisi Material           │
│  📥  Unduh Rekap Agregat Bulanan         │
├──────────────────────────────────────────┤
│  AKUN                                    │
│  🔔  Notifikasi                   (1)    │
│  ⚙️  Pengaturan & Ganti Password         │
│  🚪  Keluar                              │
└──────────────────────────────────────────┘
```

### 4.2 Rincian Fitur per Menu Sidebar Koordinator RT/RW

#### 1. `📈 Dashboard Statistik Wilayah` (`/coordinator/dashboard`)
* **Kartu Ringkasan Eksekutif:**
  * **Jumlah Anggota Aktif:** Total warga yang aktif menyetor di wilayahnya pada bulan berjalan.
  * **Total Setoran:** Jumlah transaksi setoran yang terverifikasi.
  * **Total Berat Sampah Terkelola (kg):** Akumulasi berat seluruh sampah terpilah di wilayah tersebut.
  * **Grafik Tren Bulanan:** Perbandingan berat sampah dan jumlah partisipasi warga dari bulan ke bulan.

#### 2. `🏛️ Daftar & Status Bank Sampah` (`/coordinator/waste-banks`)
* **Monitoring Pos Wilayah:** Menampilkan daftar seluruh unit bank sampah yang berada di bawah koordinasi wilayah RT/RW tersebut, status operasionalnya (`Aktif` / `Nonaktif`), jadwal sesi penimbangan, serta agregat jumlah anggota dan total tonase per pos.

#### 3. `📊 Tren & Komposisi Material` (`/coordinator/analytics`)
* Breakdown berat sampah wilayah berdasarkan kategori material (berapa kg Plastik PET, berapa kg Kardus/Kertas, Logam, Kaca) untuk membantu pengurus wilayah mengetahui jenis sampah dominan di lingkungannya.

#### 4. `📥 Unduh Rekap Agregat Bulanan` (`/coordinator/reports`)
* **Ekspor Laporan Kolektif:** Mengunduh laporan rekapitulasi bulanan wilayah dalam bentuk **agregat** (CSV / PDF) yang siap dibawa ke rapat kelurahan atau musyawarah warga.

#### 5. Batasan Privasi Ketat Sidebar Koordinator
* **Zero PII (Personally Identifiable Information):** Di seluruh menu Koordinator, **tidak ada dan dilarang ada** tampilan nama lengkap anggota, rincian saldo perorangan, riwayat transaksi individu, maupun foto sampah/rumah warga. Seluruh akses bersifat *read-only* (hanya-baca).

---

## 5. Role 4: Superadmin (Pengelola Sistem Kelurahan)

**Persona:** Tim Pengelola Bankami / Koperasi Kelurahan  
**Tujuan Utama:** Mengelola unit bank sampah, manajemen akun pengurus & koordinator, mengawasi kualitas model AI, menyetujui koreksi saldo (*dual-control*), dan memeriksa log audit sistem secara menyeluruh.

### 5.1 Visualisasi Sidebar Superadmin

```text
┌──────────────────────────────────────────┐
│  BANKAMI                        [🔔 (3)] │
│  Tim Pengelola • Superadmin              │
├──────────────────────────────────────────┤
│  TATA KELOLA & OTORISASI                 │
│  🌐  Ringkasan Eksekutif Sistem          │
│  ✅  Persetujuan Koreksi Saldo    [2]    │
│  🛡️  Log Audit Global (Append-Only)      │
├──────────────────────────────────────────┤
│  MANAJEMEN MASTER & AKUN                 │
│  🏛️  Manajemen Bank Sampah               │
│  👤  Manajemen Akun & Penugasan          │
│  🏷️  Master Kategori Material            │
├──────────────────────────────────────────┤
│  KECERDASAN BUATAN & SISTEM              │
│  🤖  Monitoring Kualitas AI              │
│  ⚙️  Konfigurasi Sistem & Retensi        │
├──────────────────────────────────────────┤
│  AKUN                                    │
│  🔔  Notifikasi                   (3)    │
│  🔑  Pengaturan & Ganti Password         │
│  🚪  Keluar                              │
└──────────────────────────────────────────┘
```

### 5.2 Rincian Fitur per Menu Sidebar Superadmin

#### 1. `🌐 Ringkasan Eksekutif Sistem` (`/admin/dashboard`)
* Ikhtisar kesehatan seluruh sistem pilot: total bank sampah aktif, total pengguna per role, jumlah antrean job klasifikasi AI (`job_klasifikasi`), jumlah pengajuan koreksi saldo yang menunggu persetujuan, serta ringkasan metrik pilot (waktu rata-rata per setoran & tingkat koreksi pengurus).

#### 2. `✅ Persetujuan Koreksi Saldo` (`/admin/balance-corrections`)
* **Meja Otorisasi Dua Orang / *Maker-Checker*:**
  * Menampilkan daftar permohonan koreksi saldo yang diajukan oleh Pengurus Pos (`status: Diajukan`).
  * Menampilkan rincian: Bank Sampah, Nama Anggota, Pengurus Pengaju, Nominal/Berat Koreksi, Waktu Pengajuan, dan Alasan Tertulis.
  * **Tombol Setujui & Tolak:**
    * Backend memvalidasi keras bahwa `penyetuju_id != pengaju_id`.
    * Jika **Disetujui**, sistem dalam satu transaksi database (`ACID`) otomatis menulis baris mutasi baru ke tabel `mutasi_saldo` (*append-only*) dan mencatat jejaknya ke `log_audit`.
* **Larangan Manipulasi Langsung:** Superadmin **tidak memiliki fitur atau form** untuk mengubah saldo warga secara langsung tanpa adanya pengajuan koreksi dari pengurus.

#### 3. `🛡️ Log Audit Global (Append-Only)` (`/admin/audit-logs`)
* **Jejak Audit Permanen:**
  * Menampilkan seluruh aksi sensitif yang dilakukan oleh Pengurus dan Superadmin di dalam sistem.
  * Setiap baris log menampilkan: **Pelaku (User & Role)**, **Waktu (Timestamp)**, **Jenis Aksi** (Konfirmasi/Koreksi/Tolak Setoran, Setoran Manual Tanpa Verifikasi Kedua, Persetujuan Koreksi Saldo, Perubahan Konfigurasi Sistem, Manajemen Akun), **Nilai Sebelum (`before`)**, **Nilai Sesudah (`after`)**, dan **Alasan**.
  * Tabel bersifat *immutable* (*read-only*, tanpa tombol edit atau hapus).

#### 4. `🏛️ Manajemen Bank Sampah` (`/admin/waste-banks`)
* **Kelola Unit Pos:**
  * Menambah unit Bank Sampah baru (nama pos, alamat/RW, jadwal sesi).
  * Mengaktifkan atau menonaktifkan status operasional Bank Sampah.
  * Menetapkan Pengurus Pos dan Koordinator RT/RW yang bertanggung jawab atas unit tersebut.

#### 5. `👤 Manajemen Akun & Penugasan` (`/admin/users`)
* **Pembuatan & Penetapan Role:**
  * Membuat akun baru untuk **Pengurus** dan **Koordinator RT/RW**.
  * Menetapkan penugasan akun ke unit Bank Sampah atau wilayah RT/RW terkait.
  * Melihat status akun (termasuk indikator jika akun sedang terkunci 15 menit akibat 5x gagal login).

#### 6. `🏷️ Master Kategori Material` (`/admin/categories`)
* **Kelola Kategori Sampah:**
  * Menambah, melihat, atau menonaktifkan kategori material sampah (misal: `Plastik PET Bening`, `Kardus`, `Kertas`, `Logam/Kaleng`, `Kaca`) yang dipetakan ke label kelas model AI.

#### 7. `🤖 Monitoring Kualitas AI` (`/admin/ai-monitoring`)
* **Evaluasi Jujur Performa Model (`PRD Bab 3 & 9`):**
  * **Akurasi per Kelas:** Menampilkan metrik *Precision* dan *Recall* untuk masing-masing kategori material.
  * **Confusion Matrix:** Tabel matriks perbandingan antara kelas prediksi AI vs kelas aktual hasil verifikasi pengurus.
  * **Analisis Selisih Berat & Tingkat Koreksi:** Statistik rata-rata selisih estimasi berat kamera AI dibandingkan timbangan fisik pengurus, serta persentase setoran yang dikoreksi pengurus (*correction rate*) dan jumlah foto duplikat/TrashNet yang tertangkap.

#### 8. `⚙️ Konfigurasi Sistem & Retensi` (`/admin/settings`)
* **Parameter Operasional (Tabel `konfigurasi`):**
  * Mengatur parameter sistem seperti ambang batas kepercayaan AI (*Confidence Threshold*, default `0.70`), batas ukuran unggahan foto (default `5 MB`), batas waktu tunggu klasifikasi (default `30 detik`), dan masa retensi penghapusan foto otomatis (default `90 hari`).
  * Setiap perubahan nilai konfigurasi wajib disertai catatan dan otomatis tercatat ke dalam `log_audit`.

---

## 6. Matriks Perbandingan Sidebar & Hak Akses Lintas 4 Role (100% Coverage)

| Kelompok Fitur | Menu / Kapabilitas | Warga (Anggota) | Pengurus Pos | Koordinator RT/RW | Superadmin | Kode FR / NFR |
| :--- | :--- | :---: | :---: | :---: | :---: | :--- |
| **Autentikasi** | Login, Logout, Lockout 5x (15 mnt), Ganti Password | ✅ | ✅ | ✅ | ✅ |..`04` |
| **Setoran Warga** | Unggah Foto Setoran Baru (JPG/PNG/HEIC ≤ 5MB) | ✅ | ❌ | ❌ | ❌ |, |
| **Setoran Warga** | Pantau Status Setoran & Kirim Ulang jika AI Gagal | ✅ (Milik Sendiri) | ❌ | ❌ | ❌ |..`14` |
| **Operasional Pos** | Input Setoran Manual (Warga Tanpa HP) | ❌ | ✅ (Posnya) | ❌ | ❌ |, |
| **Verifikasi** | Antrean Verifikasi (Konfirmasi, Koreksi, Tolak, Duplikat) | ❌ | ✅ (Posnya) | ❌ | ❌ |..`35` |
| **Buku Besar** | Lihat Saldo & Riwayat Mutasi Individual | ✅ (Milik Sendiri) | ✅ (Anggota Posnya) | ❌ (Dilarang) | ❌ (Hanya via Audit) |,, |
| **Koreksi Saldo** | **Mengajukan** Koreksi Saldo + Alasan | ❌ | ✅ (Pengaju) | ❌ | ❌ | |
| **Koreksi Saldo** | **Menyetujui / Menolak** Koreksi Saldo | ❌ | ❌ (Dilarang) | ❌ | ✅ (Penyetuju) |,, |
| **Pelaporan** | Unduh Laporan Bulanan Pos (Detail CSV/PDF) | ❌ | ✅ (Posnya) | ❌ | ✅ | |
| **Monitoring Wilayah**| Dashboard & Unduh Rekap Bulanan **Agregat** (Tanpa PII) | ❌ | ❌ | ✅ (Wilayahnya) | ✅ |..`63` |
| **Master & Akun** | Kelola Bank Sampah, Akun Pengurus/Koordinator, Kategori | ❌ | ❌ | ❌ | ✅ |,, |
| **AI & Sistem** | Monitoring AI (Precision, Recall, Confusion Matrix) | ❌ | ❌ | ❌ | ✅ | |
| **Audit & Config** | Log Audit Global (Append-Only) & Konfigurasi Sistem | ❌ | ❌ | ❌ | ✅ |,, |
