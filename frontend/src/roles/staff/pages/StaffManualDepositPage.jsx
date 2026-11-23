import React from 'react';
import { WasteIllustrationSvg } from '../components/StaffVisuals';

/**
 * StaffManualDepositPage - Halaman 3: Input Setoran Manual (/staff/deposits/manual)
 * Terhubung sinkron dengan Controller: backend/internal/controller/pengurus/setoran_manual/input_manual.go
 */
export const StaffManualDepositPage = ({
  manualMember,
  setManualMember,
  manualCat,
  setManualCat,
  manualKg,
  setManualKg,
  manualNote,
  setManualNote,
  membersList,
  materialCatalog,
  handleManualSubmit,
}) => {
  return (
    <div className="stf-page">
      <section className="flw-hero-card">
        <div className="flw-hero-banner" style={{ minHeight: 88, padding: '14px 20px' }}>
          <div>
            <div className="flw-hero-hello">Pelayanan Meja Timbang Tanpa Ponsel • FR-34 & FR-82</div>
            <div className="flw-hero-name" style={{ fontSize: 20 }}>
              <span>Input Setoran Manual (Warga Lansia / Tanpa Kamera HP)</span>
            </div>
            <div className="flw-hero-quote" style={{ fontStyle: 'normal' }}>
              Setoran manual tetap masuk ke antrean verifikasi pos dan otomatis diberi penanda audit "tanpa verifikasi kedua" (FR-82).
            </div>
          </div>
          <span
            style={{
              backgroundColor: 'rgba(255,255,255,0.9)',
              padding: '6px 13px',
              borderRadius: 9999,
              fontSize: 11,
              fontWeight: 700,
              color: '#194d2e',
              border: '1px solid #cce8d6',
            }}
          >
            ✓ Penanda Audit FR-82 Otomatis
          </span>
        </div>
      </section>

      <div className="flw-subpage-grid">
        {/* KIRI: FORMULIR SETORAN MANUAL */}
        <section className="flw-card">
          <div className="flw-card-header">
            <div>
              <h2 className="flw-card-title">1. Formulir Pencatatan Fisik Meja Timbang</h2>
              <div style={{ fontSize: 11, color: '#68776d', marginTop: 2 }}>
                Pilih warga penyetor, kategori material terpilah, dan berat hasil timbangan duduk
              </div>
            </div>
          </div>

          <form onSubmit={handleManualSubmit} style={{ display: 'grid', gap: 14 }}>
            <div>
              <label className="stf-field-label">
                <span>Pilih Anggota Warga Terdaftar di Pos RW 04</span>
                <span style={{ fontSize: 10.5, color: '#1f7a46' }}>{membersList.length} Warga Aktif</span>
              </label>
              <select
                className="stf-select"
                value={manualMember}
                onChange={(e) => setManualMember(e.target.value)}
              >
                {membersList.map((m) => (
                  <option key={m.code} value={`${m.code} (${m.name} - ${m.rt})`}>
                    {m.code} — {m.name} ({m.rt} • {m.status})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="stf-field-label">
                <span>Pilih Kategori Material Sampah Terpilah</span>
              </label>
              <div className="flw-cat-picker-grid">
                {materialCatalog.map((mc) => {
                  const isPicked = manualCat === mc.name;
                  return (
                    <button
                      key={mc.code}
                      type="button"
                      onClick={() => setManualCat(mc.name)}
                      style={{
                        padding: '11px 10px',
                        borderRadius: 12,
                        border: isPicked ? `2px solid ${mc.color}` : '1.5px solid #e1ebe4',
                        backgroundColor: isPicked ? mc.bg : '#ffffff',
                        textAlign: 'left',
                        cursor: 'pointer',
                        transition: 'all 130ms ease',
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 5 }}>
                        <span
                          style={{
                            fontSize: 10,
                            fontWeight: 800,
                            padding: '2px 7px',
                            borderRadius: 6,
                            backgroundColor: mc.color,
                            color: '#ffffff',
                          }}
                        >
                          {mc.code}
                        </span>
                        {isPicked && <span style={{ fontSize: 12, fontWeight: 800, color: mc.color }}>✓</span>}
                      </div>
                      <div style={{ fontSize: 12, fontWeight: 700, color: '#16221a', lineHeight: 1.25 }}>{mc.name}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flw-form-row-2">
              <div>
                <label className="stf-field-label">
                  <span>Berat Timbangan Duduk Fisik (kg)</span>
                </label>
                <div className="stf-scale-box">
                  <button
                    type="button"
                    className="stf-scale-btn"
                    onClick={() =>
                      setManualKg((w) => Math.max(0.5, parseFloat((parseFloat(w || 1) - 0.5).toFixed(1))).toString())
                    }
                  >
                    −
                  </button>
                  <input
                    type="number"
                    step="0.1"
                    min="0.1"
                    className="stf-scale-readout"
                    value={manualKg}
                    onChange={(e) => setManualKg(e.target.value)}
                  />
                  <button
                    type="button"
                    className="stf-scale-btn"
                    onClick={() =>
                      setManualKg((w) => parseFloat((parseFloat(w || 1) + 0.5).toFixed(1)).toString())
                    }
                  >
                    +
                  </button>
                </div>
                <div style={{ display: 'flex', gap: 5, marginTop: 6 }}>
                  {['1.5', '2.5', '3.5', '5.0'].map((presetKg) => (
                    <button
                      key={presetKg}
                      type="button"
                      className="stf-ghost-btn"
                      style={{ flex: 1, justifyContent: 'center', padding: '3px 0', fontSize: 11 }}
                      onClick={() => setManualKg(presetKg)}
                    >
                      {presetKg} kg
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="stf-field-label">
                  <span>Catatan Pelayanan Meja Pos</span>
                </label>
                <textarea
                  rows={3}
                  className="stf-textarea"
                  value={manualNote}
                  onChange={(e) => setManualNote(e.target.value)}
                />
              </div>
            </div>

            <button
              type="submit"
              className="flw-promo-btn"
              style={{ justifyContent: 'center', padding: '12px 18px', fontSize: 13 }}
            >
              Simpan & Masukkan Setoran Manual ke Antrean Verifikasi →
            </button>
          </form>
        </section>

        {/* KANAN: PRATINJAU STRUK TIMBANGAN & DAFTAR CEPAT WARGA LANSIA */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <section className="flw-card">
            <div className="flw-card-header">
              <h2 className="flw-card-title">2. Pratinjau Tiket Timbangan & Jejak Audit</h2>
            </div>

            <div className="stf-vision-studio" style={{ marginBottom: 12 }}>
              <div className="stf-vision-topbar">
                <span style={{ fontSize: 11, color: '#9ee6b8', fontWeight: 700 }}>● Struk Timbangan Fisik Pos RW 04</span>
                <span
                  style={{
                    fontSize: 10,
                    fontWeight: 800,
                    padding: '2px 8px',
                    borderRadius: 9999,
                    backgroundColor: 'rgba(245, 158, 11, 0.25)',
                    color: '#fde68a',
                  }}
                >
                  Flag Audit FR-82
                </span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <div className="stf-photo-frame" style={{ width: 120, height: 96, flexShrink: 0 }}>
                  <WasteIllustrationSvg category={manualCat} isManual={true} />
                </div>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 800, marginBottom: 4 }}>{manualMember}</div>
                  <div style={{ fontSize: 12.5, color: '#c4dfd0', marginBottom: 4 }}>
                    Material: <strong style={{ color: '#ffffff' }}>{manualCat}</strong>
                  </div>
                  <div style={{ fontSize: 18, fontWeight: 800, color: '#86efac' }}>
                    Berat Fisik: {manualKg} kg
                  </div>
                </div>
              </div>
            </div>

            <div style={{ display: 'grid', gap: 7, fontSize: 11.5 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 11px', borderRadius: 9, backgroundColor: '#f7faf8' }}>
                <span style={{ color: '#5c6b61' }}>Petugas Pencatat:</span>
                <strong>Pak Dedi (Pengurus RW 04)</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 11px', borderRadius: 9, backgroundColor: '#fffbeb', border: '1px solid #fde68a' }}>
                <span style={{ color: '#92400e' }}>Penanda Audit Otomatis (FR-82):</span>
                <strong style={{ color: '#92400e' }}>"tanpa verifikasi kedua"</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 11px', borderRadius: 9, backgroundColor: '#eef9f2' }}>
                <span style={{ color: '#194d2e' }}>Alur Tujuan (FR-34):</span>
                <strong style={{ color: '#1f7a4c' }}>Masuk Antrean Verifikasi Pos</strong>
              </div>
            </div>
          </section>

          <section className="flw-card">
            <div className="flw-card-header" style={{ marginBottom: 8 }}>
              <h2 className="flw-card-title">Pilih Cepat Warga Lansia / Tanpa Ponsel</h2>
            </div>
            <div style={{ display: 'grid', gap: 8 }}>
              {membersList
                .filter((m) => m.status.includes('Manual'))
                .map((m) => {
                  const fullVal = `${m.code} (${m.name} - ${m.rt})`;
                  const isActive = manualMember === fullVal;
                  return (
                    <div
                      key={m.code}
                      onClick={() => setManualMember(fullVal)}
                      style={{
                        padding: '10px 12px',
                        borderRadius: 11,
                        backgroundColor: isActive ? '#eef9f2' : '#f8fbf9',
                        border: isActive ? '1.5px solid #1f7a46' : '1px solid #e3ece6',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        cursor: 'pointer',
                        fontSize: 12,
                      }}
                    >
                      <div>
                        <strong>{m.code} • {m.name}</strong> ({m.rt})
                        <div style={{ fontSize: 10.5, color: '#617267' }}>Saldo Terkonfirmasi: {m.balanceKg} kg</div>
                      </div>
                      <span style={{ fontSize: 11, fontWeight: 700, color: '#1f7a46' }}>
                        {isActive ? '✓ Terpilih' : 'Pilih Warga →'}
                      </span>
                    </div>
                  );
                })}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default StaffManualDepositPage;
