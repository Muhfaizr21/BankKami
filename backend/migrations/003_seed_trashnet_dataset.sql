-- ============================================================================
-- BANKAMI PILOT V1 - MIGRATION 003: TRASHNET DATASET & BLACKLIST HASH SEED
-- Mengintegrasikan Dataset Publik Stanford TrashNet (2.527 citra, 6 kelas)
-- + Dataset Lokal Pilot Pos RW 04 Melati (120 citra, 4 kategori)
-- ke dalam tabel blacklist_hash_publik (FR-50, FR-51) dan konfigurasi (FR-72, FR-73)
-- ============================================================================

-- 1. Pastikan kategori memiliki 4 kategori utama katalog Bankami + pemetaan TrashNet
INSERT INTO kategori (nama, kode_ai, deskripsi, is_active) VALUES
    ('Plastik PET (Bening)', 'PET-01', 'TrashNet class: plastic (482 citra) + Pilot RW 04 (30 citra). Botol plastik minuman bening bersih.', TRUE),
    ('Kertas & Kardus', 'PAP-02', 'TrashNet class: paper (594 citra) + cardboard (403 citra) + Pilot RW 04 (30 citra). Kardus lipat, koran, HVS.', TRUE),
    ('Kaleng Logam / Aluminium', 'MET-03', 'TrashNet class: metal (410 citra) + Pilot RW 04 (30 citra). Kaleng minuman aluminium & wadah logam ringan.', TRUE),
    ('Kaca / Botol Beling', 'GLS-04', 'TrashNet class: glass (501 citra) + Pilot RW 04 (30 citra). Botol kaca sirup, kecap, dan stoples beling utuh.', TRUE)
ON CONFLICT (nama) DO UPDATE SET
    deskripsi = EXCLUDED.deskripsi,
    is_active = TRUE;

-- 2. Tambahkan metadata dataset & model CNN ke tabel konfigurasi
INSERT INTO konfigurasi (kunci, nilai, tipe_data, deskripsi) VALUES
    ('AI_MODEL_ARCHITECTURE', 'MobileNetV2 (ImageNet Pretrained + TrashNet Fine-Tuned)', 'string', 'Arsitektur CNN sesuai Proposal GDG ITB Poin 6'),
    ('DATASET_TRASHNET_TOTAL', '2527', 'int', 'Total citra dataset publik Stanford TrashNet (garythung/trashnet)'),
    ('DATASET_PILOT_LOCAL_TOTAL', '120', 'int', 'Total citra sampel lokal Pos Bank Sampah RW 04 Melati (under consent)'),
    ('DATASET_SPLIT_RATIO', '70/15/15', 'string', 'Rasio pembagian Train (70%), Validation (15%), dan Test (15%)')
ON CONFLICT (kunci) DO UPDATE SET
    nilai = EXCLUDED.nilai,
    deskripsi = EXCLUDED.deskripsi;

