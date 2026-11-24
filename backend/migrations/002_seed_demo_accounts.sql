-- ============================================================================
-- BANKAMI PILOT V1 - FULL RELATIONAL SEED FOR ALL 4 ROLES (SUPABASE POSTGRESQL)
-- Mencakup: kategori, konfigurasi, bank_sampah, pengguna (4 role + warga pos),
-- anggota, setoran (antrean & riwayat), koreksi_saldo, mutasi_saldo, log_audit
-- ============================================================================

-- 1. MASTER KATEGORI MATERIAL
INSERT INTO kategori (nama, kode_ai, deskripsi, is_active) VALUES
    ('Plastik PET (Bening)', 'PET-01', 'Botol plastik minuman bening bersih tanpa tutup dan label', TRUE),
    ('Kertas & Kardus', 'PAP-02', 'Kardus kemasan kering dilipat rata, koran, buku, dan kertas HVS', TRUE),
    ('Kaleng Logam / Aluminium', 'MET-03', 'Kaleng minuman aluminium, kaleng susu, dan wadah logam ringan', TRUE),
    ('Kaca / Botol Beling', 'GLS-04', 'Botol kaca sirup, kecap, dan stoples beling utuh', TRUE)
ON CONFLICT (nama) DO UPDATE SET
    kode_ai = EXCLUDED.kode_ai,
    deskripsi = EXCLUDED.deskripsi,
    is_active = TRUE;

-- 2. KONFIGURASI SISTEM
INSERT INTO konfigurasi (kunci, nilai, tipe_data, deskripsi) VALUES
    ('CONFIDENCE_THRESHOLD', '0.70', 'float', 'Ambang skor kepercayaan minimal AI sebelum ditandai perlu perhatian'),
    ('PHOTO_RETENTION_DAYS', '90', 'int', 'Masa retensi penyimpanan foto setoran dalam hari sebelum dihapus worker'),
    ('MAX_UPLOAD_SIZE_MB', '5', 'int', 'Batas ukuran maksimal unggahan foto setoran dalam MB'),
    ('CLASSIFICATION_TIMEOUT_SEC', '30', 'int', 'Batas waktu tunggu maksimal inferensi layanan AI dalam detik'),
    ('LOGIN_LOCKOUT_MINUTES', '15', 'int', 'Durasi penguncian akun dalam menit setelah gagal login berulang'),
    ('MAX_LOGIN_ATTEMPTS', '5', 'int', 'Batas maksimal gagal login berturut-turut sebelum akun dikunci'),
    ('MIN_REASON_LENGTH', '10', 'int', 'Panjang minimal alasan koreksi atau penolakan oleh pengurus dalam karakter')
ON CONFLICT (kunci) DO NOTHING;

-- 3. UNIT BANK SAMPAH KELURAHAN PILOT
INSERT INTO bank_sampah (id, kode_pos, nama, alamat, kelurahan, wilayah_rw, jadwal_sesi, is_active) VALUES
    ('a1b2c3d4-e5f6-4890-abcd-ef1234567801', 'POS-RW04-MELATI', 'Bank Sampah Melati — Pos RW 04', 'Balai Warga RW 04, Jl. Kenanga No. 12', 'Kelurahan Sukamaju', 'RW 04', 'Sabtu Pagi (08:00 - 11:30 WIB)', TRUE),
    ('a1b2c3d4-e5f6-4890-abcd-ef1234567802', 'BS-RW04-02', 'Pos Bank Sampah RT 02 Asri', 'Pos Kamling RT 02, Jl. Melati Raya', 'Kelurahan Sukamaju', 'RW 04', 'Minggu Pagi (08:30 - 11:00 WIB)', TRUE),
    ('a1b2c3d4-e5f6-4890-abcd-ef1234567803', 'BS-RW04-03', 'Pos Bank Sampah RT 04 Bersih', 'Halaman Masjid Al-Ikhlas RT 04', 'Kelurahan Sukamaju', 'RW 04', 'Sabtu Sore (15:30 - 17:30 WIB)', TRUE),
    ('a1b2c3d4-e5f6-4890-abcd-ef1234567804', 'BS-RW04-04', 'Pos Bank Sampah RT 05 Sejahtera', 'Lapangan Warga RT 05', 'Kelurahan Sukamaju', 'RW 04', 'Dalam evaluasi jadwal pengurus', FALSE),
    ('a1b2c3d4-e5f6-4890-abcd-ef1234567805', 'POS-RW07-LESTARI', 'Bank Sampah Hijau Lestari — Pos RW 07', 'Balai Warga RW 07, Jl. Cendana No. 8', 'Kelurahan Sukamaju', 'RW 07', 'Minggu Pagi (08:00 - 11:00 WIB)', TRUE)
