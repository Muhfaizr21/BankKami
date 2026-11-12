# PRD Bankami (Pilot)

**Versi:** 1.0
**Pemilik produk:** Project Manager
**Status:** Usulan, menunggu persetujuan tim
**Terkait:** README, Dokumen Arsitektur (ARCHITECTURE.md), Dokumen Deskripsi Sistem (Lampiran A)

## 1. Ringkasan

Bankami adalah aplikasi web responsif untuk bank sampah. Warga menyetor sampah yang sudah dipilah dengan foto. AI memperkirakan jenis material dan berat. Pengurus memverifikasi, lalu saldo warga diperbarui. Warga bisa melihat saldo dan riwayatnya kapan saja.

## 2. Masalah

- Bank sampah banyak yang masih mencatat di buku atau spreadsheet. Pencatatan lambat dan sulit diperiksa.
- Timbangan dan kategori dicatat tidak konsisten antar pengurus.
- Warga jarang melihat saldo dan riwayatnya. Tanpa catatan yang jelas, mereka kurang termotivasi untuk memilah sampah di rumah.

Data SIPSN 2025 menunjukkan sebagian besar sampah nasional belum terkelola optimal. Angka ini dipakai sebagai latar belakang, bukan sebagai hasil Bankami.

## 3. Tujuan dan Ukuran

| Tujuan | Ukuran | Target pilot |
|---|---|---|
| Mempercepat pencatatan | Waktu rata-rata per setoran, dibandingkan baseline manual | Lebih cepat dari baseline (angka ditetapkan setelah baseline) |
| Akurasi pencatatan | Selisih berat timbangan manual vs catatan app | Dilaporkan apa adanya |
| Keterlibatan warga | Warga aktif menyetor per bulan | Target ditetapkan setelah baseline dua bulan |
| Kualitas AI | Precision, recall per kelas, tingkat koreksi pengurus | Dilaporkan jujur, termasuk hasil buruk |

Semua target bersifat estimasi. Tidak ada hasil yang dipublikasikan sebelum pilot selesai.

## 4. Pengguna dan Persona

| Persona | Peran | Kebutuhan utama |
|---|---|---|
| Bu Sari, warga | Anggota | Menyetor dengan cepat dari HP, ingin tahu saldonya |
| Pak Dedi, pengurus | Pengurus | Memverifikasi banyak setoran dengan cepat, mencatat tanpa HP warga |
| Pak Hadi, RT | Koordinator | Melihat jumlah setoran dan berat di wilayah tanpa melihat data pribadi |
| Tim pengelola | Superadmin | Membuka bank sampah, mengatur akun, memantau kualitas AI |

Nama persona bersifat ilustratif untuk membantu diskusi tim.

## 5. Lingkup

### 5.1 Termasuk di Versi 1

- Satu bank sampah di satu kelurahan
- Empat role: Superadmin, Pengurus, Anggota, Koordinator RT/RW
- Setoran dengan foto dan klasifikasi AI
- Konfirmasi, koreksi, dan penolakan setoran oleh pengurus
- Input setoran manual
- Saldo berbasis ledger dan riwayat mutasi
- Koreksi saldo dengan persetujuan dua orang
- Deteksi duplikat foto
- Laporan bulanan dan ekspor CSV
- Log audit
- Notifikasi dalam aplikasi

### 5.2 Tidak Termasuk di Versi 1

- Pencairan saldo menjadi uang tunai atau transfer
- Pembayaran digital atau integrasi e-wallet
- Penjemputan sampah (pickup order)
- Aplikasi native Android atau iOS
- Notifikasi SMS atau WhatsApp
- Banyak bank sampah dalam satu wilayah (versi berikutnya)
- Harga per kilogram per kategori (ditunda, lihat pertanyaan terbuka)

## 6. Kebutuhan Fungsional

Setiap kebutuhan diberi kode agar mudah dilacak di backlog.

### 6.1 Autentikasi dan Akun

- **FR-01** Pengguna login dengan username dan password.
- **FR-02** Akun terkunci 15 menit setelah 5 kali gagal login.
- **FR-03** Superadmin membuat akun pengurus dan koordinator, lalu menetapkan bank sampah atau wilayah.
- **FR-04** Pengguna dapat mengganti password sendiri.

### 6.2 Setoran oleh Anggota

- **FR-10** Anggota memilih bank sampah, memilih kategori atau sesi, mengunggah foto, lalu mengirim.
- **FR-11** Foto ditolak jika formatnya bukan JPG, PNG, atau HEIC, atau ukurannya lebih dari 5 MB.
- **FR-12** Setelah dikirim, anggota melihat status setoran secara berkala.
- **FR-13** Anggota dapat mengirim ulang setoran yang berstatus Gagal Klasifikasi.
- **FR-14** Anggota tidak dapat mengubah setoran setelah dikirim.
- **FR-15** Anggota dapat melihat riwayat setoran dan saldo mereka sendiri, termasuk mutasi.

### 6.3 Klasifikasi AI

