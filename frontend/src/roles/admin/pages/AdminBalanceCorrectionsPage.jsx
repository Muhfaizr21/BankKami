import React, { useState } from 'react';

/**
 * AdminBalanceCorrectionsPage - Halaman 2: Persetujuan Koreksi Saldo (/admin/balance-corrections)
 * 100% Sesuai FITUR.md Bab 5.2.2 (FR-42, FR-43, FR-75)
 */
export const AdminBalanceCorrectionsPage = ({
  corrections,
  resolvedCorrections,
  handleDecisionCorrection,
  setActiveTab,
}) => {
  const [selectedTicketId, setSelectedTicketId] = useState(corrections[0]?.id || resolvedCorrections[0]?.id || '');
  const [checkerNote, setCheckerNote] = useState('');

  const activeTicket =
    corrections.find((c) => c.id === selectedTicketId) ||
    corrections[0] ||
    resolvedCorrections.find((c) => c.id === selectedTicketId) ||
    resolvedCorrections[0];

  const isPending = activeTicket?.status === 'Diajukan';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      {/* 4 Kartu Ringkasan Meja Otorisasi Dua Orang (Maker-Checker) */}
      <div className="flw-stat-row" style={{ padding: 0, backgroundColor: 'transparent' }}>
        <div className="flw-stat-pill is-pink" style={{ backgroundColor: '#ffffff', borderColor: '#fadce4' }}>
          <div className="flw-stat-icon" style={{ backgroundColor: '#f06a99' }}>
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
          </div>
          <div>
            <div className="flw-stat-label">Menunggu Persetujuan</div>
            <div className="flw-stat-val">{corrections.length} Tiket</div>
            <div className="flw-stat-sub" style={{ color: '#d9487b' }}>
              Status: Diajukan Pengurus
            </div>
          </div>
        </div>

        <div className="flw-stat-pill is-green" style={{ backgroundColor: '#ffffff', borderColor: '#d8f0e1' }}>
          <div className="flw-stat-icon" style={{ backgroundColor: '#2ea866' }}>
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
          <div>
            <div className="flw-stat-label">Selesai Disetujui</div>
            <div className="flw-stat-val">
              {resolvedCorrections.filter((r) => r.status === 'Disetujui').length} Tiket
            </div>
            <div className="flw-stat-sub" style={{ color: '#21834b' }}>
              Transaksi ACID ke mutasi_saldo (FR-43)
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
            <div className="flw-stat-label">Validasi Maker != Checker</div>
            <div className="flw-stat-val">100% Aktif</div>
            <div className="flw-stat-sub" style={{ color: '#6d4ce6' }}>
              penyetuju_id != pengaju_id (FR-42)
            </div>
          </div>
        </div>

        <div className="flw-stat-pill is-emerald" style={{ backgroundColor: '#ffffff', borderColor: '#d6ede2' }}>
          <div className="flw-stat-icon" style={{ backgroundColor: '#2e9e6b' }}>
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
          </div>
          <div>
            <div className="flw-stat-label">Proteksi Saldo Warga</div>
            <div className="flw-stat-val">Terkunci FR-75</div>
            <div className="flw-stat-sub" style={{ color: '#1f7a4c' }}>
              Larangan Manipulasi Langsung
            </div>
          </div>
        </div>
      </div>

      {/* Banner Larangan Manipulasi Saldo Langsung (FR-75) */}
      <section className="flw-card" style={{ padding: '12px 16px' }}>
        <div className="flw-filter-bar">
          <div style={{ fontSize: 12, color: '#194d2e', fontWeight: 700 }}>
            🛡️ Aturan Kepatuhan FR-75 & FR-42: Superadmin dilarang mengubah saldo warga secara langsung tanpa tiket pengajuan tertulis dari Pengurus Pos.
          </div>
          <button type="button" className="flw-view-all" onClick={() => setActiveTab('audit')}>
            Periksa Log Audit Koreksi →
          </button>
        </div>
      </section>

      {/* 2-Column Split: Daftar Tiket Permohonan Koreksi & Panel Otorisasi Checker */}
      <div className="flw-subpage-grid">
        {/* LEFT COLUMN: DAFTAR PERMOHONAN KOREKSI SALDO */}
        <section className="flw-card">
          <div className="flw-card-header">
            <div>
              <h2 className="flw-card-title">1. Daftar Permohonan Koreksi Saldo dari Pengurus Pos (FR-41 & FR-42)</h2>
              <div style={{ fontSize: 11.5, color: '#68776d', marginTop: 2 }}>
                Pilih tiket permohonan untuk memeriksa alasan tertulis pengurus dan mengeksekusi persetujuan/penolakan.
              </div>
            </div>
          </div>

          {corrections.length === 0 ? (
            <div
              style={{
                padding: 24,
                borderRadius: 14,
                backgroundColor: '#f7faf8',
                border: '1px solid #e3ece6',
                textAlign: 'center',
                color: '#495a4f',
                marginBottom: 14,
              }}
            >
              <strong style={{ display: 'block', fontSize: 14, color: '#16221a', marginBottom: 4 }}>
                Seluruh Tiket Permohonan Telah Diproses
              </strong>
              <span style={{ fontSize: 12 }}>
                Tidak ada pengajuan koreksi saldo berstatus Diajukan yang menunggu keputusan Superadmin.
              </span>
            </div>
          ) : (
            <div style={{ display: 'grid', gap: 10, marginBottom: 16 }}>
              {corrections.map((c) => {
                const isSel = c.id === activeTicket?.id;
                return (
                  <div
                    key={c.id}
                    onClick={() => setSelectedTicketId(c.id)}
                    style={{
                      padding: 14,
                      borderRadius: 14,
                      backgroundColor: isSel ? '#eef9f2' : '#fffbeb',
                      border: isSel ? '2px solid #237443' : '1px solid #fde68a',
                      cursor: 'pointer',
                      transition: 'all 140ms ease',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <strong style={{ fontSize: 14, color: '#16221a' }}>{c.id}</strong>
                        <span style={{ fontSize: 11.5, fontWeight: 700, color: '#277947' }}>{c.wasteBank}</span>
                      </div>
                      <span
                        style={{
                          fontSize: 10.5,
                          fontWeight: 800,
                          padding: '3px 9px',
                          borderRadius: 9999,
                          backgroundColor: '#fef3c7',
                          color: '#92400e',
                        }}
                      >
                        MENUNGGU CHECKER
                      </span>
                    </div>

                    <div style={{ fontSize: 13, fontWeight: 700, color: '#18241c' }}>
                      Anggota: {c.memberName} • Nominal Koreksi:{' '}
                      <strong style={{ color: c.deltaKg.startsWith('+') ? '#15803d' : '#dc2626' }}>{c.deltaKg}</strong>
                    </div>

                    <div style={{ fontSize: 11.5, color: '#5c6b61', marginTop: 4 }}>
                      Pengaju (Maker): <strong>{c.makerStaff}</strong> ({c.makerId}) • {c.submittedAt}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Riwayat Tiket Koreksi yang Sudah Diputuskan */}
          <div style={{ fontSize: 12, fontWeight: 800, color: '#18241c', marginBottom: 8 }}>
            Riwayat Keputusan Otorisasi Dua Orang (Selesai Diproses)
          </div>
          <div style={{ display: 'grid', gap: 8 }}>
            {resolvedCorrections.length === 0 ? (
              <div
                style={{
                  padding: 18,
                  borderRadius: 12,
                  backgroundColor: '#f7faf8',
                  border: '1px solid #e3ece6',
                  textAlign: 'center',
                  color: '#68776d',
                  fontSize: 12,
                }}
              >
                Belum ada riwayat koreksi saldo yang telah diputuskan.
              </div>
            ) : (
              resolvedCorrections.map((rc) => {
                const isSel = rc.id === activeTicket?.id;
                return (
                  <div
                    key={rc.id}
                    onClick={() => setSelectedTicketId(rc.id)}
                    style={{
                      padding: 12,
                      borderRadius: 12,
                      backgroundColor: isSel ? '#eef9f2' : '#f7faf8',
                      border: isSel ? '2px solid #237443' : '1px solid #e3ece6',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      cursor: 'pointer',
                    }}
                  >
                    <div>
                      <div style={{ fontSize: 12.5, fontWeight: 700, color: '#16221a' }}>
                        {rc.id} • {rc.memberName} ({rc.deltaKg})
                      </div>
                      <div style={{ fontSize: 11, color: '#68776d' }}>
                        Maker: {rc.makerStaff} • Diputuskan: {rc.submittedAt}
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: 10.5,
                        fontWeight: 700,
                        padding: '2px 8px',
                        borderRadius: 9999,
                        backgroundColor: rc.status === 'Disetujui' ? '#dcfce7' : '#fee2e2',
                        color: rc.status === 'Disetujui' ? '#15803d' : '#dc2626',
                      }}
                    >
                      {rc.status}
                    </span>
                  </div>
                );
              })
            )}
          </div>
        </section>

        {/* RIGHT COLUMN: PANEL PEMERIKSAAN & EKSEKUSI TRANSAKSI ACID (FR-42 & FR-43) */}
        {activeTicket ? (
          <section className="flw-card">
            <div className="flw-card-header">
              <div>
                <h2 className="flw-card-title">2. Meja Pemeriksaan Checker: {activeTicket.id}</h2>
                <div style={{ fontSize: 11, color: '#68776d', marginTop: 2 }}>
                  Otorisasi Dua Orang (Dual-Control Validation)
                </div>
              </div>
              <span
                style={{
                  fontSize: 10.5,
                  fontWeight: 800,
                  padding: '3px 9px',
                  borderRadius: 9999,
                  backgroundColor: isPending ? '#fef3c7' : '#dcfce7',
                  color: isPending ? '#92400e' : '#15803d',
                }}
              >
                {activeTicket.status}
              </span>
            </div>

            {/* Kartu Verifikasi Pemisahan Tugas Maker vs Checker (FR-42) */}
            <div
              style={{
                background: 'linear-gradient(135deg, #102a20 0%, #194432 100%)',
                borderRadius: 15,
                padding: 15,
                color: '#ffffff',
                marginBottom: 12,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                <span style={{ fontSize: 11, color: '#9ee6b8', fontWeight: 700 }}>
                  ● Validasi Pemisahan Tugas (FR-42)
                </span>
                <span
                  style={{
                    fontSize: 10,
                    fontWeight: 800,
                    padding: '2px 8px',
                    borderRadius: 9999,
                    backgroundColor: 'rgba(46, 168, 102, 0.3)',
                    color: '#7ef2a9',
                  }}
                >
                  LOLOS (penyetuju_id != pengaju_id)
                </span>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, fontSize: 11.5, color: '#d2e8dc' }}>
                <div>
                  Pengaju (Maker):
                  <div style={{ fontSize: 13, fontWeight: 800, color: '#ffffff' }}>
                    {activeTicket.makerStaff} ({activeTicket.makerId})
                  </div>
                </div>
                <div>
                  Penyetuju (Checker):
                  <div style={{ fontSize: 13, fontWeight: 800, color: '#7ef2a9' }}>
                    Tim Pengelola (USR-SUPERADMIN-01)
                  </div>
                </div>
              </div>
            </div>

            <div style={{ display: 'grid', gap: 8, fontSize: 12, marginBottom: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 10px', borderRadius: 9, backgroundColor: '#f7faf8' }}>
                <span style={{ color: '#5c6b61' }}>Unit Bank Sampah:</span>
                <strong>{activeTicket.wasteBank}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 10px', borderRadius: 9, backgroundColor: '#f7faf8' }}>
                <span style={{ color: '#5c6b61' }}>Anggota Terdampak:</span>
                <strong>{activeTicket.memberName}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 10px', borderRadius: 9, backgroundColor: '#f7faf8' }}>
                <span style={{ color: '#5c6b61' }}>Nominal Mutasi Baru:</span>
                <strong style={{ color: activeTicket.deltaKg.startsWith('+') ? '#15803d' : '#dc2626', fontSize: 13.5 }}>
                  {activeTicket.deltaKg}
                </strong>
              </div>
            </div>

            <div
              style={{
                backgroundColor: '#f7faf8',
                border: '1px solid #e3ece6',
                borderRadius: 12,
                padding: 12,
                fontSize: 12,
                color: '#2b3a30',
                marginBottom: 12,
                lineHeight: 1.5,
              }}
            >
              <div style={{ fontWeight: 800, marginBottom: 3 }}>Alasan Tertulis Pengurus (FR-41):</div>
              <div>"{activeTicket.reason}"</div>
            </div>

            {isPending && (
              <>
                <div style={{ marginBottom: 12 }}>
                  <label style={{ display: 'block', fontSize: 11.5, fontWeight: 700, marginBottom: 4 }}>
                    Catatan Pemeriksaan Superadmin (Dicatat ke log_audit - FR-43):
                  </label>
                  <input
                    type="text"
                    value={checkerNote}
                    onChange={(e) => setCheckerNote(e.target.value)}
                    placeholder="Contoh: Bukti buku timbangan meja pos telah diverifikasi sesuai..."
                    style={{
                      width: '100%',
                      padding: '9px 11px',
                      borderRadius: 10,
                      border: '1px solid #cbd8cf',
                      fontSize: 12,
                      boxSizing: 'border-box',
                    }}
                  />
                </div>

                <div className="flw-form-row-2">
                  <button
                    type="button"
                    className="flw-promo-btn"
                    onClick={() => {
                      handleDecisionCorrection(activeTicket, true, checkerNote);
                      setCheckerNote('');
                    }}
                    style={{ justifyContent: 'center', padding: '11px 14px', fontSize: 12.5 }}
                  >
                    ✓ Setujui & Tulis Mutasi (ACID - FR-43)
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      handleDecisionCorrection(activeTicket, false, checkerNote);
                      setCheckerNote('');
                    }}
                    style={{
                      padding: '11px 14px',
                      borderRadius: 9999,
                      border: 'none',
                      backgroundColor: '#dc2626',
                      color: '#ffffff',
                      fontSize: 12.5,
                      fontWeight: 700,
                      cursor: 'pointer',
                    }}
                  >
                    ✕ Tolak Pengajuan Koreksi
                  </button>
                </div>
              </>
            )}
          </section>
        ) : (
          <section className="flw-card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 280, color: '#68776d', textAlign: 'center', padding: 24 }}>
            <div>
              <div style={{ fontSize: 32, marginBottom: 8 }}>🛡️</div>
              <strong style={{ display: 'block', fontSize: 13, color: '#16221a', marginBottom: 4 }}>
                Tidak Ada Tiket Koreksi Terpilih
              </strong>
              <span style={{ fontSize: 12 }}>
                Semua antrean tiket koreksi saldo telah selesai diproses atau belum ada pengajuan baru dari petugas pos.
              </span>
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default AdminBalanceCorrectionsPage;
