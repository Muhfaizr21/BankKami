import React from 'react';
import { HeroPersonaPortrait } from '../../../components/flowora/FloworaIcons';

/**
 * AdminOverviewPage - Halaman 1: Ringkasan Eksekutif Sistem (/admin/dashboard)
 * 100% Sesuai FITUR.md Bab 5.2.1 (Dipertahankan 100% sesuai instruksi user)
 */
export const AdminOverviewPage = ({
  wasteBanks = [],
  corrections = [],
  auditLogs = [],
  userAccounts = [],
  cfgThreshold,
  cfgMaxMb,
  cfgTimeoutSec,
  cfgRetentionDays,
  handleDecisionCorrection,
  setActiveTab,
  displayName = 'Tim Pengelola',
  unitName = 'Kelurahan Sukamaju',
}) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      {/* HERO CARD SUPERADMIN + 4 METRIK KESEHATAN SISTEM PILOT */}
      <section className="flw-hero-card">
        <div className="flw-hero-banner">
          <div className="flw-hero-left">
            <div className="flw-hero-portrait">
              <HeroPersonaPortrait role="superadmin" />
            </div>
            <div className="flw-hero-greeting">
              <div className="flw-hero-hello">Tata Kelola Sistem Pilot Bankami • {unitName}</div>
              <div className="flw-hero-name">
                <span>{displayName}</span>
              </div>
              <div className="flw-hero-quote">
                Otorisasi dua orang (Maker-Checker), jejak audit permanen append-only, dan evaluasi jujur performa AI.
              </div>
            </div>
          </div>

          <div className="flw-hero-right">
            <div
              style={{
                backgroundColor: 'rgba(255,255,255,0.88)',
                padding: '8px 14px',
                borderRadius: 12,
                border: '1px solid #cce8d6',
                fontSize: 11.5,
                fontWeight: 700,
                color: '#194d2e',
              }}
            >
              🛡️ Larangan Manipulasi Saldo Langsung Aktif (FR-75)
            </div>
            <button
              type="button"
              onClick={() => setActiveTab('corrections')}
              className="flw-promo-btn"
              style={{ padding: '9px 16px', fontSize: 12.5 }}
            >
              Meja Otorisasi Koreksi Saldo ({corrections.length}) →
            </button>
          </div>
        </div>

        {/* 4 Metrik Ikhtisar Kesehatan Sistem Pilot (FITUR.md Bab 5.2.1) */}
        <div className="flw-stat-row">
          <div className="flw-stat-pill is-green" onClick={() => setActiveTab('waste-banks')} style={{ cursor: 'pointer' }}>
            <div className="flw-stat-icon" style={{ backgroundColor: '#2ea866' }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
              </svg>
            </div>
            <div>
              <div className="flw-stat-label">Bank Sampah Aktif</div>
              <div className="flw-stat-val">
                {wasteBanks.filter((w) => w.active).length} / {wasteBanks.length} Unit
              </div>
              <div className="flw-stat-sub" style={{ color: '#21834b' }}>
                Kelola Unit Pos (FR-70)
              </div>
            </div>
          </div>

          <div className="flw-stat-pill is-purple" onClick={() => setActiveTab('users')} style={{ cursor: 'pointer' }}>
            <div className="flw-stat-icon" style={{ backgroundColor: '#7c5dfa' }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
              </svg>
            </div>
            <div>
              <div className="flw-stat-label">Total Pengguna Role</div>
              <div className="flw-stat-val">{userAccounts.length} Akun</div>
              <div className="flw-stat-sub" style={{ color: '#6d4ce6' }}>
                {userAccounts.length > 0 ? `${userAccounts.length} Akun Petugas & Koordinator Terdata` : 'Belum ada akun terdata'}
              </div>
            </div>
          </div>

          <div className="flw-stat-pill is-emerald" onClick={() => setActiveTab('ai-monitoring')} style={{ cursor: 'pointer' }}>
            <div className="flw-stat-icon" style={{ backgroundColor: '#2e9e6b' }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
            </div>
            <div>
              <div className="flw-stat-label">Job Klasifikasi AI</div>
              <div className="flw-stat-val">1.2 dtk</div>
              <div className="flw-stat-sub" style={{ color: '#1f7a4c' }}>
                0 Antrean Tertunda • Rate Koreksi 6.2%
              </div>
            </div>
          </div>

          <div className="flw-stat-pill is-pink" onClick={() => setActiveTab('corrections')} style={{ cursor: 'pointer' }}>
            <div className="flw-stat-icon" style={{ backgroundColor: '#f06a99' }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <rect width="18" height="18" x="3" y="3" rx="4" />
                <path d="m9 12 2 2 4-4" />
              </svg>
            </div>
            <div>
              <div className="flw-stat-label">Menunggu Persetujuan</div>
              <div className="flw-stat-val">{corrections.length} Koreksi</div>
              <div className="flw-stat-sub" style={{ color: '#d9487b' }}>
                Otorisasi Maker-Checker (FR-42)
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BARIS TENGAH: MEJA OTORISASI DUA ORANG (FR-42), MONITORING AI (FR-73), & KONFIGURASI SISTEM (FR-72) */}
      <div className="flw-mid-row">
        {/* 1. Meja Otorisasi Koreksi Saldo Dua Orang (FR-42, FR-43) */}
        <section className="flw-card">
          <div className="flw-card-header">
            <h2 className="flw-card-title">Persetujuan Koreksi Saldo (FR-42)</h2>
            <button type="button" className="flw-view-all" onClick={() => setActiveTab('corrections')}>
              Buka Meja →
            </button>
          </div>
          {corrections.length === 0 ? (
            <div style={{ fontSize: 12, color: '#5c6b61', padding: 14 }}>
              Tidak ada pengajuan koreksi saldo yang menunggu persetujuan.
            </div>
          ) : (
            <div style={{ display: 'grid', gap: 8, flex: 1 }}>
              {corrections.map((c) => (
                <div
                  key={c.id}
                  style={{
                    padding: 10,
                    borderRadius: 11,
                    backgroundColor: '#fffbeb',
                    border: '1px solid #fde68a',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, fontWeight: 800, color: '#92400e' }}>
                    <span>
                      {c.id} • {c.memberName}
                    </span>
                    <span>{c.deltaKg}</span>
                  </div>
                  <div style={{ fontSize: 10.5, color: '#78350f', margin: '3px 0 7px' }}>
                    Pengaju: {c.makerStaff} • "{c.reason}"
                  </div>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button
                      type="button"
                      onClick={() => handleDecisionCorrection(c, true)}
                      style={{
                        flex: 1,
                        padding: '5px 8px',
                        borderRadius: 9999,
                        border: 'none',
                        backgroundColor: '#15803d',
                        color: '#ffffff',
                        fontSize: 11,
                        fontWeight: 700,
                        cursor: 'pointer',
                      }}
                    >
                      Setujui (ACID)
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDecisionCorrection(c, false)}
                      style={{
                        flex: 1,
                        padding: '5px 8px',
                        borderRadius: 9999,
                        border: 'none',
                        backgroundColor: '#dc2626',
                        color: '#ffffff',
                        fontSize: 11,
                        fontWeight: 700,
                        cursor: 'pointer',
                      }}
                    >
                      Tolak
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* 2. Evaluasi Jujur Performa Model AI (FR-73) */}
        <section className="flw-card">
          <div className="flw-card-header">
            <h2 className="flw-card-title">Monitoring Kualitas AI (FR-73)</h2>
            <button type="button" className="flw-view-all" onClick={() => setActiveTab('ai-monitoring')}>
              Confusion Matrix →
            </button>
          </div>
          <div style={{ display: 'grid', gap: 7, fontSize: 11.5, flex: 1 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 9px', borderRadius: 8, backgroundColor: '#f7faf8' }}>
              <span>Plastik PET (Precision / Recall)</span>
              <strong style={{ color: '#1f7a4c' }}>94.2% / 91.5%</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 9px', borderRadius: 8, backgroundColor: '#f7faf8' }}>
              <span>Kardus & Kertas (Precision / Recall)</span>
              <strong style={{ color: '#1f7a4c' }}>91.0% / 88.4%</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 9px', borderRadius: 8, backgroundColor: '#f7faf8' }}>
              <span>Selisih Berat AI vs Timbangan Fisik</span>
              <strong>Rata-rata ±0.18 kg</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 9px', borderRadius: 8, backgroundColor: '#fef2f2' }}>
              <span>Foto Duplikat / TrashNet Tertangkap</span>
              <strong style={{ color: '#dc2626' }}>3 Setoran Ditolak</strong>
            </div>
          </div>
        </section>

        {/* 3. Pintasan Tata Kelola Master & Konfigurasi */}
        <section className="flw-card">
          <div className="flw-card-header">
            <h2 className="flw-card-title">Pintasan Tata Kelola Sistem</h2>
          </div>
          <div className="flw-quick-grid">
            {[
              { label: 'Otorisasi Koreksi', tab: 'corrections', bg: '#eef9f2', border: '#d7efe0', iconBg: '#269e5b' },
              { label: 'Log Audit Global', tab: 'audit', bg: '#f4f1fe', border: '#e5defc', iconBg: '#7c5dfa' },
              { label: 'Unit Bank Sampah', tab: 'waste-banks', bg: '#eef6ff', border: '#d9ebff', iconBg: '#3b82f6' },
              { label: 'Manajemen Akun', tab: 'users', bg: '#fdf2f4', border: '#fadce2', iconBg: '#ec4899' },
              { label: 'Master Kategori', tab: 'categories', bg: '#fff8eb', border: '#fde8c4', iconBg: '#f59e0b' },
              { label: 'Konfigurasi & Retensi', tab: 'settings', bg: '#f6f1fe', border: '#e7dcfa', iconBg: '#8b5cf6' },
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
                    width: 28,
                    height: 28,
                    borderRadius: 8,
                    backgroundColor: q.iconBg,
                    color: '#ffffff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 800,
                    fontSize: 12,
                  }}
                >
                  →
                </div>
                <span style={{ fontSize: 10.5, fontWeight: 700, color: '#1b2820' }}>{q.label}</span>
              </button>
            ))}
          </div>
        </section>
      </div>

      {/* BARIS BAWAH: LOG AUDIT GLOBAL APPEND-ONLY (FR-74, FR-81) & PARAMETER KONFIGURASI (FR-72) */}
      <div className="flw-lower-row">
        <section className="flw-card">
          <div className="flw-card-header">
            <h2 className="flw-card-title">Log Audit Global Terbaru (Append-Only / Immutable - FR-74 & FR-81)</h2>
            <button type="button" className="flw-view-all" onClick={() => setActiveTab('audit')}>
              Lihat Semua Log →
            </button>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 11.5, textAlign: 'left' }}>
              <thead>
                <tr style={{ backgroundColor: '#f3f7f4', borderBottom: '1.5px solid #e1ebe4' }}>
                  <th style={{ padding: '8px 9px' }}>ID & Waktu</th>
                  <th style={{ padding: '8px 9px' }}>Pelaku</th>
                  <th style={{ padding: '8px 9px' }}>Jenis Aksi</th>
                  <th style={{ padding: '8px 9px' }}>Sebelum (Before)</th>
                  <th style={{ padding: '8px 9px' }}>Sesudah (After)</th>
                </tr>
              </thead>
              <tbody>
                {auditLogs.slice(0, 3).map((l) => (
                  <tr key={l.id} style={{ borderBottom: '1px solid #edf3ef' }}>
                    <td style={{ padding: '8px 9px' }}>
                      <strong>{l.id}</strong>
                      <div style={{ fontSize: 10, color: '#78877d' }}>{l.timestamp}</div>
                    </td>
                    <td style={{ padding: '8px 9px' }}>{l.actor}</td>
                    <td style={{ padding: '8px 9px' }}>
                      <span
                        style={{
                          fontSize: 10,
                          fontWeight: 700,
                          padding: '2px 6px',
                          borderRadius: 5,
                          backgroundColor: '#e8f5ec',
                          color: '#1f6e3d',
                        }}
                      >
                        {l.actionType}
                      </span>
                    </td>
                    <td style={{ padding: '8px 9px', color: '#64756a' }}>{l.beforeVal}</td>
                    <td style={{ padding: '8px 9px', fontWeight: 700, color: '#1f7a4c' }}>{l.afterVal}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="flw-card">
          <div className="flw-card-header">
            <h2 className="flw-card-title">Parameter Konfigurasi Aktif (FR-72)</h2>
            <button type="button" className="flw-view-all" onClick={() => setActiveTab('settings')}>
              Ubah Parameter →
            </button>
          </div>
          <div style={{ display: 'grid', gap: 7, fontSize: 11.5, flex: 1 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '7px 10px', borderRadius: 9, backgroundColor: '#f7faf8' }}>
              <span>Confidence Threshold AI</span>
              <strong>{cfgThreshold}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '7px 10px', borderRadius: 9, backgroundColor: '#f7faf8' }}>
              <span>Batas Ukuran Unggahan Foto</span>
              <strong>{cfgMaxMb} MB</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '7px 10px', borderRadius: 9, backgroundColor: '#f7faf8' }}>
              <span>Batas Waktu Klasifikasi AI</span>
              <strong>{cfgTimeoutSec} Detik</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '7px 10px', borderRadius: 9, backgroundColor: '#eef9f2' }}>
              <span>Masa Retensi Penghapusan Foto</span>
              <strong style={{ color: '#1f7a4c' }}>{cfgRetentionDays} Hari</strong>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default AdminOverviewPage;