ON CONFLICT (kode_pos) DO NOTHING;

-- 4. PENGGUNA (4 AKUN ROLE UTAMA + 5 AKUN WARGA ANGGOTA POS RW 04)
INSERT INTO pengguna (id, username, password_hash, nama_lengkap, role, bank_sampah_id, wilayah_rw, is_active) VALUES
    -- 4 Role Utama
    ('22222222-2222-4222-8222-222222222201', 'sari.warga@bankami.id', 'PasswordWarga123', 'Bu Sari', 'anggota', 'a1b2c3d4-e5f6-4890-abcd-ef1234567801', 'RW 04 (RT 02)', TRUE),
    ('22222222-2222-4222-8222-222222222202', 'dedi.pengurus@bankami.id', 'PasswordPos123', 'Pak Dedi (Petugas Pos)', 'pengurus', 'a1b2c3d4-e5f6-4890-abcd-ef1234567801', 'RW 04', TRUE),
    ('22222222-2222-4222-8222-222222222203', 'hadi.rw04@bankami.id', 'PasswordRW123', 'Pak Hadi (Koordinator RW 04)', 'koordinator', 'a1b2c3d4-e5f6-4890-abcd-ef1234567801', 'RW 04', TRUE),
    ('22222222-2222-4222-8222-222222222204', 'admin@bankami.id', 'PasswordAdmin123', 'Tim Pengelola Kelurahan', 'superadmin', 'a1b2c3d4-e5f6-4890-abcd-ef1234567801', 'Kelurahan Sukamaju', TRUE),
    -- 5 Warga Anggota Pos RW 04 Lainnya
    ('22222222-2222-4222-8222-222222222205', 'rahmat.rt03@bankami.id', 'PasswordWarga123', 'Pak Rahmat', 'anggota', 'a1b2c3d4-e5f6-4890-abcd-ef1234567801', 'RW 04 (RT 03)', TRUE),
    ('22222222-2222-4222-8222-222222222206', 'joyo.lansia@bankami.id', 'PasswordWarga123', 'Mbah Joyo (Lansia)', 'anggota', 'a1b2c3d4-e5f6-4890-abcd-ef1234567801', 'RW 04 (RT 01)', TRUE),
    ('22222222-2222-4222-8222-222222222207', 'budi.rt05@bankami.id', 'PasswordWarga123', 'Budi Santoso', 'anggota', 'a1b2c3d4-e5f6-4890-abcd-ef1234567801', 'RW 04 (RT 05)', TRUE),
    ('22222222-2222-4222-8222-222222222208', 'dewi.rt04@bankami.id', 'PasswordWarga123', 'Ibu Dewi', 'anggota', 'a1b2c3d4-e5f6-4890-abcd-ef1234567801', 'RW 04 (RT 04)', TRUE),
    ('22222222-2222-4222-8222-222222222209', 'hendra.lansia@bankami.id', 'PasswordWarga123', 'Pak Hendra (Lansia)', 'anggota', 'a1b2c3d4-e5f6-4890-abcd-ef1234567801', 'RW 04 (RT 02)', TRUE)
ON CONFLICT (username) DO NOTHING;

-- 5. ANGGOTA POS BANK SAMPAH RW 04 MELATI
INSERT INTO anggota (id, user_id, bank_sampah_id, kode_anggota, status_aktif) VALUES
    ('33333333-3333-4333-8333-333333333301', '22222222-2222-4222-8222-222222222201', 'a1b2c3d4-e5f6-4890-abcd-ef1234567801', 'ANG-041', TRUE),
    ('33333333-3333-4333-8333-333333333302', '22222222-2222-4222-8222-222222222205', 'a1b2c3d4-e5f6-4890-abcd-ef1234567801', 'ANG-019', TRUE),
    ('33333333-3333-4333-8333-333333333303', '22222222-2222-4222-8222-222222222206', 'a1b2c3d4-e5f6-4890-abcd-ef1234567801', 'ANG-099', TRUE),
    ('33333333-3333-4333-8333-333333333304', '22222222-2222-4222-8222-222222222207', 'a1b2c3d4-e5f6-4890-abcd-ef1234567801', 'ANG-088', TRUE),
    ('33333333-3333-4333-8333-333333333305', '22222222-2222-4222-8222-222222222208', 'a1b2c3d4-e5f6-4890-abcd-ef1234567801', 'ANG-052', TRUE),
    ('33333333-3333-4333-8333-333333333306', '22222222-2222-4222-8222-222222222209', 'a1b2c3d4-e5f6-4890-abcd-ef1234567801', 'ANG-064', TRUE)
