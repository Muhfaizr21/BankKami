import React from 'react';
import { EnterpriseDropdown } from '../components/StaffVisuals';

const CORRECTION_REASON_TEMPLATES = [
  {
    tag: 'Salah Ketik Desimal',
    text: 'Salah ketik angka desimal jarum timbangan duduk setelah setoran terkonfirmasi.',
  },
  {
    tag: 'Potongan Tara Karung',
    text: 'Penyesuaian potongan tara karung goni basah saat penimbangan fisik.',
  },
  {
    tag: 'Rekonsiliasi Buku Pos',
    text: 'Koreksi selisih pencatatan buku timbang fisik dengan mutasi saldo warga.',
  },
];

/**
 * StaffBalanceCorrectionPage - Halaman 5: Pengajuan Koreksi Saldo (/staff/balance-corrections)
 * Terhubung sinkron dengan Controller: backend/internal/controller/pengurus/koreksi_saldo/pengajuan_koreksi.go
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
  // Cari saldo anggota terpilih untuk pratinjau kalkulasi sebelum/sesudah koreksi
  const selectedMemberObj =
    membersList.find((m) => corrMember.includes(m.code)) || membersList[0] || { balanceKg: 14.8, name: 'Bu Sari' };
  const currentBalance = selectedMemberObj.balanceKg || 0;
  const deltaAmount = parseFloat(corrVal) || 0;
  const signedDelta = corrSign === '-' ? -deltaAmount : deltaAmount;
  const projectedBalance = Math.max(0, parseFloat((currentBalance + signedDelta).toFixed(1)));
  const reasonLen = corrReason.trim().length;
  const reasonPct = Math.min(100, Math.round((reasonLen / 10) * 100));

  const memberDropdownOptions = membersList.map((m) => {
    const initials = m.name
      .split(' ')
      .filter(Boolean)
      .map((n) => n[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();
    return {
      value: `${m.code} (${m.name})`,
      label: `${m.code} — ${m.name}`,
      sublabel: `${m.rt} • ${m.totalDeposits}x Setoran Terverifikasi`,
      badge: `Saldo: ${m.balanceKg} kg`,
      badgeBg: '#e6f6ec',
      badgeColor: '#15803d',
      avatarText: initials,
      avatarBg: m.status.includes('Manual') ? '#6d4ce6' : '#1f7a46',
    };
  });

  const depositRefOptions = historyList.map((h) => ({
    value: h.id,
    label: `${h.id} — ${h.category}`,
    sublabel: `${h.member} • ${h.date}`,
    code: h.id.split('-')[0] || 'SET',
    codeBg: '#eef8f1',
    codeColor: '#1e5e36',
    badge: `${h.weightKg} kg`,
    badgeBg: '#f1f5f9',
    badgeColor: '#1e293b',
  }));

  return (
    <div className="stf-page">
      <section className="flw-hero-card">
        <div className="flw-hero-banner" style={{ minHeight: 88, padding: '14px 20px' }}>
          <div>
            <div className="flw-hero-hello">Pembukuan Append-Only & Dual-Control • FR-40, FR-41, FR-42</div>
            <div className="flw-hero-name" style={{ fontSize: 20 }}>
              <span>Pengajuan Koreksi Saldo Dua Orang (Pengurus sebagai Maker)</span>
            </div>
            <div className="flw-hero-quote" style={{ fontStyle: 'normal' }}>
              Karena tabel mutasi_saldo bersifat append-only (FR-40), kesalahan catat berat diperbaiki melalui pengajuan tiket yang wajib diotorisasi Superadmin (FR-42).
            </div>
          </div>
          <span
            style={{
              backgroundColor: '#fef3c7',
              padding: '6px 13px',
              borderRadius: 9999,
              fontSize: 11,
              fontWeight: 800,
              color: '#92400e',
              border: '1px solid #fde68a',
              whiteSpace: 'nowrap',
            }}
          >
            🔒 Dual-Control: Pengurus Tidak Dapat Menyetujui Sendiri
          </span>
        </div>
      </section>

      {/* Stepper Alur Dual-Control Maker-Checker */}
      <div className="stf-workflow-bar">
        <div className="stf-workflow-step">
          <div className="stf-step-num" style={{ backgroundColor: '#1f7a46', color: '#ffffff' }}>1</div>
          <div>
            <div style={{ fontSize: 12, fontWeight: 800, color: '#16221a' }}>Pengurus Mengajukan (Maker)</div>
            <div style={{ fontSize: 10.5, color: '#5c6b61' }}>Input delta berat (+/- kg) & alasan tertulis &gt;= 10 karakter</div>
          </div>
        </div>
        <div className="stf-workflow-step">
          <div className="stf-step-num" style={{ backgroundColor: '#fef3c7', color: '#92400e', border: '1px solid #fde68a' }}>2</div>
          <div>
            <div style={{ fontSize: 12, fontWeight: 800, color: '#16221a' }}>Otorisasi Superadmin (Checker)</div>
            <div style={{ fontSize: 10.5, color: '#5c6b61' }}>Pemeriksaan silang oleh akun berbeda (`pengaju_id != penyetuju_id`)</div>
          </div>
        </div>
        <div className="stf-workflow-step">
          <div className="stf-step-num" style={{ backgroundColor: '#eef8f1', color: '#1e5e36', border: '1px solid #cce8d6' }}>3</div>
          <div>
            <div style={{ fontSize: 12, fontWeight: 800, color: '#16221a' }}>Entri Baru Mutasi Ledger</div>
            <div style={{ fontSize: 10.5, color: '#5c6b61' }}>Menulis baris baru `KOREKSI_DUA_ORANG` dalam transaksi ACID</div>
          </div>
        </div>
      </div>

      {errorMsg && (
        <div
          style={{
            backgroundColor: '#fef2f2',
            border: '1.5px solid #fca5a5',
            color: '#991b1b',
            padding: '11px 15px',
            borderRadius: 12,
            fontSize: 12.5,
            fontWeight: 600,
          }}
        >
          {errorMsg}
        </div>
      )}

      <div className="flw-subpage-grid">
        {/* KIRI: FORMULIR PENGAJUAN KOREKSI SALDO (FR-41) */}
        <section className="flw-card">
          <div className="flw-card-header">
            <h2 className="flw-card-title">1. Formulir Pengajuan Tiket Koreksi Saldo (FR-41)</h2>
          </div>

          <form onSubmit={handleCorrectionSubmit} style={{ display: 'grid', gap: 14 }}>
            <div className="flw-form-row-2">
              <div>
                <label className="stf-field-label">
                  <span>Pilih Anggota Warga</span>
                  <span style={{ fontSize: 10.5, color: '#15803d', fontWeight: 700 }}>Buku Pos RW 04</span>
                </label>
                <EnterpriseDropdown
                  value={corrMember}
                  onChange={setCorrMember}
                  options={memberDropdownOptions}
                  searchable={true}
                  searchPlaceholder="Cari nama warga atau kode ANG..."
                  headerLabel="Pilih Anggota Terdampak"
                />
              </div>

              <div>
                <label className="stf-field-label">
                  <span>Referensi Setoran Terkait</span>
                  <span style={{ fontSize: 10.5, color: '#64756a', fontWeight: 600 }}>Arsip Transaksi</span>
                </label>
                <EnterpriseDropdown
                  value={corrRef}
                  onChange={setCorrRef}
                  options={depositRefOptions}
                  searchable={true}
                  searchPlaceholder="Cari kode SET / MAN..."
                  headerLabel="Pilih Transaksi Setoran"
                />
              </div>
            </div>

            <div className="flw-form-row-2">
              <div>
                <label className="stf-field-label">Arah Penyesuaian Saldo:</label>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                  <button
                    type="button"
                    onClick={() => setCorrSign('+')}
                    style={{
                      height: 44,
                      padding: '0 10px',
                      borderRadius: 11,
                      border: corrSign === '+' ? '2px solid #1f7a46' : '1.5px solid #d4e0d8',
                      backgroundColor: corrSign === '+' ? '#eef9f2' : '#ffffff',
                      color: '#194d2e',
                      fontWeight: 800,
                      fontSize: 12.5,
                      cursor: 'pointer',
                      transition: 'all 130ms ease',
                    }}
                  >
                    + Tambah Saldo
                  </button>
                  <button
                    type="button"
                    onClick={() => setCorrSign('-')}
                    style={{
                      height: 44,
                      padding: '0 10px',
                      borderRadius: 11,
                      border: corrSign === '-' ? '2px solid #dc2626' : '1.5px solid #d4e0d8',
                      backgroundColor: corrSign === '-' ? '#fef2f2' : '#ffffff',
                      color: '#991b1b',
                      fontWeight: 800,
                      fontSize: 12.5,
                      cursor: 'pointer',
                      transition: 'all 130ms ease',
                    }}
                  >
                    − Kurangi Saldo
                  </button>
                </div>
              </div>

              <div>
                <label className="stf-field-label">Nominal Selisih Berat:</label>
                <div className="stf-scale-box">
                  <button
                    type="button"
                    className="stf-scale-btn"
                    onClick={() =>
                      setCorrVal((v) => Math.max(0.1, parseFloat((parseFloat(v || 0.2) - 0.1).toFixed(1))).toString())
                    }
                  >
                    −
                  </button>
                  <div className="stf-scale-readout-wrap">
                    <input
                      type="number"
                      step="0.1"
                      min="0.1"
                      className="stf-scale-readout"
                      value={corrVal}
                      onChange={(e) => setCorrVal(e.target.value)}
                    />
                    <span className="stf-scale-unit">kg</span>
                  </div>
                  <button
                    type="button"
                    className="stf-scale-btn"
                    onClick={() =>
                      setCorrVal((v) => parseFloat((parseFloat(v || 0.2) + 0.1).toFixed(1)).toString())
                    }
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            {/* Kalkulasi Pratinjau Dampak Saldo */}
            <div className="stf-impact-grid">
              <div>
                <div style={{ color: '#5c6b61', fontSize: 10.5, marginBottom: 2 }}>Saldo Terkonfirmasi Saat Ini</div>
                <strong style={{ fontSize: 15, color: '#16221a' }}>{currentBalance.toFixed(1)} kg</strong>
              </div>
              <div>
                <div style={{ color: '#5c6b61', fontSize: 10.5, marginBottom: 2 }}>Delta Pengajuan Koreksi</div>
                <strong style={{ fontSize: 15, color: corrSign === '+' ? '#15803d' : '#dc2626' }}>
                  {corrSign}{deltaAmount.toFixed(1)} kg
                </strong>
              </div>
              <div>
                <div style={{ color: '#5c6b61', fontSize: 10.5, marginBottom: 2 }}>Estimasi Setelah Disetujui</div>
                <strong style={{ fontSize: 15, color: '#1e5e36' }}>{projectedBalance.toFixed(1)} kg</strong>
              </div>
            </div>

            <div>
              <div className="stf-field-label">
                <span>Alasan Tertulis Wajib (Min. 10 Karakter - FR-41)</span>
                <span
                  style={{
                    fontSize: 10.5,
                    fontWeight: 800,
                    padding: '2px 8px',
                    borderRadius: 999,
                    backgroundColor: reasonLen >= 10 ? '#dcfce7' : '#fef3c7',
                    color: reasonLen >= 10 ? '#15803d' : '#b45309',
                  }}
                >
                  {reasonLen} / 10 karakter
                </span>
              </div>
              <textarea
                rows={3}
                className="stf-textarea"
                value={corrReason}
                onChange={(e) => setCorrReason(e.target.value)}
                placeholder="Jelaskan bukti dan alasan salah catat berat setelah setoran terlanjur dikonfirmasi..."
              />
              <div style={{ height: 4, borderRadius: 999, backgroundColor: '#e6efe9', overflow: 'hidden', marginTop: 5 }}>
                <div
                  style={{
                    width: `${reasonPct}%`,
                    height: '100%',
                    backgroundColor: reasonLen >= 10 ? '#16a34a' : '#f59e0b',
                    transition: 'width 150ms ease',
                  }}
                />
              </div>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 7 }}>
                {CORRECTION_REASON_TEMPLATES.map((tpl) => (
                  <button
                    key={tpl.tag}
                    type="button"
                    className={`stf-ghost-btn ${corrReason === tpl.text ? 'is-active' : ''}`}
                    style={{ fontSize: 10.5, padding: '4px 9px' }}
                    onClick={() => setCorrReason(tpl.text)}
                  >
                    <strong style={{ color: '#186037' }}>[{tpl.tag}]</strong> {tpl.text}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              className="flw-promo-btn"
              style={{ justifyContent: 'center', padding: '12px 18px', fontSize: 13 }}
            >
              Kirim Tiket Pengajuan Koreksi ke Superadmin (FR-41) →
            </button>
          </form>
        </section>

        {/* KANAN: DAFTAR STATUS PENGAJUAN KOREKSI */}
        <section className="flw-card">
          <div className="flw-card-header">
            <h2 className="flw-card-title">2. Monitor Tiket Koreksi Saldo Pos RW 04</h2>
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
                  : { bg: '#fee2e2', color: '#b91c1c' };

              return (
                <div
                  key={c.id}
                  style={{
                    padding: 14,
                    borderRadius: 14,
                    backgroundColor: '#f8fbf9',
                    border: '1px solid #e2ece5',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, marginBottom: 6 }}>
                    <div>
                      <strong style={{ fontSize: 13.5, color: '#16221a' }}>{c.id}</strong>
                      <span style={{ fontSize: 12, fontWeight: 700, marginLeft: 8, color: '#2b3a30' }}>{c.member}</span>
                    </div>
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
                      {c.status}
                    </span>
                  </div>

                  <div style={{ fontSize: 12, color: '#2b3a30', marginBottom: 5 }}>
                    Referensi Setoran: <strong>{c.depositRef}</strong> • Delta Koreksi:{' '}
                    <strong style={{ color: String(c.deltaKg).startsWith('+') ? '#15803d' : '#dc2626' }}>
                      {c.deltaKg}
                    </strong>
                  </div>
                  <div style={{ fontSize: 11.5, color: '#4d5e53', fontStyle: 'italic' }}>"{c.reason}"</div>
                  <div
                    style={{
                      fontSize: 10.5,
                      color: '#6e7f74',
                      marginTop: 8,
                      paddingTop: 6,
                      borderTop: '1px solid #e7efea',
                      display: 'flex',
                      justifyContent: 'space-between',
                      flexWrap: 'wrap',
                      gap: 6,
                    }}
                  >
                    <span>{c.checkerNote}</span>
                    <span>{c.submittedAt}</span>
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
