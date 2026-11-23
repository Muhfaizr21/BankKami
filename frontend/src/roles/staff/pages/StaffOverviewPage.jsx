import React from 'react';
import { HeroPersonaPortrait } from '../../../components/flowora/FloworaIcons';

/**
 * StaffOverviewPage - Halaman 1: Ringkasan Pos Hari Ini (/staff/dashboard)
 * 100% Sesuai FITUR.md Bab 3.2.1 (Dipertahankan 100% sesuai instruksi user)
 */
export const StaffOverviewPage = ({
  queue,
  historyList,
  corrections,
  setActiveTab,
}) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      {/* HERO CARD PENGURUS POS + 4 METRIK HARIAN POS */}
      <section className="flw-hero-card">
        <div className="flw-hero-banner">
          <div className="flw-hero-left">
            <div className="flw-hero-portrait">
              <HeroPersonaPortrait role="pengurus" />
            </div>
            <div className="flw-hero-greeting">
              <div className="flw-hero-hello">Operasional Meja Timbang • Pos RW 04 Melati</div>
              <div className="flw-hero-name">
                <span>Pak Dedi</span>
              </div>
              <div className="flw-hero-quote">
                Verifikasi timbangan duduk fisik, pencatatan manual warga lansia, dan pembukuan mutasi pos.
              </div>
            </div>
          </div>

          {/* Pengumuman Status Layanan AI (FITUR.md Bab 3.2.1) */}
          <div className="flw-hero-right">
            <div
              style={{
                backgroundColor: 'rgba(255,255,255,0.85)',
                padding: '8px 14px',
                borderRadius: 12,
                border: '1px solid #cce8d6',
                fontSize: 12,
                fontWeight: 700,
                color: '#194d2e',
              }}
            >
              ● Layanan Klasifikasi AI: Aktif (Threshold 0.70)
            </div>
            <button
              type="button"
              onClick={() => setActiveTab('queue')}
              className="flw-promo-btn"
              style={{ padding: '9px 16px', fontSize: 12.5 }}
            >
              Buka Antrean Verifikasi ({queue.length}) →
            </button>
          </div>
        </div>

        {/* 4 Metrik Harian Pos (FITUR.md Bab 3.2.1) */}
        <div className="flw-stat-row">
          <div className="flw-stat-pill is-green" onClick={() => setActiveTab('queue')} style={{ cursor: 'pointer' }}>
            <div className="flw-stat-icon" style={{ backgroundColor: '#2ea866' }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <rect width="18" height="18" x="3" y="3" rx="4" />
                <path d="m9 12 2 2 4-4" />
              </svg>
            </div>
            <div>
              <div className="flw-stat-label">Menunggu Verifikasi</div>
              <div className="flw-stat-val">{queue.length} Setoran</div>
              <div className="flw-stat-sub" style={{ color: '#21834b' }}>
                Urutan Prioritas FR-30
              </div>
            </div>
          </div>

          <div className="flw-stat-pill is-purple" onClick={() => setActiveTab('history')} style={{ cursor: 'pointer' }}>
            <div className="flw-stat-icon" style={{ backgroundColor: '#7c5dfa' }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>
            <div>
              <div className="flw-stat-label">Selesai Ditimbang</div>
              <div className="flw-stat-val">{historyList.length + 11} Setoran</div>
              <div className="flw-stat-sub" style={{ color: '#6d4ce6' }}>
                Diproses Hari Ini
              </div>
            </div>
          </div>

          <div className="flw-stat-pill is-emerald" onClick={() => setActiveTab('report')} style={{ cursor: 'pointer' }}>
            <div className="flw-stat-icon" style={{ backgroundColor: '#2e9e6b' }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
            </div>
            <div>
              <div className="flw-stat-label">Total Berat Hari Ini</div>
              <div className="flw-stat-val">48.2 kg</div>
              <div className="flw-stat-sub" style={{ color: '#1f7a4c' }}>
                Timbangan Duduk Fisik
              </div>
            </div>
          </div>

          <div className="flw-stat-pill is-pink" onClick={() => setActiveTab('correction')} style={{ cursor: 'pointer' }}>
            <div className="flw-stat-icon" style={{ backgroundColor: '#f06a99' }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83" />
              </svg>
            </div>
            <div>
              <div className="flw-stat-label">Pengajuan Koreksi</div>
              <div className="flw-stat-val">
                {corrections.filter((c) => c.status === 'Diajukan').length} Tiket
              </div>
              <div className="flw-stat-sub" style={{ color: '#d9487b' }}>
                Menunggu Superadmin (FR-42)
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BARIS TENGAH: 3 KARTU OPERASIONAL POS (Berat per Kategori, Urutan Prioritas Antrean FR-30, Aksi Cepat Pos) */}
      <div className="flw-mid-row">
        {/* 1. Total Berat Terkumpul Hari Ini per Kategori Material (FITUR.md Bab 3.2.1) */}
        <section className="flw-card">
          <div className="flw-card-header">
            <h2 className="flw-card-title">Berat Terkumpul Hari Ini per Kategori</h2>
            <span style={{ fontSize: 11.5, fontWeight: 700, color: '#21834b' }}>Total: 48.2 kg</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, flex: 1 }}>
            <div style={{ position: 'relative', width: 108, height: 108, margin: '0 auto' }}>
              <svg width="108" height="108" viewBox="0 0 42 42">
                <circle cx="21" cy="21" r="15.915" fill="none" stroke="#e9eff2" strokeWidth="4.5" />
                <circle cx="21" cy="21" r="15.915" fill="none" stroke="#249758" strokeWidth="4.5" strokeDasharray="46 54" strokeDashoffset="25" />
                <circle cx="21" cy="21" r="15.915" fill="none" stroke="#3b82f6" strokeWidth="4.5" strokeDasharray="38 62" strokeDashoffset="-21" />
                <circle cx="21" cy="21" r="15.915" fill="none" stroke="#8b5cf6" strokeWidth="4.5" strokeDasharray="11 89" strokeDashoffset="-59" />
              </svg>
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 17,
                  fontWeight: 800,
                }}
              >
                48.2 kg
              </div>
            </div>
            <div style={{ display: 'grid', gap: 7, flex: 1, fontSize: 11.5 }}>
              <div><span style={{ color: '#249758' }}>●</span> Kertas & Kardus: <strong>22.1 kg (46%)</strong></div>
              <div><span style={{ color: '#3b82f6' }}>●</span> Plastik PET Bening: <strong>18.4 kg (38%)</strong></div>
              <div><span style={{ color: '#8b5cf6' }}>●</span> Kaleng Aluminium: <strong>5.2 kg (11%)</strong></div>
              <div><span style={{ color: '#94a3b8' }}>●</span> Botol Kaca / Beling: <strong>2.5 kg (5%)</strong></div>
            </div>
          </div>
        </section>

        {/* 2. Ringkasan Urutan Prioritas Antrean Verifikasi (FR-30, Bab 7.2) */}
        <section className="flw-card">
          <div className="flw-card-header">
            <h2 className="flw-card-title">Urutan Prioritas Antrean (FR-30)</h2>
            <button type="button" className="flw-view-all" onClick={() => setActiveTab('queue')}>
              Periksa Semua →
            </button>
          </div>
          <div style={{ display: 'grid', gap: 8, flex: 1 }}>
            <div
              onClick={() => setActiveTab('queue')}
              style={{
                padding: '9px 11px',
                borderRadius: 11,
                backgroundColor: '#fef3c7',
                border: '1px solid #fde68a',
                cursor: 'pointer',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <div>
                <div style={{ fontSize: 12, fontWeight: 800, color: '#92400e' }}>1. Perlu Perhatian (FR-22)</div>
                <div style={{ fontSize: 10.5, color: '#78350f' }}>Skor kepercayaan AI &lt; 0.70 / Gagal Klasifikasi</div>
              </div>
              <strong style={{ fontSize: 15, color: '#92400e' }}>
                {queue.filter((q) => q.priorityGroup === 'PERLU_PERHATIAN').length}
              </strong>
            </div>

            <div
              onClick={() => setActiveTab('queue')}
              style={{
                padding: '9px 11px',
                borderRadius: 11,
                backgroundColor: '#fee2e2',
                border: '1px solid #fecaca',
                cursor: 'pointer',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <div>
                <div style={{ fontSize: 12, fontWeight: 800, color: '#991b1b' }}>2. Indikasi Duplikat (FR-35)</div>
                <div style={{ fontSize: 10.5, color: '#7f1d1d' }}>Kemiripan pHash / SHA-256 (Konfirmasi dikunci)</div>
              </div>
              <strong style={{ fontSize: 15, color: '#991b1b' }}>
                {queue.filter((q) => q.priorityGroup === 'INDIKASI_DUPLIKAT').length}
              </strong>
            </div>

            <div
              onClick={() => setActiveTab('queue')}
              style={{
                padding: '9px 11px',
                borderRadius: 11,
                backgroundColor: '#eef9f2',
                border: '1px solid #cce8d6',
                cursor: 'pointer',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <div>
                <div style={{ fontSize: 12, fontWeight: 800, color: '#194d2e' }}>3. Siap Timbang (&gt;= 0.70)</div>
                <div style={{ fontSize: 10.5, color: '#2b593c' }}>Setoran normal lolos klasifikasi AI</div>
              </div>
              <strong style={{ fontSize: 15, color: '#194d2e' }}>
                {queue.filter((q) => q.priorityGroup === 'SIAP_TIMBANG').length}
              </strong>
            </div>
          </div>
        </section>

        {/* 3. Pintasan Menu Operasional & Pembukuan Pos */}
        <section className="flw-card">
          <div className="flw-card-header">
            <h2 className="flw-card-title">Pintasan Operasional Pos RW 04</h2>
          </div>
          <div className="flw-quick-grid">
            {[
              { label: 'Antrean Timbang', tab: 'queue', bg: '#eef9f2', border: '#d7efe0', iconBg: '#269e5b' },
              { label: 'Setoran Manual', tab: 'manual', bg: '#f4f1fe', border: '#e5defc', iconBg: '#7c5dfa' },
              { label: 'Riwayat Pos', tab: 'history', bg: '#eef6ff', border: '#d9ebff', iconBg: '#3b82f6' },
              { label: 'Koreksi Saldo', tab: 'correction', bg: '#fdf2f4', border: '#fadce2', iconBg: '#ec4899' },
              { label: 'Anggota Pos', tab: 'members', bg: '#fff8eb', border: '#fde8c4', iconBg: '#f59e0b' },
              { label: 'Unduh CSV/PDF', tab: 'report', bg: '#f6f1fe', border: '#e7dcfa', iconBg: '#8b5cf6' },
            ].map((q, i) => (
              <button
                key={i}
                type="button"
                className="flw-quick-tile"
                style={{ backgroundColor: q.bg, borderColor: q.border }}
                onClick={() => setActiveTab(q.tab)}
              >
                <div
                  style={{
                    width: 30,
                    height: 30,
                    borderRadius: 9,
                    backgroundColor: q.iconBg,
                    color: '#ffffff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 800,
                    fontSize: 13,
                  }}
                >
                  →
                </div>
                <span style={{ fontSize: 11, fontWeight: 700, color: '#1b2820' }}>{q.label}</span>
              </button>
            ))}
          </div>
        </section>
      </div>

      {/* BARIS BAWAH: RIWAYAT SETORAN POS HARI INI & STATUS PENGAJUAN KOREKSI SALDO */}
      <div className="flw-lower-row">
        <section className="flw-card">
          <div className="flw-card-header">
            <h2 className="flw-card-title">Riwayat Setoran Pos Selesai Diproses Hari Ini</h2>
            <button type="button" className="flw-view-all" onClick={() => setActiveTab('history')}>
              Lihat Semua Riwayat →
            </button>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12, textAlign: 'left' }}>
              <thead>
                <tr style={{ backgroundColor: '#f3f7f4', borderBottom: '1.5px solid #e1ebe4' }}>
                  <th style={{ padding: '8px 10px' }}>ID & Waktu</th>
                  <th style={{ padding: '8px 10px' }}>Anggota</th>
                  <th style={{ padding: '8px 10px' }}>Material</th>
                  <th style={{ padding: '8px 10px', textAlign: 'right' }}>Berat Fisik</th>
                  <th style={{ padding: '8px 10px' }}>Keputusan</th>
                </tr>
              </thead>
              <tbody>
                {historyList.slice(0, 3).map((h) => (
                  <tr key={h.id} style={{ borderBottom: '1px solid #edf3ef' }}>
                    <td style={{ padding: '8px 10px' }}>
                      <strong>{h.id}</strong>
                      <div style={{ fontSize: 10, color: '#78877d' }}>{h.date}</div>
                    </td>
                    <td style={{ padding: '8px 10px' }}>{h.member}</td>
                    <td style={{ padding: '8px 10px' }}>{h.category}</td>
                    <td style={{ padding: '8px 10px', textAlign: 'right', fontWeight: 800 }}>{h.weightKg} kg</td>
                    <td style={{ padding: '8px 10px' }}>
                      <span
                        style={{
                          fontSize: 10.5,
                          fontWeight: 700,
                          padding: '2px 7px',
                          borderRadius: 6,
                          backgroundColor: '#e8f5ec',
                          color: '#1f6e3d',
                        }}
                      >
                        {h.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="flw-card">
          <div className="flw-card-header">
            <h2 className="flw-card-title">Status Pengajuan Koreksi Saldo (FR-41 & FR-42)</h2>
            <button type="button" className="flw-view-all" onClick={() => setActiveTab('correction')}>
              Ajukan Koreksi →
            </button>
          </div>
          <div style={{ display: 'grid', gap: 8, flex: 1 }}>
            {corrections.slice(0, 2).map((c) => (
              <div
                key={c.id}
                style={{
                  padding: '10px 12px',
                  borderRadius: 12,
                  backgroundColor: '#f7faf8',
                  border: '1px solid #e4ede7',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 10,
                }}
              >
                <div>
                  <div style={{ fontSize: 12, fontWeight: 700 }}>
                    {c.id} • {c.member} ({c.deltaKg})
                  </div>
                  <div style={{ fontSize: 10.5, color: '#5c6b61', marginTop: 2 }}>{c.reason}</div>
                </div>
                <span
                  style={{
                    fontSize: 10,
                    fontWeight: 700,
                    padding: '3px 8px',
                    borderRadius: 9999,
                    backgroundColor: c.status === 'Diajukan' ? '#fef3c7' : '#dcfce7',
                    color: c.status === 'Diajukan' ? '#b45309' : '#15803d',
                    flexShrink: 0,
                  }}
                >
                  {c.status}
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default StaffOverviewPage;
