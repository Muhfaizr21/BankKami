import React from 'react';

/**
 * StaffReportsPage - Halaman 7: Laporan Bulanan CSV / PDF (/staff/reports)
 * 100% Sesuai FITUR.md Bab 3.2.7 (FR-80)
 */
export const StaffReportsPage = ({
  reportMonth,
  setReportMonth,
  reportYear,
  setReportYear,
  handleDownloadReport,
}) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <section className="flw-hero-card">
        <div className="flw-hero-banner" style={{ minHeight: 90, padding: '14px 20px' }}>
          <div>
            <div className="flw-hero-hello">Pelaporan Operasional & Pembukuan Pos • FR-80</div>
            <div className="flw-hero-name" style={{ fontSize: 21 }}>
              <span>Laporan Bulanan Pos Bank Sampah RW 04 Melati ({reportMonth} {reportYear})</span>
            </div>
            <div className="flw-hero-quote" style={{ fontStyle: 'normal' }}>
              Pratinjau rekapitulasi setoran terverifikasi, rincian per kategori material, dan ekspor berkas resmi CSV / PDF.
            </div>
          </div>

          <div style={{ display: 'flex', gap: 8 }}>
            <select
              value={reportMonth}
              onChange={(e) => setReportMonth(e.target.value)}
              style={{ padding: '8px 12px', borderRadius: 10, border: '1px solid #cce8d6', backgroundColor: '#ffffff', fontSize: 12, fontWeight: 700 }}
            >
              <option value="November">November</option>
              <option value="Oktober">Oktober</option>
              <option value="September">September</option>
            </select>
            <select
              value={reportYear}
              onChange={(e) => setReportYear(e.target.value)}
              style={{ padding: '8px 12px', borderRadius: 10, border: '1px solid #cce8d6', backgroundColor: '#ffffff', fontSize: 12, fontWeight: 700 }}
            >
              <option value="2026">2026</option>
            </select>
          </div>
        </div>
      </section>

      <div className="flw-subpage-grid">
        {/* LEFT: PRATINJAU REKAPITULASI PER KATEGORI MATERIAL */}
        <section className="flw-card">
          <div className="flw-card-header">
            <h2 className="flw-card-title">1. Pratinjau Rekapitulasi Material Pos ({reportMonth} {reportYear})</h2>
          </div>

          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12.5, textAlign: 'left' }}>
              <thead>
                <tr style={{ backgroundColor: '#f3f7f4', borderBottom: '2px solid #e1ebe4' }}>
                  <th style={{ padding: 10 }}>Kategori Material</th>
                  <th style={{ padding: 10, textAlign: 'right' }}>Transaksi</th>
                  <th style={{ padding: 10, textAlign: 'right' }}>Berat Fisik (kg)</th>
                  <th style={{ padding: 10, textAlign: 'right' }}>Proporsi</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { cat: 'Kertas & Kardus Lipat', tx: 42, kg: '268.4 kg', pct: '43.8%' },
                  { cat: 'Plastik PET (Bening)', tx: 51, kg: '234.0 kg', pct: '38.2%' },
                  { cat: 'Kaleng Logam / Aluminium', tx: 19, kg: '72.5 kg', pct: '11.8%' },
                  { cat: 'Kaca / Botol Beling', tx: 12, kg: '37.5 kg', pct: '6.2%' },
                ].map((r) => (
                  <tr key={r.cat} style={{ borderBottom: '1px solid #edf3ef' }}>
                    <td style={{ padding: 10, fontWeight: 700 }}>{r.cat}</td>
                    <td style={{ padding: 10, textAlign: 'right' }}>{r.tx} Setoran</td>
                    <td style={{ padding: 10, textAlign: 'right', fontWeight: 800, color: '#1f7a4c' }}>{r.kg}</td>
                    <td style={{ padding: 10, textAlign: 'right', fontWeight: 600 }}>{r.pct}</td>
                  </tr>
                ))}
                <tr style={{ backgroundColor: '#eef9f2', fontWeight: 800 }}>
                  <td style={{ padding: 10 }}>TOTAL AKUMULASI POS RW 04</td>
                  <td style={{ padding: 10, textAlign: 'right' }}>124 Setoran</td>
                  <td style={{ padding: 10, textAlign: 'right', color: '#194d2e' }}>612.4 kg</td>
                  <td style={{ padding: 10, textAlign: 'right' }}>100%</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* RIGHT: PANEL UNDUH LAPORAN RESMI CSV / PDF (FR-80) */}
        <section className="flw-card">
          <div className="flw-card-header">
            <h2 className="flw-card-title">2. Ekspor Berkas Laporan Resmi (FR-80)</h2>
          </div>

          <div style={{ display: 'grid', gap: 8, fontSize: 12, marginBottom: 14 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 10px', borderRadius: 9, backgroundColor: '#f7faf8' }}>
              <span style={{ color: '#5c6b61' }}>Unit Bank Sampah:</span>
              <strong>Pos Bank Sampah RW 04 Melati</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 10px', borderRadius: 9, backgroundColor: '#f7faf8' }}>
              <span style={{ color: '#5c6b61' }}>Periode Rekapitulasi:</span>
              <strong>{reportMonth} {reportYear}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 10px', borderRadius: 9, backgroundColor: '#f7faf8' }}>
              <span style={{ color: '#5c6b61' }}>Penanggung Jawab Pos:</span>
              <strong>Pak Dedi (Pengurus RW 04)</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 10px', borderRadius: 9, backgroundColor: '#eef9f2' }}>
              <span style={{ color: '#194d2e' }}>Status Rekonsiliasi Ledger:</span>
              <strong style={{ color: '#1f7a4c' }}>100% Sesuai mutasi_saldo</strong>
            </div>
          </div>

          <div style={{ display: 'grid', gap: 10 }}>
            <button
              type="button"
              className="flw-promo-btn"
              onClick={() => handleDownloadReport('CSV')}
              style={{ justifyContent: 'center', padding: '11px 18px', fontSize: 13 }}
            >
              Unduh Laporan Bulanan Resmi (Format CSV) →
            </button>
            <button
              type="button"
              onClick={() => handleDownloadReport('PDF')}
              style={{
                padding: '11px 18px',
                borderRadius: 9999,
                border: '1.5px solid #237443',
                backgroundColor: '#ffffff',
                color: '#237443',
                fontWeight: 700,
                fontSize: 12.5,
                cursor: 'pointer',
              }}
            >
              Unduh Laporan Bulanan Resmi (Format PDF) →
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};

export default StaffReportsPage;