ON CONFLICT (kode_anggota) DO NOTHING;

-- 6. SETORAN (4 ANTREAN AKTIF + 5 RIWAYAT SELESAI DIPROSES)
INSERT INTO setoran (
    id, kode_setoran, anggota_id, bank_sampah_id, kategori_id, jadwal_sesi,
    foto_path, hash_foto, phash_foto, idempotency_key, prediksi_kategori_id,
    estimasi_berat_kg, skor_kepercayaan, berat_aktual_kg, status,
    is_manual, tanpa_verifikasi_kedua, is_duplikat_flag, alasan_keputusan,
    diverifikasi_oleh, diverifikasi_pada, version
) VALUES
    -- 4 Antrean Aktif Meja Timbang
    (
        '44444444-4444-4444-8444-444444444401', 'SET-2026-014',
        '33333333-3333-4333-8333-333333333301', 'a1b2c3d4-e5f6-4890-abcd-ef1234567801',
        (SELECT id FROM kategori WHERE nama = 'Kertas & Kardus' LIMIT 1), 'Sabtu Pagi (08:00 - 11:30 WIB)',
        'kardus_teras_pagi.jpg', 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852114a', '18',
        'IDEMP-SEED-SET-2026-014', (SELECT id FROM kategori WHERE nama = 'Kertas & Kardus' LIMIT 1),
        3.100, 0.6200, NULL, 'PERLU_PERHATIAN',
        FALSE, FALSE, FALSE,
        'Skor kepercayaan AI 0.62 (< 0.70) akibat pencahayaan redup di teras rumah. Periksa kondisi fisik kelembapan kardus.',
        NULL, NULL, 1
    ),
    (
        '44444444-4444-4444-8444-444444444402', 'SET-2026-016',
        '33333333-3333-4333-8333-333333333304', 'a1b2c3d4-e5f6-4890-abcd-ef1234567801',
        (SELECT id FROM kategori WHERE nama = 'Kaleng Logam / Aluminium' LIMIT 1), 'Sabtu Pagi (08:00 - 11:30 WIB)',
        'kaleng_susu_bekas.jpg', '8f14e45fceea167a5a36dedd4bea25438f14e45fceea167a5a36dedd4bea901c', '2',
        'IDEMP-SEED-SET-2026-016', (SELECT id FROM kategori WHERE nama = 'Kaleng Logam / Aluminium' LIMIT 1),
        1.000, 0.9200, NULL, 'MENUNGGU_VERIFIKASI',
        FALSE, FALSE, TRUE,
        'Kemiripan perceptual hash 98% (jarak pHash 2) dengan foto setoran SET-2026-004. Tombol Konfirmasi dikunci sampai pemeriksaan fisik selesai.',
        NULL, NULL, 1
    ),
    (
        '44444444-4444-4444-8444-444444444403', 'SET-2026-015',
        '33333333-3333-4333-8333-333333333302', 'a1b2c3d4-e5f6-4890-abcd-ef1234567801',
        (SELECT id FROM kategori WHERE nama = 'Plastik PET (Bening)' LIMIT 1), 'Sabtu Pagi (08:00 - 11:30 WIB)',
        'botol_pet_bening.jpg', '4a89f10c98fc1c149afbf4c8996fb92427ae41e4649b934ca495991b785288b2', '24',
        'IDEMP-SEED-SET-2026-015', (SELECT id FROM kategori WHERE nama = 'Plastik PET (Bening)' LIMIT 1),
        2.400, 0.9400, NULL, 'MENUNGGU_VERIFIKASI',
        FALSE, FALSE, FALSE,
        'Lolos verifikasi keaslian citra & klasifikasi AI (Skor 0.94 >= 0.70). Siap ditimbang fisik di meja pos.',
        NULL, NULL, 1
    ),
    (
        '44444444-4444-4444-8444-444444444404', 'SET-2026-017',
        '33333333-3333-4333-8333-333333333305', 'a1b2c3d4-e5f6-4890-abcd-ef1234567801',
        (SELECT id FROM kategori WHERE nama = 'Kaca / Botol Beling' LIMIT 1), 'Sabtu Pagi (08:00 - 11:30 WIB)',
        'botol_kecap_kaca.jpg', '7c41b09e98fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852441f', '21',
        'IDEMP-SEED-SET-2026-017', (SELECT id FROM kategori WHERE nama = 'Kaca / Botol Beling' LIMIT 1),
        2.000, 0.8900, NULL, 'MENUNGGU_VERIFIKASI',
        FALSE, FALSE, FALSE,
        'Botol kaca utuh bersih (Skor 0.89 >= 0.70). Siap ditimbang di meja pos.',
        NULL, NULL, 1
    ),
    -- 5 Riwayat Setoran Selesai Diproses
    (
        '44444444-4444-4444-8444-444444444405', 'SET-2026-012',
        '33333333-3333-4333-8333-333333333301', 'a1b2c3d4-e5f6-4890-abcd-ef1234567801',
        (SELECT id FROM kategori WHERE nama = 'Plastik PET (Bening)' LIMIT 1), 'Sabtu Pagi (08:00 - 11:30 WIB)',
        'botol_pet_sari.jpg', '9a88c11298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852e401', '22',
        'IDEMP-SEED-SET-2026-012', (SELECT id FROM kategori WHERE nama = 'Plastik PET (Bening)' LIMIT 1),
        1.700, 0.8800, 1.800, 'DIKONFIRMASI',
        FALSE, FALSE, FALSE,
        'Disetujui sesuai hasil timbangan duduk fisik Pos RW 04 (1.8 kg).',
        '22222222-2222-4222-8222-222222222202', NOW() - INTERVAL '2 hours', 2
    ),
    (
        '44444444-4444-4444-8444-444444444406', 'MAN-2026-010',
        '33333333-3333-4333-8333-333333333303', 'a1b2c3d4-e5f6-4890-abcd-ef1234567801',
        (SELECT id FROM kategori WHERE nama = 'Kertas & Kardus' LIMIT 1), 'Sabtu Pagi (08:00 - 11:30 WIB)',
        'tanpa_foto_hp.manual', 'MANUAL-ENTRY-POS-RW04', '0',
        'IDEMP-SEED-MAN-2026-010', (SELECT id FROM kategori WHERE nama = 'Kertas & Kardus' LIMIT 1),
        4.200, 1.0000, 4.200, 'DIKONFIRMASI',
        TRUE, TRUE, FALSE,
        'Setoran manual warga tanpa HP (Penanda audit: tanpa verifikasi kedua).',
        '22222222-2222-4222-8222-222222222202', NOW() - INTERVAL '3 hours', 2
    ),
    (
        '44444444-4444-4444-8444-444444444407', 'SET-2026-009',
        '33333333-3333-4333-8333-333333333301', 'a1b2c3d4-e5f6-4890-abcd-ef1234567801',
        (SELECT id FROM kategori WHERE nama = 'Kertas & Kardus' LIMIT 1), 'Sabtu Pagi (08:00 - 11:30 WIB)',
        'kardus_lipat_sari.jpg', '3b12c11298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852a119', '19',
        'IDEMP-SEED-SET-2026-009', (SELECT id FROM kategori WHERE nama = 'Kertas & Kardus' LIMIT 1),
        3.500, 0.8400, 3.200, 'DIKOREKSI',
        FALSE, FALSE, FALSE,
        'Dikoreksi dari 3.5 kg ke 3.2 kg. Alasan: Pengurangan tara tali rafia dan kardus lembap 0.3 kg.',
        '22222222-2222-4222-8222-222222222202', NOW() - INTERVAL '2 days', 2
    ),
    (
        '44444444-4444-4444-8444-444444444408', 'SET-2026-006',
        '33333333-3333-4333-8333-333333333304', 'a1b2c3d4-e5f6-4890-abcd-ef1234567801',
        (SELECT id FROM kategori WHERE nama = 'Plastik PET (Bening)' LIMIT 1), 'Sabtu Pagi (08:00 - 11:30 WIB)',
        'botol_duplikat_budi.jpg', '8f14e45fceea167a5a36dedd4bea25438f14e45fceea167a5a36dedd4bea901c', '1',
        'IDEMP-SEED-SET-2026-006', (SELECT id FROM kategori WHERE nama = 'Plastik PET (Bening)' LIMIT 1),
        2.000, 0.9000, 0.000, 'DUPLIKAT',
        FALSE, FALSE, TRUE,
        'Ditolak karena menggunakan foto yang sama berulang kali. Saldo tidak bertambah.',
        '22222222-2222-4222-8222-222222222202', NOW() - INTERVAL '4 days', 2
    ),
    (
        '44444444-4444-4444-8444-444444444409', 'SET-2026-005',
        '33333333-3333-4333-8333-333333333301', 'a1b2c3d4-e5f6-4890-abcd-ef1234567801',
        (SELECT id FROM kategori WHERE nama = 'Kertas & Kardus' LIMIT 1), 'Sabtu Pagi (08:00 - 11:30 WIB)',
        'kertas_basah_sari.jpg', '5c22c11298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b204', '25',
        'IDEMP-SEED-SET-2026-005', (SELECT id FROM kategori WHERE nama = 'Kertas & Kardus' LIMIT 1),
        1.500, 0.7800, 0.000, 'DITOLAK',
        FALSE, FALSE, FALSE,
        'Ditolak pengurus. Alasan: Kertas bungkus makanan basah dan berminyak.',
        '22222222-2222-4222-8222-222222222202', NOW() - INTERVAL '5 days', 2
    )
