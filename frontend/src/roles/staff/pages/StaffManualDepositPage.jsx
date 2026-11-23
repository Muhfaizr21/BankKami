import React from 'react';
import {
  WasteIllustrationSvg,
  EnterpriseDropdown,
  MaterialCategoryIcon,
} from '../components/StaffVisuals';

const MATERIAL_DESCRIPTIONS = {
  'PET-01': 'Botol minuman plastik bening bersih tanpa label/tutup',
  'PAP-02': 'Kardus lipat kering, koran, buku, & kertas HVS',
  'MET-03': 'Kaleng minuman aluminium, kaleng susu, & wadah logam',
  'GLS-04': 'Botol kaca sirup/kecap utuh & toples beling bersih',
};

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
  const memberOptions = membersList.map((m) => {
    const initials = m.name
      .split(' ')
      .filter(Boolean)
      .map((n) => n[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();
    const isManualCitizen = m.status.includes('Manual');
    return {
      value: `${m.code} (${m.name} - ${m.rt})`,
      label: `${m.code} — ${m.name}`,
      sublabel: `${m.rt} • ${m.channel || m.status}`,
      badge: `Saldo: ${m.balanceKg} kg`,
      badgeBg: isManualCitizen ? '#f3e8ff' : '#e6f6ec',
      badgeColor: isManualCitizen ? '#6b21a8' : '#15803d',
      avatarText: initials,
      avatarBg: isManualCitizen ? '#6d4ce6' : '#1f7a46',
    };
  });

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
              backgroundColor: 'rgba(255,255,255,0.92)',
              padding: '6px 13px',
              borderRadius: 9999,
              fontSize: 11,
              fontWeight: 700,
              color: '#194d2e',
              border: '1px solid #cce8d6',
              whiteSpace: 'nowrap',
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
                Pilih warga penyetor, kategori material terpilah, dan berat hasil timbangan duduk fisik
              </div>
            </div>
          </div>

          <form onSubmit={handleManualSubmit} style={{ display: 'grid', gap: 15 }}>
            <div>
              <label className="stf-field-label">
                <span>Pilih Anggota Warga Terdaftar di Pos RW 04</span>
                <span
                  style={{
                    fontSize: 10.5,
                    fontWeight: 700,
                    color: '#15803d',
                    backgroundColor: '#eef9f2',
                    padding: '2px 8px',
                    borderRadius: 9999,
                  }}
                >
                  {membersList.length} Warga Aktif
                </span>
              </label>
              <EnterpriseDropdown
                value={manualMember}
                onChange={setManualMember}
                options={memberOptions}
                searchable={true}
                searchPlaceholder="Cari nama warga, kode ANG, atau nomor RT..."
                headerLabel="Buku Induk Anggota Pos RW 04 Melati"
              />
            </div>

            <div>
              <label className="stf-field-label">
                <span>Pilih Kategori Material Sampah Terpilah</span>
                <span style={{ fontSize: 10.5, color: '#64756a', fontWeight: 600 }}>4 Kategori Standar Pos</span>
              </label>
              <div className="flw-cat-picker-grid">
                {materialCatalog.map((mc) => {
                  const isPicked = manualCat === mc.name;
                  return (
                    <button
                      key={mc.code}
                      type="button"
                      onClick={() => setManualCat(mc.name)}
                      className={`stf-cat-card ${isPicked ? 'is-picked' : ''}`}
                      style={{
                        borderColor: isPicked ? mc.color : '#dfeae3',
                        backgroundColor: isPicked ? mc.bg : '#ffffff',
                      }}
                    >
                      <div
                        className="stf-cat-icon-box"
                        style={{
                          backgroundColor: isPicked ? '#ffffff' : mc.bg,
                          border: `1px solid ${mc.color}33`,
                        }}
                      >
                        <MaterialCategoryIcon code={mc.code} color={mc.color} />
                      </div>
                      <div className="stf-cat-body">
                        <div className="stf-cat-top">
                          <span
                            style={{
                              fontSize: 9.5,
                              fontWeight: 800,
                              padding: '2px 7px',
                              borderRadius: 6,
                              backgroundColor: mc.color,
                              color: '#ffffff',
                              letterSpacing: '0.02em',
                            }}
                          >
                            {mc.code}
                          </span>
                          <span
                            style={{
                              width: 18,
                              height: 18,
                              borderRadius: '50%',
                              border: isPicked ? `2px solid ${mc.color}` : '1.5px solid #cbd8d0',
                              backgroundColor: isPicked ? mc.color : '#ffffff',
                              color: '#ffffff',
                              display: 'inline-flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              fontSize: 10,
                              fontWeight: 800,
                            }}
                          >
                            {isPicked ? '✓' : ''}
                          </span>
                        </div>
                        <div className="stf-cat-title">{mc.name}</div>
                        <div className="stf-cat-desc">
                          {MATERIAL_DESCRIPTIONS[mc.code] || 'Material terpilah siap timbang'}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flw-form-row-2">
              <div>
                <label className="stf-field-label">
                  <span>Berat Timbangan Duduk Fisik</span>
                  <span style={{ fontSize: 10.5, color: '#1f7a46', fontWeight: 700 }}>Akurasi 0.1 kg</span>
                </label>
                <div className="stf-scale-box">
                  <button
                    type="button"
                    className="stf-scale-btn"
                    title="Kurangi 0.5 kg"
                    onClick={() =>
                      setManualKg((w) => Math.max(0.5, parseFloat((parseFloat(w || 1) - 0.5).toFixed(1))).toString())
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
                      value={manualKg}
                      onChange={(e) => setManualKg(e.target.value)}
                      aria-label="Berat Timbangan Fisik dalam Kilogram"
                    />
                    <span className="stf-scale-unit">kg</span>
                  </div>
                  <button
                    type="button"
                    className="stf-scale-btn"
                    title="Tambah 0.5 kg"
                    onClick={() =>
                      setManualKg((w) => parseFloat((parseFloat(w || 1) + 0.5).toFixed(1)).toString())
                    }
                  >
                    +
                  </button>
                </div>
                <div className="stf-preset-row">
                  {['1.5', '2.5', '3.5', '5.0'].map((presetKg) => {
                    const isCurrent = parseFloat(manualKg) === parseFloat(presetKg);
                    return (
                      <button
                        key={presetKg}
                        type="button"
                        className={`stf-preset-pill ${isCurrent ? 'is-active' : ''}`}
                        onClick={() => setManualKg(presetKg)}
                      >
                        {presetKg} kg
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="stf-field-label">
                  <span>Catatan Pelayanan Meja Pos</span>
                  <span style={{ fontSize: 10.5, color: '#64756a', fontWeight: 600 }}>Jejak FR-82</span>
                </label>
                <textarea
                  rows={3}
                  className="stf-textarea"
                  value={manualNote}
                  onChange={(e) => setManualNote(e.target.value)}
                  placeholder="Catatan kondisi fisik material di meja timbang..."
                />
                <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap', marginTop: 6 }}>
                  {[
                    { label: 'Lansia Tanpa HP', text: 'Warga lansia hadir langsung di meja timbang tanpa ponsel.' },
                    { label: 'Karung Kering Bersih', text: 'Material kering terpilah rapi, ditimbang langsung di pos RW 04.' },
                  ].map((chip) => (
                    <button
                      key={chip.label}
                      type="button"
                      className={`stf-ghost-btn ${manualNote === chip.text ? 'is-active' : ''}`}
                      style={{ fontSize: 10.5, padding: '3px 8px' }}
                      onClick={() => setManualNote(chip.text)}
                    >
                      + {chip.label}
                    </button>
                  ))}
                </div>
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

              <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
                <div className="stf-photo-frame" style={{ width: 116, height: 94, flexShrink: 0 }}>
                  <WasteIllustrationSvg category={manualCat} isManual={true} />
                </div>
                <div style={{ minWidth: 0, flex: 1 }}>
                  <div style={{ fontSize: 14.5, fontWeight: 800, marginBottom: 4, lineHeight: 1.25 }}>{manualMember}</div>
                  <div style={{ fontSize: 12, color: '#c4dfd0', marginBottom: 5 }}>
                    Material: <strong style={{ color: '#ffffff' }}>{manualCat}</strong>
                  </div>
                  <div style={{ fontSize: 18, fontWeight: 800, color: '#86efac' }}>
                    Berat Fisik: {manualKg} kg
                  </div>
                </div>
              </div>
            </div>

            <div style={{ display: 'grid', gap: 7, fontSize: 11.5 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, padding: '8px 11px', borderRadius: 9, backgroundColor: '#f7faf8' }}>
                <span style={{ color: '#5c6b61' }}>Petugas Pencatat:</span>
                <strong>Pak Dedi (Pengurus RW 04)</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, padding: '8px 11px', borderRadius: 9, backgroundColor: '#fffbeb', border: '1px solid #fde68a' }}>
                <span style={{ color: '#92400e' }}>Penanda Audit Otomatis (FR-82):</span>
                <strong style={{ color: '#92400e' }}>"tanpa verifikasi kedua"</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, padding: '8px 11px', borderRadius: 9, backgroundColor: '#eef9f2' }}>
                <span style={{ color: '#194d2e' }}>Alur Tujuan (FR-34):</span>
                <strong style={{ color: '#1f7a4c' }}>Masuk Antrean Verifikasi Pos</strong>
              </div>
            </div>
          </section>

          <section className="flw-card">
            <div className="flw-card-header" style={{ marginBottom: 8 }}>
              <h2 className="flw-card-title">Pilih Cepat Warga Lansia / Tanpa Ponsel</h2>
              <span style={{ fontSize: 10.5, fontWeight: 700, color: '#6d4ce6' }}>Prioritas Meja Pos</span>
            </div>
            <div style={{ display: 'grid', gap: 8 }}>
              {membersList
                .filter((m) => m.status.includes('Manual'))
                .map((m) => {
                  const fullVal = `${m.code} (${m.name} - ${m.rt})`;
                  const isActive = manualMember === fullVal;
                  const initials = m.name
                    .split(' ')
                    .filter(Boolean)
                    .map((n) => n[0])
                    .join('')
                    .slice(0, 2)
                    .toUpperCase();
                  return (
                    <div
                      key={m.code}
                      onClick={() => setManualMember(fullVal)}
                      style={{
                        padding: '10px 12px',
                        borderRadius: 12,
                        backgroundColor: isActive ? '#eef9f2' : '#f8fbf9',
                        border: isActive ? '1.5px solid #1f7a46' : '1px solid #e3ece6',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: 10,
                        cursor: 'pointer',
                        fontSize: 12,
                        transition: 'all 140ms ease',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
                        <span
                          className="stf-dd-avatar"
                          style={{ backgroundColor: isActive ? '#1f7a46' : '#6d4ce6' }}
                        >
                          {initials}
                        </span>
                        <div style={{ minWidth: 0 }}>
                          <div style={{ fontWeight: 700, color: '#142219', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                            {m.code} • {m.name} ({m.rt})
                          </div>
                          <div style={{ fontSize: 10.5, color: '#617267' }}>
                            Saldo Resmi: <strong>{m.balanceKg} kg</strong> • {m.totalDeposits}x Setor
                          </div>
                        </div>
                      </div>
                      <span
                        style={{
                          fontSize: 11,
                          fontWeight: 700,
                          padding: '3px 9px',
                          borderRadius: 9999,
                          backgroundColor: isActive ? '#1f7a46' : '#e9f3ec',
                          color: isActive ? '#ffffff' : '#185e35',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {isActive ? '✓ Terpilih' : 'Pilih →'}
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
