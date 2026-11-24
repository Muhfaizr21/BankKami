import React from 'react';
import { HeroPersonaPortrait } from '../../../components/flowora/FloworaIcons';

/**
 * MemberOverviewPage - Halaman 1: Beranda & Ringkasan (/member/dashboard)
 * 100% Sesuai FITUR.md Bab 2.2.1
 */
export const MemberOverviewPage = ({
  balance,
  deposits,
  ledger,
  latestDeposit,
  setActiveTab,
  handleRetryClassification,
  displayName = 'Bu Sari',
  memberCode = 'ANG-041',
  unitName = 'Pos Bank Sampah RW 04 Melati',
}) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      {/* HERO CARD WARGA + 4 METRIK UTAMA */}
      <section className="flw-hero-card">
        <div className="flw-hero-banner">
          <div className="flw-hero-left">
            <div className="flw-hero-portrait">
              <HeroPersonaPortrait role="anggota" />
            </div>
            <div className="flw-hero-greeting">
              <div className="flw-hero-hello">Portal Warga Pemilah Sampah • {memberCode}</div>
              <div className="flw-hero-name">
                <span>{displayName}</span>
              </div>
              <div className="flw-hero-quote">
                Unit Terdaftar: {unitName} • Jadwal Penimbangan: Sabtu (08:00 - 11:30 WIB)
              </div>
            </div>
          </div>

          <div className="flw-hero-right">
            <button
              type="button"
              onClick={() => setActiveTab('new-deposit')}
              className="flw-promo-btn"
              style={{ padding: '10px 18px', fontSize: 13, fontWeight: 700 }}
            >
              + Setoran Baru (Unggah Foto AI)
            </button>
            <div style={{ fontSize: 11, color: '#495a4f', fontWeight: 600 }}>
              Saldo resmi dihitung murni dari akumulasi mutasi_saldo terverifikasi
            </div>
          </div>
        </div>

        <div className="flw-stat-row">
          <div className="flw-stat-pill is-green" onClick={() => setActiveTab('ledger')} style={{ cursor: 'pointer' }}>
            <div className="flw-stat-icon" style={{ backgroundColor: '#2ea866' }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
              </svg>
            </div>
            <div>
              <div className="flw-stat-label">Saldo Terkonfirmasi</div>
              <div className="flw-stat-val">{balance.toFixed(1)} kg</div>
              <div className="flw-stat-sub" style={{ color: '#21834b' }}>
                Buku Tabungan Resmi (FR-15)
              </div>
            </div>
          </div>

          <div className="flw-stat-pill is-emerald" onClick={() => setActiveTab('ledger')} style={{ cursor: 'pointer' }}>
            <div className="flw-stat-icon" style={{ backgroundColor: '#2e9e6b' }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
              </svg>
            </div>
            <div>
              <div className="flw-stat-label">Kontribusi Bulan Ini</div>
              <div className="flw-stat-val">{balance.toFixed(1)} kg</div>
              <div className="flw-stat-sub" style={{ color: '#1f7a4c' }}>
                Sampah Terpilah Bulan Ini
              </div>
            </div>
          </div>

          <div className="flw-stat-pill is-purple" onClick={() => setActiveTab('deposits')} style={{ cursor: 'pointer' }}>
            <div className="flw-stat-icon" style={{ backgroundColor: '#7c5dfa' }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
            </div>
            <div>
              <div className="flw-stat-label">Menunggu Timbangan</div>
              <div className="flw-stat-val">
                {deposits.filter((d) => d.status === 'MENUNGGU_VERIFIKASI').length} Setoran
              </div>
              <div className="flw-stat-sub" style={{ color: '#6d4ce6' }}>
                Antrean Verifikasi Pengurus
              </div>
            </div>
          </div>

          <div className="flw-stat-pill is-pink" onClick={() => setActiveTab('deposits')} style={{ cursor: 'pointer' }}>
            <div className="flw-stat-icon" style={{ backgroundColor: '#f06a99' }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <rect width="18" height="18" x="3" y="3" rx="4" />
                <path d="m9 12 2 2 4-4" />
              </svg>
            </div>
            <div>
              <div className="flw-stat-label">Perlu Kirim Ulang Foto</div>
              <div className="flw-stat-val">
                {deposits.filter((d) => d.status === 'GAGAL_KLASIFIKASI').length} Setoran
              </div>
              <div className="flw-stat-sub" style={{ color: '#d9487b' }}>
                Gagal Klasifikasi AI (FR-13)
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="flw-mid-row">
        <section className="flw-card">
          <div className="flw-card-header">
            <h2 className="flw-card-title">Akumulasi Kontribusi Sampah Terpilah</h2>
            <span style={{ fontSize: 11.5, fontWeight: 700, color: '#21834b' }}>November 2026</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginBottom: 8 }}>
            <div style={{ fontSize: 26, fontWeight: 800, color: '#111c15' }}>{balance.toFixed(1)} kg</div>
            <span style={{ fontSize: 11.5, fontWeight: 600, color: '#21834b' }}>
              ↑ Terkonfirmasi di Buku Besar
            </span>
          </div>
          <div style={{ flex: 1, minHeight: 110, position: 'relative' }}>
            <svg width="100%" height="100%" viewBox="0 0 240 95" preserveAspectRatio="none">
              <defs>
                <linearGradient id="memberContribGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#268f52" stopOpacity="0.32" />
                  <stop offset="100%" stopColor="#268f52" stopOpacity="0.0" />
                </linearGradient>
              </defs>
              <line x1="0" y1="20" x2="240" y2="20" stroke="#eff4f0" strokeDasharray="3 3" />
              <line x1="0" y1="55" x2="240" y2="55" stroke="#eff4f0" strokeDasharray="3 3" />
              <line x1="0" y1="90" x2="240" y2="90" stroke="#eff4f0" />
              <path
                d={balance > 0 ? "M0,82 C40,76 70,60 110,56 C150,52 185,30 240,22 L240,92 L0,92 Z" : "M0,90 L240,90 L240,92 L0,92 Z"}
                fill="url(#memberContribGrad)"
              />
              <path
                d={balance > 0 ? "M0,82 C40,76 70,60 110,56 C150,52 185,30 240,22" : "M0,90 L240,90"}
                fill="none"
                stroke="#25854d"
                strokeWidth="2.5"
              />
            </svg>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10.5, color: '#7d8c82', marginTop: 4 }}>
            <span>Minggu 1</span>
            <span>Minggu 2</span>
            <span>Minggu 3</span>
            <span>Minggu 4</span>
          </div>
        </section>

        <section className="flw-card">
          <div className="flw-card-header">
            <h2 className="flw-card-title">Komposisi Pilahan Anda</h2>
            <button type="button" className="flw-view-all" onClick={() => setActiveTab('guide')}>
              Panduan Pilah →
            </button>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, flex: 1 }}>
            <div style={{ position: 'relative', width: 108, height: 108, margin: '0 auto' }}>
              <svg width="108" height="108" viewBox="0 0 42 42">
                <circle cx="21" cy="21" r="15.915" fill="none" stroke="#e9eff2" strokeWidth="4.5" />
                {balance > 0 && (
                  <>
                    <circle cx="21" cy="21" r="15.915" fill="none" stroke="#249758" strokeWidth="4.5" strokeDasharray="42 58" strokeDashoffset="25" />
                    <circle cx="21" cy="21" r="15.915" fill="none" stroke="#3b82f6" strokeWidth="4.5" strokeDasharray="32 68" strokeDashoffset="-17" />
                    <circle cx="21" cy="21" r="15.915" fill="none" stroke="#8b5cf6" strokeWidth="4.5" strokeDasharray="16 84" strokeDashoffset="-49" />
                  </>
                )}
              </svg>
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 17,
                  fontWeight: 800,
                }}
              >
                {balance.toFixed(1)} kg
              </div>
            </div>
            <div style={{ display: 'grid', gap: 7, flex: 1, fontSize: 11.5 }}>
              {balance > 0 ? (
                <>
                  <div><span style={{ color: '#249758' }}>●</span> Plastik PET: <strong>{(balance * 0.42).toFixed(1)} kg (42%)</strong></div>
                  <div><span style={{ color: '#3b82f6' }}>●</span> Kardus Kering: <strong>{(balance * 0.32).toFixed(1)} kg (32%)</strong></div>
                  <div><span style={{ color: '#8b5cf6' }}>●</span> Kaleng Logam: <strong>{(balance * 0.16).toFixed(1)} kg (16%)</strong></div>
                  <div><span style={{ color: '#94a3b8' }}>●</span> Botol Kaca: <strong>{(balance * 0.10).toFixed(1)} kg (10%)</strong></div>
                </>
              ) : (
                <div style={{ color: '#6b7a70', fontSize: 12 }}>
                  Belum ada sampah terpilah tercatat. Saldo Anda saat ini 0.0 kg.
                </div>
              )}
            </div>
          </div>
        </section>

        <section className="flw-card">
          <div className="flw-card-header">
            <h2 className="flw-card-title">Status Setoran Terakhir ({latestDeposit ? latestDeposit.id : '-'})</h2>
            <button type="button" className="flw-view-all" onClick={() => setActiveTab('deposits')}>
              Semua ({deposits.length}) →
            </button>
          </div>
          {latestDeposit ? (
            <div style={{ display: 'grid', gap: 8, flex: 1 }}>
              {[
                { s: 1, title: '1. Diunggah', desc: 'Foto lolos validasi <= 5 MB & bebas TrashNet' },
                { s: 2, title: '2. Diklasifikasi AI', desc: `${latestDeposit.category} (Skor ${(latestDeposit.confidence * 100).toFixed(0)}%)` },
                { s: 3, title: '3. Menunggu Verifikasi', desc: `Estimasi ${latestDeposit.estimatedWeightKg} kg (Menunggu Timbangan Fisik Pengurus)` },
                { s: 4, title: '4. Dikonfirmasi / Mutasi Saldo', desc: 'Pencatatan resmi ke buku tabungan append-only' },
              ].map((st) => {
                const done = (latestDeposit.step || 1) >= st.s;
                return (
                  <div
                    key={st.s}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: 9,
                      padding: '6px 9px',
                      borderRadius: 10,
                      backgroundColor: done ? '#eef9f2' : '#f7faf8',
                      border: `1px solid ${done ? '#cce8d6' : '#e6eee8'}`,
                    }}
                  >
                    <span
                      style={{
                        width: 18,
                        height: 18,
                        borderRadius: '50%',
                        backgroundColor: done ? '#237443' : '#cbd5e1',
                        color: '#ffffff',
                        fontSize: 10,
                        fontWeight: 800,
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginTop: 1,
                        flexShrink: 0,
                      }}
                    >
                      ✓
                    </span>
                    <div>
                      <div style={{ fontSize: 11.5, fontWeight: 700, color: '#18241c' }}>{st.title}</div>
                      <div style={{ fontSize: 10.5, color: '#5c6b61' }}>{st.desc}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div
              style={{
                flex: 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '24px 16px',
                textAlign: 'center',
                color: '#6b7a70',
                fontSize: 12.5,
                backgroundColor: '#f7faf8',
                borderRadius: 12,
                border: '1px dashed #cce0d2',
              }}
            >
              Belum ada setoran terkirim. Klik tombol <strong>+ Setoran Baru</strong> untuk mulai memilah dan menyetor sampah.
            </div>
          )}
        </section>
      </div>

      <div className="flw-lower-row">
        <section className="flw-card">
          <div className="flw-card-header">
            <h2 className="flw-card-title">Buku Tabungan Digital & Riwayat Mutasi Pribadi (FR-15 & FR-40)</h2>
            <button type="button" className="flw-view-all" onClick={() => setActiveTab('ledger')}>
              Lihat Buku Tabungan →
            </button>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12, textAlign: 'left' }}>
              <thead>
                <tr style={{ backgroundColor: '#f3f7f4', borderBottom: '1.5px solid #e1ebe4' }}>
                  <th style={{ padding: '8px 10px' }}>Tanggal & Referensi</th>
                  <th style={{ padding: '8px 10px' }}>Jenis Transaksi</th>
                  <th style={{ padding: '8px 10px', textAlign: 'right' }}>Perubahan</th>
                  <th style={{ padding: '8px 10px' }}>Pengurus Verifikator</th>
                  <th style={{ padding: '8px 10px' }}>Catatan Audit</th>
                </tr>
              </thead>
              <tbody>
                {ledger.length === 0 ? (
                  <tr>
                    <td colSpan={5} style={{ padding: '24px 10px', textAlign: 'center', color: '#78877d' }}>
                      Belum ada catatan mutasi saldo di buku tabungan digital.
                    </td>
                  </tr>
                ) : (
                  ledger.slice(0, 3).map((row) => (
                    <tr key={row.id} style={{ borderBottom: '1px solid #edf3ef' }}>
                      <td style={{ padding: '9px 10px' }}>
                        <strong>{row.refCode}</strong>
                        <div style={{ fontSize: 10.5, color: '#78877d' }}>{row.date}</div>
                      </td>
                      <td style={{ padding: '9px 10px' }}>
                        <span
                          style={{
                            fontSize: 10.5,
                            fontWeight: 700,
                            padding: '2px 7px',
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
                          padding: '9px 10px',
                          textAlign: 'right',
                          fontWeight: 800,
                          color: row.isPositive ? '#1f7a4c' : '#dc2626',
                        }}
                      >
                        {row.deltaKg}
                      </td>
                      <td style={{ padding: '9px 10px' }}>{row.verifier}</td>
                      <td style={{ padding: '9px 10px', color: '#5c6b61' }}>{row.auditNote}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>

        <section className="flw-card">
          <div className="flw-card-header">
            <h2 className="flw-card-title">Status & Antrean Setoran Anda (FR-12)</h2>
            <button type="button" className="flw-view-all" onClick={() => setActiveTab('deposits')}>
              Detail Antrean →
            </button>
          </div>
          <div style={{ display: 'grid', gap: 8, flex: 1 }}>
            {deposits.length === 0 ? (
              <div
                style={{
                  flex: 1,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '24px 16px',
                  textAlign: 'center',
                  color: '#6b7a70',
                  fontSize: 12.5,
                  backgroundColor: '#f7faf8',
                  borderRadius: 12,
                  border: '1px dashed #cce0d2',
                }}
              >
                Belum ada antrean setoran aktif saat ini. Klik <strong>+ Setoran Baru</strong> untuk mengirimkan setoran.
              </div>
            ) : (
              deposits.slice(0, 3).map((dep) => (
                <div
                  key={dep.id}
                  style={{
                    padding: '10px 12px',
                    borderRadius: 12,
                    backgroundColor: '#f7faf8',
                    border: '1px solid #e5eee8',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 10,
                  }}
                >
                  <div>
                    <div style={{ fontSize: 12.5, fontWeight: 700, color: '#18241c' }}>
                      {dep.id} • {dep.category} ({dep.confirmedWeightKg || dep.estimatedWeightKg} kg)
                    </div>
                    <div style={{ fontSize: 10.5, color: '#6b7a70', marginTop: 2 }}>{dep.note}</div>
                  </div>
                  <div style={{ textAlign: 'right', flexShrink: 0 }}>
                    <span
                      style={{
                        fontSize: 10,
                        fontWeight: 700,
                        padding: '3px 8px',
                        borderRadius: 9999,
                        backgroundColor: dep.badgeBg,
                        color: dep.badgeColor,
                        display: 'inline-block',
                      }}
                    >
                      {dep.status.replace(/_/g, ' ')}
                    </span>
                    {dep.status === 'GAGAL_KLASIFIKASI' && (
                      <div style={{ marginTop: 4 }}>
                        <button
                          type="button"
                          onClick={() => handleRetryClassification(dep.id)}
                          style={{
                            padding: '3px 8px',
                            borderRadius: 6,
                            border: 'none',
                            backgroundColor: '#dc2626',
                            color: '#ffffff',
                            fontSize: 10,
                            fontWeight: 700,
                            cursor: 'pointer',
                          }}
                        >
                          Kirim Ulang Foto (FR-13)
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </section>
      </div>
    </div>
  );
};

export default MemberOverviewPage;