ON CONFLICT (kode_setoran) DO NOTHING;

-- 7. KOREKSI SALDO DUAL-CONTROL
INSERT INTO koreksi_saldo (
    id, kode_koreksi, anggota_id, bank_sampah_id, setoran_id, delta_kg,
    alasan_pengajuan, pengaju_id, penyetuju_id, alasan_keputusan, status, diputuskan_pada
) VALUES
    (
        '55555555-5555-4555-8555-555555555501', 'KOR-2026-003',
        '33333333-3333-4333-8333-333333333302', 'a1b2c3d4-e5f6-4890-abcd-ef1234567801',
        '44444444-4444-4444-8444-444444444405', 0.400,
        'Salah ketik angka desimal jarum timbangan duduk (2.0 kg seharusnya 2.4 kg).',
        '22222222-2222-4222-8222-222222222202', NULL, NULL, 'DIAJUKAN', NULL
    ),
    (
        '55555555-5555-4555-8555-555555555502', 'KOR-2026-002',
        '33333333-3333-4333-8333-333333333301', 'a1b2c3d4-e5f6-4890-abcd-ef1234567801',
        '44444444-4444-4444-8444-444444444407', -0.300,
        'Penyesuaian tara karung goni basah saat hujan.',
        '22222222-2222-4222-8222-222222222202', '22222222-2222-4222-8222-222222222204',
        'Disetujui Superadmin sesuai bukti foto timbangan ulang.', 'DISETUJUI', NOW() - INTERVAL '3 days'
    ),
    (
        '55555555-5555-4555-8555-555555555503', 'KOR-2026-001',
        '33333333-3333-4333-8333-333333333304', 'a1b2c3d4-e5f6-4890-abcd-ef1234567801',
        '44444444-4444-4444-8444-444444444408', 1.200,
        'Klaim tambahan botol plastik susulan di luar jam sesi.',
        '22222222-2222-4222-8222-222222222202', '22222222-2222-4222-8222-222222222204',
        'Ditolak karena di luar jam operasional meja timbang pos.', 'DITOLAK', NOW() - INTERVAL '10 days'
    )
