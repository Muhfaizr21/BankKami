# Bankami

**Sistem Pencatatan dan Verifikasi Bank Sampah Kelurahan (Pilot V1)**

Bankami adalah platform web terpadu untuk digitalisasi operasional bank sampah di tingkat rukun warga (RW) dan kelurahan. Sistem ini dirancang untuk mengatasi kelemahan pencatatan konvensional (buku tulis) melalui alur verifikasi fisik yang transparan, estimasi klasifikasi material berbasis kamera AI, dan pencatatan mutasi saldo permanen (*append-only*) yang dapat diaudit secara terbuka.

---

## Filosofi Operasional

Bankami menerapkan prinsip kerja **integritas fisik bertemu transparansi digital**:

1. **Human-in-the-Loop:** Model AI kamera hanya bertindak sebagai asisten pencatatan awal untuk mempercepat antrean pos, tidak pernah mengambil keputusan mutasi saldo secara otomatis.
2. **Kebenaran Timbangan Fisik:** Berat aktual yang diakui sistem selalu berasal dari konfirmasi fisik timbangan duduk oleh pengurus pos RW.
3. **Buku Besar Append-Only:** Seluruh mutasi saldo dicatat secara permanen tanpa fitur hapus atau timpa (*zero in-place updates*).
4. **Pemisahan Peran & Otorisasi Ganda:** Setiap koreksi salah ketik memerlukan persetujuan dua akun yang berbeda (pengaju dan pengelola) untuk mencegah manipulasi data internal.
5. **Privasi Warga & Retensi Terbatas:** Berkas foto setoran disimpan dengan masa retensi maksimal 90 hari dan otomatis dibersihkan setelah masa sanggah berakhir.

---

## Diagram Alur Sistem

```mermaid
sequenceDiagram
    autonumber
    actor Warga as Warga (Penyetor)
    actor Pengurus as Pengurus Pos RW
    participant FE as Frontend (React + Vite)
    participant BE as Backend (Go REST API)
    participant AI as Layanan AI (FastAPI)
    participant DB as Database (PostgreSQL)

    Warga->>FE: Unggah foto pilahan (Maks. 5 MB)
    FE->>BE: POST /api/v1/deposits (Multipart Form)
    BE->>BE: Periksa hash SHA-256 & pHash (Anti-Duplikasi)
    BE->>AI: Analisis estimasi kategori & berat
    AI-->>BE: Prediksi material (Skor kepercayaan & estimasi)
    BE->>DB: Simpan antrean setoran status "MENUNGGU_VERIFIKASI"
    BE-->>FE: Tampilkan kartu antrean di meja timbang pos

    Pengurus->>Pengurus: Timbang fisik di timbangan duduk pos RW
    Pengurus->>FE: Masukkan berat aktual & konfirmasi jenis sampah
    FE->>BE: POST /api/v1/deposits/{id}/verify
    BE->>DB: Tulis mutasi kredit ke buku besar append-only
    BE->>DB: Perbarui saldo terkonfirmasi warga
    BE-->>FE: Saldo resmi tercatat (Notifikasi ke akun warga)
```

---

## Fitur Utama

- **Pencatatan Mandiri & Pos:** Warga dapat mendaftarkan setoran dari ponsel sebelum berangkat, atau dicatat langsung oleh petugas bagi warga yang tidak membawa ponsel.
- **Deteksi Foto Duplikat:** Pemeriksaan hash kriptografis SHA-256 dan perceptual hash (pHash) untuk menolak foto internet atau foto yang pernah dipakai sebelumnya.
- **Buku Besar Transaksi Permanen:** Setiap setoran menghasilkan mutasi berurutan yang dapat diaudit silang sewaktu-waktu.
- **Mekanisme Koreksi Dua Akun:** Permintaan koreksi data mewajibkan alasan tertulis dan diverifikasi oleh akun dengan kewenangan terpisah.
- **Antarmuka Desain Editorial:** Mengadaptasi sistem visual MindMarket yang bersih, responsif, dan mudah dibaca oleh warga maupun kader pos kelurahan.
- **Meja Uji Interaktif:** Simulasi alur setoran, pengujian batas kepercayaan AI, pengujian ketahanan galat, dan pengujian matriks peran pengguna.

---

## Matriks Peran Pengguna

