import React from 'react';
import { HeroPersonaPortrait } from '../../../components/flowora/FloworaIcons';
import { QuickActionSvgIcon, Staff5W1HAnalyticsMatrix } from '../components/StaffVisuals';

/**
 * StaffOverviewPage - Halaman 1: Ringkasan Pos Hari Ini (/staff/dashboard)
 * Terhubung sinkron dengan Controller: backend/internal/controller/pengurus/ringkasan_pos/dashboard_pos.go
 */
export const StaffOverviewPage = ({
  queue,
  historyList,
  corrections,
  membersList = [],
  setActiveTab,
  setQueueFilter,
  totalWeightToday = 48.2,
  displayName = 'Pak Dedi',
  unitName = 'Pos RW 04 Melati',
}) => {
  const countPerluPerhatian = queue.filter((q) => q.priorityGroup === 'PERLU_PERHATIAN').length;
  const countDuplikat = queue.filter((q) => q.priorityGroup === 'INDIKASI_DUPLIKAT').length;
  const countSiapTimbang = queue.filter((q) => q.priorityGroup === 'SIAP_TIMBANG').length;
  const pendingCorrections = corrections.filter((c) => c.status === 'Diajukan').length;

  const openPriorityQueue = (prio) => {
    if (setQueueFilter) setQueueFilter(prio);
    setActiveTab('queue');
  };

  return (
    <div className="stf-page">
      {/* HERO CARD PENGURUS POS + 4 METRIK HARIAN POS */}
      <section className="flw-hero-card">
        <div className="flw-hero-banner">
          <div className="flw-hero-left">
            <div className="flw-hero-portrait">
              <HeroPersonaPortrait role="pengurus" />
            </div>
            <div className="flw-hero-greeting">
              <div className="flw-hero-hello">Operasional Meja Timbang • {unitName}</div>
              <div className="flw-hero-name">
                <span>{displayName}</span>
                <span
                  style={{
                    fontSize: 11,
                    fontWeight: 700,
                    padding: '3px 10px',
                    borderRadius: 9999,
                    backgroundColor: 'rgba(25, 77, 46, 0.12)',
                    color: '#194d2e',
                  }}
                >
                  Sesi Sabtu Pagi Aktif
                </span>
              </div>
              <div className="flw-hero-quote" style={{ fontStyle: 'normal' }}>
                Verifikasi timbangan duduk fisik, pencatatan manual warga lansia, dan pembukuan mutasi pos.
              </div>
            </div>
          </div>

          <div className="flw-hero-right">
            <div
              style={{
                backgroundColor: 'rgba(255,255,255,0.9)',
                padding: '7px 13px',
                borderRadius: 9999,
                border: '1px solid #cce8d6',
                fontSize: 11.5,
                fontWeight: 700,
                color: '#194d2e',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 7,
              }}
            >
              <span style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: '#16a34a' }} />
              <span>AI Worker: Aktif (Ambang Kepercayaan 0.70)</span>
            </div>
            <button
              type="button"
              onClick={() => openPriorityQueue('ALL')}
              className="flw-promo-btn"
              style={{ padding: '9px 16px', fontSize: 12.5 }}
            >
              Buka Meja Verifikasi ({queue.length} Antrean) →
            </button>
          </div>
        </div>

        {/* 4 Metrik Harian Pos */}
        <div className="flw-stat-row">
          <div className="flw-stat-pill is-green" onClick={() => openPriorityQueue('ALL')} style={{ cursor: 'pointer' }}>
            <div className="flw-stat-icon" style={{ backgroundColor: '#228b4e' }}>
              <QuickActionSvgIcon type="queue" />
            </div>
            <div>
              <div className="flw-stat-label">Menunggu Verifikasi</div>
              <div className="flw-stat-val">{queue.length} Setoran</div>
              <div className="flw-stat-sub" style={{ color: '#1e6e3e' }}>
                {countPerluPerhatian} Perhatian • {countDuplikat} Duplikat
              </div>
            </div>
          </div>

          <div className="flw-stat-pill is-purple" onClick={() => setActiveTab('history')} style={{ cursor: 'pointer' }}>
            <div className="flw-stat-icon" style={{ backgroundColor: '#6d4ce6' }}>
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>
            <div>
              <div className="flw-stat-label">Selesai Ditimbang</div>
              <div className="flw-stat-val">{historyList.length + 11} Setoran</div>
              <div className="flw-stat-sub" style={{ color: '#5b3cc4' }}>
                Tercatat di Mutasi Ledger
              </div>
            </div>
          </div>

          <div className="flw-stat-pill is-emerald" onClick={() => setActiveTab('report')} style={{ cursor: 'pointer' }}>
            <div className="flw-stat-icon" style={{ backgroundColor: '#1f8a5c' }}>
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M12 3v18M5 8h14" />
                <circle cx="12" cy="12" r="9" />
              </svg>
            </div>
            <div>
              <div className="flw-stat-label">Tonase Fisik Hari Ini</div>
              <div className="flw-stat-val">{totalWeightToday.toFixed(1)} kg</div>
              <div className="flw-stat-sub" style={{ color: '#186b46' }}>
                Timbangan Duduk Pos RW 04
              </div>
            </div>
          </div>

          <div className="flw-stat-pill is-pink" onClick={() => setActiveTab('correction')} style={{ cursor: 'pointer' }}>
            <div className="flw-stat-icon" style={{ backgroundColor: '#e14d7c' }}>
              <QuickActionSvgIcon type="correction" />
            </div>
            <div>
              <div className="flw-stat-label">Tiket Koreksi Saldo</div>
              <div className="flw-stat-val">{pendingCorrections} Tiket</div>
              <div className="flw-stat-sub" style={{ color: '#be3460' }}>
                Menunggu Otorisasi Superadmin
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MATRIKS ANALITIK CHART 5W + 1H ENTERPRISE */}
      <Staff5W1HAnalyticsMatrix
        queue={queue}
        historyList={historyList}
        corrections={corrections}
        membersList={membersList}
        totalWeightToday={totalWeightToday}
        setActiveTab={setActiveTab}
        openPriorityQueue={openPriorityQueue}
      />

      {/* BARIS TENGAH: 3 KARTU OPERASIONAL POS */}
      <div className="flw-mid-row">
        {/* 1. Komposisi Tonase Harian per Kategori */}
        <section className="flw-card">
          <div className="flw-card-header">
            <h2 className="flw-card-title">Komposisi Tonase Harian per Material</h2>
            <span style={{ fontSize: 11.5, fontWeight: 800, color: '#1e6e3e' }}>{totalWeightToday.toFixed(1)} kg</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 14, flex: 1 }}>
            <div style={{ position: 'relative', width: 106, height: 106, flexShrink: 0 }}>
              <svg width="106" height="106" viewBox="0 0 42 42">
                <circle cx="21" cy="21" r="15.915" fill="none" stroke="#edf2ef" strokeWidth="4.8" />
                <circle cx="21" cy="21" r="15.915" fill="none" stroke="#1f8a4c" strokeWidth="4.8" strokeDasharray="46 54" strokeDashoffset="25" />
                <circle cx="21" cy="21" r="15.915" fill="none" stroke="#2563eb" strokeWidth="4.8" strokeDasharray="38 62" strokeDashoffset="-21" />
                <circle cx="21" cy="21" r="15.915" fill="none" stroke="#7c3aed" strokeWidth="4.8" strokeDasharray="11 89" strokeDashoffset="-59" />
              </svg>
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <span style={{ fontSize: 15, fontWeight: 800, color: '#142219' }}>{totalWeightToday.toFixed(1)}</span>
                <span style={{ fontSize: 9.5, fontWeight: 700, color: '#64756b' }}>KG FISIK</span>
              </div>
            </div>

            <div style={{ display: 'grid', gap: 8, flex: 1 }}>
              {[
                { name: 'Kertas & Kardus', kg: '22.1 kg', pct: 46, color: '#1f8a4c' },
                { name: 'Plastik PET Bening', kg: '18.4 kg', pct: 38, color: '#2563eb' },
                { name: 'Kaleng Aluminium', kg: '5.2 kg', pct: 11, color: '#7c3aed' },
                { name: 'Kaca / Botol Beling', kg: '2.5 kg', pct: 5, color: '#d97706' },
              ].map((cat) => (
                <div key={cat.name}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5, marginBottom: 3 }}>
                    <span style={{ fontWeight: 600, color: '#2a382f' }}>{cat.name}</span>
                    <strong style={{ color: '#16221a' }}>
                      {cat.kg} ({cat.pct}%)
                    </strong>
                  </div>
                  <div style={{ height: 5, borderRadius: 999, backgroundColor: '#edf3ef', overflow: 'hidden' }}>
                    <div style={{ width: `${cat.pct}%`, height: '100%', backgroundColor: cat.color, borderRadius: 999 }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 2. Matriks Urutan Prioritas Antrean Verifikasi */}
        <section className="flw-card">
          <div className="flw-card-header">
            <h2 className="flw-card-title">Prioritas Antrean Meja Timbang</h2>
            <button type="button" className="flw-view-all" onClick={() => openPriorityQueue('ALL')}>
              Buka Workbench →
            </button>
          </div>
          <div style={{ display: 'grid', gap: 8, flex: 1 }}>
            <div
              onClick={() => openPriorityQueue('PERLU_PERHATIAN')}
              style={{
                padding: '10px 12px',
                borderRadius: 12,
                backgroundColor: '#fffbeb',
                border: '1px solid #fde68a',
                borderLeft: '4px solid #f59e0b',
                cursor: 'pointer',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <div>
                <div style={{ fontSize: 12, fontWeight: 800, color: '#92400e' }}>1. Perlu Perhatian (Prioritas Utama)</div>
                <div style={{ fontSize: 10.5, color: '#78350f' }}>Skor bacaan AI &lt; 0.70 / Pencahayaan redup</div>
              </div>
              <span style={{ fontSize: 16, fontWeight: 800, color: '#92400e', padding: '2px 9px', borderRadius: 8, backgroundColor: '#fef3c7' }}>
                {countPerluPerhatian}
              </span>
            </div>

            <div
              onClick={() => openPriorityQueue('INDIKASI_DUPLIKAT')}
              style={{
                padding: '10px 12px',
                borderRadius: 12,
                backgroundColor: '#fef2f2',
                border: '1px solid #fecaca',
                borderLeft: '4px solid #ef4444',
                cursor: 'pointer',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <div>
                <div style={{ fontSize: 12, fontWeight: 800, color: '#991b1b' }}>2. Indikasi Duplikat Citra (pHash)</div>
                <div style={{ fontSize: 10.5, color: '#7f1d1d' }}>Kemiripan tinggi • Konfirmasi dikunci sampai cek fisik</div>
              </div>
              <span style={{ fontSize: 16, fontWeight: 800, color: '#991b1b', padding: '2px 9px', borderRadius: 8, backgroundColor: '#fee2e2' }}>
                {countDuplikat}
              </span>
            </div>

            <div
              onClick={() => openPriorityQueue('SIAP_TIMBANG')}
              style={{
                padding: '10px 12px',
                borderRadius: 12,
                backgroundColor: '#f2fbf5',
                border: '1px solid #cce8d6',
                borderLeft: '4px solid #10b981',
                cursor: 'pointer',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <div>
                <div style={{ fontSize: 12, fontWeight: 800, color: '#164e2e' }}>3. Siap Timbang Normal (&gt;= 0.70)</div>
                <div style={{ fontSize: 10.5, color: '#2b593c' }}>Lolos verifikasi citra & siap konfirmasi fisik</div>
              </div>
              <span style={{ fontSize: 16, fontWeight: 800, color: '#164e2e', padding: '2px 9px', borderRadius: 8, backgroundColor: '#dcfce7' }}>
                {countSiapTimbang}
              </span>
            </div>
          </div>
        </section>

        {/* 3. Pintasan Modul Operasional Pos RW 04 */}
        <section className="flw-card">
          <div className="flw-card-header">
            <h2 className="flw-card-title">Pintasan Modul Operasional Pos</h2>
          </div>
          <div className="flw-quick-grid">
            {[
              { label: 'Meja Verifikasi', sub: `${queue.length} antrean`, tab: 'queue', type: 'queue', bg: '#f2fbf5', border: '#d3ecdc', iconBg: '#1f8349' },
              { label: 'Setoran Manual', sub: 'Warga lansia', tab: 'manual', type: 'manual', bg: '#f5f3ff', border: '#e4dffc', iconBg: '#6d4ce6' },
              { label: 'Arsip Setoran', sub: `${historyList.length} riwayat`, tab: 'history', type: 'history', bg: '#eff6ff', border: '#d8e8ff', iconBg: '#2563eb' },
              { label: 'Koreksi Saldo', sub: 'Dual-control', tab: 'correction', type: 'correction', bg: '#fdf2f6', border: '#fadbe5', iconBg: '#db2777' },
              { label: 'Daftar Anggota', sub: '6 warga aktif', tab: 'members', type: 'members', bg: '#fffbeb', border: '#fde68a', iconBg: '#d97706' },
              { label: 'Laporan CSV/PDF', sub: 'Rekap bulanan', tab: 'report', type: 'report', bg: '#f0fdf4', border: '#bbf7d0', iconBg: '#15803d' },
            ].map((q) => (
              <button
                key={q.tab}
                type="button"
                className="flw-quick-tile"
                style={{ backgroundColor: q.bg, borderColor: q.border, padding: '10px 8px' }}
                onClick={() => setActiveTab(q.tab)}
              >
                <div
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: 10,
                    backgroundColor: q.iconBg,
                    color: '#ffffff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <QuickActionSvgIcon type={q.type} />
                </div>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: 11.5, fontWeight: 700, color: '#18241c', lineHeight: 1.2 }}>{q.label}</div>
                  <div style={{ fontSize: 9.5, color: '#627368', fontWeight: 600, marginTop: 1 }}>{q.sub}</div>
                </div>
              </button>
            ))}
          </div>
        </section>
      </div>

      {/* BARIS BAWAH: LOG VERIFIKASI HARI INI & MONITOR TIKET KOREKSI SALDO */}
      <div className="flw-lower-row">
        <section className="flw-card">
          <div className="flw-card-header">
            <h2 className="flw-card-title">Log Verifikasi Meja Timbang Hari Ini</h2>
            <button type="button" className="flw-view-all" onClick={() => setActiveTab('history')}>
              Lihat Semua Arsip ({historyList.length}) →
            </button>
          </div>
          <div className="stf-table-wrap">
            <table className="stf-table">
              <thead>
                <tr>
                  <th>Kode & Waktu</th>
                  <th>Anggota Penyetor</th>
                  <th>Material</th>
                  <th style={{ textAlign: 'right' }}>AI vs Fisik</th>
                  <th>Status Keputusan</th>
                </tr>
              </thead>
              <tbody>
                {historyList.slice(0, 4).map((h) => {
                  const badge =
                    h.status.includes('Ditolak') || h.status.includes('Duplikat')
                      ? { bg: '#fee2e2', color: '#b91c1c' }
                      : h.status.includes('Dikoreksi')
                      ? { bg: '#dbeafe', color: '#1d4ed8' }
                      : { bg: '#dcfce7', color: '#15803d' };

                  return (
                    <tr key={h.id} onClick={() => setActiveTab('history')} style={{ cursor: 'pointer' }}>
                      <td>
                        <strong style={{ color: '#142018' }}>{h.id}</strong>
                        <div style={{ fontSize: 10.5, color: '#6e7f74' }}>{h.date}</div>
                      </td>
                      <td style={{ fontWeight: 600 }}>{h.member}</td>
                      <td>{h.category}</td>
                      <td style={{ textAlign: 'right', fontWeight: 700 }}>
                        <span style={{ color: '#78887e', fontWeight: 500, fontSize: 11.5 }}>{h.estimatedKg} kg → </span>
                        <strong style={{ color: '#142018' }}>{h.weightKg} kg</strong>
                      </td>
                      <td>
                        <span
                          style={{
                            fontSize: 10.5,
                            fontWeight: 700,
                            padding: '3px 9px',
                            borderRadius: 9999,
                            backgroundColor: badge.bg,
                            color: badge.color,
                          }}
                        >
                          {h.status}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        <section className="flw-card">
          <div className="flw-card-header">
            <h2 className="flw-card-title">Status Tiket Koreksi Saldo (Maker-Checker)</h2>
            <button type="button" className="flw-view-all" onClick={() => setActiveTab('correction')}>
              + Buat Tiket Koreksi →
            </button>
          </div>
          <div style={{ display: 'grid', gap: 9, flex: 1 }}>
            {corrections.slice(0, 3).map((c) => {
              const badge =
                c.status === 'Diajukan'
                  ? { bg: '#fef3c7', color: '#b45309' }
                  : c.status === 'Disetujui'
                  ? { bg: '#dcfce7', color: '#15803d' }
                  : { bg: '#fee2e2', color: '#b91c1c' };

              return (
                <div
                  key={c.id}
                  onClick={() => setActiveTab('correction')}
                  style={{
                    padding: '10px 13px',
                    borderRadius: 12,
                    backgroundColor: '#f8fbf9',
                    border: '1px solid #e3ede6',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 10,
                    cursor: 'pointer',
                  }}
                >
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 700, color: '#16221a' }}>
                      {c.id} • {c.member}{' '}
                      <span style={{ color: String(c.deltaKg).startsWith('+') ? '#15803d' : '#dc2626', fontWeight: 800 }}>
                        ({c.deltaKg})
                      </span>
                    </div>
                    <div style={{ fontSize: 11, color: '#5b6c61', marginTop: 2 }}>{c.reason}</div>
                  </div>
                  <span
                    style={{
                      fontSize: 10,
                      fontWeight: 700,
                      padding: '3px 9px',
                      borderRadius: 9999,
                      backgroundColor: badge.bg,
                      color: badge.color,
                      flexShrink: 0,
                    }}
                  >
                    {c.status}
                  </span>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};

export default StaffOverviewPage;
