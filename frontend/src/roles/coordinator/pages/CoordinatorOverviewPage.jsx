import React from 'react';
import { HeroPersonaPortrait } from '../../../components/flowora/FloworaIcons';

/**
 * CoordinatorOverviewPage - Halaman 1: Dashboard Statistik Wilayah (/coordinator/dashboard)
 * 100% Sesuai FITUR.md Bab 4.2.1 (Dipertahankan 100% sesuai instruksi user)
 */
export const CoordinatorOverviewPage = ({
 executiveStats,
  monthlyTrends,
  wasteBanks,
  materialComposition,
  reportMonth,
  setReportMonth,
  reportYear,
  setReportYear,
  handleDownloadAggregate,
  setActiveTab,
  displayName = 'Pak Hadi',
  unitName = 'Wilayah RW 04',
}) => {
 const totalActiveMembers =
 executiveStats?.totalActiveMembers ?? wasteBanks.reduce((acc, w) => acc + (w.activeMembers || 0), 0);
 const totalDeposits =
 executiveStats?.totalDeposits ?? materialComposition.reduce((acc, m) => acc + (m.transactions || 0), 0);
 const totalWeightKg =
 executiveStats?.totalWeightKg ?? wasteBanks.reduce((acc, w) => acc + (w.totalWeightKg || 0), 0);
 const activeCount = wasteBanks.filter((w) => w.status === 'Aktif').length;
 const inactiveCount = wasteBanks.filter((w) => w.status !== 'Aktif').length;
 const growthPercent = executiveStats?.growthPercent ?? 13.5;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
 {/* HERO CARD KOORDINATOR + BADGE MODE PRIVASI AGREGAT + 4 KARTU RINGKASAN EKSEKUTIF */}
      <section className="flw-hero-card">
        <div className="flw-hero-banner">
          <div className="flw-hero-left">
            <div className="flw-hero-portrait">
              <HeroPersonaPortrait role="koordinator" />
    </div>
            <div className="flw-hero-greeting">
              <div className="flw-hero-hello">Monitoring Kolektif Lingkungan • {unitName}</div>
              <div className="flw-hero-name">
                <span>{displayName}</span>
    </div>
              <div className="flw-hero-quote">
                Data agregat untuk laporan lingkungan dan musyawarah warga tanpa membuka identitas pribadi warga.
    </div>
    </div>
    </div>

 {/* Indikator Batasan Privasi Ketat */}
          <div className="flw-hero-right">
                  <div
              style={{
                backgroundColor: 'rgba(255,255,255,0.88)',
                padding: '8px 14px',
                  borderRadius: 12,
                border: '1px solid #bae6fd',
                fontSize: 11.5,
                fontWeight: 700,
                color: '#0c4a6e',
              }}
            >
 🔒 Mode Privasi Agregat: Hanya-Baca (Zero PII)
    </div>
            <button
              type="button"
              onClick={() => handleDownloadAggregate('CSV')}
              className="flw-promo-btn"
              style={{ padding: '9px 16px', fontSize: 12.5 }}
            >
              Unduh Rekap Agregat Bulanan (CSV) →
            </button>
    </div>
    </div>

 {/* 4 Kartu Ringkasan Eksekutif */}
        <div className="flw-stat-row">
          <div className="flw-stat-pill is-green" onClick={() => setActiveTab('waste-banks')} style={{ cursor: 'pointer' }}>
            <div className="flw-stat-icon" style={{ backgroundColor: '#2ea866' }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
              </svg>
    </div>
            <div>
              <div className="flw-stat-label">Jumlah Anggota Aktif</div>
 <div className="flw-stat-val">{totalActiveMembers} Warga</div>
              <div className="flw-stat-sub" style={{ color: '#21834b' }}>
 Aktif Menyetor Bulan Ini
    </div>
    </div>
    </div>

          <div className="flw-stat-pill is-purple" onClick={() => setActiveTab('analytics')} style={{ cursor: 'pointer' }}>
            <div className="flw-stat-icon" style={{ backgroundColor: '#7c5dfa' }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <rect width="18" height="18" x="3" y="3" rx="4" />
                <path d="m9 12 2 2 4-4" />
              </svg>
    </div>
            <div>
              <div className="flw-stat-label">Total Setoran Wilayah</div>
 <div className="flw-stat-val">{totalDeposits} Setoran</div>
              <div className="flw-stat-sub" style={{ color: '#6d4ce6' }}>
 Transaksi Terverifikasi
    </div>
    </div>
    </div>

          <div className="flw-stat-pill is-emerald" onClick={() => setActiveTab('analytics')} style={{ cursor: 'pointer' }}>
            <div className="flw-stat-icon" style={{ backgroundColor: '#2e9e6b' }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <line x1="18" x2="18" y1="20" y2="10" />
                <line x1="12" x2="12" y1="20" y2="4" />
                <line x1="6" x2="6" y1="20" y2="14" />
              </svg>
    </div>
            <div>
              <div className="flw-stat-label">Total Berat Terkelola</div>
 <div className="flw-stat-val">{totalWeightKg.toLocaleString('id-ID', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} kg</div>
              <div className="flw-stat-sub" style={{ color: '#1f7a4c' }}>
 Akumulasi Sampah Terpilah
    </div>
    </div>
    </div>

          <div className="flw-stat-pill is-pink" onClick={() => setActiveTab('waste-banks')} style={{ cursor: 'pointer' }}>
            <div className="flw-stat-icon" style={{ backgroundColor: '#f06a99' }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
              </svg>
    </div>
            <div>
              <div className="flw-stat-label">Status Bank Sampah</div>
 <div className="flw-stat-val">{activeCount} Aktif / {inactiveCount} Non</div>
              <div className="flw-stat-sub" style={{ color: '#d9487b' }}>
 Total {wasteBanks.length} Pos di RW 04
    </div>
    </div>
    </div>
    </div>
        </section>

 {/* BARIS TENGAH: GRAFIK TREN BULANAN & KOMPOSISI MATERIAL WILAYAH (FITUR.md Bab 4.2.3) */}
      <div className="flw-mid-row">
 {/* 1. Grafik Tren Bulanan: Berat Sampah & Partisipasi Warga */}
        <section className="flw-card" style={{ gridColumn: 'span 2' }}>
          <div className="flw-card-header">
            <div>
 <h2 className="flw-card-title">Grafik Tren Bulanan: Berat Sampah (kg) & Partisipasi Warga</h2>
              <div style={{ fontSize: 11.5, color: '#68776d', marginTop: 2 }}>
                Perbandingan agregat tonase sampah terpilah dan jumlah warga aktif dari bulan ke bulan di Wilayah RW 04.
    </div>
    </div>
 <span style={{ fontSize: 12, fontWeight: 700, color: '#21834b' }}>↑ +{growthPercent}% vs Oktober</span>
    </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 10, alignItems: 'end', paddingTop: 10 }}>
            {monthlyTrends.map((m) => (
                  <div
                key={m.month}
              style={{
                  backgroundColor: '#f7faf8',
                  border: '1px solid #e4ede7',
                  borderRadius: 12,
                  padding: 12,
                  textAlign: 'center',
              }}
            >
                <div style={{ fontSize: 11, fontWeight: 700, color: '#5c6b61', marginBottom: 6 }}>{m.month}</div>
                  <div
              style={{
                    height: 64,
                    display: 'flex',
                    alignItems: 'flex-end',
                    justifyContent: 'center',
                    marginBottom: 8,
              }}
            >
                  <div
              style={{
                      width: 34,
                      height: `${Math.round((m.weightKg / 420) * 100)}%`,
                      background: 'linear-gradient(180deg, #2ea866 0%, #1d5e36 100%)',
                      borderRadius: '7px 7px 3px 3px',
              }}
                  />
    </div>
                <div style={{ fontSize: 14, fontWeight: 800, color: '#141e18' }}>{m.weightKg} kg</div>
                <div style={{ fontSize: 10.5, color: '#21834b', fontWeight: 600 }}>
                  {m.activeMembers} Warga • {m.deposits} Setoran
    </div>
    </div>
                ))}
    </div>
        </section>

        {/* 2. Tren & Komposisi Material Wilayah (FITUR.md Bab 4.2.3) */}
        <section className="flw-card">
          <div className="flw-card-header">
            <h2 className="flw-card-title">Komposisi Material Wilayah</h2>
            <button type="button" className="flw-view-all" onClick={() => setActiveTab('analytics')}>
              Detail →
            </button>
    </div>
          <div style={{ display: 'grid', gap: 9, flex: 1 }}>
            {materialComposition.map((mc) => (
              <div key={mc.category}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5, marginBottom: 3 }}>
                  <span style={{ fontWeight: 600, color: '#222f26' }}>{mc.category}</span>
                  <strong style={{ color: '#16221a' }}>
                    {mc.weightKg} kg ({mc.pct}%)
                  </strong>
    </div>
                <div style={{ width: '100%', height: 6, backgroundColor: '#e7efe9', borderRadius: 9999, overflow: 'hidden' }}>
                  <div style={{ width: `${mc.pct}%`, height: '100%', backgroundColor: mc.color, borderRadius: 9999 }} />
    </div>
    </div>
                ))}
    </div>
        </section>
    </div>

 {/* BARIS BAWAH: DAFTAR & STATUS BANK SAMPAH WILAYAH & EKSPOR REKAP AGREGAT */}
      <div className="flw-lower-row">
        <section className="flw-card">
          <div className="flw-card-header">
 <h2 className="flw-card-title">Daftar & Status Bank Sampah Wilayah RW 04</h2>
            <button type="button" className="flw-view-all" onClick={() => setActiveTab('waste-banks')}>
              Lihat Detail Pos →
            </button>
    </div>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12, textAlign: 'left' }}>
              <thead>
                <tr style={{ backgroundColor: '#f3f7f4', borderBottom: '1.5px solid #e1ebe4' }}>
                  <th style={{ padding: '8px 10px' }}>Unit Bank Sampah</th>
                  <th style={{ padding: '8px 10px' }}>Cakupan</th>
                  <th style={{ padding: '8px 10px' }}>Jadwal Sesi</th>
                  <th style={{ padding: '8px 10px' }}>Status</th>
                  <th style={{ padding: '8px 10px', textAlign: 'right' }}>Anggota</th>
                  <th style={{ padding: '8px 10px', textAlign: 'right' }}>Total Tonase</th>
                  </tr>
              </thead>
              <tbody>
                {wasteBanks.map((wb) => (
                  <tr key={wb.id} style={{ borderBottom: '1px solid #edf3ef' }}>
                    <td style={{ padding: '9px 10px', fontWeight: 700 }}>{wb.name}</td>
                    <td style={{ padding: '9px 10px' }}>{wb.coverage}</td>
                    <td style={{ padding: '9px 10px', color: '#5c6b61' }}>{wb.schedule}</td>
                    <td style={{ padding: '9px 10px' }}>
                      <span
              style={{
                          fontSize: 10.5,
                fontWeight: 700,
                          padding: '2px 8px',
                borderRadius: 9999,
                          backgroundColor: wb.status === 'Aktif' ? '#dcfce7' : '#fee2e2',
                          color: wb.status === 'Aktif' ? '#15803d' : '#dc2626',
              }}
            >
                        {wb.status}
                      </span>
                    </td>
                    <td style={{ padding: '9px 10px', textAlign: 'right', fontWeight: 700 }}>{wb.activeMembers} Warga</td>
                    <td style={{ padding: '9px 10px', textAlign: 'right', fontWeight: 800 }}>{wb.totalWeightKg} kg</td>
                  </tr>
                ))}
              </tbody>
            </table>
    </div>
        </section>

 {/* Panel Ekspor Rekap Agregat Bulanan */}
        <section className="flw-card">
          <div className="flw-card-header">
 <h2 className="flw-card-title">Unduh Rekap Agregat Bulanan</h2>
    </div>
          <div style={{ fontSize: 12, color: '#4a5950', lineHeight: 1.5, marginBottom: 10 }}>
 Laporan kolektif tingkat wilayah untuk musyawarah warga atau kelurahan. Dijamin bebas dari nama warga, saldo perorangan, maupun foto individu.
    </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 12 }}>
            <select
              value={reportMonth}
              onChange={(e) => setReportMonth(e.target.value)}
              style={{ padding: '8px 10px', borderRadius: 10, border: '1px solid #dce6df', fontSize: 12 }}
            >
              <option value="November">November</option>
              <option value="Oktober">Oktober</option>
              <option value="September">September</option>
            </select>
            <select
              value={reportYear}
              onChange={(e) => setReportYear(e.target.value)}
              style={{ padding: '8px 10px', borderRadius: 10, border: '1px solid #dce6df', fontSize: 12 }}
            >
              <option value="2026">2026</option>
            </select>
    </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button
              type="button"
              onClick={() => handleDownloadAggregate('CSV')}
              className="flw-promo-btn"
              style={{ flex: 1, justifyContent: 'center', padding: 10 }}
            >
              Unduh CSV Agregat
            </button>
            <button
              type="button"
              onClick={() => handleDownloadAggregate('PDF')}
              style={{
                flex: 1,
                padding: 10,
                borderRadius: 9999,
                border: '1px solid #237443',
                backgroundColor: '#ffffff',
                color: '#237443',
                fontSize: 11.5,
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              Unduh PDF Agregat
            </button>
    </div>
        </section>
    </div>
    </div>
  );
};

export default CoordinatorOverviewPage;
