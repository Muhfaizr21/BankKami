-- ============================================================================
-- BANKAMI PILOT V1 - POSTGRESQL DATABASE SCHEMA (SUPABASE)
-- Selaras 100% dengan PRD.md, ARCHITECTURE.md, FITUR.md, dan Model Go
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. TABEL MASTER KATEGORI MATERIAL (FR-71)
CREATE TABLE IF NOT EXISTS kategori (
    id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nama        VARCHAR(100) NOT NULL UNIQUE,
    kode_ai     VARCHAR(50)  NOT NULL UNIQUE,
    deskripsi   TEXT         NOT NULL DEFAULT '',
    is_active   BOOLEAN      NOT NULL DEFAULT TRUE,
    created_at  TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
    updated_at  TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

-- 2. TABEL UNIT BANK SAMPAH (FR-70, ARCHITECTURE Bab 5)
CREATE TABLE IF NOT EXISTS bank_sampah (
    id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    kode_pos       VARCHAR(30)  NOT NULL UNIQUE,
    nama           VARCHAR(150) NOT NULL,
    alamat         TEXT         NOT NULL DEFAULT '',
    kelurahan      VARCHAR(100) NOT NULL DEFAULT '',
    wilayah_rw     VARCHAR(20)  NOT NULL,
    jadwal_sesi    VARCHAR(150) NOT NULL DEFAULT 'Sabtu Pagi (08:00 - 11:00 WIB)',
    koordinator_id UUID,
    is_active      BOOLEAN      NOT NULL DEFAULT TRUE,
    created_at     TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
    updated_at     TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

-- 3. TABEL PENGGUNA (4 ROLE: anggota, pengurus, koordinator, superadmin) (FR-01..04)
CREATE TABLE IF NOT EXISTS pengguna (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    username        VARCHAR(60)  NOT NULL UNIQUE,
    password_hash   TEXT         NOT NULL,
    nama_lengkap    VARCHAR(150) NOT NULL,
    role            VARCHAR(20)  NOT NULL CHECK (role IN ('anggota', 'pengurus', 'koordinator', 'superadmin')),
    bank_sampah_id  UUID REFERENCES bank_sampah(id) ON DELETE SET NULL,
    wilayah_rw      VARCHAR(20),
    is_active       BOOLEAN      NOT NULL DEFAULT TRUE,
    failed_attempts INT          NOT NULL DEFAULT 0,
    locked_until    TIMESTAMPTZ,
    created_at      TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

-- Tambahkan FK koordinator_id pada bank_sampah setelah tabel pengguna tersedia
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint WHERE conname = 'fk_bank_sampah_koordinator'
    ) THEN
        ALTER TABLE bank_sampah
            ADD CONSTRAINT fk_bank_sampah_koordinator
            FOREIGN KEY (koordinator_id) REFERENCES pengguna(id) ON DELETE SET NULL;
    END IF;
END $$;

-- 4. TABEL ANGGOTA (Satu anggota per pengguna per bank sampah - ARCHITECTURE Bab 5)
CREATE TABLE IF NOT EXISTS anggota (
    id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id        UUID        NOT NULL REFERENCES pengguna(id) ON DELETE CASCADE,
    bank_sampah_id UUID        NOT NULL REFERENCES bank_sampah(id) ON DELETE CASCADE,
    kode_anggota   VARCHAR(30) NOT NULL UNIQUE,
    status_aktif   BOOLEAN     NOT NULL DEFAULT TRUE,
    created_at     TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at     TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT uq_anggota_user_banksampah UNIQUE (user_id, bank_sampah_id)
);

-- 5. TABEL SETORAN (FR-10..35, FR-50, FR-82, OCC version)
CREATE TABLE IF NOT EXISTS setoran (
    id                     UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    kode_setoran           VARCHAR(40)   NOT NULL UNIQUE,
    anggota_id             UUID          NOT NULL REFERENCES anggota(id) ON DELETE RESTRICT,
    bank_sampah_id         UUID          NOT NULL REFERENCES bank_sampah(id) ON DELETE RESTRICT,
    kategori_id            UUID          REFERENCES kategori(id) ON DELETE RESTRICT,
    jadwal_sesi            VARCHAR(150)  NOT NULL DEFAULT '',
    foto_path              TEXT,
    hash_foto              VARCHAR(64),
    phash_foto             VARCHAR(64),
    idempotency_key        VARCHAR(128)  NOT NULL UNIQUE,
    prediksi_kategori_id   UUID          REFERENCES kategori(id) ON DELETE SET NULL,
    estimasi_berat_kg      NUMERIC(10,3) NOT NULL DEFAULT 0 CHECK (estimasi_berat_kg >= 0),
    skor_kepercayaan       NUMERIC(5,4)  NOT NULL DEFAULT 0 CHECK (skor_kepercayaan >= 0 AND skor_kepercayaan <= 1),
    berat_aktual_kg        NUMERIC(10,3) CHECK (berat_aktual_kg IS NULL OR berat_aktual_kg >= 0),
    status                 VARCHAR(30)   NOT NULL CHECK (status IN (
        'DIUNGGAH', 'DIKLASIFIKASI', 'MENUNGGU_VERIFIKASI', 'PERLU_PERHATIAN',
        'GAGAL_KLASIFIKASI', 'DIKONFIRMASI', 'DIKOREKSI', 'DITOLAK', 'DUPLIKAT'
    )),
    is_manual              BOOLEAN       NOT NULL DEFAULT FALSE,
    tanpa_verifikasi_kedua BOOLEAN       NOT NULL DEFAULT FALSE,
    is_duplikat_flag       BOOLEAN       NOT NULL DEFAULT FALSE,
    alasan_keputusan       TEXT,
    diverifikasi_oleh      UUID          REFERENCES pengguna(id) ON DELETE SET NULL,
    diverifikasi_pada      TIMESTAMPTZ,
    version                INT           NOT NULL DEFAULT 1,
    foto_dihapus_pada      TIMESTAMPTZ,
    created_at             TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
    updated_at             TIMESTAMPTZ   NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_setoran_hash_foto ON setoran(hash_foto);
CREATE INDEX IF NOT EXISTS idx_setoran_phash_foto ON setoran(phash_foto);
CREATE INDEX IF NOT EXISTS idx_setoran_antrean_pos ON setoran(bank_sampah_id, status, created_at);
CREATE INDEX IF NOT EXISTS idx_setoran_anggota ON setoran(anggota_id, created_at DESC);

-- 6. TABEL SETORAN BARIS (Satu baris per material bila sampah campur - ARCHITECTURE Bab 5)
CREATE TABLE IF NOT EXISTS setoran_baris (
    id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    setoran_id  UUID          NOT NULL REFERENCES setoran(id) ON DELETE CASCADE,
    kategori_id UUID          NOT NULL REFERENCES kategori(id) ON DELETE RESTRICT,
    berat_kg    NUMERIC(10,3) NOT NULL CHECK (berat_kg > 0),
    catatan     TEXT          NOT NULL DEFAULT '',
    created_at  TIMESTAMPTZ   NOT NULL DEFAULT NOW()
);

-- 7. TABEL KOREKSI SALDO (Dual-Control: pengaju_id <> penyetuju_id - FR-41, FR-42)
CREATE TABLE IF NOT EXISTS koreksi_saldo (
    id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    kode_koreksi     VARCHAR(40)   NOT NULL UNIQUE,
    anggota_id       UUID          NOT NULL REFERENCES anggota(id) ON DELETE RESTRICT,
    bank_sampah_id   UUID          NOT NULL REFERENCES bank_sampah(id) ON DELETE RESTRICT,
    setoran_id       UUID          REFERENCES setoran(id) ON DELETE SET NULL,
    delta_kg         NUMERIC(10,3) NOT NULL CHECK (delta_kg <> 0),
    alasan_pengajuan TEXT          NOT NULL CHECK (char_length(trim(alasan_pengajuan)) >= 10),
    pengaju_id       UUID          NOT NULL REFERENCES pengguna(id) ON DELETE RESTRICT,
    penyetuju_id     UUID          REFERENCES pengguna(id) ON DELETE RESTRICT,
    alasan_keputusan TEXT,
    status           VARCHAR(20)   NOT NULL DEFAULT 'DIAJUKAN' CHECK (status IN ('DIAJUKAN', 'DISETUJUI', 'DITOLAK')),
    created_at       TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
    diputuskan_pada  TIMESTAMPTZ,
    CONSTRAINT chk_dual_control_maker_checker CHECK (penyetuju_id IS NULL OR pengaju_id <> penyetuju_id)
);

-- 8. TABEL MUTASI SALDO / LEDGER (APPEND-ONLY - FR-40, NFR-06, ARCHITECTURE Bab 5)
CREATE TABLE IF NOT EXISTS mutasi_saldo (
    id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    kode_mutasi       VARCHAR(40)   NOT NULL UNIQUE,
    anggota_id        UUID          NOT NULL REFERENCES anggota(id) ON DELETE RESTRICT,
    bank_sampah_id    UUID          NOT NULL REFERENCES bank_sampah(id) ON DELETE RESTRICT,
    setoran_id        UUID          UNIQUE REFERENCES setoran(id) ON DELETE RESTRICT,
    koreksi_id        UUID          UNIQUE REFERENCES koreksi_saldo(id) ON DELETE RESTRICT,
    jenis_mutasi      VARCHAR(30)   NOT NULL CHECK (jenis_mutasi IN (
        'SETORAN_TERKONFIRMASI', 'SETORAN_DIKOREKSI', 'KOREKSI_DUA_ORANG'
    )),
    delta_kg          NUMERIC(10,3) NOT NULL CHECK (delta_kg <> 0),
    diverifikasi_oleh UUID          NOT NULL REFERENCES pengguna(id) ON DELETE RESTRICT,
    catatan_audit     TEXT          NOT NULL,
    created_at        TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
    CONSTRAINT chk_referensi_mutasi CHECK (
        (setoran_id IS NOT NULL AND koreksi_id IS NULL) OR
        (setoran_id IS NULL AND koreksi_id IS NOT NULL)
    )
);

CREATE INDEX IF NOT EXISTS idx_mutasi_saldo_anggota ON mutasi_saldo(anggota_id, created_at DESC);

-- 9. TABEL LOG AUDIT GLOBAL (APPEND-ONLY - FR-74, FR-81, ARCHITECTURE Bab 5)
CREATE TABLE IF NOT EXISTS log_audit (
    id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    pelaku_id      UUID         NOT NULL REFERENCES pengguna(id) ON DELETE RESTRICT,
    pelaku_role    VARCHAR(20)  NOT NULL,
    bank_sampah_id UUID         REFERENCES bank_sampah(id) ON DELETE SET NULL,
    aksi           VARCHAR(60)  NOT NULL,
    entitas_target VARCHAR(50)  NOT NULL,
    entitas_id     VARCHAR(100) NOT NULL,
    nilai_sebelum  JSONB,
    nilai_sesudah  JSONB,
    alasan         TEXT         NOT NULL DEFAULT '',
    ip_address     VARCHAR(45)  NOT NULL DEFAULT '',
    created_at     TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_log_audit_created_at ON log_audit(created_at DESC);

-- 10. TABEL ANTREAN JOB KLASIFIKASI AI (SELECT ... FOR UPDATE SKIP LOCKED - ARCHITECTURE Bab 3 & 4.2)
CREATE TABLE IF NOT EXISTS job_klasifikasi (
    id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    setoran_id     UUID        NOT NULL UNIQUE REFERENCES setoran(id) ON DELETE CASCADE,
    status_antrean VARCHAR(20) NOT NULL DEFAULT 'MENUNGGU' CHECK (status_antrean IN ('MENUNGGU', 'DIPROSES', 'SELESAI', 'GAGAL')),
    percobaan_ke   INT         NOT NULL DEFAULT 0,
    maks_percobaan INT         NOT NULL DEFAULT 3,
    pesan_error    TEXT,
    locked_at      TIMESTAMPTZ,
    selesai_pada   TIMESTAMPTZ,
    created_at     TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at     TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_job_klasifikasi_antrean ON job_klasifikasi(status_antrean, created_at) WHERE status_antrean = 'MENUNGGU';

-- 11. TABEL KONFIGURASI SISTEM (FR-72, ARCHITECTURE Bab 5)
CREATE TABLE IF NOT EXISTS konfigurasi (
    kunci       VARCHAR(80) PRIMARY KEY,
    nilai       TEXT        NOT NULL,
    tipe_data   VARCHAR(20) NOT NULL DEFAULT 'string',
    deskripsi   TEXT        NOT NULL DEFAULT '',
    diubah_oleh UUID        REFERENCES pengguna(id) ON DELETE SET NULL,
    updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 12. TABEL NOTIFIKASI DALAM APLIKASI (PRD Bab 5.1)
CREATE TABLE IF NOT EXISTS notifikasi (
    id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id      UUID         NOT NULL REFERENCES pengguna(id) ON DELETE CASCADE,
    judul        VARCHAR(150) NOT NULL,
    pesan        TEXT         NOT NULL,
    tipe         VARCHAR(40)  NOT NULL,
    referensi_id VARCHAR(100),
    is_read      BOOLEAN      NOT NULL DEFAULT FALSE,
    created_at   TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_notifikasi_user_unread ON notifikasi(user_id, is_read, created_at DESC);

-- 13. TABEL BLACKLIST HASH DATASET PUBLIK TRASHNET (FR-50, FR-51)
CREATE TABLE IF NOT EXISTS blacklist_hash_publik (
    id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    sha256_hash    VARCHAR(64)  NOT NULL UNIQUE,
    phash          VARCHAR(64)  NOT NULL,
    sumber_dataset VARCHAR(100) NOT NULL DEFAULT 'TrashNet',
    label_asli     VARCHAR(50)  NOT NULL,
    created_at     TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

-- ============================================================================
-- TRIGGER PROTEKSI APPEND-ONLY (MUTASI_SALDO & LOG_AUDIT) (FR-40, FR-74, NFR-06)
-- ============================================================================

CREATE OR REPLACE FUNCTION prevent_append_only_modification()
RETURNS TRIGGER AS $$
BEGIN
    RAISE EXCEPTION 'Operasi % dilarang pada tabel append-only (%) demi integritas audit dan ledger Bankami', TG_OP, TG_TABLE_NAME;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_immutable_mutasi_saldo ON mutasi_saldo;
CREATE TRIGGER trg_immutable_mutasi_saldo
BEFORE UPDATE OR DELETE ON mutasi_saldo
FOR EACH ROW EXECUTE FUNCTION prevent_append_only_modification();

DROP TRIGGER IF EXISTS trg_immutable_log_audit ON log_audit;
CREATE TRIGGER trg_immutable_log_audit
BEFORE UPDATE OR DELETE ON log_audit
FOR EACH ROW EXECUTE FUNCTION prevent_append_only_modification();

-- ============================================================================
-- DATA AWAL (SEED MASTER KATEGORI TRASHNET 6 KELAS & KONFIGURASI DEFAULT)
-- ============================================================================

INSERT INTO kategori (nama, kode_ai, deskripsi) VALUES
    ('Plastik PET (Bening)', 'plastic', 'Botol plastik minuman bening yang sudah dibilas dan dikeringkan'),
    ('Kardus Lipat', 'cardboard', 'Kardus kemasan kering dan sudah dilipat rata'),
    ('Kertas & HVS', 'paper', 'Kertas tulis, buku, koran, dan majalah kering'),
    ('Logam & Kaleng', 'metal', 'Kaleng minuman aluminium, kaleng susu, dan besi ringan'),
    ('Botol & Pecahan Kaca', 'glass', 'Botol kaca sirup, kecap, dan stoples kaca utuh'),
    ('Residu / Sampah Campur', 'trash', 'Material campuran yang memerlukan pemilahan manual di meja timbang')
ON CONFLICT (kode_ai) DO NOTHING;

INSERT INTO konfigurasi (kunci, nilai, tipe_data, deskripsi) VALUES
    ('CONFIDENCE_THRESHOLD', '0.70', 'float', 'Ambang skor kepercayaan minimal AI sebelum ditandai perlu perhatian (FR-22)'),
    ('PHOTO_RETENTION_DAYS', '90', 'int', 'Masa retensi penyimpanan foto setoran dalam hari sebelum dihapus worker (NFR-05)'),
    ('MAX_UPLOAD_SIZE_MB', '5', 'int', 'Batas ukuran maksimal unggahan foto setoran dalam MB (FR-11)'),
    ('CLASSIFICATION_TIMEOUT_SEC', '30', 'int', 'Batas waktu tunggu maksimal inferensi layanan AI dalam detik (NFR-03)'),
    ('LOGIN_LOCKOUT_MINUTES', '15', 'int', 'Durasi penguncian akun dalam menit setelah gagal login berulang (FR-02)'),
    ('MAX_LOGIN_ATTEMPTS', '5', 'int', 'Batas maksimal gagal login berturut-turut sebelum akun dikunci (FR-02)'),
    ('MIN_REASON_LENGTH', '10', 'int', 'Panjang minimal alasan koreksi atau penolakan oleh pengurus dalam karakter (FR-32)')
ON CONFLICT (kunci) DO NOTHING;
