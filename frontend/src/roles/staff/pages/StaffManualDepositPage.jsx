import React from 'react';

/**
 * StaffManualDepositPage - Halaman 3: Input Setoran Manual (/staff/deposits/manual)
 * 100% Sesuai FITUR.md Bab 3.2.3 (FR-34, FR-82)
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
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <section className="flw-hero-card">
        <div className="flw-hero-banner" style={{ minHeight: 90, padding: '14px 20px' }}>
          <div>
            <div className="flw-hero-hello">Pelayanan Meja Timbang Tanpa Foto Ponsel • FR-34 & FR-82</div>
            <div className="flw-hero-name" style={{ fontSize: 21 }}>
              <span>Input Setoran Manual (Warga Lansia / Tanpa HP)</span>
            </div>
            <div className="flw-hero-quote" style={{ fontStyle: 'normal' }}>
              Setoran manual tetap masuk ke alur antrean verifikasi dan otomatis diberi penanda audit "tanpa verifikasi kedua" (FR-82).
            </div>
          </div>
          <span
            style={{
              backgroundColor: 'rgba(255,255,255,0.88)',
              padding: '6px 12px',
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
        {/* LEFT: FORMULIR SETORAN MANUAL */}
        <section className="flw-card">
          <div className="flw-card-header">
            <h2 className="flw-card-title">1. Formulir Pencatatan Setoran Manual Meja Pos</h2>
          </div>

          <form onSubmit={handleManualSubmit} style={{ display: 'grid', gap: 14 }}>
            <div>
              <label style={{ display: 'block', fontSize: 12, fontWeight: 700, marginBottom: 5 }}>
                Pilih Anggota Warga Terdaftar di Pos RW 04:
              </label>
              <select
                value={manualMember}
                onChange={(e) => setManualMember(e.target.value)}
                style={{
                  width: '100%',
                  padding: '10px 12px',
                  borderRadius: 11,
                  border: '1px solid #d5e2d9',
                  backgroundColor: '#f7faf8',
                  fontSize: 12.5,
                  fontWeight: 600,
                }}
              >
                {membersList.map((m) => (
                  <option key={m.code} value={`${m.code} (${m.name} - ${m.rt})`}>
                    {m.code} - {m.name} ({m.rt} • {m.status})
                  </option>
                ))}
              </select>
            </div>

            {/* Pemilih Cepat Kategori Material */}
            <div>
              <label style={{ display: 'block', fontSize: 12, fontWeight: 700, marginBottom: 6 }}>
                Pilih Kategori Material Sampah:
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
                        padding: '10px',
                        borderRadius: 12,
                        border: isPicked ? `2px solid ${mc.color}` : '1px solid #e1ebe4',
                        backgroundColor: isPicked ? mc.bg : '#ffffff',
                        textAlign: 'left',
                        cursor: 'pointer',
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                        <span
                          style={{
                            fontSize: 10,
                            fontWeight: 800,
                            padding: '2px 6px',
                            borderRadius: 6,
                            backgroundColor: mc.color,
                            color: '#ffffff',
                          }}
                        >
                          {mc.code}
                        </span>
                        {isPicked && <span style={{ fontSize: 12, fontWeight: 800, color: mc.color }}>✓</span>}
                      </div>
                      <div style={{ fontSize: 12, fontWeight: 700, color: '#16221a' }}>{mc.name}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flw-form-row-2">
              <div>
                <label style={{ display: 'block', fontSize: 12, fontWeight: 700, marginBottom: 5 }}>
                  Berat Timbangan Duduk Fisik (kg):
                </label>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button
                    type="button"
                    onClick={() =>
                      setManualKg((w) => Math.max(0.5, parseFloat((parseFloat(w || 1) - 0.5).toFixed(1))).toString())
                    }
                    style={{
                      width: 38,
                      height: 38,
                      borderRadius: 10,
                      border: '1px solid #d5e2d9',
                      backgroundColor: '#f7faf8',
                      fontWeight: 800,
                      cursor: 'pointer',
                    }}
                  >
                    -
                  </button>
                  <input
                    type="number"
                    step="0.1"
                    min="0.1"
                    value={manualKg}
                    onChange={(e) => setManualKg(e.target.value)}
                    style={{
                      flex: 1,
                      padding: '8px 12px',
                      borderRadius: 10,
                      border: '1.5px solid #237443',
                      fontSize: 15,
                      fontWeight: 800,
                      textAlign: 'center',
                      minWidth: 0,
                    }}
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setManualKg((w) => parseFloat((parseFloat(w || 1) + 0.5).toFixed(1)).toString())
                    }
                    style={{
                      width: 38,
                      height: 38,
                      borderRadius: 10,
                      border: '1px solid #d5e2d9',
                      backgroundColor: '#f7faf8',
                      fontWeight: 800,
                      cursor: 'pointer',
                    }}
                  >
                    +
                  </button>
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: 12, fontWeight: 700, marginBottom: 5 }}>
                  Catatan Opsional Meja Pos:
                </label>
                <input
                  type="text"
                  value={manualNote}
                  onChange={(e) => setManualNote(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '10px 12px',
                    borderRadius: 10,
                    border: '1px solid #d5e2d9',
                    fontSize: 12.5,
                    boxSizing: 'border-box',
                  }}
                />
              </div>
            </div>

            <button
              type="submit"
              className="flw-promo-btn"
              style={{ justifyContent: 'center', padding: '12px 18px', fontSize: 13 }}
            >
              Masukkan Setoran Manual ke Antrean Verifikasi →
            </button>
          </form>
        </section>

        {/* RIGHT: PRATINJAU TIKET MANUAL & ATURAN AUDIT FR-82 */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <section className="flw-card">
            <div className="flw-card-header">
              <h2 className="flw-card-title">2. Pratinjau Tiket Setoran Manual & Jejak Audit</h2>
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
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                <span style={{ fontSize: 11, color: '#9ee6b8', fontWeight: 700 }}>● Pencatatan Tanpa Foto HP</span>
                <span
                  style={{
                    fontSize: 10,
                    fontWeight: 800,
                    padding: '2px 8px',
                    borderRadius: 9999,
                    backgroundColor: 'rgba(245, 158, 11, 0.28)',
                    color: '#fde68a',
                  }}
                >
                  Flag Audit FR-82
                </span>
              </div>
              <div style={{ fontSize: 16, fontWeight: 800, marginBottom: 4 }}>{manualMember}</div>
              <div style={{ fontSize: 13, color: '#c4dfd0' }}>
                Material: <strong>{manualCat}</strong> • Berat Fisik: <strong>{manualKg} kg</strong>
              </div>
            </div>

            <div style={{ display: 'grid', gap: 7, fontSize: 11.5 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '7px 10px', borderRadius: 9, backgroundColor: '#f7faf8' }}>
                <span style={{ color: '#5c6b61' }}>Petugas Pencatat:</span>
                <strong>Pak Dedi (Pos RW 04 Melati)</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '7px 10px', borderRadius: 9, backgroundColor: '#fef3c7' }}>
                <span style={{ color: '#92400e' }}>Penanda Audit Otomatis (FR-82):</span>
                <strong style={{ color: '#92400e' }}>"tanpa verifikasi kedua"</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '7px 10px', borderRadius: 9, backgroundColor: '#eef9f2' }}>
                <span style={{ color: '#194d2e' }}>Alur Tujuan (FR-34):</span>
                <strong style={{ color: '#1f7a4c' }}>Masuk Antrean Verifikasi Pos</strong>
              </div>
            </div>
          </section>

          <section className="flw-card">
            <div className="flw-card-header" style={{ marginBottom: 6 }}>
              <h2 className="flw-card-title">Daftar Cepat Warga Lansia / Tanpa HP</h2>
            </div>
            <div style={{ display: 'grid', gap: 7 }}>
              {membersList
                .filter((m) => m.status.includes('Manual'))
                .map((m) => (
                  <div
                    key={m.code}
                    onClick={() => setManualMember(`${m.code} (${m.name} - ${m.rt})`)}
                    style={{
                      padding: '9px 11px',
                      borderRadius: 10,
                      backgroundColor: '#f7faf8',
                      border: '1px solid #e3ece6',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      cursor: 'pointer',
                      fontSize: 12,
                    }}
                  >
                    <div>
                      <strong>
                        {m.code} • {m.name}
                      </strong>{' '}
                      ({m.rt})
                    </div>
                    <span style={{ fontSize: 11, fontWeight: 700, color: '#21834b' }}>Pilih Warga →</span>
                  </div>
                ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default StaffManualDepositPage;