- **FR-20** Sistem menjalankan klasifikasi untuk setiap foto baru.
- **FR-21** Hasil berisi jenis material, estimasi berat, dan skor kepercayaan.
- **FR-22** Setoran dengan skor di bawah confidence threshold ditandai "perlu perhatian".
- **FR-23** Berat dari foto selalu ditampilkan dengan label "estimasi".
- **FR-24** Jika layanan AI tidak tersedia, setoran tetap tersimpan dan pengurus dapat mencatat manual.

### 6.4 Verifikasi oleh Pengurus

- **FR-30** Pengurus melihat antrean verifikasi untuk bank sampahnya.
- **FR-31** Pengurus dapat mengonfirmasi, mengoreksi jenis atau berat, menolak, atau menetapkan duplikat.
- **FR-32** Koreksi dan penolakan wajib disertai alasan minimal 10 karakter.
- **FR-33** Setoran hanya memengaruhi saldo setelah dikonfirmasi atau dikoreksi.
- **FR-34** Pengurus dapat mencatat setoran manual tanpa foto. Setoran manual tetap masuk antrean verifikasi.
- **FR-35** Setoran yang ditandai duplikat tidak bisa langsung dikonfirmasi sebelum pengurus memutuskan.

### 6.5 Saldo dan Koreksi

- **FR-40** Saldo adalah jumlah seluruh entri ledger. Entri ledger tidak bisa diedit atau dihapus.
- **FR-41** Pengurus mengajukan koreksi saldo dengan nominal dan alasan.
- **FR-42** Superadmin menyetujui atau menolak koreksi. Pengaju tidak boleh menyetujui koreksinya sendiri.
- **FR-43** Koreksi yang disetujui menulis entri ledger baru dan entri log audit.

### 6.6 Deteksi Duplikat

- **FR-50** Setiap unggahan dicek dengan idempotency key, SHA-256, pHash, dan daftar hash TrashNet. Detail ada di Lampiran A bagian 13.1.
- **FR-51** Foto yang cocok dengan dataset publik ditolak otomatis.

### 6.7 Koordinator RT/RW

- **FR-60** Koordinator melihat dashboard wilayah: jumlah anggota aktif, total setoran, total berat, dan tren bulanan.
- **FR-61** Koordinator melihat daftar bank sampah di wilayahnya dan statusnya.
- **FR-62** Koordinator mengunduh rekap bulanan dalam bentuk agregat.
- **FR-63** Koordinator tidak dapat melihat nama lengkap, saldo individual, atau foto anggota.

### 6.8 Superadmin

- **FR-70** Superadmin mengelola bank sampah (tambah, nonaktifkan, tetapkan koordinator).
- **FR-71** Superadmin mengelola master kategori.
- **FR-72** Superadmin mengubah konfigurasi sistem dan setiap perubahan tercatat.
- **FR-73** Superadmin melihat monitoring AI: akurasi per kelas, confusion matrix, dan perbandingan prediksi AI dengan koreksi pengurus.
- **FR-74** Superadmin melihat log audit global. Log tidak dapat diubah.
- **FR-75** Superadmin tidak dapat mengubah saldo secara langsung.

### 6.9 Laporan dan Audit

- **FR-80** Pengurus mengunduh laporan bulanan untuk bank sampahnya (CSV atau PDF).
- **FR-81** Setiap aksi pengurus dan superadmin tercatat di log: pelaku, waktu, nilai sebelum dan sesudah, alasan.
- **FR-82** Setoran manual ditandai "tanpa verifikasi kedua" jika hanya ada satu pengurus.

## 7. Alur Pengguna Utama

### 7.1 Anggota Menyetor Sampah

1. Anggota membuka Setoran Baru, memilih bank sampah, dan memilih kategori atau sesi.
2. Anggota mengambil foto sampah yang sudah dipilah, lalu mengunggahnya.
3. Sistem menampilkan status Diunggah, lalu Diklasifikasi.
4. Setelah pengurus memverifikasi, status berubah menjadi Dikonfirmasi atau Dikoreksi, dan saldo bertambah.
5. Anggota melihat saldo dan mutasi baru di Saldo & Mutasi.

### 7.2 Pengurus Memverifikasi

1. Pengurus membuka Antrean Verifikasi. Setoran perlu perhatian dan setoran duplikat tampil di urutan atas.
2. Pengurus melihat foto, hasil AI, dan skor.
3. Pengurus memilih Konfirmasi, Koreksi, Tolak, atau Duplikat.
4. Sistem memperbarui saldo hanya jika keputusan adalah Konfirmasi atau Koreksi.

### 7.3 Koreksi Saldo

1. Pengurus membuka Koreksi Saldo, mengisi nominal dan alasan, lalu mengajukan.
2. Superadmin melihat pengajuan dan menyetujui atau menolak.
3. Saat disetujui, saldo berubah dan keduanya tercatat di log.

## 8. Kebutuhan Non-Fungsional

