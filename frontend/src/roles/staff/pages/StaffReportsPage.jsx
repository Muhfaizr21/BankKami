import React from 'react';
import { EnterpriseDropdown } from '../components/StaffVisuals';

const REPORT_MONTH_OPTIONS = [
  { value: 'November', label: 'November', code: 'BLN-11', badge: 'Periode Aktif' },
  { value: 'Oktober', label: 'Oktober', code: 'BLN-10', badge: 'Arsip Final' },
  { value: 'September', label: 'September', code: 'BLN-09', badge: 'Arsip Final' },
];

const REPORT_YEAR_OPTIONS = [
  { value: '2026', label: 'Tahun 2026', dotColor: '#1f7a46', badge: 'Pilot V1' },
];

/**
 * StaffReportsPage - Halaman 7: Laporan Bulanan CSV / PDF (/staff/reports)
 * Terhubung sinkron dengan Controller: backend/internal/controller/pengurus/laporan_bulanan/ekspor_laporan_pos.go
 */
export const StaffReportsPage = ({
  reportMonth,
  setReportMonth,
  reportYear,
  setReportYear,
  handleDownloadReport,
}) => {
  const reportRows = [
    { cat: 'Kertas & Kardus Lipat', code: 'PAP-02', tx: 42, kg: 268.4, pct: 43.8, color: '#1f8a4c' },
    { cat: 'Plastik PET (Bening)', code: 'PET-01', tx: 51, kg: 234.0, pct: 38.2, color: '#2563eb' },
    { cat: 'Kaleng Logam / Aluminium', code: 'MET-03', tx: 19, kg: 72.5, pct: 11.8, color: '#7c3aed' },
    { cat: 'Kaca / Botol Beling', code: 'GLS-04', tx: 12, kg: 37.5, pct: 6.2, color: '#d97706' },
  ];

  return (
    <div className="stf-page">
      <section className="flw-hero-card">
        <div className="flw-hero-banner" style={{ minHeight: 88, padding: '14px 20px', overflow: 'visible' }}>
          <div>
            <div className="flw-hero-hello">Pelaporan Operasional & Pembukuan Pos • FR-80</div>
            <div className="flw-hero-name" style={{ fontSize: 20 }}>
              <span>Laporan Bulanan Pos Bank Sampah RW 04 Melati ({reportMonth} {reportYear})</span>
            </div>
            <div className="flw-hero-quote" style={{ fontStyle: 'normal' }}>
              Rekapitulasi setoran terverifikasi, rincian tonase per kategori material, dan ekspor berkas resmi CSV / PDF.
            </div>
          </div>

          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <EnterpriseDropdown
              value={reportMonth}
              onChange={setReportMonth}
              options={REPORT_MONTH_OPTIONS}
              headerLabel="Pilih Bulan Laporan"
              compact={true}
              alignRight={true}
            />
            <EnterpriseDropdown
              value={reportYear}
              onChange={setReportYear}
              options={REPORT_YEAR_OPTIONS}
              headerLabel="Pilih Tahun"
              compact={true}
              alignRight={true}
            />
          </div>
        </div>
      </section>

      <div className="flw-subpage-grid">
        {/* KIRI: TABEL REKAPITULASI PER KATEGORI MATERIAL */}
        <section className="flw-card">
          <div className="flw-card-header">
            <h2 className="flw-card-title">1. Rekapitulasi Material Terverifikasi ({reportMonth} {reportYear})</h2>
            <span style={{ fontSize: 11.5, fontWeight: 700, color: '#15803d' }}>Total: 612.4 kg</span>
          </div>

          <div className="stf-table-wrap">
            <table className="stf-table">
              <thead>
                <tr>
                  <th>Kode & Kategori Material</th>
                  <th style={{ textAlign: 'right' }}>Transaksi</th>
                  <th style={{ textAlign: 'right' }}>Tonase Fisik</th>
                  <th>Proporsi Visual</th>
                </tr>
              </thead>
              <tbody>
                {reportRows.map((r) => (
                  <tr key={r.cat}>
                    <td>
                      <div style={{ fontWeight: 700, color: '#142018' }}>{r.cat}</div>
                      <div style={{ fontSize: 10.5, color: '#68786e', fontFamily: 'monospace' }}>{r.code}</div>
                    </td>
                    <td style={{ textAlign: 'right', fontWeight: 600 }}>{r.tx} Setoran</td>
                    <td style={{ textAlign: 'right', fontWeight: 800, color: '#15803d' }}>{r.kg.toFixed(1)} kg</td>
                    <td style={{ width: 150 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <div style={{ flex: 1, height: 6, borderRadius: 99, backgroundColor: '#edf3ef', overflow: 'hidden' }}>
                          <div style={{ width: `${r.pct}%`, height: '100%', backgroundColor: r.color }} />
                        </div>
                        <span style={{ fontSize: 11, fontWeight: 700, minWidth: 38, textAlign: 'right' }}>{r.pct}%</span>
                      </div>
                    </td>
                  </tr>
                ))}
                <tr style={{ backgroundColor: '#eef9f2', fontWeight: 800 }}>
                  <td>TOTAL AKUMULASI POS RW 04</td>
                  <td style={{ textAlign: 'right' }}>124 Setoran</td>
                  <td style={{ textAlign: 'right', color: '#14532d', fontSize: 13.5 }}>612.4 kg</td>
                  <td style={{ textAlign: 'right', fontWeight: 800 }}>100.0%</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* KANAN: PANEL EKSPOR BERKAS LAPORAN RESMI CSV / PDF (FR-80) */}
        <section className="flw-card">
          <div className="flw-card-header">
            <h2 className="flw-card-title">2. Ekspor Dokumen Laporan Resmi (FR-80)</h2>
          </div>

          <div style={{ display: 'grid', gap: 8, fontSize: 12, marginBottom: 14 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, padding: '9px 11px', borderRadius: 9, backgroundColor: '#f7faf8' }}>
              <span style={{ color: '#5c6b61' }}>Unit Bank Sampah:</span>
              <strong>Pos Bank Sampah RW 04 Melati</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, padding: '9px 11px', borderRadius: 9, backgroundColor: '#f7faf8' }}>
              <span style={{ color: '#5c6b61' }}>Periode Rekapitulasi:</span>
              <strong>{reportMonth} {reportYear}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, padding: '9px 11px', borderRadius: 9, backgroundColor: '#f7faf8' }}>
              <span style={{ color: '#5c6b61' }}>Petugas Verifikator Pos:</span>
              <strong>Pak Dedi (Pengurus RW 04)</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, padding: '9px 11px', borderRadius: 9, backgroundColor: '#eef9f2', border: '1px solid #cce8d6' }}>
              <span style={{ color: '#194d2e', fontWeight: 700 }}>Status Rekonsiliasi Ledger:</span>
              <strong style={{ color: '#15803d' }}>✓ 100% Sinkron mutasi_saldo</strong>
            </div>
          </div>

          <div style={{ display: 'grid', gap: 10 }}>
            <button
              type="button"
              className="flw-promo-btn"
              onClick={() => handleDownloadReport('CSV')}
              style={{ justifyContent: 'center', padding: '12px 18px', fontSize: 13 }}
            >
              Unduh Laporan Bulanan Resmi (Format CSV) →
            </button>
            <button
              type="button"
              className="stf-ghost-btn"
              onClick={() => handleDownloadReport('PDF')}
              style={{
                justifyContent: 'center',
                padding: '11px 18px',
                fontSize: 12.5,
                color: '#1e5e36',
                borderColor: '#1f7a46',
                backgroundColor: '#ffffff',
              }}
            >
              Unduh / Cetak Dokumen Resmi (Format PDF) →
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};

export default StaffReportsPage;
