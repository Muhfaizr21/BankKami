import React from 'react';

/**
 * MemberLedgerPage - Halaman 4: Saldo & Riwayat Mutasi (/member/ledger)
 * 100% Sesuai FITUR.md Bab 2.2.4 (FR-15, FR-40)
 */
export const MemberLedgerPage = ({
  balance,
  ledger,
  filteredLedger,
  ledgerFilter,
  setLedgerFilter,
  setSelectedLedgerId,
  activeLedgerDetail,
}) => {
  const confirmedDepositsCount = ledger.filter((l) => l.isPositive).length;
  const confirmedTotalKg = ledger
    .filter((l) => l.isPositive)
    .reduce((sum, l) => sum + (parseFloat(l.deltaKg?.replace(/[^\d.-]/g, '')) || 0), 0);

  const correctionsCount = ledger.filter((l) => !l.isPositive).length;
  const correctionsTotalKg = ledger
    .filter((l) => !l.isPositive)
    .reduce((sum, l) => sum + (parseFloat(l.deltaKg?.replace(/[^\d.-]/g, '')) || 0), 0);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      {/* 4 Kartu Ringkasan Buku Tabungan */}
      <div className="flw-stat-row" style={{ padding: 0, backgroundColor: 'transparent' }}>
        <div className="flw-stat-pill is-green" style={{ backgroundColor: '#ffffff', borderColor: '#d8f0e1' }}>
          <div className="flw-stat-icon" style={{ backgroundColor: '#2ea866' }}>
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
              <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
            </svg>
          </div>
          <div>
            <div className="flw-stat-label">Saldo Resmi Saat Ini</div>
            <div className="flw-stat-val">{balance.toFixed(1)} kg</div>
            <div className="flw-stat-sub" style={{ color: '#21834b' }}>
              Akumulasi Murni mutasi_saldo
            </div>
          </div>
        </div>

        <div className="flw-stat-pill is-emerald" style={{ backgroundColor: '#ffffff', borderColor: '#d6ede2' }}>
          <div className="flw-stat-icon" style={{ backgroundColor: '#2e9e6b' }}>
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
          <div>
            <div className="flw-stat-label">Total Setoran Masuk</div>
            <div className="flw-stat-val">+{confirmedTotalKg.toFixed(1)} kg</div>
            <div className="flw-stat-sub" style={{ color: '#1f7a4c' }}>
              {confirmedDepositsCount} Setoran Terverifikasi Fisik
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
            <div className="flw-stat-label">Koreksi Dua Orang</div>
            <div className="flw-stat-val">
              {correctionsTotalKg !== 0 ? `-${Math.abs(correctionsTotalKg).toFixed(1)} kg` : '0.0 kg'}
            </div>
            <div className="flw-stat-sub" style={{ color: '#6d4ce6' }}>
              {correctionsCount} Penyesuaian Maker-Checker
            </div>
          </div>
        </div>

        <div className="flw-stat-pill is-pink" style={{ backgroundColor: '#ffffff', borderColor: '#fadce4' }}>
          <div className="flw-stat-icon" style={{ backgroundColor: '#f06a99' }}>
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
          </div>
          <div>
            <div className="flw-stat-label">Integritas Buku Besar</div>
            <div className="flw-stat-val">Append-Only</div>
            <div className="flw-stat-sub" style={{ color: '#d9487b' }}>
              Tanpa Edit / Hapus (FR-40)
            </div>
          </div>
        </div>
      </div>

      {/* Filter Bar Jenis Transaksi */}
      <section className="flw-card" style={{ padding: '12px 16px' }}>
        <div className="flw-filter-bar">
          <div className="flw-filter-pills">
            {[
              { id: 'ALL', label: `Semua Mutasi (${ledger.length})` },
              { id: 'CONFIRMED', label: 'Setoran Terkonfirmasi' },
              { id: 'CORRECTED', label: 'Setoran Dikoreksi' },
              { id: 'DUAL', label: 'Koreksi Saldo Dua Orang' },
            ].map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setLedgerFilter(f.id)}
                className={`flw-filter-pill ${ledgerFilter === f.id ? 'is-active' : ''}`}
              >
                {f.label}
              </button>
            ))}
          </div>
          <div style={{ fontSize: 11.5, color: '#5c6b61', fontWeight: 600 }}>
            Klik baris mutasi untuk melihat bukti verifikasi pengurus & catatan audit
          </div>
        </div>
      </section>

      {/* 2-Column Split: Tabel Buku Tabungan & Panel Detail Baris Mutasi */}
      <div className="flw-ledger-grid">
        <section className="flw-card">
          <div className="flw-card-header">
            <h2 className="flw-card-title">Daftar Mutasi Saldo Append-Only (Tabel mutasi_saldo - FR-15 & FR-40)</h2>
          </div>

          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12.5, textAlign: 'left' }}>
              <thead>
                <tr style={{ backgroundColor: '#f3f7f4', borderBottom: '2px solid #e1ebe4' }}>
                  <th style={{ padding: 10 }}>ID & Waktu</th>
                  <th style={{ padding: 10 }}>Referensi</th>
                  <th style={{ padding: 10 }}>Jenis Transaksi</th>
                  <th style={{ padding: 10, textAlign: 'right' }}>Perubahan</th>
                  <th style={{ padding: 10, textAlign: 'right' }}>Saldo</th>
                  <th style={{ padding: 10 }}>Verifikator</th>
                </tr>
              </thead>
              <tbody>
                {filteredLedger.length === 0 ? (
                  <tr>
                    <td colSpan={6} style={{ padding: '36px 12px', textAlign: 'center', color: '#78877d' }}>
                      Belum ada catatan mutasi di buku tabungan digital Anda.
                    </td>
                  </tr>
                ) : (
                  filteredLedger.map((row) => {
                    const isSel = row.id === activeLedgerDetail?.id;
                    return (
                      <tr
                        key={row.id}
                        onClick={() => setSelectedLedgerId(row.id)}
                        style={{
                          borderBottom: '1px solid #edf3ef',
                          backgroundColor: isSel ? '#eef9f2' : 'transparent',
                          cursor: 'pointer',
                        }}
                      >
                        <td style={{ padding: 10 }}>
                          <strong>{row.id}</strong>
                          <div style={{ fontSize: 10.5, color: '#78877d' }}>{row.date}</div>
                        </td>
                        <td style={{ padding: 10, fontWeight: 700 }}>{row.refCode}</td>
                        <td style={{ padding: 10 }}>
                          <span
                            style={{
                              fontSize: 10.5,
                              fontWeight: 700,
                              padding: '2px 8px',
                              borderRadius: 6,
                              backgroundColor: row.isPositive ? '#e8f5ec' : '#fef3c7',
                              color: row.isPositive ? '#1f6e3d' : '#b45309',
                            }}
                          >
                            {row.type}
                          </span>
                        </td>
                        <td
                          style={{
                            padding: 10,
                            textAlign: 'right',
                            fontWeight: 800,
                            color: row.isPositive ? '#1f7a4c' : '#dc2626',
                          }}
                        >
                          {row.deltaKg}
                        </td>
                        <td style={{ padding: 10, textAlign: 'right', fontWeight: 700 }}>{row.runningBalanceKg}</td>
                        <td style={{ padding: 10, fontSize: 11.5 }}>{row.verifier}</td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* Panel Rincian Baris Mutasi */}
        {activeLedgerDetail ? (
          <section className="flw-card">
            <div className="flw-card-header">
              <h2 className="flw-card-title">Detail Baris Mutasi: {activeLedgerDetail.id}</h2>
              <span
                style={{
                  fontSize: 11,
                  fontWeight: 800,
                  color: activeLedgerDetail.isPositive ? '#1f7a4c' : '#dc2626',
                }}
              >
                {activeLedgerDetail.deltaKg}
              </span>
            </div>

            <div style={{ display: 'grid', gap: 8, fontSize: 12, marginBottom: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 10px', borderRadius: 9, backgroundColor: '#f7faf8' }}>
                <span style={{ color: '#5c6b61' }}>Kode Referensi:</span>
                <strong>{activeLedgerDetail.refCode}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 10px', borderRadius: 9, backgroundColor: '#f7faf8' }}>
                <span style={{ color: '#5c6b61' }}>Jenis Transaksi:</span>
                <strong>{activeLedgerDetail.type}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 10px', borderRadius: 9, backgroundColor: '#f7faf8' }}>
                <span style={{ color: '#5c6b61' }}>Tanggal & Waktu:</span>
                <strong>{activeLedgerDetail.date}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 10px', borderRadius: 9, backgroundColor: '#f7faf8' }}>
                <span style={{ color: '#5c6b61' }}>Pengurus Verifikator:</span>
                <strong>{activeLedgerDetail.verifier}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 10px', borderRadius: 9, backgroundColor: '#eef9f2' }}>
                <span style={{ color: '#194d2e' }}>Saldo Setelah Mutasi:</span>
                <strong style={{ color: '#1f7a4c' }}>{activeLedgerDetail.runningBalanceKg}</strong>
              </div>
            </div>

            <div
              style={{
                backgroundColor: '#f7faf8',
                border: '1px solid #e3ece6',
                borderRadius: 12,
                padding: 12,
                fontSize: 11.5,
                color: '#2c3d32',
                lineHeight: 1.5,
              }}
            >
              <div style={{ fontWeight: 800, marginBottom: 4 }}>Catatan Audit Resmi:</div>
              <div>{activeLedgerDetail.auditNote}</div>
              <div style={{ fontSize: 10.5, color: '#78877d', marginTop: 6 }}>
                Audit Hash: <code>{activeLedgerDetail.auditHash}</code>
              </div>
            </div>
          </section>
        ) : (
          <section
            className="flw-card"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              minHeight: 280,
              color: '#6b7a70',
              textAlign: 'center',
              padding: 24,
            }}
          >
            <div>
              <div style={{ fontSize: 14, fontWeight: 700, color: '#18241c', marginBottom: 6 }}>
                Rincian Mutasi Saldo
              </div>
              <div style={{ fontSize: 12 }}>
                Belum ada transaksi mutasi yang dipilih. Catatan timbangan dan audit trail akan muncul di sini saat Anda memilih baris mutasi.
              </div>
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default MemberLedgerPage;