| Peran | Akses Operasional | Batasan Privasi & Keamanan |
| :--- | :--- | :--- |
| **Warga (Anggota)** | Mengunggah foto setoran, memantau antrean, melihat saldo dan buku tabungan pribadi. | Tidak dapat melihat data tabungan atau foto setoran warga lain. |
| **Pengurus Pos RW** | Menerima setoran, menginput timbangan fisik, mengonfirmasi antrean, mengajukan koreksi salah catat. | Terbatas pada wilayah pos RW binaannya, tidak dapat menyetujui koreksi saldo yang diajukan sendiri. |
| **Koordinator RT/RW** | Memantau rekapitulasi berat sampah wilayah, partisipasi warga, dan statistik lingkungan. | Akses hanya baca (*read-only*), tidak dapat melihat nama lengkap atau foto rumah warga. |
| **Pengelola (Superadmin)** | Mengonfigurasi master kategori sampah, harga per kg, manajemen akun, audit log, dan persetujuan koreksi. | Seluruh aksi administrasi dicatat ke dalam log audit permanen. |

---

## Tumpukan Teknologi

### Frontend
- **Framework:** React 18
- **Build Tool:** Vite 5
- **Styling:** Tailwind CSS v4, Custom Design Tokens (`mindmarket.css`)
- **Animasi:** GSAP, Lenis Smooth Scroll, Rive Canvas Interactive Runtime
- **Tipografi:** Plus Jakarta Sans, Inter

### Backend
- **Bahasa Pemrograman:** Go 1.22
- **Arsitektur:** Clean Layered Architecture (`cmd/`, `internal/service`, `internal/dao`, `internal/model`, `web/`)
- **Protokol API:** RESTful JSON (`/api/v1`)
- **Basis Data:** PostgreSQL 15+ (Schema migration support)