ON CONFLICT (kode_koreksi) DO NOTHING;

-- 8. MUTASI SALDO / APPEND-ONLY LEDGER
INSERT INTO mutasi_saldo (
    id, kode_mutasi, anggota_id, bank_sampah_id, setoran_id, koreksi_id,
    jenis_mutasi, delta_kg, diverifikasi_oleh, catatan_audit
) VALUES
    (
        '66666666-6666-4666-8666-666666666601', 'LDG-2026-0091',
        '33333333-3333-4333-8333-333333333301', 'a1b2c3d4-e5f6-4890-abcd-ef1234567801',
        '44444444-4444-4444-8444-444444444405', NULL,
        'SETORAN_TERKONFIRMASI', 1.800, '22222222-2222-4222-8222-222222222202',
        'Disetujui sesuai hasil timbangan duduk fisik Pos RW 04 (1.8 kg).'
    ),
    (
        '66666666-6666-4666-8666-666666666602', 'LDG-2026-0090',
        '33333333-3333-4333-8333-333333333303', 'a1b2c3d4-e5f6-4890-abcd-ef1234567801',
        '44444444-4444-4444-8444-444444444406', NULL,
        'SETORAN_TERKONFIRMASI', 4.200, '22222222-2222-4222-8222-222222222202',
        'Setoran manual warga lansia tanpa HP.'
    ),
    (
        '66666666-6666-4666-8666-666666666603', 'LDG-2026-0089',
        '33333333-3333-4333-8333-333333333301', 'a1b2c3d4-e5f6-4890-abcd-ef1234567801',
        '44444444-4444-4444-8444-444444444407', NULL,
        'SETORAN_DIKOREKSI', 3.200, '22222222-2222-4222-8222-222222222202',
        'Dikoreksi dari 3.5 kg ke 3.2 kg di meja timbang.'
    ),
    (
        '66666666-6666-4666-8666-666666666604', 'LDG-2026-0088',
        '33333333-3333-4333-8333-333333333301', 'a1b2c3d4-e5f6-4890-abcd-ef1234567801',
        NULL, '55555555-5555-4555-8555-555555555502',
        'KOREKSI_DUA_ORANG', -0.300, '22222222-2222-4222-8222-222222222204',
        'Koreksi saldo dua orang KOR-2026-002 disetujui Superadmin (-0.3 kg).'
    )
