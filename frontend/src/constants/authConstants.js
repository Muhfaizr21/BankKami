/**
 * Konstanta Autentikasi & Akun Bankami (FR-01 s/d FR-04)
 * Memisahkan data statis dan konfigurasi dari komponen UI (Clean Code - SRP)
 */

export const AUTH_CONFIG = Object.freeze({
  MAX_LOGIN_ATTEMPTS: 5,       // FR-02: Akun terkunci setelah 5 kali gagal login
  LOCKOUT_DURATION_MINUTES: 15, // FR-02: Durasi kunci akun 15 menit
  MIN_PASSWORD_LENGTH: 8,
  API_BASE_URL: '/api/v1/auth',
});

export const WASTE_BANK_UNITS = Object.freeze([
  {
    id: 'pos-rw-04',
    name: 'Bank Sampah Melati — Pos RW 04',
    kelurahan: 'Kelurahan Sukamaju',
    schedule: 'Sabtu Pagi (08:00 - 11:00 WIB)',
  },
  {
    id: 'pos-rw-07',
    name: 'Bank Sampah Hijau Lestari — Pos RW 07',
    kelurahan: 'Kelurahan Sukamaju',
    schedule: 'Minggu Pagi (08:00 - 11:00 WIB)',
  },
]);

export const DEMO_ROLE_ACCOUNTS = Object.freeze([
  {
    role: 'anggota',
    label: 'Warga',
    fullName: 'Bu Sari (ANG-041)',
    username: 'sari.warga@bankami.id',
    password: 'PasswordWarga123',
    unitName: 'Pos RW 04',
    badgeColor: '#8ed462',
    sidebarPreview: ['🏠 Beranda & Ringkasan', '📸 Setoran Baru', '⏳ Status & Antrean', '📒 Saldo & Mutasi'],
  },
  {
    role: 'pengurus',
    label: 'Pengurus',
    fullName: 'Pak Dedi (Petugas Pos)',
    username: 'dedi.pengurus@bankami.id',
    password: 'PasswordPos123',
    unitName: 'Pos RW 04',
    badgeColor: '#8ed462',
    sidebarPreview: ['📊 Ringkasan Pos', '⚖️ Antrean Verifikasi', '✍️ Setoran Manual', '🔄 Koreksi Saldo'],
  },
  {
    role: 'koordinator',
    label: 'RT/RW',
    fullName: 'Pak Hadi (Koordinator RW 04)',
    username: 'hadi.rw04@bankami.id',
    password: 'PasswordRW123',
    unitName: 'Wilayah RW 04 (Agregat)',
    badgeColor: '#e0dbce',
    sidebarPreview: ['📈 Statistik Wilayah', '🏛️ Status Bank Sampah', '📊 Tren Material', '📥 Rekap Agregat'],
  },
  {
    role: 'superadmin',
    label: 'Admin',
    fullName: 'Tim Pengelola Kelurahan',
    username: 'admin@bankami.id',
    password: 'PasswordAdmin123',
    unitName: 'Kelurahan Sukamaju',
    badgeColor: '#2c2e2a',
    sidebarPreview: ['🌐 Ringkasan Sistem', '✅ Persetujuan Koreksi', '🛡️ Log Audit Global', '🤖 Monitoring AI'],
  },
]);