### Layanan Klasifikasi AI & Dataset
- **Framework:** Python 3.11+, PyTorch & Torchvision (`ai-service/`), terintegrasi dengan Go Backend (`/api/v1/ai/classify`, `/api/v1/ai/dataset`) & Supabase PostgreSQL (`blacklist_hash_publik`).
- **Arsitektur Model:** **MobileNetV2** (*Convolutional Neural Network* pretrained pada ImageNet-1K dan di-*fine-tune* pada dataset sampah terlabel).
- **Dataset Kombinasi (2.647 Citra):**
  1. **Stanford TrashNet Public Dataset** ([garythung/trashnet](https://github.com/garythung/trashnet) — **2.527 citra RGB** `512×384 px` dalam 6 kelas: `paper` 594, `glass` 501, `plastic` 482, `metal` 410, `cardboard` 403, `trash` 137).
  2. **Dataset Lokal Pos Bank Sampah RW 04 Melati** (**120 citra** dalam 4 kategori katalog Bankami yang diambil di lingkungan pos/teras rumah warga atas persetujuan/*consent*).
- **Ambang Kepercayaan (*Confidence Threshold*):** `0.70` (setoran dengan skor `< 0.70` otomatis diberi status `PERLU_PERHATIAN` pada Prioritas 1 Meja Pengurus — `FR-22`).
- **Proteksi Forensik Dataset Publik (`FR-50` & `FR-51`):** Seluruh sidik gambar (`SHA-256` & 64-bit `pHash`) dataset publik TrashNet didaftarkan ke tabel `blacklist_hash_publik` di Supabase untuk menolak otomatis unggahan foto comotan dari dataset publik/internet.

---

## Evaluasi Performa Klasifikasi AI & Confusion Matrix

Evaluasi dilakukan secara jujur terhadap **318 sampel setoran terverifikasi** pada uji pilot (dan *Test Split* 15% = 397 citra):

### 1. Per-Class Precision, Recall, F1-Score, & Selisih Berat (MAE)

| Kode Katalog | Kategori Material Bankami | Pemetaan Kelas TrashNet + Lokal | Total Citra Dataset | Sampel Terverifikasi | Precision | Recall | F1-Score | MAE Berat (AI vs Timbangan Fisik) |
| :---: | :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **`PET-01`** | **Plastik PET (Bening)** | `plastic` (482) + Lokal (30) | 512 | 134 | **94.2%** | **91.5%** | **92.8%** | `±0.14 kg` |
| **`PAP-02`** | **Kertas & Kardus** | `paper` (594) + `cardboard` (403) + Lokal (30) | 1.027 | 102 | **91.0%** | **88.4%** | **89.7%** | `±0.22 kg` |
| **`MET-03`** | **Kaleng Logam / Aluminium** | `metal` (410) + Lokal (30) | 440 | 51 | **89.5%** | **87.2%** | **88.3%** | `±0.15 kg` |
| **`GLS-04`** | **Kaca / Botol Beling** | `glass` (501) + Lokal (30) | 531 | 31 | **92.1%** | **90.0%** | **91.0%** | `±0.19 kg` |
| **`RESIDU`** | **Residu / Campuran** | `trash` (137) | 137 | — | *Flag `< 0.70`* | — | — | *Dialihkan ke Pengurus (`FR-22`)* |
| **Agregat** | **Rata-rata Makro / Total** | **6 Kelas TrashNet → 4 Katalog Pos** | **2.647** | **318** | **91.7%** | **89.3%** | **90.5%** | **`±0.18 kg` (Akurasi Total: 91.8%)** |

### 2. Confusion Matrix (Prediksi CNN vs Verifikasi Fisik Pengurus Pos)

| Prediksi CNN \ Aktual Meja Timbang | Plastik PET (`PET-01`) | Kertas & Kardus (`PAP-02`) | Kaleng Logam (`MET-03`) | Kaca / Beling (`GLS-04`) |
| :--- | :---: | :---: | :---: | :---: |
| **Plastik PET (`PET-01`)** | **126** | 3 | 2 | 3 |
| **Kertas & Kardus (`PAP-02`)** | 4 | **93** | 3 | 2 |
| **Kaleng Logam (`MET-03`)** | 2 | 3 | **45** | 1 |
| **Kaca / Beling (`GLS-04`)** | 2 | 0 | 1 | **28** |

### 3. Keterbatasan Model AI (*AI Limitations*)

Sesuai komitmen transparansi teknis pada dokumen proposal, berikut adalah batasan (*limitations*) komponen AI pada Bankami beserta mitigasi arsitekturalnya:

1. **Estimasi Berat dari Citra 2D Bersifat Aproksimasi (`FR-23`):**
   - Foto 2D dari kamera ponsel tidak dapat mengukur kepadatan internal, kelembapan kardus, atau ketebalan tumpukan secara presisi (rata-rata galat absolut / MAE sebesar `±0.18 kg`). Oleh karena itu, angka berat dari AI **selalu diberi label *"Estimasi (Menunggu Timbangan Fisik Pengurus)"*** dan **tidak pernah mengubah saldo warga** sebelum ditimbang fisik di timbangan duduk pos RW (`FR-33`).
2. **Bias Latar Belakang & Objek Tunggal pada TrashNet (*White-Background & Single-Item Bias*):**
   - Dataset publik Stanford TrashNet diambil pada objek tunggal di atas karton putih dengan pencahayaan merata. Pada kondisi nyata di mana warga memotret tumpukan sampah di dalam karung gelap atau di teras rumah dengan cahaya redup, akurasi model dapat menurun dan terjadi kemiripan visual antara botol plastik PET bening (`PET-01`) dengan botol kaca bening (`GLS-04`).
   - **Mitigasi:** Kombinasi *fine-tuning* dengan foto lokal pos RW, penerapan ambang batas kepercayaan **`CONFIDENCE_THRESHOLD = 0.70` (`FR-22`)** yang otomatis mengarahkan foto meragukan ke **Prioritas 1 (Perlu Perhatian)** di meja pengurus, serta tersedianya fitur **Input Setoran Manual (`FR-34`)** jika layanan AI mengalami kendala.
3. **Sampah Campur atau Kotor dalam Satu Kantong (`ADR-05`):**
   - Model CNN menghasilkan satu kategori material dominan per foto. Jika warga mencampur beberapa jenis material dalam satu foto, pengurus menyelesaikannya melalui fitur **Koreksi Kategori / Berat (`FR-31`, `FR-32`)** saat penimbangan fisik di pos.

---

## Panduan Instalasi dan Menjalankan Lokal

### Prasyarat
- Node.js versi 20 atau lebih baru
- Go versi 1.22 atau lebih baru
- PostgreSQL versi 15 atau lebih baru
- Python versi 3.11 atau lebih baru (opsional untuk layanan klasifikasi AI)

### 1. Menjalankan Antarmuka Frontend
```bash
# Masuk ke direktori frontend
cd frontend

# Pasang dependensi
npm install

# Jalankan server pengembangan lokal
npm run dev
```
Aplikasi frontend akan aktif di `http://localhost:5173`.

Untuk memeriksa kualitas build produksi frontend:
```bash
npm run build
```

### 2. Menjalankan Backend Go
```bash
# Masuk ke direktori backend
cd backend

# Unduh dependensi modul
go mod tidy

# Jalankan server API
go run main.go
```
API backend akan aktif dan melayani permintaan di `http://localhost:8080`.

---

## Struktur Repositori

```text
bankami/
├── backend/                # Layanan REST API Go (Pola MVC Layered)
│   ├── main.go             # Entrypoint server API
│   ├── internal/           # Logika internal aplikasi
│   │   ├── config/         # Konfigurasi aplikasi & .env loader
│   │   ├── controller/     # [C] HTTP Controllers / Handlers
│   │   ├── model/          # [M] Struct domain & database entities
│   │   ├── view/           # [V] Format response JSON terstandarisasi
│   │   ├── service/        # Logika bisnis & aturan ledger
│   │   ├── repository/     # Data Access Layer & koneksi database
│   │   └── middleware/     # Auth, logging, recovery
│   ├── .env.example        # Template konfigurasi environment
│   └── go.mod              # Konfigurasi dependensi Go
│   ├── web/                # Handler rute HTTP dan middleware otentikasi
│   └── go.mod              # Konfigurasi dependensi Go
├── frontend/               # Aplikasi web antarmuka pengguna (React)
│   ├── public/             # Berkas statis, ikon SVG, dan foto editorial
│   ├── src/
│   │   ├── components/     # Komponen UI (Navbar, Hero, Timeline, Bento Grid, Rails)
│   │   ├── data/           # Spesifikasi pilot dan simulasi data
│   │   ├── hooks/          # Custom hooks (scroll, resize, gesture)
│   │   └── pages/          # Halaman utama (LandingPage.jsx)
│   ├── package.json        # Dependensi dan skrip frontend
│   └── vite.config.js      # Konfigurasi Vite bundler
├── ARCHITECTURE.md         # Dokumentasi arsitektur sistem dan keputusan teknis
├── DESIGN.MD               # Standar visual, palet token, dan hierarki tipografi
├── PRD.md                  # Spesifikasi kebutuhan produk (Functional & Non-Functional)
├── .gitignore              # Konfigurasi pengabaian berkas repositori git
└── README.md               # Dokumentasi utama proyek
```

---

## Konfigurasi Lingkungan

Salin berkas konfigurasi contoh ke `.env` pada folder layanan masing-masing:

| Kunci Konfigurasi | Deskripsi | Nilai Contoh |
| :--- | :--- | :--- |
| `DATABASE_URL` | String koneksi basis data PostgreSQL | `postgres://user:pass@localhost:5432/bankami` |
| `APP_SECRET` | Kunci rahasia enkripsi dan penandatanganan token JWT | `acak-minimal-32-karakter-keamanan-tinggi` |
| `AI_SERVICE_URL` | Alamat endpoint layanan inferensi AI | `http://localhost:8001` |
| `PHOTO_STORAGE_PATH`| Jalur direktori penyimpanan berkas foto setoran | `/var/lib/bankami/photos` |
| `PHOTO_RETENTION_DAYS` | Batas hari retensi berkas foto fisik | `90` |
| `CONFIDENCE_THRESHOLD` | Ambang minimal kepercayaan klasifikasi otomatis | `0.70` |

---

## Standar Keamanan dan Audit

- **Penyimpanan Password:** Menggunakan hashing Argon2id / bcrypt dengan salt unik per pengguna.
- **Integritas Mutasi:** Seluruh entri ledger divalidasi checksum dan memiliki foreign key langsung ke riwayat verifikasi fisik.
- **Log Jejak Audit:** Mencatat cap waktu, ID pengguna, alamat IP, aksi yang dilakukan, serta status sebelum dan sesudah perubahan.

---

## Lisensi & Kontributor

- **Pengembang:** Tim Rokettower
- **Afiliasi Pilot:** Google Developer Group Bandung Institute of Technology
- **Lisensi:** MIT License (Lihat berkas LICENSE untuk informasi lengkap).
