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

### Layanan Klasifikasi AI
- **Framework:** Python 3.11+, FastAPI
- **Model:** CNN berbasis transfer learning yang di-fine-tune pada dataset TrashNet dan dokumentasi foto pos sampah lokal.
- **Ambang Kepercayaan:** Ambang batas 0.70 (skor di bawah 0.70 otomatis diberi label "Perlu Perhatian Pengurus").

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
