import React from 'react';

/**
 * StaffBalanceCorrectionPage - Halaman 5: Pengajuan Koreksi Saldo (/staff/balance-corrections)
 * 100% Sesuai FITUR.md Bab 3.2.5 (FR-40, FR-41, FR-42)
 */
export const StaffBalanceCorrectionPage = ({
  corrMember,
  setCorrMember,
  corrRef,
  setCorrRef,
  corrSign,
  setCorrSign,
  corrVal,
  setCorrVal,
  corrReason,
  setCorrReason,
  correctionFilter,
  setCorrectionFilter,
  filteredCorrections,
  membersList,
  historyList,
  errorMsg,
  handleCorrectionSubmit,
}) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <section className="flw-hero-card">
        <div className="flw-hero-banner" style={{ minHeight: 90, padding: '14px 20px' }}>
          <div>
            <div className="flw-hero-hello">Pembukuan & Koreksi Salah Catat • FR-40, FR-41, FR-42</div>
            <div className="flw-hero-name" style={{ fontSize: 21 }}>
              <span>Pengajuan Koreksi Saldo Dua Orang (Pengurus sebagai Maker)</span>
            </div>
            <div className="flw-hero-quote" style={{ fontStyle: 'normal' }}>
              Karena buku besar bersifat append-only (FR-40), kesalahan ketik berat diperbaiki melalui pengajuan koreksi yang wajib disetujui Superadmin (FR-42).
            </div>
          </div>
          <span
            style={{
              backgroundColor: '#fef3c7',
              padding: '6px 12px',
              borderRadius: 9999,
              fontSize: 11,
              fontWeight: 800,
              color: '#92400e',
              border: '1px solid #fde68a',
            }}
          >
            🔒 Pengurus Tidak Dapat Menyetujui Sendiri (FR-42)
          </span>
        </div>
      </section>

      {errorMsg && (
        <div style={{ backgroundColor: '#fee2e2', border: '1px solid #fca5a5', color: '#991b1b', padding: '10px 14px', borderRadius: 12, fontSize: 12.5, fontWeight: 600 }}>
          {errorMsg}
        </div>
      )}

      <div className="flw-subpage-grid">
        {/* LEFT: FORMULIR PENGAJUAN KOREKSI SALDO (FR-41) */}
        <section className="flw-card">
          <div className="flw-card-header">
            <h2 className="flw-card-title">1. Formulir Pengajuan Koreksi Saldo Baru (FR-41)</h2>
          </div>

          <form onSubmit={handleCorrectionSubmit} style={{ display: 'grid', gap: 13 }}>
            <div className="flw-form-row-2">
              <div>
                <label style={{ display: 'block', fontSize: 12, fontWeight: 700, marginBottom: 4 }}>
                  Pilih Anggota Warga:
                </label>
                <select
                  value={corrMember}
                  onChange={(e) => setCorrMember(e.target.value)}
                  style={{ width: '100%', padding: '9px 11px', borderRadius: 10, border: '1px solid #d5e2d9', backgroundColor: '#f7faf8', fontSize: 12.5, fontWeight: 600 }}
                >
                  {membersList.map((m) => (
                    <option key={m.code} value={`${m.code} (${m.name})`}>
                      {m.code} - {m.name} (Saldo: {m.balanceKg} kg)
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: 12, fontWeight: 700, marginBottom: 4 }}>
                  Kode Setoran Terkait (Opsional):
                </label>
                <select
                  value={corrRef}
                  onChange={(e) => setCorrRef(e.target.value)}
                  style={{ width: '100%', padding: '9px 11px', borderRadius: 10, border: '1px solid #d5e2d9', backgroundColor: '#f7faf8', fontSize: 12.5 }}
                >
                  {historyList.map((h) => (
                    <option key={h.id} value={h.id}>
                      {h.id} - {h.category} ({h.weightKg} kg)
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flw-form-row-2">
              <div>
                <label style={{ display: 'block', fontSize: 12, fontWeight: 700, marginBottom: 4 }}>
                  Arah Penyesuaian Saldo:
                </label>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                  <button
                    type="button"
                    onClick={() => setCorrSign('+')}
                    style={{
                      padding: '9px',
                      borderRadius: 10,
                      border: corrSign === '+' ? '2px solid #237443' : '1px solid #d5e2d9',
                      backgroundColor: corrSign === '+' ? '#eef9f2' : '#ffffff',
                      color: '#194d2e',
                      fontWeight: 800,
                      fontSize: 12,
                      cursor: 'pointer',
                    }}
                  >
                    + Tambah Saldo
                  </button>
                  <button
                    type="button"
                    onClick={() => setCorrSign('-')}
                    style={{
                      padding: '9px',
                      borderRadius: 10,
                      border: corrSign === '-' ? '2px solid #dc2626' : '1px solid #d5e2d9',
                      backgroundColor: corrSign === '-' ? '#fef2f2' : '#ffffff',
                      color: '#991b1b',
                      fontWeight: 800,
                      fontSize: 12,
                      cursor: 'pointer',
                    }}
                  >
                    - Kurangi Saldo
                  </button>
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: 12, fontWeight: 700, marginBottom: 4 }}>
                  Nominal Berat Koreksi (kg):
                </label>
                <input
                  type="number"
                  step="0.1"
                  min="0.1"
                  value={corrVal}
                  onChange={(e) => setCorrVal(e.target.value)}
                  style={{ width: '100%', padding: '9px 12px', borderRadius: 10, border: '1.5px solid #237443', fontSize: 14, fontWeight: 800, boxSizing: 'border-box' }}
                />
              </div>
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                <label style={{ fontSize: 12, fontWeight: 700 }}>
                  Alasan Tertulis Wajib (FR-41):
                </label>
                <span style={{ fontSize: 10.5, fontWeight: 800, color: corrReason.trim().length >= 10 ? '#15803d' : '#b45309' }}>
                  {corrReason.trim().length} / 10 karakter
                </span>
              </div>
              <textarea
                rows={3}
                value={corrReason}
                onChange={(e) => setCorrReason(e.target.value)}
                placeholder="Jelaskan alasan salah catat berat setelah setoran terlanjur dikonfirmasi..."
                style={{ width: '100%', padding: 10, borderRadius: 10, border: '1px solid #d5e2d9', fontSize: 12, boxSizing: 'border-box' }}
              />
            </div>

            <button type="submit" className="flw-promo-btn" style={{ justifyContent: 'center', padding: '11px 18px', fontSize: 13 }}>
              Kirim Pengajuan Koreksi ke Superadmin (FR-41) →
            </button>
          </form>
        </section>

        {/* RIGHT: DAFTAR STATUS PENGAJUAN KOREKSI */}
        <section className="flw-card">
          <div className="flw-card-header">
            <h2 className="flw-card-title">2. Daftar Status Pengajuan Koreksi Pos RW 04</h2>
            <div className="flw-filter-pills">
              {['ALL', 'DIAJUKAN', 'DISETUJUI', 'DITOLAK'].map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setCorrectionFilter(st)}
                  className={`flw-filter-pill ${correctionFilter === st ? 'is-active' : ''}`}
                  style={{ padding: '4px 10px', fontSize: 11 }}
                >
                  {st === 'ALL' ? 'Semua' : st}
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: 'grid', gap: 10 }}>
            {filteredCorrections.map((c) => {
              const badge =
                c.status === 'Diajukan'
                  ? { bg: '#fef3c7', color: '#b45309' }
                  : c.status === 'Disetujui'
                  ? { bg: '#dcfce7', color: '#15803d' }
                  : { bg: '#fee2e2', color: '#dc2626' };

              return (
                <div
                  key={c.id}
                  style={{
                    padding: 14,
                    borderRadius: 14,
                    backgroundColor: '#f7faf8',
                    border: '1px solid #e3ece6',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                    <div>
                      <strong style={{ fontSize: 13.5, color: '#16221a' }}>{c.id}</strong>
                      <span style={{ fontSize: 12, fontWeight: 700, marginLeft: 8 }}>{c.member}</span>
                    </div>
                    <span style={{ fontSize: 10.5, fontWeight: 700, padding: '3px 9px', borderRadius: 9999, backgroundColor: badge.bg, color: badge.color }}>
                      {c.status}
                    </span>
                  </div>

                  <div style={{ fontSize: 12, color: '#2b3a30', marginBottom: 4 }}>
                    Setoran Terkait: <strong>{c.depositRef}</strong> • Nominal Koreksi:{' '}
                    <strong style={{ color: c.deltaKg.startsWith('+') ? '#1f7a4c' : '#dc2626' }}>{c.deltaKg}</strong>
                  </div>
                  <div style={{ fontSize: 11.5, color: '#5c6b61' }}>Alasan Pengurus: "{c.reason}"</div>
                  <div style={{ fontSize: 10.5, color: '#78877d', marginTop: 6, paddingTop: 6, borderTop: '1px solid #e7efea' }}>
                    {c.checkerNote}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};

export default StaffBalanceCorrectionPage;
