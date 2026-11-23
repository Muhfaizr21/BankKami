/**
 * staffService.js - Layanan Sinkronisasi Bisnis Pengurus (Role 2: Petugas Pos RW)
 * Selaras 100% dengan FITUR.md Bab 3, PRD.md, dan Backend Controller Go
 *
 * Menerapkan SOLID:
 * - Single Responsibility: Mengelola komunikasi jaringan dan kontrak data operasional pos.
 * - Dependency Inversion: Menyediakan abstraksi API bersih untuk komponen React.
 */

const API_BASE = 'http://localhost:8080/api/v1/staff';

export const staffService = {
  /**
   * Fitur 1: Memuat Ringkasan Pos Hari Ini (/staff/dashboard)
   */
  async getDashboard(posId = 'POS-RW04-MELATI') {
    try {
      const res = await fetch(`${API_BASE}/dashboard?pos_id=${encodeURIComponent(posId)}`);
      if (!res.ok) throw new Error(`HTTP error ${res.status}`);
      return await res.json();
    } catch (err) {
      console.warn('[StaffService] Gagal memuat dashboard dari backend, menggunakan sinkronisasi lokal:', err.message);
      return null;
    }
  },

  /**
   * Fitur 2: Memuat Antrean Verifikasi Pos (FR-30)
   */
  async getQueue(posId = 'POS-RW04-MELATI') {
    try {
      const res = await fetch(`${API_BASE}/queue?pos_id=${encodeURIComponent(posId)}`);
      if (!res.ok) throw new Error(`HTTP error ${res.status}`);
      const data = await res.json();
      return data.queue || [];
    } catch (err) {
      console.warn('[StaffService] Gagal memuat antrean dari backend:', err.message);
      return null;
    }
  },

  /**
   * Fitur 2: Mengirim Keputusan Meja Timbang (FR-31..35 & OCC HTTP 409)
   */
  async processDecision(depositId, decision) {
    try {
      const res = await fetch(`${API_BASE}/decision`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          deposit_id: depositId,
          decision: decision,
        }),
      });

      const body = await res.json().catch(() => ({}));
      if (res.status === 409) {
        throw new Error(`Konflik Konkurensi (HTTP 409): Setoran ${depositId} sudah diverifikasi oleh pengurus lain.`);
      }
      if (!res.ok) {
        throw new Error(body.error || `Gagal memproses keputusan meja timbang (HTTP ${res.status})`);
      }
      return body;
    } catch (err) {
      throw err;
    }
  },

  /**
   * Fitur 3: Input Setoran Manual Warga Tanpa Ponsel (FR-34, FR-82)
   */
  async createManualDeposit(payload) {
    try {
      const res = await fetch(`${API_BASE}/deposits/manual`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const body = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(body.error || `Gagal mencatat setoran manual (HTTP ${res.status})`);
      }
      return body;
    } catch (err) {
      throw err;
    }
  },

  /**
   * Fitur 4: Riwayat Setoran Pos Selesai Diproses
   */
  async getHistory(posId = 'POS-RW04-MELATI', status = 'ALL') {
    try {
      const res = await fetch(`${API_BASE}/history?pos_id=${encodeURIComponent(posId)}&status=${encodeURIComponent(status)}`);
      if (!res.ok) throw new Error(`HTTP error ${res.status}`);
      const data = await res.json();
      return data.history || [];
    } catch (err) {
      console.warn('[StaffService] Gagal memuat riwayat pos dari backend:', err.message);
      return null;
    }
  },

  /**
   * Fitur 5: Riwayat Pengajuan Koreksi Saldo (FR-41, FR-42)
   */
  async getCorrections(posId = 'POS-RW04-MELATI') {
    try {
      const res = await fetch(`${API_BASE}/corrections?pos_id=${encodeURIComponent(posId)}`);
      if (!res.ok) throw new Error(`HTTP error ${res.status}`);
      const data = await res.json();
      return data.corrections || [];
    } catch (err) {
      console.warn('[StaffService] Gagal memuat pengajuan koreksi dari backend:', err.message);
      return null;
    }
  },

  /**
   * Fitur 5: Kirim Pengajuan Koreksi Saldo Dua Orang (FR-41)
   */
  async createCorrection(payload) {
    try {
      const res = await fetch(`${API_BASE}/corrections`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const body = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(body.error || `Gagal mengajukan koreksi saldo (HTTP ${res.status})`);
      }
      return body;
    } catch (err) {
      throw err;
    }
  },

  /**
   * Fitur 6: Memuat Daftar Anggota Pos RW
   */
  async getMembers(posId = 'POS-RW04-MELATI', keyword = '') {
    try {
      const res = await fetch(`${API_BASE}/members?pos_id=${encodeURIComponent(posId)}&q=${encodeURIComponent(keyword)}`);
      if (!res.ok) throw new Error(`HTTP error ${res.status}`);
      const data = await res.json();
      return data.members || [];
    } catch (err) {
      console.warn('[StaffService] Gagal memuat anggota dari backend:', err.message);
      return null;
    }
  },

  /**
   * Fitur 7: Unduh Laporan Resmi Bulanan CSV (FR-80)
   */
  async exportReportCSV(month, year) {
    try {
      const res = await fetch(`${API_BASE}/reports/export?bulan=${month}&tahun=${year}`);
      if (!res.ok) throw new Error(`HTTP error ${res.status}`);
      return await res.blob();
    } catch (err) {
      console.warn('[StaffService] Gagal mengekspor CSV dari backend, fallback ke generator lokal:', err.message);
      return null;
    }
  },
};
