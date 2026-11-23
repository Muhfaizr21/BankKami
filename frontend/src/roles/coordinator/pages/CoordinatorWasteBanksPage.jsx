import React, { useState } from 'react';

/**
 * CoordinatorWasteBanksPage - Halaman 2: Daftar & Status Bank Sampah (/coordinator/waste-banks)
 * 100% Sesuai FITUR.md Bab 4.2.2 (FR-61) & Batasan Privasi Zero PII (FR-63 / NFR-05).
 */
export const CoordinatorWasteBanksPage = ({
  wasteBanks,
  searchQuery,
  setActiveTab,
}) => {
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [selectedBankId, setSelectedBankId] = useState(wasteBanks[0]?.id || 'BS-RW04-01');

  const filteredBanks = wasteBanks.filter((wb) => {
    const matchSearch =
      wb.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      wb.coverage.toLowerCase().includes(searchQuery.toLowerCase()) ||
      wb.id.toLowerCase().includes(searchQuery.toLowerCase());
    if (!matchSearch) return false;
    if (statusFilter === 'ALL') return true;
    return wb.status.toUpperCase() === statusFilter;
  });

  const activeBank =
    wasteBanks.find((wb) => wb.id === selectedBankId) || filteredBanks[0] || wasteBanks[0];

  const totalMembers = wasteBanks.reduce((acc, w) => acc + w.activeMembers, 0);
  const totalWeight = wasteBanks.reduce((acc, w) => acc + w.totalWeightKg, 0);
  const activeCount = wasteBanks.filter((w) => w.status === 'Aktif').length;
  const inactiveCount = wasteBanks.filter((w) => w.status !== 'Aktif').length;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      {/* 4 Kartu Ringkasan Unit Bank Sampah Wilayah (FR-61) */}
      <div className="flw-stat-row" style={{ padding: 0, backgroundColor: 'transparent' }}>
        <div
          className="flw-stat-pill is-green"
          onClick={() => setStatusFilter('ALL')}
          style={{
            cursor: 'pointer',
            backgroundColor: '#ffffff',
            borderColor: statusFilter === 'ALL' ? '#237443' : '#e6eee8',
          }}
        >
          <div className="flw-stat-icon" style={{ backgroundColor: '#2ea866' }}>
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
            </svg>
          </div>
          <div>
            <div className="flw-stat-label">Total Unit Wilayah</div>
            <div className="flw-stat-val">{wasteBanks.length} Pos RW 04</div>
            <div className="flw-stat-sub" style={{ color: '#21834b' }}>
              Cakupan RT 01 s/d RT 05 (FR-61)
            </div>
          </div>
        </div>

        <div
          className="flw-stat-pill is-emerald"
          onClick={() => setStatusFilter('AKTIF')}
          style={{
            cursor: 'pointer',
            backgroundColor: '#ffffff',
            borderColor: statusFilter === 'AKTIF' ? '#2e9e6b' : '#e6eee8',
          }}
        >
          <div className="flw-stat-icon" style={{ backgroundColor: '#2e9e6b' }}>
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
          <div>
            <div className="flw-stat-label">Unit Pos Aktif</div>
            <div className="flw-stat-val">{activeCount} Pos Aktif</div>
            <div className="flw-stat-sub" style={{ color: '#1f7a4c' }}>
              Sesi Timbang Rutin Berjalan
            </div>
          </div>
        </div>

        <div
          className="flw-stat-pill is-pink"
          onClick={() => setStatusFilter('NONAKTIF')}
          style={{
            cursor: 'pointer',
            backgroundColor: '#ffffff',
            borderColor: statusFilter === 'NONAKTIF' ? '#f06a99' : '#e6eee8',
          }}
        >
          <div className="flw-stat-icon" style={{ backgroundColor: '#f06a99' }}>
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" x2="12" y1="8" y2="12" />
              <line x1="12" x2="12.01" y1="16" y2="16" />
            </svg>
          </div>
          <div>
            <div className="flw-stat-label">Unit Pos Nonaktif</div>
            <div className="flw-stat-val">{inactiveCount} Pos Nonaktif</div>
            <div className="flw-stat-sub" style={{ color: '#d9487b' }}>
              Dalam Koordinasi Jadwal Baru
            </div>
          </div>
        </div>

        <div className="flw-stat-pill is-purple" style={{ backgroundColor: '#ffffff', borderColor: '#e4dffc' }}>
          <div className="flw-stat-icon" style={{ backgroundColor: '#7c5dfa' }}>
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
            </svg>
          </div>
          <div>
            <div className="flw-stat-label">Agregat Partisipasi</div>
            <div className="flw-stat-val">{totalMembers} Warga</div>
            <div className="flw-stat-sub" style={{ color: '#6d4ce6' }}>
              Total Tonase: {totalWeight.toFixed(1)} kg
            </div>
          </div>
        </div>
      </div>

      {/* Filter Bar & Banner Zero PII (FR-63) */}
      <section className="flw-card" style={{ padding: '12px 16px' }}>
        <div className="flw-filter-bar">
          <div className="flw-filter-pills">
            {[
              { id: 'ALL', label: `Semua Unit Pos (${wasteBanks.length})` },
              { id: 'AKTIF', label: `Beroperasi Aktif (${activeCount})` },
              { id: 'NONAKTIF', label: `Nonaktif / Transisi (${inactiveCount})` },
            ].map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setStatusFilter(f.id)}
                className={`flw-filter-pill ${statusFilter === f.id ? 'is-active' : ''}`}
              >
                {f.label}
              </button>
            ))}
          </div>
          <div style={{ fontSize: 11.5, color: '#0c4a6e', fontWeight: 700 }}>
            🔒 Kepatuhan Privasi FR-63: Hanya menampilkan agregat jumlah anggota & tonase per pos (Tanpa Nama/Saldo Individu).
          </div>
        </div>
      </section>

      {/* 2-Column Split: Daftar Tabel/Kartu Pos Wilayah & Panel Rincian Agregat Pos */}
      <div className="flw-ledger-grid">
        {/* LEFT COLUMN: TABEL & KARTU MONITORING POS */}
        <section className="flw-card">
          <div className="flw-card-header">
            <div>
              <h2 className="flw-card-title">Daftar Unit Bank Sampah di Bawah Koordinasi Wilayah RW 04 (FR-61)</h2>
              <div style={{ fontSize: 11.5, color: '#68776d', marginTop: 2 }}>
                Klik salah satu unit pos untuk melihat rincian jadwal sesi, komposisi material agregat, dan kontribusi tonase pos.
              </div>
            </div>
            <button type="button" className="flw-view-all" onClick={() => setActiveTab('reports')}>
              Unduh Rekap Pos →
            </button>
          </div>

          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12.5, textAlign: 'left' }}>
              <thead>
                <tr style={{ backgroundColor: '#f3f7f4', borderBottom: '2px solid #e1ebe4' }}>
                  <th style={{ padding: 10 }}>Kode & Nama Unit Pos</th>
                  <th style={{ padding: 10 }}>Cakupan RT</th>
                  <th style={{ padding: 10 }}>Jadwal Sesi Penimbangan</th>
                  <th style={{ padding: 10 }}>Status</th>
                  <th style={{ padding: 10, textAlign: 'right' }}>Anggota Aktif</th>
                  <th style={{ padding: 10, textAlign: 'right' }}>Total Tonase</th>
                </tr>
              </thead>
              <tbody>
                {filteredBanks.map((wb) => {
                  const isSel = wb.id === activeBank?.id;
                  const sharePct = ((wb.totalWeightKg / totalWeight) * 100).toFixed(1);
                  return (
                    <tr
                      key={wb.id}
                      onClick={() => setSelectedBankId(wb.id)}
                      style={{
                        borderBottom: '1px solid #edf3ef',
                        backgroundColor: isSel ? '#eef9f2' : 'transparent',
                        cursor: 'pointer',
                      }}
                    >
                      <td style={{ padding: 10 }}>
                        <strong style={{ color: '#16221a' }}>{wb.name}</strong>
                        <div style={{ fontSize: 10.5, color: '#68776d' }}>ID Unit: {wb.id}</div>
                      </td>
                      <td style={{ padding: 10, fontWeight: 600 }}>{wb.coverage}</td>
                      <td style={{ padding: 10, color: '#4a5950', fontSize: 12 }}>{wb.schedule}</td>
                      <td style={{ padding: 10 }}>
                        <span
                          style={{
                            fontSize: 10.5,
                            fontWeight: 700,
                            padding: '3px 9px',
                            borderRadius: 9999,
                            backgroundColor: wb.status === 'Aktif' ? '#dcfce7' : '#fee2e2',
                            color: wb.status === 'Aktif' ? '#15803d' : '#dc2626',
                          }}
                        >
                          {wb.status}
                        </span>
                      </td>
                      <td style={{ padding: 10, textAlign: 'right', fontWeight: 700 }}>
                        {wb.activeMembers} Warga
                      </td>
                      <td style={{ padding: 10, textAlign: 'right' }}>
                        <strong style={{ color: '#1f7a4c', fontSize: 13 }}>{wb.totalWeightKg} kg</strong>
                        <div style={{ fontSize: 10, color: '#68776d' }}>{sharePct}% wilayah</div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Bar Perbandingan Kontribusi Antar Pos */}
          <div style={{ marginTop: 14, paddingTop: 12, borderTop: '1px solid #e6eee8' }}>
            <div style={{ fontSize: 12, fontWeight: 800, color: '#18241c', marginBottom: 8 }}>
              Proporsi Kontribusi Tonase per Pos terhadap Total Wilayah ({totalWeight.toFixed(1)} kg)
            </div>
            <div style={{ display: 'grid', gap: 8 }}>
              {wasteBanks.map((wb) => {
                const pct = Math.round((wb.totalWeightKg / totalWeight) * 100);
                return (
                  <div key={wb.id}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5, marginBottom: 3 }}>
                      <span style={{ fontWeight: 600 }}>
                        {wb.name} ({wb.coverage})
                      </span>
                      <strong>
                        {wb.totalWeightKg} kg ({pct}%)
                      </strong>
                    </div>
                    <div style={{ width: '100%', height: 7, backgroundColor: '#e7efe9', borderRadius: 9999, overflow: 'hidden' }}>
                      <div
                        style={{
                          width: `${pct}%`,
                          height: '100%',
                          backgroundColor: wb.status === 'Aktif' ? '#249758' : '#94a3b8',
                          borderRadius: 9999,
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* RIGHT COLUMN: PANEL INSPEKSI AGREGAT POS TERPILIH (ZERO PII) */}
        {activeBank && (
          <section className="flw-card">
            <div className="flw-card-header">
              <div>
                <h2 className="flw-card-title">Profil Agregat Pos: {activeBank.id}</h2>
                <div style={{ fontSize: 11, color: '#68776d', marginTop: 2 }}>
                  Mode Monitoring Hanya-Baca (FR-61 & FR-63)
                </div>
              </div>
              <span
                style={{
                  fontSize: 10.5,
                  fontWeight: 700,
                  padding: '3px 9px',
                  borderRadius: 9999,
                  backgroundColor: activeBank.status === 'Aktif' ? '#dcfce7' : '#fee2e2',
                  color: activeBank.status === 'Aktif' ? '#15803d' : '#dc2626',
                }}
              >
                {activeBank.status}
              </span>
            </div>

            <div
              style={{
                background: 'linear-gradient(135deg, #102a20 0%, #194432 100%)',
                borderRadius: 15,
                padding: 16,
                color: '#ffffff',
                marginBottom: 12,
              }}
            >
              <div style={{ fontSize: 11, color: '#9ee6b8', fontWeight: 700, marginBottom: 4 }}>
                Unit Bank Sampah Wilayah RW 04
              </div>
              <div style={{ fontSize: 17, fontWeight: 800, marginBottom: 6 }}>{activeBank.name}</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, fontSize: 12, color: '#d2e8dc' }}>
                <div>
                  Anggota Aktif:
                  <div style={{ fontSize: 16, fontWeight: 800, color: '#ffffff' }}>{activeBank.activeMembers} Warga</div>
                </div>
                <div>
                  Akumulasi Tonase:
                  <div style={{ fontSize: 16, fontWeight: 800, color: '#7ef2a9' }}>{activeBank.totalWeightKg} kg</div>
                </div>
              </div>
            </div>

            <div style={{ display: 'grid', gap: 8, fontSize: 12, marginBottom: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 10px', borderRadius: 9, backgroundColor: '#f7faf8' }}>
                <span style={{ color: '#5c6b61' }}>Cakupan Rukun Tetangga:</span>
                <strong>{activeBank.coverage}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 10px', borderRadius: 9, backgroundColor: '#f7faf8' }}>
                <span style={{ color: '#5c6b61' }}>Jadwal Penimbangan:</span>
                <strong>{activeBank.schedule}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 10px', borderRadius: 9, backgroundColor: '#f7faf8' }}>
                <span style={{ color: '#5c6b61' }}>Rata-rata per Anggota Aktif:</span>
                <strong>{(activeBank.totalWeightKg / activeBank.activeMembers).toFixed(1)} kg / warga</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 10px', borderRadius: 9, backgroundColor: '#eef9f2' }}>
                <span style={{ color: '#194d2e' }}>Kontribusi ke RW 04:</span>
                <strong style={{ color: '#1f7a4c' }}>
                  {((activeBank.totalWeightKg / totalWeight) * 100).toFixed(1)}% dari Total Wilayah
                </strong>
              </div>
            </div>

            <div
              style={{
                backgroundColor: '#f0f9ff',
                border: '1px solid #bae6fd',
                borderRadius: 12,
                padding: 12,
                fontSize: 11.5,
                color: '#0c4a6e',
                lineHeight: 1.5,
              }}
            >
              <div style={{ fontWeight: 800, marginBottom: 3 }}>
                🔒 Batasan Privasi Koordinator (FR-63 & NFR-05):
              </div>
              <div>
                Daftar nama anggota perorangan, rincian mutasi saldo individu, dan foto sampah rumah tangga pada{' '}
                <strong>{activeBank.name}</strong> disembunyikan secara sistemik untuk melindungi privasi warga.
              </div>
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default CoordinatorWasteBanksPage;