ON CONFLICT (kode_mutasi) DO NOTHING;

-- 9. LOG AUDIT GLOBAL (APPEND-ONLY)
INSERT INTO log_audit (
    id, pelaku_id, pelaku_role, bank_sampah_id, aksi, entitas_target, entitas_id,
    nilai_sebelum, nilai_sesudah, alasan, ip_address
) VALUES
    (
        '77777777-7777-4777-8777-777777777701', '22222222-2222-4222-8222-222222222204', 'superadmin',
        'a1b2c3d4-e5f6-4890-abcd-ef1234567801', 'SETUJUI_KOREKSI_SALDO', 'koreksi_saldo', 'KOR-2026-002',
        '{"saldo_kg": 15.1}'::jsonb, '{"saldo_kg": 14.8, "delta_kg": -0.3}'::jsonb,
        'Disetujui berdasarkan bukti foto timbangan ulang tara kantong.', '127.0.0.1'
    ),
    (
        '77777777-7777-4777-8777-777777777702', '22222222-2222-4222-8222-222222222202', 'pengurus',
        'a1b2c3d4-e5f6-4890-abcd-ef1234567801', 'AJUKAN_KOREKSI_SALDO', 'koreksi_saldo', 'KOR-2026-003',
        '{"status": "DRAF"}'::jsonb, '{"status": "DIAJUKAN", "delta_kg": 0.4}'::jsonb,
        'Salah catat koma timbangan duduk jarum 2.4 kg tercatat 2.0 kg.', '127.0.0.1'
    ),
    (
        '77777777-7777-4777-8777-777777777703', '22222222-2222-4222-8222-222222222202', 'pengurus',
        'a1b2c3d4-e5f6-4890-abcd-ef1234567801', 'VERIFIKASI_TIMBANGAN_FISIK', 'setoran', 'SET-2026-012',
        '{"estimasi_ai_kg": 1.7}'::jsonb, '{"berat_aktual_kg": 1.8, "status": "DIKONFIRMASI"}'::jsonb,
        'Dikonfirmasi sesuai jarum timbangan duduk pos.', '127.0.0.1'
    ),
    (
        '77777777-7777-4777-8777-777777777704', '22222222-2222-4222-8222-222222222202', 'pengurus',
        'a1b2c3d4-e5f6-4890-abcd-ef1234567801', 'INPUT_SETORAN_MANUAL', 'setoran', 'MAN-2026-010',
        '{"is_manual": true}'::jsonb, '{"berat_aktual_kg": 4.2, "tanpa_verifikasi_kedua": true}'::jsonb,
        'Setoran manual warga lansia tanpa HP (Penanda audit tanpa verifikasi kedua).', '127.0.0.1'
    )
ON CONFLICT (id) DO NOTHING;
