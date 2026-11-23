import React, { useState } from 'react';

/**
 * CoordinatorAnalyticsPage - Halaman 3: Tren & Komposisi Material (/coordinator/analytics)
 * 100% Sesuai FITUR.md Bab 4.2.3 & FR-60, FR-63
 */
export const CoordinatorAnalyticsPage = ({
  monthlyTrends,
  materialComposition,
  wasteBanks,
  setActiveTab,
}) => {
  const [selectedCategory, setSelectedCategory] = useState(materialComposition[0]?.category || '');

  const totalWeight = materialComposition.reduce((acc, m) => acc + m.weightKg, 0);
  const totalTx = materialComposition.reduce((acc, m) => acc + m.transactions, 0);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      {/* 4 Kartu Breakdown Kategori Material Dominan Wilayah RW 04 (FITUR.md Bab 4.2.3) */}
      <div className="flw-stat-row" style={{ padding: 0, backgroundColor: 'transparent' }}>
        {materialComposition.map((mc, idx) => {
          const pillClasses = ['is-green', 'is-emerald', 'is-purple', 'is-pink'];
          const isSelected = selectedCategory === mc.category;
          return (
            <div
              key={mc.category}
              onClick={() => setSelectedCategory(mc.category)}
              className={`flw-stat-pill ${pillClasses[idx % pillClasses.length]}`}
              style={{
                cursor: 'pointer',
                backgroundColor: '#ffffff',
                borderColor: isSelected ? mc.color : '#e6eee8',
              }}
            >
              <div className="flw-stat-icon" style={{ backgroundColor: mc.color }}>
                <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <line x1="18" x2="18" y1="20" y2="10" />
                  <line x1="12" x2="12" y1="20" y2="4" />
                  <line x1="6" x2="6" y1="20" y2="14" />
                </svg>
              </div>
              <div>
                <div className="flw-stat-label">{mc.category}</div>
                <div className="flw-stat-val">{mc.weightKg} kg</div>
                <div className="flw-stat-sub" style={{ color: mc.color }}>
                  {mc.pct}% Wilayah • {mc.transactions} Transaksi
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* 2-Column Split: Grafik Tren Pertumbuhan Bulanan & Rincian Proporsi Material */}
      <div className="flw-subpage-grid">
        {/* LEFT COLUMN: TREN PERTUMBUHAN TONASE & PARTISIPASI WARGA LIMA BULAN TERAKHIR */}
        <section className="flw-card">
          <div className="flw-card-header">
            <div>
              <h2 className="flw-card-title">Tren Bulanan Tonase Sampah Terpilah & Partisipasi Warga (FR-60)</h2>
              <div style={{ fontSize: 11.5, color: '#68776d', marginTop: 2 }}>
                Perkembangan kolektif wilayah RW 04 dari Juli hingga November 2026 (Data Agregat Tanpa PII).
              </div>
            </div>
            <span style={{ fontSize: 12, fontWeight: 800, color: '#1f7a4c' }}>Total: {totalWeight.toFixed(1)} kg</span>
          </div>

          {/* Bar Chart Visual 5 Bulan */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 10, alignItems: 'end', marginBottom: 16 }}>
            {monthlyTrends.map((m) => (
              <div
                key={m.month}
                style={{
                  backgroundColor: '#f7faf8',
                  border: '1px solid #e4ede7',
                  borderRadius: 13,
                  padding: 12,
                  textAlign: 'center',
                }}
              >
                <div style={{ fontSize: 11, fontWeight: 700, color: '#5c6b61', marginBottom: 8 }}>{m.month}</div>
                <div
                  style={{
                    height: 84,
                    display: 'flex',
                    alignItems: 'flex-end',
                    justifyContent: 'center',
                    marginBottom: 8,
                  }}
                >
                  <div
                    style={{
                      width: 36,
                      height: `${Math.round((m.weightKg / 430) * 100)}%`,
                      background: 'linear-gradient(180deg, #2ea866 0%, #1d5e36 100%)',
                      borderRadius: '8px 8px 4px 4px',
                    }}
                  />
                </div>
                <div style={{ fontSize: 14.5, fontWeight: 800, color: '#141e18' }}>{m.weightKg} kg</div>
                <div style={{ fontSize: 10.5, color: '#21834b', fontWeight: 700, marginTop: 2 }}>
                  {m.activeMembers} Warga Aktif
                </div>
                <div style={{ fontSize: 10, color: '#68776d' }}>{m.deposits} Setoran</div>
              </div>
            ))}
          </div>

          {/* Tabel Perbandingan Bulan ke Bulan */}
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12, textAlign: 'left' }}>
              <thead>
                <tr style={{ backgroundColor: '#f3f7f4', borderBottom: '2px solid #e1ebe4' }}>
                  <th style={{ padding: '9px 10px' }}>Periode Bulan</th>
                  <th style={{ padding: '9px 10px', textAlign: 'right' }}>Warga Aktif</th>
                  <th style={{ padding: '9px 10px', textAlign: 'right' }}>Transaksi</th>
                  <th style={{ padding: '9px 10px', textAlign: 'right' }}>Berat Terkelola</th>
                  <th style={{ padding: '9px 10px', textAlign: 'right' }}>Rata-rata / Warga</th>
                </tr>
              </thead>
              <tbody>
                {monthlyTrends.map((m) => (
                  <tr key={m.month} style={{ borderBottom: '1px solid #edf3ef' }}>
                    <td style={{ padding: '9px 10px', fontWeight: 700 }}>{m.month}</td>
                    <td style={{ padding: '9px 10px', textAlign: 'right' }}>{m.activeMembers} Warga</td>
                    <td style={{ padding: '9px 10px', textAlign: 'right' }}>{m.deposits} Setoran</td>
                    <td style={{ padding: '9px 10px', textAlign: 'right', fontWeight: 800, color: '#1f7a4c' }}>
                      {m.weightKg} kg
                    </td>
                    <td style={{ padding: '9px 10px', textAlign: 'right', fontWeight: 600 }}>
                      {(m.weightKg / m.activeMembers).toFixed(2)} kg
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* RIGHT COLUMN: BREAKDOWN KOMPOSISI MATERIAL & DISTRIBUSI PER POS */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <section className="flw-card">
            <div className="flw-card-header">
              <h2 className="flw-card-title">Breakdown Komposisi Material Wilayah RW 04</h2>
              <button type="button" className="flw-view-all" onClick={() => setActiveTab('reports')}>
                Ekspor CSV →
              </button>
            </div>

            <div style={{ display: 'grid', gap: 12 }}>
              {materialComposition.map((mc) => (
                <div
                  key={mc.category}
                  style={{
                    padding: 12,
                    borderRadius: 12,
                    backgroundColor: '#f7faf8',
                    border: '1px solid #e3ece6',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span
                        style={{
                          width: 11,
                          height: 11,
                          borderRadius: '50%',
                          backgroundColor: mc.color,
                          display: 'inline-block',
                        }}
                      />
                      <strong style={{ fontSize: 13, color: '#16221a' }}>{mc.category}</strong>
                    </div>
                    <span style={{ fontSize: 13.5, fontWeight: 800, color: '#1f7a4c' }}>
                      {mc.weightKg} kg ({mc.pct}%)
                    </span>
                  </div>

                  <div style={{ width: '100%', height: 7, backgroundColor: '#e5eee8', borderRadius: 9999, overflow: 'hidden', marginBottom: 6 }}>
                    <div style={{ width: `${mc.pct}%`, height: '100%', backgroundColor: mc.color, borderRadius: 9999 }} />
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: '#5c6b61' }}>
                    <span>Jumlah Setoran Agregat: <strong>{mc.transactions} transaksi</strong></span>
                    <span>Rata-rata per Transaksi: <strong>{(mc.weightKg / mc.transactions).toFixed(1)} kg</strong></span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="flw-card">
            <div className="flw-card-header" style={{ marginBottom: 6 }}>
              <h2 className="flw-card-title">Insight Dominasi Material Lingkungan RW 04</h2>
            </div>
            <div style={{ fontSize: 11.5, color: '#3b4a40', lineHeight: 1.55, display: 'grid', gap: 6 }}>
              <div>
                • <strong>Material Dominan:</strong> Plastik PET Bening (42%) dan Kardus/Kertas Lipat (32%) menyumbang{' '}
                <strong>74%</strong> dari total berat sampah terpilah di Wilayah RW 04 ({totalTx} total transaksi agregat).
              </div>
              <div>
                • <strong>Rekomendasi Koordinasi Wilayah:</strong> Penambahan karung penyimpanan PET dan palet kardus di{' '}
                <strong>{wasteBanks[0]?.name}</strong> sebelum jadwal penimbangan Sabtu pagi.
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default CoordinatorAnalyticsPage;
