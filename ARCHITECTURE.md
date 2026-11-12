# Dokumen Arsitektur Bankami

**Versi:** 1.0 (pilot)
**Status:** Usulan untuk review tim

## 1. Tujuan Dokumen

Dokumen ini menjelaskan komponen sistem, alur data, keputusan teknis, dan cara sistem dijalankan. Acuan kebutuhan produk ada di PRD. Rincian skema dan endpoint ada di dokumen Deskripsi Sistem (Lampiran A).

## 2. Gambaran Arsitektur

Bankami terdiri dari empat komponen utama dan satu proses latar belakang:

1. **Frontend React:** aplikasi web responsif untuk semua role. Berkomunikasi dengan backend lewat HTTPS dan JSON.
2. **Backend Go:** REST API di `/api/v1`. Menangani autentikasi, otorisasi per role, aturan bisnis, ledger saldo, dan log audit.
3. **PostgreSQL:** sumber data utama untuk akun, bank sampah, setoran, mutasi saldo, dan log audit.
4. **Penyimpanan foto:** direktori terpisah di server (bukan di database). Database hanya menyimpan path dan hash SHA-256.
5. **Layanan AI (Python, FastAPI):** menerima foto dan mengembalikan jenis material, estimasi berat, dan skor kepercayaan. Berjalan sebagai layanan terpisah.
6. **Worker latar belakang:** memproses antrean klasifikasi, mengirim notifikasi dalam aplikasi, dan menjalankan tugas terjadwal (penghapusan foto setelah retensi).

Nginx berada di depan semua komponen dan menangani HTTPS.

```
Browser (HP / PC)
      |
   [ Nginx, HTTPS ]
      |                    \
[ Frontend React ]    [ Backend Go /api/v1 ] ---- [ PostgreSQL ]
                           |        |
                           |        +---- [ Penyimpanan foto (disk) ]
                           |
                  [ Antrean job (tabel PostgreSQL) ]
                           |
                  [ Worker ] ---- [ Layanan AI (FastAPI) ]
```

## 3. Pilihan Teknologi dan Alasan

| Komponen | Pilihan | Alasan |
|---|---|---|
| Backend | Go | Tim sudah menguasai, performa baik, binary tunggal mudah di-deploy |
| Frontend | React | Responsif, ekosistem komponen luas |
| Database | PostgreSQL | Transaksi ACID untuk ledger, constraint unik untuk idempotency, dukungan JSON bila perlu |
| Layanan AI | Python + FastAPI | Ekosistem deep learning (PyTorch, torchvision) tersedia, Go kurang nyaman untuk itu |
| Antrean job | Tabel PostgreSQL dengan `SELECT ... FOR UPDATE SKIP LOCKED` | Tidak perlu Redis atau broker tambahan untuk skala pilot |
| Penyimpanan foto | Disk lokal dengan path terkelola | Sederhana untuk pilot. Bisa dipindah ke object storage nanti |
| Reverse proxy | Nginx | Terbukti, mudah mengatur HTTPS dan batas ukuran unggahan |

## 4. Alur Data Utama

### 4.1 Unggah Setoran

1. Frontend mengirim foto ke `POST /api/v1/deposits` dengan header `Idempotency-Key`.
2. Backend memeriksa token, role anggota, dan kepemilikan bank sampah.
3. Backend memvalidasi format dan ukuran foto, lalu menghitung SHA-256 dan pHash.
4. Backend menjalankan pengecekan duplikat (lihat bagian 6.3).
5. Jika lolos, foto disimpan ke disk, setoran dibuat dengan status Diunggah, dan satu job klasifikasi masuk antrean. Semua langkah ini berada dalam satu transaksi database.
6. Respons ke frontend berisi ID setoran dan status. Frontend menampilkan status yang diperbarui secara berkala.

### 4.2 Klasifikasi

1. Worker mengambil job dari antrean dengan `SKIP LOCKED`.
2. Worker memanggil layanan AI dengan batas waktu 30 detik. Jika gagal, dicoba ulang maksimal 2 kali.
3. Hasil disimpan (kategori, estimasi berat, skor). Status berubah menjadi Diklasifikasi, lalu Menunggu Verifikasi.
4. Jika semua percobaan gagal, status menjadi Gagal Klasifikasi dan pengurus diberi tahu.

### 4.3 Verifikasi dan Saldo

1. Pengurus membuka antrean verifikasi (`GET /queue/deposits`, difilter ke bank sampahnya).
2. Pengurus mengonfirmasi, mengoreksi, atau menolak. Setiap aksi mengirim nilai `version`. Jika version tidak cocok, backend membalas 409.
3. Dalam satu transaksi: status setoran diperbarui, entri mutasi ditulis ke tabel ledger, dan entri log audit ditulis.
4. Saldo dihitung sebagai jumlah entri ledger. Cache saldo (jika dipakai) dibangun ulang dari ledger dan tidak pernah menjadi sumber kebenaran.

### 4.4 Koreksi Saldo

1. Pengurus mengajukan koreksi (`POST /balance-corrections`). Status: Diajukan.
2. Superadmin menyetujui atau menolak. Backend memastikan pengaju dan penyetuju berbeda orang.
3. Saat disetujui, entri ledger dan log audit ditulis dalam satu transaksi.

### 4.5 Laporan

Laporan bulanan dihitung dari tabel setoran dan ledger dengan query agregasi. Untuk pilot, hasil tidak disimpan. Jika performa menurun, tambahkan tabel ringkasan yang diperbarui worker.

## 5. Skema Data Ringkas

