import React from 'react';

/**
 * MemberNewDepositPage - Halaman 2: Setoran Baru (/member/deposits/new)
 * 100% Sesuai FITUR.md Bab 2.2.2 (FR-10, FR-11, FR-21, FR-23, FR-50, FR-51)
 */
export const MemberNewDepositPage = ({
  errorMsg,
  setErrorMsg,
  selectedPos,
  setSelectedPos,
  selectedSession,
  setSelectedSession,
  category,
  setCategory,
  weightEstimate,
  setWeightEstimate,
  checkClean,
  setCheckClean,
  checkBright,
  setCheckBright,
  fileInfo,
  setFileInfo,
  materialCatalog,
  handleFileUpload,
  handleApplyPreset,
  handleSubmitDeposit,
  setActiveTab,
}) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      {/* Top Banner Setoran Baru */}
      <section className="flw-hero-card">
        <div className="flw-hero-banner" style={{ minHeight: 92, padding: '14px 20px' }}>
          <div>
            <div className="flw-hero-hello">Formulir Setoran Sampah Terpilah Warga • FR-10, FR-11, FR-50, FR-51</div>
            <div className="flw-hero-name" style={{ fontSize: 21 }}>
              <span>Unggah Foto Sampah & Estimasi Kamera AI</span>
            </div>
            <div className="flw-hero-quote" style={{ fontStyle: 'normal' }}>
              Validasi ketat format JPG, PNG, atau HEIC (maks. 5 MB), header Idempotency-Key otomatis, dan filter dataset publik TrashNet.
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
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
              ✓ Idempotency-Key Aktif (FR-50)
            </span>
            <span
              style={{
                backgroundColor: 'rgba(255,255,255,0.88)',
                padding: '6px 12px',
                borderRadius: 9999,
                fontSize: 11,
                fontWeight: 700,
                color: '#1d4ed8',
                border: '1px solid #bfdbfe',
              }}
            >
              ✓ Filter Anti-TrashNet (FR-51)
            </span>
          </div>
        </div>
      </section>

      {errorMsg && (
        <div
          style={{
            backgroundColor: '#fee2e2',
            border: '1px solid #fca5a5',
            color: '#991b1b',
            padding: '11px 16px',
            borderRadius: 14,
            fontSize: 12.5,
            fontWeight: 600,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <span>{errorMsg}</span>
          <button
            type="button"
            onClick={() => setErrorMsg('')}
            style={{ border: 'none', background: 'transparent', fontWeight: 800, color: '#991b1b', cursor: 'pointer' }}
          >
            ✕
          </button>
        </div>
      )}

      {/* 2-Column Split: Left Form & Dropzone, Right Live AI Estimation Card */}
      <div className="flw-subpage-grid">
        {/* LEFT COLUMN: FORMULIR SETORAN BARU */}
        <section className="flw-card">
          <div className="flw-card-header">
            <h2 className="flw-card-title">1. Rincian Unit Pos, Foto Sampah, & Kategori Material</h2>
            <button type="button" className="flw-view-all" onClick={() => setActiveTab('guide')}>
              Baca Panduan Foto →
            </button>
          </div>

          <form onSubmit={handleSubmitDeposit} style={{ display: 'grid', gap: 14 }}>
            {/* Pilihan Pos & Jadwal Sesi (FR-10) */}
            <div className="flw-form-row-2">
              <div>
                <label style={{ display: 'block', fontSize: 12, fontWeight: 700, marginBottom: 5, color: '#223127' }}>
                  Unit Bank Sampah Tujuan (FR-10):
                </label>
                <select
                  value={selectedPos}
                  onChange={(e) => setSelectedPos(e.target.value)}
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
                  <option value="Pos Bank Sampah RW 04 Melati">Pos Bank Sampah RW 04 Melati (Terdaftar)</option>
                  <option value="Pos Bank Sampah RT 02 Asri">Pos Bank Sampah RT 02 Asri</option>
                  <option value="Pos Bank Sampah RT 04 Bersih">Pos Bank Sampah RT 04 Bersih</option>
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: 12, fontWeight: 700, marginBottom: 5, color: '#223127' }}>
                  Jadwal Sesi Penimbangan:
                </label>
                <select
                  value={selectedSession}
                  onChange={(e) => setSelectedSession(e.target.value)}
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
                  <option value="Sabtu Pagi (08:00 - 11:30 WIB)">Sabtu Pagi (08:00 - 11:30 WIB)</option>
                  <option value="Minggu Pagi (08:30 - 11:00 WIB)">Minggu Pagi (08:30 - 11:00 WIB)</option>
                </select>
              </div>
            </div>

            {/* Pilihan Kategori Material Interaktif */}
            <div>
              <label style={{ display: 'block', fontSize: 12, fontWeight: 700, marginBottom: 6, color: '#223127' }}>
                Pilih Kategori Awal Material Sampah:
              </label>
              <div className="flw-cat-picker-grid">
                {materialCatalog.map((mc) => {
                  const isPicked = category === mc.name;
                  return (
                    <button
                      key={mc.code}
                      type="button"
                      onClick={() => {
                        setCategory(mc.name);
                        setFileInfo((prev) => ({ ...prev, aiCategory: mc.name }));
                      }}
                      style={{
                        padding: '10px 10px',
                        borderRadius: 12,
                        border: isPicked ? `2px solid ${mc.color}` : '1px solid #e1ebe4',
                        backgroundColor: isPicked ? mc.bg : '#ffffff',
                        textAlign: 'left',
                        cursor: 'pointer',
                        transition: 'all 140ms ease',
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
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
                      <div style={{ fontSize: 12, fontWeight: 700, color: '#16221a', lineHeight: 1.25 }}>
                        {mc.name}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Dropzone Unggah / Ambil Foto Sampah (FR-10, FR-11) */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6, flexWrap: 'wrap', gap: 6 }}>
                <label style={{ fontSize: 12, fontWeight: 700, color: '#223127' }}>
                  Unggah / Ambil Foto Sampah (JPG, PNG, HEIC • Maks. 5 MB - FR-11):
                </label>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    onClick={() => handleApplyPreset('PET')}
                    style={{
                      padding: '3px 9px',
                      borderRadius: 9999,
                      border: '1px solid #cce8d6',
                      backgroundColor: '#eef9f2',
                      color: '#194d2e',
                      fontSize: 10.5,
                      fontWeight: 700,
                      cursor: 'pointer',
                    }}
                  >
                    Sampel Botol PET
                  </button>
                  <button
                    type="button"
                    onClick={() => handleApplyPreset('KARDUS')}
                    style={{
                      padding: '3px 9px',
                      borderRadius: 9999,
                      border: '1px solid #bfdbfe',
                      backgroundColor: '#eef6ff',
                      color: '#1d4ed8',
                      fontSize: 10.5,
                      fontWeight: 700,
                      cursor: 'pointer',
                    }}
                  >
                    Sampel Kardus
                  </button>
                  <button
                    type="button"
                    onClick={() => handleApplyPreset('LOWLIGHT')}
                    style={{
                      padding: '3px 9px',
                      borderRadius: 9999,
                      border: '1px solid #fde68a',
                      backgroundColor: '#fffbeb',
                      color: '#b45309',
                      fontSize: 10.5,
                      fontWeight: 700,
                      cursor: 'pointer',
                    }}
                  >
                    Uji Cahaya Redup (&lt; 0.70 - FR-22)
                  </button>
                  <button
                    type="button"
                    onClick={() => handleApplyPreset('TRASHNET')}
                    style={{
                      padding: '3px 9px',
                      borderRadius: 9999,
                      border: '1px solid #fecaca',
                      backgroundColor: '#fef2f2',
                      color: '#dc2626',
                      fontSize: 10.5,
                      fontWeight: 700,
                      cursor: 'pointer',
                    }}
                  >
                    Uji Tolak TrashNet (FR-51)
                  </button>
                  <button
                    type="button"
                    onClick={() => handleApplyPreset('GARBAGE12')}
                    style={{
                      padding: '3px 9px',
                      borderRadius: 9999,
                      border: '1px solid #fecaca',
                      backgroundColor: '#fef2f2',
                      color: '#dc2626',
                      fontSize: 10.5,
                      fontWeight: 700,
                      cursor: 'pointer',
                    }}
                  >
                    Uji Tolak 12-Class (FR-51)
                  </button>
                  <button
                    type="button"
                    onClick={() => handleApplyPreset('TACO')}
                    style={{
                      padding: '3px 9px',
                      borderRadius: 9999,
                      border: '1px solid #fecaca',
                      backgroundColor: '#fef2f2',
                      color: '#dc2626',
                      fontSize: 10.5,
                      fontWeight: 700,
                      cursor: 'pointer',
                    }}
                  >
                    Uji Tolak TACO (FR-51)
                  </button>
                </div>
              </div>

              <div
                style={{
                  border: '2px dashed #277947',
                  borderRadius: 16,
                  backgroundColor: '#f5faf7',
                  padding: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 14,
                  flexWrap: 'wrap',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  {fileInfo.previewUrl ? (
                    <img
                      src={fileInfo.previewUrl}
                      alt={fileInfo.name}
                      style={{
                        width: 58,
                        height: 46,
                        objectFit: 'cover',
                        borderRadius: 10,
                        border: '2px solid #277947',
                        flexShrink: 0,
                      }}
                    />
                  ) : (
                    <div
                      style={{
                        width: 44,
                        height: 44,
                        borderRadius: 12,
                        backgroundColor: '#277947',
                        color: '#ffffff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                        <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
                        <circle cx="12" cy="13" r="3" />
                      </svg>
                    </div>
                  )}
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 800, color: '#16221a' }}>{fileInfo.name}</div>
                    <div style={{ fontSize: 11, color: '#526b5c', marginTop: 2 }}>
                      Ukuran: <strong>{fileInfo.sizeMb}</strong> • Resolusi: <strong>{fileInfo.resolution}</strong> • Luminansi Piksel:{' '}
                      <strong>{fileInfo.meanLuminance || 145}/255</strong>
                    </div>
                  </div>
                </div>

                <label
                  style={{
                    padding: '8px 14px',
                    borderRadius: 9999,
                    backgroundColor: '#ffffff',
                    border: '1px solid #277947',
                    color: '#216e3f',
                    fontSize: 12,
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                >
                  Pilih Foto Kamera / Galeri
                  <input
                    type="file"
                    accept=".jpg,.jpeg,.png,.heic,image/jpeg,image/png,image/heic"
                    onChange={handleFileUpload}
                    style={{ display: 'none' }}
                  />
                </label>
              </div>
            </div>

            {/* Input Perkiraan Berat & Checklist Kesiapan */}
            <div className="flw-form-row-2">
              <div>
                <label style={{ display: 'block', fontSize: 12, fontWeight: 700, marginBottom: 5, color: '#223127' }}>
                  Perkiraan Berat Sampah (kg):
                </label>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button
                    type="button"
                    onClick={() =>
                      setWeightEstimate((w) => Math.max(0.5, parseFloat((parseFloat(w || 1) - 0.5).toFixed(1))).toString())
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
                    value={weightEstimate}
                    onChange={(e) => setWeightEstimate(e.target.value)}
                    style={{
                      flex: 1,
                      padding: '8px 12px',
                      borderRadius: 10,
                      border: '1.5px solid #277947',
                      fontSize: 15,
                      fontWeight: 800,
                      textAlign: 'center',
                      minWidth: 0,
                    }}
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setWeightEstimate((w) => parseFloat((parseFloat(w || 1) + 0.5).toFixed(1)).toString())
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

              <div style={{ display: 'grid', gap: 6, fontSize: 11.5, color: '#2c3d32', alignContent: 'center' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <input type="checkbox" checked={checkClean} onChange={(e) => setCheckClean(e.target.checked)} />
                  Sampah sudah dibilas bersih & kering (bebas sisa cairan).
                </label>
                <label style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <input type="checkbox" checked={checkBright} onChange={(e) => setCheckBright(e.target.checked)} />
                  Foto diambil di luar kantong gelap dengan cahaya cukup.
                </label>
              </div>
            </div>

            <button
              type="submit"
              disabled={!checkClean || !checkBright}
              className="flw-promo-btn"
              style={{
                justifyContent: 'center',
                padding: '12px 20px',
                fontSize: 13.5,
                opacity: checkClean && checkBright ? 1 : 0.5,
              }}
            >
              Kirim Setoran ke Antrean Verifikasi Pengurus →
            </button>
          </form>
        </section>

        {/* RIGHT COLUMN: KARTU ESTIMASI KAMERA AI (FR-21 & FR-23) */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <section className="flw-card">
            <div className="flw-card-header">
              <h2 className="flw-card-title">2. Kartu Estimasi Kamera AI (FR-21 & FR-23)</h2>
            </div>

            {/* Label Wajib FR-23 */}
            <div
              style={{
                backgroundColor: '#fef3c7',
                border: '1px solid #fde68a',
                color: '#92400e',
                padding: '9px 12px',
                borderRadius: 11,
                fontSize: 11.5,
                fontWeight: 800,
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                marginBottom: 12,
              }}
            >
              <span>⚠️ Label Wajib FR-23:</span>
              <span>Estimasi (Menunggu Timbangan Fisik Pengurus)</span>
            </div>

            {/* Visual AI Detection Card */}
            <div
              style={{
                background: 'linear-gradient(135deg, #102a20 0%, #194432 100%)',
                borderRadius: 15,
                padding: 16,
                color: '#ffffff',
                marginBottom: 12,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                <span style={{ fontSize: 11, color: '#9ee6b8', fontWeight: 700 }}>● Hasil Bacaan Kamera AI</span>
                <span
                  style={{
                    fontSize: 10.5,
                    fontWeight: 800,
                    padding: '2px 8px',
                    borderRadius: 9999,
                    backgroundColor: 'rgba(46, 168, 102, 0.3)',
                    color: '#7ef2a9',
                  }}
                >
                  Confidence: {(fileInfo.aiConfidence * 100).toFixed(0)}% (&gt;= 0.70)
                </span>
              </div>

              <div style={{ fontSize: 18, fontWeight: 800, marginBottom: 4 }}>{category}</div>
              <div style={{ fontSize: 12, color: '#c4dfd0', marginBottom: 10 }}>
                Perkiraan Berat: <strong>{weightEstimate} kg</strong> (Belum menambah saldo resmi)
              </div>

              <div style={{ width: '100%', height: 6, backgroundColor: 'rgba(255,255,255,0.16)', borderRadius: 9999, overflow: 'hidden' }}>
                <div
                  style={{
                    width: `${fileInfo.aiConfidence * 100}%`,
                    height: '100%',
                    backgroundColor: '#4ade80',
                    borderRadius: 9999,
                  }}
                />
              </div>
            </div>

            {/* Metadata Proteksi Pengiriman & Dataset TrashNet (FR-50, FR-51) */}
            <div style={{ display: 'grid', gap: 7, fontSize: 11.5 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '7px 10px', borderRadius: 9, backgroundColor: '#f7faf8' }}>
                <span style={{ color: '#5c6b61' }}>Pemetaan CNN TrashNet:</span>
                <code style={{ fontWeight: 800, color: '#166534' }}>
                  {fileInfo.trashnetClass || 'plastic'} → {fileInfo.bankamiCode || 'PET-01'}
                </code>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '7px 10px', borderRadius: 9, backgroundColor: '#f7faf8' }}>
                <span style={{ color: '#5c6b61' }}>Idempotency-Key (FR-50):</span>
                <code style={{ fontWeight: 700, color: '#18241c' }}>{fileInfo.idempotencyKey}</code>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '7px 10px', borderRadius: 9, backgroundColor: '#f7faf8' }}>
                <span style={{ color: '#5c6b61' }}>Sidik SHA-256 & pHash:</span>
                <code style={{ fontWeight: 700, color: '#18241c' }}>
                  {fileInfo.sha256.slice(0, 12)}... / {fileInfo.phash || 'a4c9e120'}
                </code>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  padding: '7px 10px',
                  borderRadius: 9,
                  backgroundColor: fileInfo.isTrashNetBlocked ? '#fee2e2' : '#eef9f2',
                }}
              >
                <span style={{ color: fileInfo.isTrashNetBlocked ? '#991b1b' : '#194d2e' }}>
                  Blacklist Dataset TrashNet (FR-51):
                </span>
                <strong style={{ color: fileInfo.isTrashNetBlocked ? '#dc2626' : '#1f7a4c' }}>
                  {fileInfo.isTrashNetBlocked ? 'TERBLOKIR (Match TrashNet Supabase)' : 'Lolos (Foto Asli Warga)'}
                </strong>
              </div>
            </div>
          </section>

          <section className="flw-card">
            <div className="flw-card-header" style={{ marginBottom: 6 }}>
              <h2 className="flw-card-title">Aturan Kepatuhan Setoran Warga</h2>
            </div>
            <div style={{ fontSize: 11.5, color: '#4a5950', lineHeight: 1.55, display: 'grid', gap: 6 }}>
              <div>
                1. <strong>Bukan Penentu Saldo Akhir:</strong> Angka estimasi kamera AI hanya membantu prapemeriksaan antrean pos.
              </div>
              <div>
                2. <strong>Verifikasi Timbangan Duduk:</strong> Saldo baru masuk ke buku tabungan setelah ditimbang fisik dan dikonfirmasi oleh Pengurus Pos RW.
              </div>
              <div>
                3. <strong>Kunci Data (FR-14):</strong> Setoran yang sudah dikirim tidak dapat diedit atau dihapus untuk menjaga keutuhan jejak audit.
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default MemberNewDepositPage;
