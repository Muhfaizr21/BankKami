import React from 'react';

/**
 * StaffHistoryPage - Halaman 4: Riwayat Setoran Pos (/staff/deposits/history)
 * 100% Sesuai FITUR.md Bab 3.2.4
 */
export const StaffHistoryPage = ({
  historyList,
  filteredHistory,
  historyStatusFilter,
  setHistoryStatusFilter,
  historyCategoryFilter,
  setHistoryCategoryFilter,
  setSelectedHistoryId,
  activeHistoryDetail,
  handleDownloadReport,
}) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      {/* 4 Kartu Ringkasan Riwayat Pos */}
      <div className="flw-stat-row" style={{ padding: 0, backgroundColor: 'transparent' }}>
        <div className="flw-stat-pill is-green" style={{ backgroundColor: '#ffffff', borderColor: '#d8f0e1' }}>
          <div className="flw-stat-icon" style={{ backgroundColor: '#2ea866' }}>
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
          <div>
            <div className="flw-stat-label">Total Selesai Diproses</div>
            <div className="flw-stat-val">{historyList.length} Transaksi</div>
            <div className="flw-stat-sub" style={{ color: '#21834b' }}>
              Tercatat di Buku Pos
            </div>
          </div>
        </div>

        <div className="flw-stat-pill is-emerald" style={{ backgroundColor: '#ffffff', borderColor: '#d6ede2' }}>
          <div className="flw-stat-icon" style={{ backgroundColor: '#2e9e6b' }}>
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <rect width="18" height="18" x="3" y="3" rx="4" />
              <path d="m9 12 2 2 4-4" />
            </svg>
          </div>
          <div>
            <div className="flw-stat-label">Dikonfirmasi & Manual</div>
            <div className="flw-stat-val">
              {historyList.filter((h) => h.status.includes('Dikonfirmasi')).length} Setoran
            </div>
            <div className="flw-stat-sub" style={{ color: '#1f7a4c' }}>
              Sesuai Timbangan Fisik
            </div>
          </div>
        </div>

        <div className="flw-stat-pill is-purple" style={{ backgroundColor: '#ffffff', borderColor: '#e4dffc' }}>
          <div className="flw-stat-icon" style={{ backgroundColor: '#7c5dfa' }}>
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M12 20h9" />
              <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
            </svg>
          </div>
          <div>
            <div className="flw-stat-label">Dikoreksi Pengurus</div>
            <div className="flw-stat-val">
              {historyList.filter((h) => h.status === 'Dikoreksi').length} Setoran
            </div>
            <div className="flw-stat-sub" style={{ color: '#6d4ce6' }}>
              Disertai Alasan FR-32
            </div>
          </div>
        </div>

        <div className="flw-stat-pill is-pink" style={{ backgroundColor: '#ffffff', borderColor: '#fadce4' }}>
          <div className="flw-stat-icon" style={{ backgroundColor: '#f06a99' }}>
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <circle cx="12" cy="12" r="10" />
              <line x1="15" x2="9" y1="9" y2="15" />
              <line x1="9" x2="15" y1="9" y2="15" />
            </svg>
          </div>
          <div>
            <div className="flw-stat-label">Ditolak & Duplikat</div>
            <div className="flw-stat-val">
              {historyList.filter((h) => h.status === 'Ditolak' || h.status === 'Duplikat').length} Setoran
            </div>
            <div className="flw-stat-sub" style={{ color: '#d9487b' }}>
              0 kg (Saldo Tidak Bertambah)
            </div>
          </div>
        </div>
      </div>

      {/* Filter Bar Status & Kategori Material (FITUR.md Bab 3.2.4) */}
      <section className="flw-card" style={{ padding: '12px 16px' }}>
        <div className="flw-filter-bar">
          <div className="flw-filter-pills">
            {[
              { id: 'ALL', label: 'Semua Status' },
              { id: 'DIKONFIRMASI', label: 'Dikonfirmasi' },
              { id: 'DIKOREKSI', label: 'Dikoreksi' },
              { id: 'DITOLAK', label: 'Ditolak' },
              { id: 'DUPLIKAT', label: 'Duplikat' },
            ].map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setHistoryStatusFilter(f.id)}
                className={`flw-filter-pill ${historyStatusFilter === f.id ? 'is-active' : ''}`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <select
            value={historyCategoryFilter}
            onChange={(e) => setHistoryCategoryFilter(e.target.value)}
            style={{
              padding: '7px 12px',
              borderRadius: 9999,
              border: '1px solid #dce6df',
              backgroundColor: '#f7faf8',
              fontSize: 12,
              fontWeight: 600,
            }}
          >
            <option value="ALL">Semua Kategori Material</option>
            <option value="Plastik PET (Bening)">Plastik PET (Bening)</option>
            <option value="Kertas & Kardus">Kertas & Kardus</option>
            <option value="Kaleng Logam / Aluminium">Kaleng Logam / Aluminium</option>
            <option value="Kaca / Botol Beling">Kaca / Botol Beling</option>
          </select>
        </div>
      </section>

      <div className="flw-ledger-grid">
        <section className="flw-card">
          <div className="flw-card-header">
            <h2 className="flw-card-title">Daftar Riwayat Setoran Pos RW 04 Melati</h2>
            <button type="button" className="flw-promo-btn" onClick={() => handleDownloadReport('CSV')}>
              Unduh CSV Riwayat
            </button>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12.5, textAlign: 'left' }}>
              <thead>
                <tr style={{ backgroundColor: '#f3f7f4', borderBottom: '2px solid #e1ebe4' }}>
                  <th style={{ padding: 10 }}>ID & Tanggal</th>
                  <th style={{ padding: 10 }}>Anggota Warga</th>
                  <th style={{ padding: 10 }}>Kategori Material</th>
                  <th style={{ padding: 10, textAlign: 'right' }}>Berat Fisik</th>
                  <th style={{ padding: 10 }}>Status</th>
                  <th style={{ padding: 10 }}>Verifikator</th>
                </tr>
              </thead>
              <tbody>
                {filteredHistory.map((h) => {
                  const isSel = h.id === activeHistoryDetail?.id;
                  const badge =
                    h.status === 'Ditolak' || h.status === 'Duplikat'
                      ? { bg: '#fee2e2', color: '#dc2626' }
                      : h.status === 'Dikoreksi'
                      ? { bg: '#dbeafe', color: '#1d4ed8' }
                      : { bg: '#e8f5ec', color: '#1f6e3d' };

                  return (
                    <tr
                      key={h.id}
                      onClick={() => setSelectedHistoryId(h.id)}
                      style={{
                        borderBottom: '1px solid #edf3ef',
                        backgroundColor: isSel ? '#eef9f2' : 'transparent',
                        cursor: 'pointer',
                      }}
                    >
                      <td style={{ padding: 10 }}>
                        <strong>{h.id}</strong>
                        <div style={{ fontSize: 10.5, color: '#78877d' }}>{h.date}</div>
                      </td>
                      <td style={{ padding: 10, fontWeight: 600 }}>{h.member}</td>
                      <td style={{ padding: 10 }}>{h.category}</td>
                      <td style={{ padding: 10, textAlign: 'right', fontWeight: 800 }}>{h.weightKg} kg</td>
                      <td style={{ padding: 10 }}>
                        <span
                          style={{
                            fontSize: 10.5,
                            fontWeight: 700,
                            padding: '2px 8px',
                            borderRadius: 6,
                            backgroundColor: badge.bg,
                            color: badge.color,
                          }}
                        >
                          {h.status}
                        </span>
                      </td>
                      <td style={{ padding: 10, fontSize: 11.5 }}>{h.verifier}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {activeHistoryDetail && (
          <section className="flw-card">
            <div className="flw-card-header">
              <h2 className="flw-card-title">Detail Verifikasi: {activeHistoryDetail.id}</h2>
              <span style={{ fontSize: 12, fontWeight: 800, color: '#1f7a4c' }}>
                {activeHistoryDetail.weightKg} kg
              </span>
            </div>

            <div style={{ display: 'grid', gap: 8, fontSize: 12, marginBottom: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 10px', borderRadius: 9, backgroundColor: '#f7faf8' }}>
                <span style={{ color: '#5c6b61' }}>Anggota Penyetor:</span>
                <strong>{activeHistoryDetail.member}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 10px', borderRadius: 9, backgroundColor: '#f7faf8' }}>
                <span style={{ color: '#5c6b61' }}>Kategori Material:</span>
                <strong>{activeHistoryDetail.category}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 10px', borderRadius: 9, backgroundColor: '#f7faf8' }}>
                <span style={{ color: '#5c6b61' }}>Estimasi vs Fisik:</span>
                <strong>
                  {activeHistoryDetail.estimatedKg} kg → {activeHistoryDetail.weightKg} kg
                </strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 10px', borderRadius: 9, backgroundColor: '#f7faf8' }}>
                <span style={{ color: '#5c6b61' }}>Pengurus Verifikator:</span>
                <strong>{activeHistoryDetail.verifier}</strong>
              </div>
            </div>

            <div style={{ backgroundColor: '#f7faf8', border: '1px solid #e3ece6', borderRadius: 12, padding: 12, fontSize: 11.5, lineHeight: 1.5 }}>
              <div style={{ fontWeight: 800, marginBottom: 4 }}>Catatan & Alasan Keputusan:</div>
              <div>{activeHistoryDetail.note}</div>
              <div style={{ fontSize: 10.5, color: '#78877d', marginTop: 6 }}>
                Audit Hash: <code>{activeHistoryDetail.auditHash}</code>
              </div>
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default StaffHistoryPage;