| Tabel | Kunci utama | Constraint penting |
|---|---|---|
| bank_sampah | id | status aktif atau nonaktif |
| pengguna | id | username unik, satu role utama |
| anggota | id, user_id | satu anggota per pengguna per bank sampah |
| kategori | id | nama unik |
| setoran | id | idempotency_key unik; hash_foto terindeks; version |
| setoran_baris | id, setoran_id | satu baris per material bila sampah campur |
| mutasi_saldo | id | append-only; setoran_id unik untuk jenis setoran |
| koreksi_saldo | id | pengaju_id dan penyetuju_id berbeda |
| log_audit | id | append-only; mencatat sebelum dan sesudah |
| job_klasifikasi | id, setoran_id | status antrean; locked_at |
| konfigurasi | kunci | nilai default dari bagian 13.4 Lampiran A |

Tabel mutasi_saldo dan log_audit tidak punya perintah UPDATE atau DELETE dari aplikasi. Hak akses database untuk akun aplikasi dibatasi sesuai itu.

## 6. Keamanan

### 6.1 Autentikasi

- Login memakai username dan password. Password di-hash dengan bcrypt atau argon2.
- Setelah login, backend memberikan access token berumur pendek dan refresh token. Token disimpan di cookie HttpOnly.
- Setelah 5 kali gagal login, akun dikunci 15 menit.

### 6.2 Otorisasi

- Middleware memeriksa role dari token pada setiap request.
- Setiap handler juga memeriksa kepemilikan data: anggota hanya membaca miliknya, pengurus hanya bank sampahnya, koordinator hanya wilayahnya dan hanya agregat.
- Tidak ada endpoint yang mengandalkan pemeriksaan di frontend saja.

### 6.3 Deteksi Duplikat

Detail lengkap ada di Lampiran A bagian 13.1. Ringkasnya: idempotency key untuk double submit, SHA-256 untuk foto identik, pHash untuk foto mirip, dan daftar hash TrashNet untuk foto dataset publik.

### 6.4 Privasi Foto

- Foto tidak bisa diakses lewat URL publik. Semua akses lewat endpoint yang memeriksa hak akses.
- Foto dihapus otomatis oleh worker setelah retensi (90 hari setelah status final). Metadata setoran tetap disimpan.

### 6.5 Transport dan Konfigurasi

- HTTPS wajib di semua lingkungan. HTTP diarahkan ke HTTPS di Nginx.
- Kredensial dan `APP_SECRET` disimpan di variabel lingkungan, tidak di repositori.

## 7. Lingkungan dan Deployment

| Lingkungan | Fungsi | Data |
|---|---|---|
| Lokal | Pengembangan | Data simulasi |
| Staging | Uji sebelum pilot | Data simulasi dan foto uji, tanpa data warga nyata |
| Produksi (pilot) | Dipakai bank sampah pilot | Data nyata dengan persetujuan warga |

Semua lingkungan berjalan di Linux. Produksi pilot berjalan di satu VM dengan Nginx, backend, frontend (berkas statis), PostgreSQL, layanan AI, dan worker dalam container terpisah.

Alur rilis: merge ke `main`, build image, deploy ke staging, uji, lalu deploy ke produksi. Migrasi database dijalankan sebelum binary baru dijalankan.

## 8. Observabilitas dan Pemulihan

- **Log:** format JSON, disertai ID permintaan. Log tidak boleh memuat password, token, atau foto.
- **Health check:** `GET /healthz` pada backend dan layanan AI.
- **Metrik minimal:** jumlah setoran per status, waktu klasifikasi, tingkat error klasifikasi, dan jumlah job tertunda.
- **Backup:** `pg_dump` harian dengan retensi 14 hari. Foto disalin harian ke penyimpanan terpisah.
- **Uji pemulihan:** backup dipulihkan ke lingkungan staging minimal sekali sebelum pilot dimulai.

## 9. Skalabilitas dan Batasan Pilot

- Pilot untuk satu bank sampah tidak membutuhkan horizontal scaling.
- Jika jumlah bank sampah bertambah, langkah pertama adalah memindahkan foto ke object storage dan menjalankan lebih dari satu instance backend di belakang load balancer.
- Worker dapat diskalakan dengan menambah instance. `SKIP LOCKED` mencegah dua worker mengambil job yang sama.
- Layanan AI bisa dipindah ke GPU kecil jika waktu klasifikasi tidak memenuhi target.

## 10. Keputusan Arsitektur (ADR Ringkas)

| No | Keputusan | Status |
|---|---|---|
| ADR-01 | Saldo dihitung dari ledger append-only, bukan kolom saldo yang diubah | Diusulkan |
| ADR-02 | Layanan AI dipisah dari backend Go | Diusulkan |
| ADR-03 | Antrean job memakai tabel PostgreSQL, bukan Redis | Diusulkan |
| ADR-04 | Foto disimpan di disk, bukan di database | Diusulkan |
| ADR-05 | Satu foto menghasilkan satu kategori dominan. Sampah campur diselesaikan lewat koreksi pengurus | Diusulkan |

## 11. Risiko Teknis

| Risiko | Mitigasi |
|---|---|
| Waktu klasifikasi melebihi target di server pilot | Batas waktu 30 detik, percobaan ulang, dan pengurus bisa input manual |
| Model tidak bisa dimuat di server kecil | Uji model di server staging sebelum pilot; gunakan model ringan |
| Disk penuh karena foto | Pantau kapasitas disk; retensi otomatis berjalan harian |
| Migrasi gagal di produksi | Backup sebelum migrasi; migrasi diuji di staging |
| Dua worker memproses job yang sama | `SKIP LOCKED` dan status job yang dicek ulang saat menulis hasil |
