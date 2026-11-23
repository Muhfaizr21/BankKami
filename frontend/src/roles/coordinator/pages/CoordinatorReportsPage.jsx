import React from 'react';

/**
 * CoordinatorReportsPage - Halaman 4: Unduh Rekap Agregat Bulanan (/coordinator/reports)
 * 100% Sesuai FITUR.md Bab 4.2.4 (FR-62) & Batasan Privasi Zero PII (FR-63 / NFR-05).
 */
export const CoordinatorReportsPage = ({
  wasteBanks,
  materialComposition,
  reportMonth,
  setReportMonth,
  reportYear,
  setReportYear,
  handleDownloadAggregate,
}) => {
  const totalMembers = wasteBanks.reduce((acc, w) => acc + w.activeMembers, 0);
  const totalWeight = wasteBanks.reduce((acc, w) => acc + w.totalWeightKg, 0);
  const totalTx = materialComposition.reduce((acc, m) => acc + m.transactions, 0);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      {/* Top Banner Ekspor Rekapitulasi Agregat Bulanan */}
      <section className="flw-hero-card">
        <div className="flw-hero-banner" style={{ minHeight: 92, padding: '14px 20px' }}>
          <div>
            <div className="flw-hero-hello">Laporan Kolektif Musyawarah Warga & Kelurahan • FR-62 & FR-63</div>
            <div className="flw-hero-name" style={{ fontSize: 21 }}>
              <span>Unduh Rekapitulasi Agregat Bulanan Wilayah RW 04 ({reportMonth} {reportYear})</span>
            </div>
            <div className="flw-hero-quote" style={{ fontStyle: 'normal' }}>
              Berkas laporan resmi tingkat wilayah yang memuat agregasi per pos dan per kategori material tanpa menyertakan data pribadi warga (Zero PII - NFR-05).
            </div>
          </div>

          <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
            <select
              value={reportMonth}
              onChange={(e) => setReportMonth(e.target.value)}
              style={{
                padding: '8px 12px',
                borderRadius: 10,
                border: '1px solid #cce8d6',
                backgroundColor: '#ffffff',
                fontSize: 12,
                fontWeight: 700,
              }}
            >
              <option value="November">November</option>
              <option value="Oktober">Oktober</option>
              <option value="September">September</option>
              <option value="Agustus">Agustus</option>
            </select>
            <select
              value={reportYear}
              onChange={(e) => setReportYear(e.target.value)}
              style={{
                padding: '8px 12px',
                borderRadius: 10,
                border: '1px solid #cce8d6',
                backgroundColor: '#ffffff',
                fontSize: 12,
                fontWeight: 700,
              }}
            >
              <option value="2026">2026</option>
            </select>
          </div>
        </div>
      </section>

      {/* 2-Column Split: Pratinjau Isi Dokumen Rekap Agregat & Panel Unduh CSV/PDF */}
      <div className="flw-subpage-grid">
        {/* LEFT COLUMN: PRATINJAU TABEL AGREGAT POS & MATERIAL */}
        <section className="flw-card">
          <div className="flw-card-header">
            <h2 className="flw-card-title">
              1. Pratinjau Isi Rekapitulasi Agregat Wilayah RW 04 ({reportMonth} {reportYear})
            </h2>
            <span
              style={{
                fontSize: 10.5,
                fontWeight: 800,
                padding: '3px 9px',
                borderRadius: 9999,
                backgroundColor: '#e0f2fe',
                color: '#0369a1',
              }}
            >
              ✓ Lolos Filter Zero PII (FR-63)
            </span>
          </div>

          {/* Bagian A: Tabel Rekapitulasi per Pos Bank Sampah */}
          <div style={{ fontSize: 12, fontWeight: 800, color: '#18241c', marginBottom: 6 }}>
            A. Rekapitulasi Agregat per Unit Bank Sampah (FR-61 & FR-62)
          </div>
          <div style={{ overflowX: 'auto', marginBottom: 16 }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12, textAlign: 'left' }}>
              <thead>
                <tr style={{ backgroundColor: '#f3f7f4', borderBottom: '2px solid #e1ebe4' }}>
                  <th style={{ padding: '8px 10px' }}>Unit Bank Sampah</th>
                  <th style={{ padding: '8px 10px' }}>Cakupan</th>
                  <th style={{ padding: '8px 10px' }}>Status</th>
                  <th style={{ padding: '8px 10px', textAlign: 'right' }}>Anggota Aktif</th>
                  <th style={{ padding: '8px 10px', textAlign: 'right' }}>Tonase (kg)</th>
                </tr>
              </thead>
              <tbody>
                {wasteBanks.map((wb) => (
                  <tr key={wb.id} style={{ borderBottom: '1px solid #edf3ef' }}>
                    <td style={{ padding: '8px 10px', fontWeight: 700 }}>{wb.name}</td>
                    <td style={{ padding: '8px 10px' }}>{wb.coverage}</td>
                    <td style={{ padding: '8px 10px' }}>{wb.status}</td>
                    <td style={{ padding: '8px 10px', textAlign: 'right' }}>{wb.activeMembers} Warga</td>
                    <td style={{ padding: '8px 10px', textAlign: 'right', fontWeight: 800, color: '#1f7a4c' }}>
                      {wb.totalWeightKg} kg
                    </td>
                  </tr>
                ))}
                <tr style={{ backgroundColor: '#eef9f2', fontWeight: 800 }}>
                  <td style={{ padding: '8px 10px' }} colSpan={3}>
                    TOTAL AGREGAT WILAYAH RW 04
                  </td>
                  <td style={{ padding: '8px 10px', textAlign: 'right' }}>{totalMembers} Warga</td>
                  <td style={{ padding: '8px 10px', textAlign: 'right', color: '#194d2e' }}>
                    {totalWeight.toFixed(1)} kg
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Bagian B: Tabel Rekapitulasi per Kategori Material */}
          <div style={{ fontSize: 12, fontWeight: 800, color: '#18241c', marginBottom: 6 }}>
            B. Rekapitulasi Agregat per Kategori Material Sampah
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12, textAlign: 'left' }}>
              <thead>
                <tr style={{ backgroundColor: '#f3f7f4', borderBottom: '2px solid #e1ebe4' }}>
                  <th style={{ padding: '8px 10px' }}>Kategori Material</th>
                  <th style={{ padding: '8px 10px', textAlign: 'right' }}>Transaksi Agregat</th>
                  <th style={{ padding: '8px 10px', textAlign: 'right' }}>Berat (kg)</th>
                  <th style={{ padding: '8px 10px', textAlign: 'right' }}>Proporsi</th>
                </tr>
              </thead>
              <tbody>
                {materialComposition.map((mc) => (
                  <tr key={mc.category} style={{ borderBottom: '1px solid #edf3ef' }}>
                    <td style={{ padding: '8px 10px', fontWeight: 700 }}>{mc.category}</td>
                    <td style={{ padding: '8px 10px', textAlign: 'right' }}>{mc.transactions} Setoran</td>
                    <td style={{ padding: '8px 10px', textAlign: 'right', fontWeight: 800, color: '#1f7a4c' }}>
                      {mc.weightKg} kg
                    </td>
                    <td style={{ padding: '8px 10px', textAlign: 'right', fontWeight: 600 }}>{mc.pct}%</td>
                  </tr>
                ))}
                <tr style={{ backgroundColor: '#eef9f2', fontWeight: 800 }}>
                  <td style={{ padding: '8px 10px' }}>TOTAL KOMPOSISI MATERIAL</td>
                  <td style={{ padding: '8px 10px', textAlign: 'right' }}>{totalTx} Setoran</td>
                  <td style={{ padding: '8px 10px', textAlign: 'right', color: '#194d2e' }}>
                    {totalWeight.toFixed(1)} kg
                  </td>
                  <td style={{ padding: '8px 10px', textAlign: 'right' }}>100%</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* RIGHT COLUMN: PANEL EKSPOR BERKAS & CHECKLIST ZERO PII */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <section className="flw-card">
            <div className="flw-card-header">
              <h2 className="flw-card-title">2. Ekspor Berkas Rekapitulasi Kolektif (FR-62)</h2>
            </div>

            <div style={{ display: 'grid', gap: 8, fontSize: 12, marginBottom: 14 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 10px', borderRadius: 9, backgroundColor: '#f7faf8' }}>
                <span style={{ color: '#5c6b61' }}>Cakupan Wilayah:</span>
                <strong>RW 04 (4 Unit Bank Sampah)</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 10px', borderRadius: 9, backgroundColor: '#f7faf8' }}>
                <span style={{ color: '#5c6b61' }}>Periode Laporan:</span>
                <strong>{reportMonth} {reportYear}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 10px', borderRadius: 9, backgroundColor: '#f7faf8' }}>
                <span style={{ color: '#5c6b61' }}>Pejabat Pengunduh:</span>
                <strong>Pak Hadi (Koordinator RW 04)</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 10px', borderRadius: 9, backgroundColor: '#eef9f2' }}>
                <span style={{ color: '#194d2e' }}>Standar Privasi Berkas:</span>
                <strong style={{ color: '#1f7a4c' }}>Zero PII (FR-63 & NFR-05)</strong>
              </div>
            </div>

            <div style={{ display: 'grid', gap: 10 }}>
              <button
                type="button"
                className="flw-promo-btn"
                onClick={() => handleDownloadAggregate('CSV')}
                style={{ justifyContent: 'center', padding: '11px 18px', fontSize: 13 }}
              >
                Unduh Rekap Agregat Bulanan (Format CSV) →
              </button>
              <button
                type="button"
                onClick={() => handleDownloadAggregate('PDF')}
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
                Unduh Rekap Agregat Bulanan (Format PDF) →
              </button>
            </div>
          </section>

          <section className="flw-card">
            <div className="flw-card-header" style={{ marginBottom: 6 }}>
              <h2 className="flw-card-title">Verifikasi Kepatuhan Privasi Laporan (FR-63 & NFR-05)</h2>
            </div>
            <div style={{ display: 'grid', gap: 7, fontSize: 11.5, color: '#2b3a30' }}>
              <div style={{ padding: '7px 10px', borderRadius: 9, backgroundColor: '#eef9f2', color: '#194d2e' }}>
                ✓ <strong>Bebas Nama & NIK Warga:</strong> Tidak ada kolom identitas pribadi anggota di dalam CSV/PDF.
              </div>
              <div style={{ padding: '7px 10px', borderRadius: 9, backgroundColor: '#eef9f2', color: '#194d2e' }}>
                ✓ <strong>Bebas Saldo Perorangan:</strong> Hanya menampilkan total berat kolektif per pos bank sampah.
              </div>
              <div style={{ padding: '7px 10px', borderRadius: 9, backgroundColor: '#eef9f2', color: '#194d2e' }}>
                ✓ <strong>Bebas Tautan Foto Individu:</strong> Tidak memuat foto sampah atau lokasi rumah warga.
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default CoordinatorReportsPage;
