import React from 'react';

/**
 * MemberDepositsQueuePage - Halaman 3: Status & Antrean Setoran (/member/deposits)
 * 100% Sesuai FITUR.md Bab 2.2.3 (FR-12, FR-13, FR-14)
 */
export const MemberDepositsQueuePage = ({
  deposits,
  filteredDeposits,
  statusFilter,
  setStatusFilter,
  selectedDepositId,
  setSelectedDepositId,
  activeDepositDetail,
  handleRetryClassification,
  setActiveTab,
}) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      {/* 4 Kartu Ringkasan Status Setoran */}
      <div className="flw-stat-row" style={{ padding: 0, backgroundColor: 'transparent' }}>
        <div
          className="flw-stat-pill is-green"
          onClick={() => setStatusFilter('ALL')}
          style={{ cursor: 'pointer', backgroundColor: '#ffffff', borderColor: statusFilter === 'ALL' ? '#237443' : '#e6eee8' }}
        >
          <div className="flw-stat-icon" style={{ backgroundColor: '#2ea866' }}>
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <rect width="18" height="18" x="3" y="3" rx="4" />
              <path d="m9 12 2 2 4-4" />
            </svg>
          </div>
          <div>
            <div className="flw-stat-label">Semua Pengiriman</div>
            <div className="flw-stat-val">{deposits.length} Setoran</div>
            <div className="flw-stat-sub" style={{ color: '#21834b' }}>
              Riwayat & Antrean Aktif
            </div>
          </div>
        </div>

        <div
          className="flw-stat-pill is-purple"
          onClick={() => setStatusFilter('ACTIVE')}
          style={{ cursor: 'pointer', backgroundColor: '#ffffff', borderColor: statusFilter === 'ACTIVE' ? '#7c5dfa' : '#e6eee8' }}
        >
          <div className="flw-stat-icon" style={{ backgroundColor: '#7c5dfa' }}>
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
          </div>
          <div>
            <div className="flw-stat-label">Menunggu Verifikasi</div>
            <div className="flw-stat-val">
              {deposits.filter((d) => d.status === 'MENUNGGU_VERIFIKASI').length} Setoran
            </div>
            <div className="flw-stat-sub" style={{ color: '#6d4ce6' }}>
              Siap Ditimbang di Pos RW
            </div>
          </div>
        </div>

        <div
          className="flw-stat-pill is-emerald"
          onClick={() => setStatusFilter('DONE')}
          style={{ cursor: 'pointer', backgroundColor: '#ffffff', borderColor: statusFilter === 'DONE' ? '#2e9e6b' : '#e6eee8' }}
        >
          <div className="flw-stat-icon" style={{ backgroundColor: '#2e9e6b' }}>
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
          <div>
            <div className="flw-stat-label">Selesai Diverifikasi</div>
            <div className="flw-stat-val">
              {deposits.filter((d) => d.status === 'DIKONFIRMASI' || d.status === 'DIKOREKSI').length} Setoran
            </div>
            <div className="flw-stat-sub" style={{ color: '#1f7a4c' }}>
              Dikonfirmasi & Dikoreksi
            </div>
          </div>
        </div>

        <div
          className="flw-stat-pill is-pink"
          onClick={() => setStatusFilter('ATTENTION')}
          style={{ cursor: 'pointer', backgroundColor: '#ffffff', borderColor: statusFilter === 'ATTENTION' ? '#f06a99' : '#e6eee8' }}
        >
          <div className="flw-stat-icon" style={{ backgroundColor: '#f06a99' }}>
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" x2="12" y1="8" y2="12" />
              <line x1="12" x2="12.01" y1="16" y2="16" />
            </svg>
          </div>
          <div>
            <div className="flw-stat-label">Gagal AI / Ditolak</div>
            <div className="flw-stat-val">
              {deposits.filter((d) => d.status === 'GAGAL_KLASIFIKASI' || d.status === 'DITOLAK').length} Setoran
            </div>
            <div className="flw-stat-sub" style={{ color: '#d9487b' }}>
              Fitur Kirim Ulang (FR-13)
            </div>
          </div>
        </div>
      </div>

      {/* Filter Pills & Notice Kunci Data (FR-14) */}
      <section className="flw-card" style={{ padding: '12px 16px' }}>
        <div className="flw-filter-bar">
          <div className="flw-filter-pills">
            {[
              { id: 'ALL', label: `Semua (${deposits.length})` },
              { id: 'ACTIVE', label: 'Menunggu Verifikasi Pos' },
              { id: 'DONE', label: 'Dikonfirmasi / Dikoreksi' },
              { id: 'ATTENTION', label: 'Gagal Klasifikasi / Ditolak' },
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
          <div style={{ fontSize: 11.5, color: '#5c6b61', fontWeight: 600 }}>
            🔒 Kunci Data (FR-14): Setoran yang sudah dikirim tidak memiliki tombol Edit atau Hapus.
          </div>
        </div>
      </section>

      {/* 2-Column Split: Daftar Setoran & Panel Rincian Tahapan */}
      <div className="flw-subpage-grid">
        {/* LEFT: DAFTAR SETORAN WARGA */}
        <section className="flw-card">
          <div className="flw-card-header">
            <h2 className="flw-card-title">Daftar Setoran Aktif & Riwayat Pengiriman (FR-12)</h2>
            <button type="button" className="flw-promo-btn" onClick={() => setActiveTab('new-deposit')}>
              + Setoran Baru
            </button>
          </div>

          <div style={{ display: 'grid', gap: 10 }}>
            {filteredDeposits.length === 0 ? (
              <div
                style={{
                  padding: '32px 20px',
                  textAlign: 'center',
                  color: '#6b7a70',
                  backgroundColor: '#f7faf8',
                  borderRadius: 14,
                  border: '1px dashed #cce0d2',
                }}
              >
                <div style={{ fontSize: 14, fontWeight: 700, color: '#18241c', marginBottom: 4 }}>Belum Ada Setoran</div>
                <div style={{ fontSize: 12 }}>
                  Belum ada antrean setoran sampah warga. Klik <strong>+ Setoran Baru</strong> untuk mengunggah foto setoran.
                </div>
              </div>
            ) : (
              filteredDeposits.map((dep) => {
                const isSel = dep.id === (activeDepositDetail?.id || selectedDepositId);
                return (
                  <div
                    key={dep.id}
                    onClick={() => setSelectedDepositId(dep.id)}
                    style={{
                      backgroundColor: isSel ? '#eef9f2' : '#f7faf8',
                      border: isSel ? '2px solid #237443' : '1px solid #e4ede7',
                      borderRadius: 14,
                      padding: 14,
                      cursor: 'pointer',
                      transition: 'all 140ms ease',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10, flexWrap: 'wrap' }}>
                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <strong style={{ fontSize: 14, color: '#16221a' }}>{dep.id}</strong>
                          <span style={{ fontSize: 11.5, fontWeight: 700, color: '#277947' }}>{dep.category}</span>
                        </div>
                        <div style={{ fontSize: 11, color: '#6b7a70', marginTop: 2 }}>
                          {dep.submittedAt} • {dep.posUnit}
                        </div>
                      </div>

                      <span
                        style={{
                          fontSize: 10.5,
                          fontWeight: 700,
                          padding: '3px 10px',
                          borderRadius: 9999,
                          backgroundColor: dep.badgeBg,
                          color: dep.badgeColor,
                        }}
                      >
                        {dep.status.replace(/_/g, ' ')}
                      </span>
                    </div>

                    <div
                      style={{
                        marginTop: 10,
                        paddingTop: 9,
                        borderTop: '1px solid rgba(0,0,0,0.06)',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        flexWrap: 'wrap',
                        gap: 8,
                        fontSize: 12,
                      }}
                    >
                      <div>
                        Estimasi AI: <strong>{dep.estimatedWeightKg} kg</strong>
                        {dep.confirmedWeightKg !== null && (
                          <>
                            {' '}• Timbangan Fisik Pengurus:{' '}
                            <strong style={{ color: dep.confirmedWeightKg > 0 ? '#1f7a4c' : '#dc2626' }}>
                              {dep.confirmedWeightKg} kg
                            </strong>
                          </>
                        )}
                      </div>

                      {dep.status === 'GAGAL_KLASIFIKASI' && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleRetryClassification(dep.id);
                          }}
                          className="flw-promo-btn"
                          style={{ backgroundColor: '#dc2626', backgroundImage: 'none' }}
                        >
                          Kirim Ulang Foto (FR-13)
                        </button>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </section>

        {/* RIGHT: PANEL PELACAK TAHAPAN & ALASAN KEPUTUSAN PENGURUS */}
        {activeDepositDetail ? (
          <section className="flw-card">
            <div className="flw-card-header">
              <h2 className="flw-card-title">Rincian Pelacak Setoran: {activeDepositDetail.id}</h2>
              <span
                style={{
                  fontSize: 10.5,
                  fontWeight: 700,
                  padding: '3px 9px',
                  borderRadius: 9999,
                  backgroundColor: activeDepositDetail.badgeBg,
                  color: activeDepositDetail.badgeColor,
                }}
              >
                {activeDepositDetail.status.replace(/_/g, ' ')}
              </span>
            </div>

            {/* 4 Tahapan Stepper */}
            <div style={{ display: 'grid', gap: 8, marginBottom: 14 }}>
              {[
                { s: 1, label: '1. Diunggah', detail: `Berkas ${activeDepositDetail.photoFile} tersimpan di server` },
                {
                  s: 2,
                  label: '2. Diklasifikasi Worker AI',
                  detail:
                    activeDepositDetail.status === 'GAGAL_KLASIFIKASI'
                      ? 'Gagal Klasifikasi (Timeout > 30 detik - Silakan Kirim Ulang Foto)'
                      : `Terdeteksi ${activeDepositDetail.category} (Confidence ${(activeDepositDetail.confidence * 100).toFixed(0)}%)`,
                },
                {
                  s: 3,
                  label: '3. Menunggu Verifikasi Fisik Pos',
                  detail: `Estimasi ${activeDepositDetail.estimatedWeightKg} kg menunggu timbangan duduk pengurus`,
                },
                {
                  s: 4,
                  label: '4. Keputusan Akhir Pengurus',
                  detail:
                    activeDepositDetail.confirmedWeightKg !== null
                      ? `${activeDepositDetail.status} (${activeDepositDetail.confirmedWeightKg} kg) oleh ${activeDepositDetail.verifiedBy}`
                      : 'Menunggu giliran penimbangan di meja pos',
                },
              ].map((st) => {
                const isPassed = activeDepositDetail.step >= st.s;
                const isFail = activeDepositDetail.status === 'GAGAL_KLASIFIKASI' && st.s === 2;
                return (
                  <div
                    key={st.s}
                    style={{
                      padding: '9px 11px',
                      borderRadius: 11,
                      backgroundColor: isFail ? '#fef2f2' : isPassed ? '#eef9f2' : '#f7faf8',
                      border: `1px solid ${isFail ? '#fecaca' : isPassed ? '#cce8d6' : '#e6eee8'}`,
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: 9,
                    }}
                  >
                    <span
                      style={{
                        width: 19,
                        height: 19,
                        borderRadius: '50%',
                        backgroundColor: isFail ? '#dc2626' : isPassed ? '#237443' : '#cbd5e1',
                        color: '#ffffff',
                        fontSize: 10,
                        fontWeight: 800,
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                        marginTop: 1,
                      }}
                    >
                      {isFail ? '!' : '✓'}
                    </span>
                    <div>
                      <div style={{ fontSize: 12, fontWeight: 700, color: '#16221a' }}>{st.label}</div>
                      <div style={{ fontSize: 11, color: '#5c6b61', marginTop: 1 }}>{st.detail}</div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Catatan / Alasan Pengurus */}
            <div
              style={{
                backgroundColor: '#f7faf8',
                border: '1px solid #e3ece6',
                borderRadius: 12,
                padding: 12,
                fontSize: 12,
                color: '#2c3d32',
                lineHeight: 1.5,
              }}
            >
              <div style={{ fontWeight: 800, marginBottom: 4 }}>Catatan & Keterangan Verifikasi:</div>
              <div>{activeDepositDetail.note}</div>
              <div style={{ fontSize: 10.5, color: '#78877d', marginTop: 6 }}>
                Idempotency-Key: <code>{activeDepositDetail.idempotencyKey}</code>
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
                Rincian Pelacak Setoran
              </div>
              <div style={{ fontSize: 12 }}>
                Belum ada setoran yang dipilih. Silakan buat setoran baru atau pilih dari daftar di sebelah kiri.
              </div>
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default MemberDepositsQueuePage;
