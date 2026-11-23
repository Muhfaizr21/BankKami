-- ============================================================================
-- BANKAMI SEED: 4 ROLE DEMO ACCOUNTS (FR-01 s/d FR-04)
-- Selaras 100% dengan authConstants.js dan FITUR.md
-- ============================================================================

-- 1. Pastikan Bank Sampah Pilot tersedia
INSERT INTO bank_sampah (id, kode_pos, nama, alamat, kelurahan, wilayah_rw, jadwal_sesi, is_active)
VALUES (
    'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
    'POS-RW04-MELATI',
    'Bank Sampah Melati — Pos RW 04',
    'Balai Warga RW 04, Jl. Kenanga No. 12',
    'Kelurahan Sukamaju',
    '04',
    'Sabtu Pagi (08:00 - 11:30 WIB)',
    TRUE
) ON CONFLICT (kode_pos) DO NOTHING;

-- 2. Akun Demo untuk 4 Role Pengguna
-- Role 1: Warga / Anggota (Bu Sari)
INSERT INTO pengguna (username, password_hash, nama_lengkap, role, bank_sampah_id, wilayah_rw, is_active)
VALUES (
    'sari.warga@bankami.id',
    'PasswordWarga123',
    'Bu Sari (ANG-041)',
    'anggota',
    'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
    '04',
    TRUE
) ON CONFLICT (username) DO NOTHING;

-- Role 2: Pengurus Pos RW (Pak Dedi)
INSERT INTO pengguna (username, password_hash, nama_lengkap, role, bank_sampah_id, wilayah_rw, is_active)
VALUES (
    'dedi.pengurus@bankami.id',
    'PasswordPos123',
    'Pak Dedi (Petugas Pos)',
    'pengurus',
    'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
    '04',
    TRUE
) ON CONFLICT (username) DO NOTHING;

-- Role 3: Koordinator RT/RW (Pak Hadi)
INSERT INTO pengguna (username, password_hash, nama_lengkap, role, wilayah_rw, is_active)
VALUES (
    'hadi.rw04@bankami.id',
    'PasswordRW123',
    'Pak Hadi (Koordinator RW 04)',
    'koordinator',
    '04',
    TRUE
) ON CONFLICT (username) DO NOTHING;

-- Role 4: Superadmin (Tim Pengelola Kelurahan)
INSERT INTO pengguna (username, password_hash, nama_lengkap, role, wilayah_rw, is_active)
VALUES (
    'admin@bankami.id',
    'PasswordAdmin123',
    'Tim Pengelola Kelurahan',
    'superadmin',
    'Sukamaju',
    TRUE
) ON CONFLICT (username) DO NOTHING;