| Kode | Kebutuhan | Target |
|---|---|---|
| NFR-01 | Responsif | Layout berfungsi di layar 360 px dan ke atas |
| NFR-02 | Kinerja | Respons API di luar klasifikasi di bawah 500 ms (p95) pada koneksi standar |
| NFR-03 | Klasifikasi | Hasil dalam 30 detik. Target yang lebih ketat ditetapkan setelah uji coba |
| NFR-04 | Keamanan | HTTPS wajib, password di-hash, token HttpOnly |
| NFR-05 | Privasi | Foto dihapus otomatis setelah 90 hari. Data pribadi tidak terbuka untuk koordinator |
| NFR-06 | Integritas | Ledger append-only. Tidak ada saldo yang berubah tanpa entri ledger |
| NFR-07 | Ketersediaan | Backup harian. Pilot tidak membutuhkan high availability |
| NFR-08 | Bahasa | Antarmuka dalam Bahasa Indonesia |
| NFR-09 | Aksesibilitas | Kontras teks memenuhi WCAG AA untuk teks utama |

## 9. Metrik dan Pengukuran Pilot

Pilot berjalan dua minggu setelah sistem siap dipakai. Pengukuran berjalan paralel dengan baseline pencatatan manual.

| Metrik | Cara ukur | Sumber |
|---|---|---|
| Waktu per setoran | Selisih waktu dari pengiriman sampai konfirmasi, dibandingkan waktu pencatatan manual | Log aplikasi dan catatan pengurus |
| Akurasi berat | Selisih berat timbangan vs catatan app | Pengukuran manual pengurus |
| Tingkat koreksi | Jumlah koreksi dibagi jumlah setoran | Database |
| Error klasifikasi | Precision dan recall per kelas | Data uji yang tidak ikut dilatih |
| Duplikat terdeteksi | Jumlah flag dan jumlah yang benar-benar duplikat | Keputusan pengurus |
| Keterlibatan | Warga aktif per minggu | Database |

## 10. Rencana Rilis

Proposal asli memakai tiga minggu. PM mengusulkan pembagian berikut:

- **Minggu 1:** dataset dan baseline model. Skema database, autentikasi, dan kerangka role.
- **Minggu 2:** alur setoran lengkap, konfirmasi pengurus, saldo anggota, dan log audit.
- **Minggu 3:** dashboard pengurus dan koordinator, uji coba satu bank sampah, dan analisis error.

Superadmin lengkap dan Monitoring AI masuk ke tahap setelah pilot jika waktu tidak cukup. Baseline dua bulan dimulai sekarang, berjalan paralel dengan pengembangan.

## 11. Risiko

| Risiko | Dampak | Mitigasi |
|---|---|---|
| Akurasi klasifikasi rendah pada cahaya buruk atau sampah campur | Pengurus bekerja dua kali lipat | Konfirmasi wajib, threshold, panduan foto, pelaporan error jujur |
| Waktu pengembangan terlalu ketat | Fitur tidak selesai | Prioritaskan alur inti. Tunda Monitoring AI lengkap |
| Pengurus tidak memakai aplikasi | Pilot gagal | Libatkan pengurus sejak awal. Sediakan input manual |
| Warga kesulitan mengunggah foto | Adopsi rendah | Panduan foto sederhana, input manual oleh pengurus |
| Kesalahan saldo | Kepercayaan hilang | Ledger append-only, koreksi dua orang, log lengkap |
| Kebocoran foto pribadi | Masalah privasi | Retensi terbatas, akses dibatasi, default tertutup |
| Foto dataset publik dipakai sebagai setoran | Saldo dan evaluasi model tidak valid | Pengecekan hash TrashNet, deteksi duplikat |

## 12. Pertanyaan Terbuka

Usulan jawaban ada di Lampiran A bagian 13.9 dokumen Deskripsi Sistem. Keputusan tim dibutuhkan untuk:

1. Saldo dalam kilogram atau rupiah
2. Mekanisme pencairan saldo di luar sistem
3. Masa retensi foto dan hak akses koordinator terhadap foto
4. Lokasi menjalankan model AI dan pembiayaannya
5. Syarat minimal dua pengurus per bank sampah
6. Kepemilikan data bank sampah

## 13. Kriteria Penerimaan Pilot

- Setoran dari foto sampai saldo berubah bisa dijalankan tanpa bantuan developer.
- Tidak ada saldo yang berubah tanpa konfirmasi pengurus atau persetujuan superadmin.
- Setiap aksi pengurus dan superadmin muncul di log.
- Warga hanya dapat melihat datanya sendiri.
- Koordinator hanya dapat melihat agregat.
- Error rate klasifikasi dan selisih berat manual dilaporkan apa adanya.

## 14. Lampiran: Glosarium

- **Ledger:** catatan mutasi saldo yang hanya bisa ditambah.
- **Idempotency key:** kunci unik per pengiriman agar pengiriman ulang tidak membuat data ganda.
- **pHash:** sidik jari gambar yang tahan terhadap perubahan ukuran dan kompresi ringan.
- **Confidence threshold:** batas skor AI di bawah mana setoran harus diperiksa lebih teliti.
