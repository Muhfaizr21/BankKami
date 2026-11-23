import React from 'react';

/**
 * StaffVerificationQueuePage - Halaman 2: Antrean Verifikasi (/staff/queue)
 * 100% Sesuai FITUR.md Bab 3.2.2 (FR-30..FR-35, Bab 7.2)
 */
export const StaffVerificationQueuePage = ({
  queue,
  filteredQueue,
  queueFilter,
  setQueueFilter,
  setSelectedQueueId,
  activeItem,
  physicalWeight,
  setPhysicalWeight,
  physicalCategory,
  setPhysicalCategory,
  splitMixedMaterial,
  setSplitMixedMaterial,
  secondaryCategory,
  setSecondaryCategory,
  secondaryWeight,
  setSecondaryWeight,
  reasonText,
  setReasonText,
  errorMsg,
  setErrorMsg,
  handleDecision,
  setActiveTab,
}) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      {/* 4 Kartu Filter Urutan Prioritas Otomatis (FR-30) */}
      <div className="flw-stat-row" style={{ padding: 0, backgroundColor: 'transparent' }}>
        <div
          className="flw-stat-pill is-green"
          onClick={() => setQueueFilter('ALL')}
          style={{
            cursor: 'pointer',
            backgroundColor: '#ffffff',
            borderColor: queueFilter === 'ALL' ? '#237443' : '#e6eee8',
          }}
        >
          <div className="flw-stat-icon" style={{ backgroundColor: '#2ea866' }}>
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <rect width="18" height="18" x="3" y="3" rx="4" />
              <path d="m9 12 2 2 4-4" />
            </svg>
          </div>
          <div>
            <div className="flw-stat-label">Total Antrean Pos</div>
            <div className="flw-stat-val">{queue.length} Setoran</div>
            <div className="flw-stat-sub" style={{ color: '#21834b' }}>
              Urutan Prioritas FR-30
            </div>
          </div>
        </div>

        <div
          className="flw-stat-pill is-purple"
          onClick={() => setQueueFilter('PERLU_PERHATIAN')}
          style={{
            cursor: 'pointer',
            backgroundColor: '#ffffff',
            borderColor: queueFilter === 'PERLU_PERHATIAN' ? '#d97706' : '#e6eee8',
          }}
        >
          <div className="flw-stat-icon" style={{ backgroundColor: '#d97706' }}>
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" x2="12" y1="8" y2="12" />
              <line x1="12" x2="12.01" y1="16" y2="16" />
            </svg>
          </div>
          <div>
            <div className="flw-stat-label">1. Perlu Perhatian</div>
            <div className="flw-stat-val">
              {queue.filter((q) => q.priorityGroup === 'PERLU_PERHATIAN').length} Setoran
            </div>
            <div className="flw-stat-sub" style={{ color: '#b45309' }}>
              Skor AI &lt; 0.70 / Timeout (FR-22)
            </div>
          </div>
        </div>

        <div
          className="flw-stat-pill is-pink"
          onClick={() => setQueueFilter('INDIKASI_DUPLIKAT')}
          style={{
            cursor: 'pointer',
            backgroundColor: '#ffffff',
            borderColor: queueFilter === 'INDIKASI_DUPLIKAT' ? '#dc2626' : '#e6eee8',
          }}
        >
          <div className="flw-stat-icon" style={{ backgroundColor: '#dc2626' }}>
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <rect width="14" height="14" x="8" y="8" rx="2" />
              <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
            </svg>
          </div>
          <div>
            <div className="flw-stat-label">2. Indikasi Duplikat</div>
            <div className="flw-stat-val">
              {queue.filter((q) => q.priorityGroup === 'INDIKASI_DUPLIKAT').length} Setoran
            </div>
            <div className="flw-stat-sub" style={{ color: '#dc2626' }}>
              Kemiripan pHash (FR-35)
            </div>
          </div>
        </div>

        <div
          className="flw-stat-pill is-emerald"
          onClick={() => setQueueFilter('SIAP_TIMBANG')}
          style={{
            cursor: 'pointer',
            backgroundColor: '#ffffff',
            borderColor: queueFilter === 'SIAP_TIMBANG' ? '#2e9e6b' : '#e6eee8',
          }}
        >
          <div className="flw-stat-icon" style={{ backgroundColor: '#2e9e6b' }}>
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
          <div>
            <div className="flw-stat-label">3. Siap Timbang</div>
            <div className="flw-stat-val">
              {queue.filter((q) => q.priorityGroup === 'SIAP_TIMBANG').length} Setoran
            </div>
            <div className="flw-stat-sub" style={{ color: '#1f7a4c' }}>
              Confidence AI &gt;= 0.70
            </div>
          </div>
        </div>
      </div>

      {/* Filter Bar & Concurrency Guard Banner */}
      <section className="flw-card" style={{ padding: '12px 16px' }}>
        <div className="flw-filter-bar">
          <div className="flw-filter-pills">
            {[
              { id: 'ALL', label: `Semua Antrean (${queue.length})` },
              { id: 'PERLU_PERHATIAN', label: '1. Perlu Perhatian (< 0.70)' },
              { id: 'INDIKASI_DUPLIKAT', label: '2. Indikasi Duplikat (pHash)' },
              { id: 'SIAP_TIMBANG', label: '3. Siap Timbang (>= 0.70)' },
            ].map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setQueueFilter(f.id)}
                className={`flw-filter-pill ${queueFilter === f.id ? 'is-active' : ''}`}
              >
                {f.label}
              </button>
            ))}
          </div>
          <div style={{ fontSize: 11.5, color: '#5c6b61', fontWeight: 600 }}>
            🛡️ Optimistic Locking (ARCHITECTURE Bab 4.3): Mengirim parameter version untuk mencegah kredit ganda (HTTP 409).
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

      {filteredQueue.length === 0 ? (
        <section className="flw-card" style={{ padding: 36, textAlign: 'center', color: '#495a4f' }}>
          <div style={{ fontSize: 16, fontWeight: 800, color: '#16221a', marginBottom: 4 }}>
            Tidak Ada Antrean pada Kategori Ini
          </div>
          <div style={{ fontSize: 12.5 }}>
            Seluruh setoran warga pada filter ini telah selesai ditimbang dan diverifikasi.
          </div>
        </section>
      ) : (
        <div className="flw-subpage-grid">
          {/* LEFT COLUMN: DAFTAR ANTREAN PRIORITAS */}
          <section className="flw-card">
            <div className="flw-card-header">
              <h2 className="flw-card-title">Daftar Antrean Meja Timbang Pos RW 04</h2>
              <button type="button" className="flw-promo-btn" onClick={() => setActiveTab('manual')}>
                + Input Setoran Manual
              </button>
            </div>

            <div style={{ display: 'grid', gap: 10 }}>
              {filteredQueue.map((item) => {
                const isSel = item.id === activeItem?.id;
                const badgeStyle =
                  item.priorityGroup === 'INDIKASI_DUPLIKAT'
                    ? { bg: '#fee2e2', color: '#dc2626' }
                    : item.priorityGroup === 'PERLU_PERHATIAN'
                    ? { bg: '#fef3c7', color: '#b45309' }
                    : { bg: '#dcfce7', color: '#15803d' };

                return (
                  <div
                    key={item.id}
                    onClick={() => {
                      setSelectedQueueId(item.id);
                      setPhysicalWeight(String(item.estimatedWeightKg));
                      setPhysicalCategory(item.category);
                      setErrorMsg('');
                    }}
                    style={{
                      padding: 14,
                      borderRadius: 14,
                      backgroundColor: isSel ? '#eef9f2' : '#f7faf8',
                      border: isSel ? '2px solid #237443' : '1px solid #e3ece6',
                      cursor: 'pointer',
                      transition: 'all 140ms ease',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 6 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <strong style={{ fontSize: 14, color: '#16221a' }}>{item.id}</strong>
                        <code style={{ fontSize: 10.5, color: '#5c6b61', backgroundColor: '#ffffff', padding: '1px 6px', borderRadius: 5, border: '1px solid #dce6df' }}>
                          v{item.version}
                        </code>
                      </div>
                      <span
                        style={{
                          fontSize: 10.5,
                          fontWeight: 700,
                          padding: '3px 9px',
                          borderRadius: 9999,
                          backgroundColor: badgeStyle.bg,
                          color: badgeStyle.color,
                        }}
                      >
                        {item.priorityLabel}
                      </span>
                    </div>

                    <div style={{ fontSize: 13, fontWeight: 700, color: '#18241c' }}>
                      {item.memberName} ({item.memberCode})
                    </div>

                    <div
                      style={{
                        marginTop: 8,
                        paddingTop: 8,
                        borderTop: '1px solid rgba(0,0,0,0.06)',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        fontSize: 11.5,
                        color: '#4a5950',
                        flexWrap: 'wrap',
                        gap: 6,
                      }}
                    >
                      <span>
                        Prediksi AI: <strong>{item.category}</strong> ({item.estimatedWeightKg} kg)
                      </span>
                      <span>
                        Confidence:{' '}
                        <strong style={{ color: item.confidence < 0.7 ? '#b45309' : '#1f7a4c' }}>
                          {(item.confidence * 100).toFixed(0)}%
                        </strong>{' '}
                        • {item.submittedAt}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* RIGHT COLUMN: PANEL PEMERIKSAAN & 4 TOMBOL KEPUTUSAN PENGURUS (FR-31..FR-35) */}
          {activeItem && (
            <section className="flw-card">
              <div className="flw-card-header">
                <div>
                  <h2 className="flw-card-title">
                    Panel Pemeriksaan & Keputusan: {activeItem.id} ({activeItem.memberName})
                  </h2>
                  <div style={{ fontSize: 11, color: '#68776d', marginTop: 2 }}>
                    Berkas Foto: <code>{activeItem.photoName}</code> • Concurrency Version: <code>v{activeItem.version}</code>
                  </div>
                </div>
              </div>

              {/* Kartu Bukti Foto & Sidik pHash */}
              <div
                style={{
                  background: 'linear-gradient(135deg, #102a20 0%, #194432 100%)',
                  borderRadius: 15,
                  padding: 15,
                  color: '#ffffff',
                  marginBottom: 12,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8, flexWrap: 'wrap', gap: 6 }}>
                  <span style={{ fontSize: 11, color: '#9ee6b8', fontWeight: 700 }}>
                    ● Hasil Bacaan Kamera AI: {activeItem.category}
                  </span>
                  <span
                    style={{
                      fontSize: 10.5,
                      fontWeight: 800,
                      padding: '2px 8px',
                      borderRadius: 9999,
                      backgroundColor: activeItem.confidence < 0.7 ? 'rgba(245, 158, 11, 0.28)' : 'rgba(46, 168, 102, 0.3)',
                      color: activeItem.confidence < 0.7 ? '#fde68a' : '#7ef2a9',
                    }}
                  >
                    Skor Kepercayaan: {(activeItem.confidence * 100).toFixed(0)}% (Threshold 70%)
                  </span>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, fontSize: 11.5, color: '#d2e8dc' }}>
                  <div>
                    Estimasi Berat AI: <strong style={{ color: '#ffffff' }}>{activeItem.estimatedWeightKg} kg</strong>
                  </div>
                  <div>
                    Cek pHash (FR-35):{' '}
                    <strong style={{ color: activeItem.isDuplicate ? '#fca5a5' : '#86efac' }}>
                      {activeItem.pHashDistance}
                    </strong>
                  </div>
                </div>
              </div>

              {/* Detail Peringatan Sistem */}
              <div
                style={{
                  padding: '10px 12px',
                  borderRadius: 11,
                  backgroundColor: activeItem.isDuplicate ? '#fee2e2' : '#fef3c7',
                  border: `1px solid ${activeItem.isDuplicate ? '#fecaca' : '#fde68a'}`,
                  color: activeItem.isDuplicate ? '#991b1b' : '#854d0e',
                  fontSize: 11.5,
                  fontWeight: 600,
                  marginBottom: 12,
                }}
              >
                {activeItem.warningDetail}
              </div>

              {/* Form Input Berat Timbangan Duduk Fisik & Kategori Material */}
              <div className="flw-form-row-2" style={{ marginBottom: 10 }}>
                <div>
                  <label style={{ display: 'block', fontSize: 11.5, fontWeight: 700, marginBottom: 4 }}>
                    Kategori Material Aktual (FR-32):
                  </label>
                  <select
                    value={physicalCategory}
                    onChange={(e) => setPhysicalCategory(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '9px 11px',
                      borderRadius: 10,
                      border: '1px solid #cbd8cf',
                      fontSize: 12.5,
                      fontWeight: 600,
                    }}
                  >
                    <option value="Plastik PET (Bening)">Plastik PET (Bening)</option>
                    <option value="Kertas & Kardus">Kertas & Kardus</option>
                    <option value="Kaleng Logam / Aluminium">Kaleng Logam / Aluminium</option>
                    <option value="Kaca / Botol Beling">Kaca / Botol Beling</option>
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: 11.5, fontWeight: 700, marginBottom: 4 }}>
                    Berat Timbangan Duduk Fisik (kg):
                  </label>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button
                      type="button"
                      onClick={() =>
                        setPhysicalWeight((w) => Math.max(0.1, parseFloat((parseFloat(w || 1) - 0.2).toFixed(1))).toString())
                      }
                      style={{
                        width: 34,
                        height: 36,
                        borderRadius: 9,
                        border: '1px solid #cbd8cf',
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
                      value={physicalWeight}
                      onChange={(e) => setPhysicalWeight(e.target.value)}
                      style={{
                        flex: 1,
                        padding: '7px 10px',
                        borderRadius: 9,
                        border: '1.5px solid #237443',
                        fontSize: 14,
                        fontWeight: 800,
                        textAlign: 'center',
                        minWidth: 0,
                      }}
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setPhysicalWeight((w) => parseFloat((parseFloat(w || 1) + 0.2).toFixed(1)).toString())
                      }
                      style={{
                        width: 34,
                        height: 36,
                        borderRadius: 9,
                        border: '1px solid #cbd8cf',
                        backgroundColor: '#f7faf8',
                        fontWeight: 800,
                        cursor: 'pointer',
                      }}
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              {/* Opsi Pecah Baris Material Campur ke setoran_baris (FITUR.md Bab 3.2.2) */}
              <div style={{ marginBottom: 10 }}>
                <label style={{ display: 'inline-flex', alignItems: 'center', gap: 7, fontSize: 11.5, fontWeight: 700, color: '#1e5e36', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={splitMixedMaterial}
                    onChange={(e) => setSplitMixedMaterial(e.target.checked)}
                  />
                  Pecah baris material campur ke tabel setoran_baris (Opsional)
                </label>

                {splitMixedMaterial && (
                  <div className="flw-form-row-2" style={{ marginTop: 8, padding: 10, borderRadius: 10, backgroundColor: '#f3f7f4', border: '1px solid #dce6df' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: 11, fontWeight: 700, marginBottom: 3 }}>
                        Material Baris ke-2:
                      </label>
                      <select
                        value={secondaryCategory}
                        onChange={(e) => setSecondaryCategory(e.target.value)}
                        style={{ width: '100%', padding: '7px 9px', borderRadius: 8, border: '1px solid #cbd8cf', fontSize: 12 }}
                      >
                        <option value="Plastik PET (Bening)">Plastik PET (Bening)</option>
                        <option value="Kertas & Kardus">Kertas & Kardus</option>
                        <option value="Kaleng Logam / Aluminium">Kaleng Logam / Aluminium</option>
                        <option value="Kaca / Botol Beling">Kaca / Botol Beling</option>
                      </select>
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: 11, fontWeight: 700, marginBottom: 3 }}>
                        Berat Fisik Baris ke-2 (kg):
                      </label>
                      <input
                        type="number"
                        step="0.1"
                        value={secondaryWeight}
                        onChange={(e) => setSecondaryWeight(e.target.value)}
                        style={{ width: '100%', padding: '7px 9px', borderRadius: 8, border: '1px solid #cbd8cf', fontSize: 12, fontWeight: 700, boxSizing: 'border-box' }}
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Alasan Tertulis Wajib Minimal 10 Karakter (FR-32) */}
              <div style={{ marginBottom: 12 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4, flexWrap: 'wrap', gap: 4 }}>
                  <label style={{ fontSize: 11.5, fontWeight: 700 }}>
                    Alasan Tertulis (Wajib &gt;= 10 Karakter untuk Koreksi/Tolak - FR-32):
                  </label>
                  <span
                    style={{
                      fontSize: 10.5,
                      fontWeight: 800,
                      color: reasonText.trim().length >= 10 ? '#15803d' : '#b45309',
                    }}
                  >
                    {reasonText.trim().length} / 10 karakter minimum
                  </span>
                </div>
                <textarea
                  rows={2}
                  value={reasonText}
                  onChange={(e) => setReasonText(e.target.value)}
                  placeholder="Tulis alasan koreksi berat/kategori atau alasan penolakan setoran..."
                  style={{
                    width: '100%',
                    padding: 9,
                    borderRadius: 10,
                    border: '1px solid #cbd8cf',
                    fontSize: 12,
                    boxSizing: 'border-box',
                  }}
                />
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 5 }}>
                  {[
                    'Selisih tara kantong dan ikatan tali rafia 0.3 kg.',
                    'Sebagian kardus lembap sehingga berat dikoreksi.',
                    'Sampah basah dan tercampur residu dapur (ditolak).',
                  ].map((preset, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setReasonText(preset)}
                      style={{
                        padding: '2px 8px',
                        borderRadius: 6,
                        border: '1px solid #dce6df',
                        backgroundColor: '#f7faf8',
                        color: '#4a5950',
                        fontSize: 10,
                        fontWeight: 600,
                        cursor: 'pointer',
                      }}
                    >
                      + "{preset.slice(0, 28)}..."
                    </button>
                  ))}
                </div>
              </div>

              {/* 4 Tombol Keputusan Pengurus Sesuai FITUR.md Bab 3.2.2 */}
              <div className="flw-form-row-2">
                <button
                  type="button"
                  disabled={activeItem.isDuplicate}
                  onClick={() => handleDecision('KONFIRMASI')}
                  className="flw-promo-btn"
                  style={{
                    justifyContent: 'center',
                    padding: '10px 14px',
                    fontSize: 12,
                    opacity: activeItem.isDuplicate ? 0.4 : 1,
                  }}
                >
                  1. Konfirmasi Sesuai Hasil (FR-33)
                </button>

                <button
                  type="button"
                  onClick={() => handleDecision('KOREKSI')}
                  style={{
                    padding: '10px 14px',
                    borderRadius: 9999,
                    border: 'none',
                    backgroundColor: '#2563eb',
                    color: '#ffffff',
                    fontSize: 12,
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                >
                  2. Koreksi Kategori / Berat (FR-32)
                </button>

                <button
                  type="button"
                  onClick={() => handleDecision('TOLAK')}
                  style={{
                    padding: '10px 14px',
                    borderRadius: 9999,
                    border: 'none',
                    backgroundColor: '#dc2626',
                    color: '#ffffff',
                    fontSize: 12,
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                >
                  3. Tolak Setoran (FR-32)
                </button>

                <button
                  type="button"
                  onClick={() => handleDecision('DUPLIKAT')}
                  style={{
                    padding: '10px 14px',
                    borderRadius: 9999,
                    border: 'none',
                    backgroundColor: '#7c2d12',
                    color: '#ffffff',
                    fontSize: 12,
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                >
                  4. Tetapkan Duplikat (FR-35)
                </button>
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
};

export default StaffVerificationQueuePage;