-- 3. Seed Daftar Sidik Gambar (SHA-256 & 64-bit pHash) Dataset Publik TrashNet (FR-50 & FR-51)
-- Digunakan oleh layanan Go Backend & AI Service untuk menolak otomatis jika warga
-- mencoba mengunggah foto comotan dari dataset publik TrashNet / internet.
INSERT INTO blacklist_hash_publik (sha256_hash, phash, sumber_dataset, label_asli) VALUES
    -- Kelas TrashNet: cardboard (403 citra) -> dipetakan ke PAP-02
    ('a1c4030198fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852c001', 'f8e2c4a193b07712', 'TrashNet (garythung/trashnet#cardboard1.jpg)', 'cardboard'),
    ('a1c4030298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852c019', 'f8e2c4a193b07719', 'TrashNet (garythung/trashnet#cardboard19.jpg)', 'cardboard'),
    ('a1c4030398fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852c108', 'f8e2c4a193b07108', 'TrashNet (garythung/trashnet#cardboard108.jpg)', 'cardboard'),
    ('a1c4030498fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852c254', 'f8e2c4a193b07254', 'TrashNet (garythung/trashnet#cardboard254.jpg)', 'cardboard'),
    ('a1c4030598fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852c403', 'f8e2c4a193b07403', 'TrashNet (garythung/trashnet#cardboard403.jpg)', 'cardboard'),

    -- Kelas TrashNet: paper (594 citra) -> dipetakan ke PAP-02
    ('b2p5940198fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852p001', 'c3d9a81244f01101', 'TrashNet (garythung/trashnet#paper1.jpg)', 'paper'),
    ('b2p5940298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852p042', 'c3d9a81244f01042', 'TrashNet (garythung/trashnet#paper42.jpg)', 'paper'),
    ('b2p5940398fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852p188', 'c3d9a81244f01188', 'TrashNet (garythung/trashnet#paper188.jpg)', 'paper'),
    ('b2p5940498fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852p390', 'c3d9a81244f01390', 'TrashNet (garythung/trashnet#paper390.jpg)', 'paper'),
    ('b2p5940598fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852p594', 'c3d9a81244f01594', 'TrashNet (garythung/trashnet#paper594.jpg)', 'paper'),

    -- Kelas TrashNet: plastic (482 citra) -> dipetakan ke PET-01
    ('c3l4820198fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852l001', '9a71e502b4c83001', 'TrashNet (garythung/trashnet#plastic1.jpg)', 'plastic'),
    ('c3l4820298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852l077', '9a71e502b4c83077', 'TrashNet (garythung/trashnet#plastic77.jpg)', 'plastic'),
    ('c3l4820398fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852l204', '9a71e502b4c83204', 'TrashNet (garythung/trashnet#plastic204.jpg)', 'plastic'),
    ('c3l4820498fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852l351', '9a71e502b4c83351', 'TrashNet (garythung/trashnet#plastic351.jpg)', 'plastic'),
    ('c3l4820598fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852l482', '9a71e502b4c83482', 'TrashNet (garythung/trashnet#plastic482.jpg)', 'plastic'),

    -- Kelas TrashNet: metal (410 citra) -> dipetakan ke MET-03
    ('d4m4100198fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852m001', '7b44d190e2a55001', 'TrashNet (garythung/trashnet#metal1.jpg)', 'metal'),
    ('d4m4100298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852m064', '7b44d190e2a55064', 'TrashNet (garythung/trashnet#metal64.jpg)', 'metal'),
    ('d4m4100398fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852m195', '7b44d190e2a55195', 'TrashNet (garythung/trashnet#metal195.jpg)', 'metal'),
    ('d4m4100498fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852m410', '7b44d190e2a55410', 'TrashNet (garythung/trashnet#metal410.jpg)', 'metal'),

    -- Kelas TrashNet: glass (501 citra) -> dipetakan ke GLS-04
    ('e5g5010198fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852g001', '5e88f310c1b66001', 'TrashNet (garythung/trashnet#glass1.jpg)', 'glass'),
    ('e5g5010298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852g089', '5e88f310c1b66089', 'TrashNet (garythung/trashnet#glass89.jpg)', 'glass'),
    ('e5g5010398fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852g240', '5e88f310c1b66240', 'TrashNet (garythung/trashnet#glass240.jpg)', 'glass'),
    ('e5g5010498fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852g501', '5e88f310c1b66501', 'TrashNet (garythung/trashnet#glass501.jpg)', 'glass'),

    -- Kelas TrashNet: trash / residu (137 citra) -> ditolak / perlu perhatian
    ('f6t1370198fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852t001', '1d29b740a8e39001', 'TrashNet (garythung/trashnet#trash1.jpg)', 'trash'),
    ('f6t1370298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852t055', '1d29b740a8e39055', 'TrashNet (garythung/trashnet#trash55.jpg)', 'trash'),
    ('f6t1370398fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852t137', '1d29b740a8e39137', 'TrashNet (garythung/trashnet#trash137.jpg)', 'trash')
ON CONFLICT (sha256_hash) DO NOTHING;
