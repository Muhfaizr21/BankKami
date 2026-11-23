import React from 'react';
import { DepositPhotoPreview } from '../components/StaffVisuals';

/**
 * StaffVerificationQueuePage - Halaman 2: Antrean Verifikasi (/staff/queue)
 * Terhubung sinkron dengan Controller: backend/internal/controller/pengurus/antrean_verifikasi/verifikasi_setoran.go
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
  physicalInspected,
  setPhysicalInspected,
  errorMsg,
  setErrorMsg,
  handleDecision,
  setActiveTab,
}) => {
  const countPerluPerhatian = queue.filter((q) => q.priorityGroup === 'PERLU_PERHATIAN').length;
  const countDuplikat = queue.filter((q) => q.priorityGroup === 'INDIKASI_DUPLIKAT').length;
  const countSiapTimbang = queue.filter((q) => q.priorityGroup === 'SIAP_TIMBANG').length;

  const currentKgNum = parseFloat(physicalWeight) || (activeItem ? activeItem.estimatedWeightKg : 0);
  const diffFromAI = activeItem ? parseFloat((currentKgNum - activeItem.estimatedWeightKg).toFixed(1)) : 0;
  const isConfirmLocked = activeItem?.isDuplicate && !physicalInspected;

  return (
    <div className="stf-page">
      {/* 4 Kartu Filter Urutan Prioritas Otomatis */}
      <div className="flw-stat-row" style={{ padding: 0, backgroundColor: 'transparent' }}>
        <div
          className="flw-stat-pill is-green"
          onClick={() => setQueueFilter('ALL')}
          style={{
            cursor: 'pointer',
            backgroundColor: '#ffffff',
            border: queueFilter === 'ALL' ? '2px solid #1f7a46' : '1px solid #e3ece6',
          }}
        >
          <div className="flw-stat-icon" style={{ backgroundColor: '#228b4e' }}>
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <rect width="18" height="18" x="3" y="3" rx="4" />
              <path d="m9 12 2 2 4-4" />
            </svg>
          </div>
          <div>
            <div className="flw-stat-label">Total Antrean Pos</div>
            <div className="flw-stat-val">{queue.length} Setoran</div>
            <div className="flw-stat-sub" style={{ color: '#1f7a46' }}>
              Urutan Prioritas Otomatis
            </div>
          </div>
        </div>

        <div
          className="flw-stat-pill is-purple"
          onClick={() => setQueueFilter('PERLU_PERHATIAN')}
          style={{
            cursor: 'pointer',
            backgroundColor: '#ffffff',
            border: queueFilter === 'PERLU_PERHATIAN' ? '2px solid #d97706' : '1px solid #e3ece6',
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
            <div className="flw-stat-val">{countPerluPerhatian} Setoran</div>
            <div className="flw-stat-sub" style={{ color: '#b45309' }}>
              Skor AI &lt; 0.70 / Timeout
            </div>
          </div>
        </div>

        <div
          className="flw-stat-pill is-pink"
          onClick={() => setQueueFilter('INDIKASI_DUPLIKAT')}
          style={{
            cursor: 'pointer',
            backgroundColor: '#ffffff',
            border: queueFilter === 'INDIKASI_DUPLIKAT' ? '2px solid #dc2626' : '1px solid #e3ece6',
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
            <div className="flw-stat-val">{countDuplikat} Setoran</div>
            <div className="flw-stat-sub" style={{ color: '#dc2626' }}>
              Forensik pHash / SHA-256
            </div>
          </div>
        </div>

        <div
          className="flw-stat-pill is-emerald"
          onClick={() => setQueueFilter('SIAP_TIMBANG')}
          style={{
            cursor: 'pointer',
            backgroundColor: '#ffffff',
            border: queueFilter === 'SIAP_TIMBANG' ? '2px solid #1f8a5c' : '1px solid #e3ece6',
          }}
        >
          <div className="flw-stat-icon" style={{ backgroundColor: '#1f8a5c' }}>
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
          <div>
            <div className="flw-stat-label">3. Siap Timbang</div>
            <div className="flw-stat-val">{countSiapTimbang} Setoran</div>
            <div className="flw-stat-sub" style={{ color: '#186b46' }}>
              Confidence AI &gt;= 0.70
            </div>
          </div>
        </div>
      </div>

      {/* Filter Bar & Concurrency Guard Info */}
      <section className="flw-card" style={{ padding: '10px 16px' }}>
        <div className="flw-filter-bar">
          <div className="flw-filter-pills">
            {[
              { id: 'ALL', label: `Semua Antrean (${queue.length})` },
              { id: 'PERLU_PERHATIAN', label: `1. Perlu Perhatian (${countPerluPerhatian})` },
              { id: 'INDIKASI_DUPLIKAT', label: `2. Indikasi Duplikat (${countDuplikat})` },
              { id: 'SIAP_TIMBANG', label: `3. Siap Timbang (${countSiapTimbang})` },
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
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 11.5, color: '#4c5d52', fontWeight: 600 }}>
            <span style={{ padding: '3px 8px', borderRadius: 6, backgroundColor: '#eef8f1', color: '#1e5e36', fontWeight: 700 }}>
              OCC Guard Aktif
            </span>
            <span>Mengirim parameter version untuk mencegah verifikasi ganda (HTTP 409 Conflict)</span>
          </div>
        </div>
      </section>

      {errorMsg && (
        <div
          style={{
            backgroundColor: '#fef2f2',
            border: '1.5px solid #fca5a5',
            color: '#991b1b',
            padding: '12px 16px',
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
        <section className="flw-card" style={{ padding: 40, textAlign: 'center', color: '#495a4f' }}>
          <div style={{ fontSize: 16, fontWeight: 800, color: '#16221a', marginBottom: 6 }}>
            Antrean Verifikasi pada Filter Ini Kosong
          </div>
          <div style={{ fontSize: 12.5, marginBottom: 14 }}>
            Seluruh setoran warga pada kategori prioritas ini telah selesai ditimbang dan dicatat ke ledger mutasi_saldo.
          </div>
          <div>
            <button type="button" className="flw-promo-btn" onClick={() => setQueueFilter('ALL')}>
              Tampilkan Semua Antrean ({queue.length})
            </button>
          </div>
        </section>
      ) : (
        <div className="stf-workbench-grid">
          {/* KOLOM KIRI: DAFTAR ANTREAN PRIORITAS */}
          <section className="flw-card">
            <div className="flw-card-header">
              <div>
                <h2 className="flw-card-title">Daftar Antrean Meja Timbang Pos RW 04</h2>
                <div style={{ fontSize: 11, color: '#68776d', marginTop: 2 }}>
                  Pilih kartu setoran untuk memeriksa bukti foto dan menetapkan berat timbangan fisik
                </div>
              </div>
              <button type="button" className="flw-promo-btn" onClick={() => setActiveTab('manual')}>
                + Setoran Manual
              </button>
            </div>

            <div className="stf-queue-list">
              {filteredQueue.map((item) => {
                const isSel = item.id === activeItem?.id;
                const accentClass =
                  item.priorityGroup === 'INDIKASI_DUPLIKAT'
                    ? 'stf-queue-accent is-danger'
                    : item.priorityGroup === 'PERLU_PERHATIAN'
                    ? 'stf-queue-accent is-warn'
                    : 'stf-queue-accent is-ok';

                const badgeStyle =
                  item.priorityGroup === 'INDIKASI_DUPLIKAT'
                    ? { bg: '#fee2e2', color: '#b91c1c' }
                    : item.priorityGroup === 'PERLU_PERHATIAN'
                    ? { bg: '#fef3c7', color: '#92400e' }
                    : { bg: '#dcfce7', color: '#15803d' };

                const confPct = Math.round((item.confidence || 0) * 100);

                return (
                  <div
                    key={item.id}
                    className={`stf-queue-card ${isSel ? 'is-selected' : ''}`}
                    onClick={() => {
                      setSelectedQueueId(item.id);
                      setPhysicalWeight(String(item.estimatedWeightKg));
                      setPhysicalCategory(item.category);
                      if (setPhysicalInspected) setPhysicalInspected(false);
                      setErrorMsg('');
                    }}
                  >
                    <div className={accentClass} />

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                        <strong style={{ fontSize: 13.5, color: '#142018' }}>{item.id}</strong>
                        <span
                          style={{
                            fontSize: 10,
                            fontWeight: 700,
                            color: '#4e5f54',
                            backgroundColor: '#f1f6f3',
                            padding: '1px 6px',
                            borderRadius: 5,
                            border: '1px solid #d9e5dd',
                            fontFamily: 'monospace',
                          }}
                        >
                          v{item.version}
                        </span>
                        {item.isManual && (
                          <span style={{ fontSize: 10, fontWeight: 700, padding: '1px 6px', borderRadius: 5, backgroundColor: '#ede9fe', color: '#5b21b6' }}>
                            Manual Pos
                          </span>
                        )}
                      </div>

                      <span
                        style={{
                          fontSize: 10.5,
                          fontWeight: 700,
                          padding: '2.5px 9px',
                          borderRadius: 9999,
                          backgroundColor: badgeStyle.bg,
                          color: badgeStyle.color,
                        }}
                      >
                        {item.priorityLabel}
                      </span>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                      <div style={{ fontSize: 13, fontWeight: 700, color: '#1b2a20' }}>
                        {item.memberName} <span style={{ color: '#617267', fontWeight: 600 }}>({item.memberCode})</span>
                      </div>
                      <span style={{ fontSize: 11, color: '#68786e', fontWeight: 600 }}>{item.submittedAt}</span>
                    </div>

                    <div
                      style={{
                        paddingTop: 8,
                        borderTop: '1px solid #ebf1ed',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        fontSize: 11.5,
                        color: '#46574c',
                      }}
                    >
                      <span>
                        Material: <strong style={{ color: '#16221a' }}>{item.category}</strong> ({item.estimatedWeightKg} kg)
                      </span>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <div style={{ width: 44, height: 5, borderRadius: 99, backgroundColor: '#e5ede8', overflow: 'hidden' }}>
                          <div
                            style={{
                              width: `${confPct}%`,
                              height: '100%',
                              backgroundColor: confPct < 70 ? '#f59e0b' : '#16a34a',
                            }}
                          />
                        </div>
                        <strong style={{ color: confPct < 70 ? '#b45309' : '#15803d' }}>{confPct}%</strong>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* KOLOM KANAN: WORKBENCH PEMERIKSAAN FOTO AI & KEPUTUSAN MEJA TIMBANG */}
          {activeItem && (
            <section className="flw-card">
              <div className="flw-card-header" style={{ marginBottom: 12 }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <h2 className="flw-card-title" style={{ fontSize: 15 }}>
                      Workbench Verifikasi: {activeItem.id}
                    </h2>
                    <span
                      style={{
                        fontSize: 11,
                        fontWeight: 700,
                        padding: '2px 8px',
                        borderRadius: 6,
                        backgroundColor: '#eef8f1',
                        color: '#1e5e36',
                      }}
                    >
                      {activeItem.memberName}
                    </span>
                  </div>
                  <div style={{ fontSize: 11, color: '#64756a', marginTop: 2 }}>
                    Periksa kecocokan visual foto, masukkan berat timbangan duduk fisik, dan tetapkan keputusan
                  </div>
                </div>
              </div>

              {/* Studio Bukti Foto & Forensik pHash */}
              <DepositPhotoPreview item={activeItem} />

              {/* Peringatan Sistem & Kunci Konfirmasi Duplikat (FR-35) */}
              <div
                style={{
                  padding: '10px 13px',
                  borderRadius: 12,
                  backgroundColor: activeItem.isDuplicate ? '#fef2f2' : activeItem.confidence < 0.7 ? '#fffbeb' : '#f2fbf5',
                  border: `1px solid ${activeItem.isDuplicate ? '#fecaca' : activeItem.confidence < 0.7 ? '#fde68a' : '#cce8d6'}`,
                  color: activeItem.isDuplicate ? '#991b1b' : activeItem.confidence < 0.7 ? '#854d0e' : '#194d2e',
                  fontSize: 11.5,
                  fontWeight: 600,
                  marginBottom: 12,
                }}
              >
                <div>{activeItem.warningDetail}</div>

                {activeItem.isDuplicate && (
                  <label
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      marginTop: 8,
                      paddingTop: 8,
                      borderTop: '1px solid rgba(185, 28, 28, 0.16)',
                      cursor: 'pointer',
                      fontWeight: 700,
                      color: '#7f1d1d',
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={Boolean(physicalInspected)}
                      onChange={(e) => setPhysicalInspected && setPhysicalInspected(e.target.checked)}
                    />
                    <span>
                      Saya telah memeriksa fisik barang di meja timbang (Buka kunci tombol Konfirmasi - FR-35)
                    </span>
                  </label>
                )}
              </div>

              {/* Input Kategori Aktual & Berat Timbangan Duduk Fisik */}
              <div className="flw-form-row-2" style={{ marginBottom: 12 }}>
                <div>
                  <label className="stf-field-label">
                    <span>Kategori Material Aktual</span>
                    <span style={{ fontSize: 10.5, color: '#617267', fontWeight: 600 }}>FR-32</span>
                  </label>
                  <select
                    className="stf-select"
                    value={physicalCategory}
                    onChange={(e) => setPhysicalCategory(e.target.value)}
                  >
                    <option value="Plastik PET (Bening)">Plastik PET (Bening)</option>
                    <option value="Kertas & Kardus">Kertas & Kardus</option>
                    <option value="Kaleng Logam / Aluminium">Kaleng Logam / Aluminium</option>
                    <option value="Kaca / Botol Beling">Kaca / Botol Beling</option>
                  </select>
                </div>

                <div>
                  <label className="stf-field-label">
                    <span>Berat Timbangan Fisik (kg)</span>
                    <span
                      style={{
                        fontSize: 10.5,
                        fontWeight: 700,
                        color: diffFromAI === 0 ? '#15803d' : '#2563eb',
                      }}
                    >
                      {diffFromAI === 0
                        ? 'Sesuai estimasi AI'
                        : `Selisih ${diffFromAI > 0 ? '+' : ''}${diffFromAI} kg vs AI`}
                    </span>
                  </label>
                  <div className="stf-scale-box">
                    <button
                      type="button"
                      className="stf-scale-btn"
                      onClick={() =>
                        setPhysicalWeight((w) => Math.max(0.1, parseFloat((parseFloat(w || 1) - 0.1).toFixed(1))).toString())
                      }
                      title="Kurangi 0.1 kg"
                    >
                      −
                    </button>
                    <input
                      type="number"
                      step="0.1"
                      min="0.1"
                      className="stf-scale-readout"
                      value={physicalWeight}
                      onChange={(e) => setPhysicalWeight(e.target.value)}
                    />
                    <button
                      type="button"
                      className="stf-scale-btn"
                      onClick={() =>
                        setPhysicalWeight((w) => parseFloat((parseFloat(w || 1) + 0.1).toFixed(1)).toString())
                      }
                      title="Tambah 0.1 kg"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              {/* Opsi Pecah Baris Material Campur */}
              <div style={{ marginBottom: 12 }}>
                <label
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                    fontSize: 11.5,
                    fontWeight: 700,
                    color: '#1e5e36',
                    cursor: 'pointer',
                  }}
                >
                  <input
                    type="checkbox"
                    checked={splitMixedMaterial}
                    onChange={(e) => setSplitMixedMaterial(e.target.checked)}
                  />
                  <span>Pecah baris material campur (Multi-item setoran_baris)</span>
                </label>

                {splitMixedMaterial && (
                  <div
                    className="flw-form-row-2"
                    style={{
                      marginTop: 8,
                      padding: 12,
                      borderRadius: 12,
                      backgroundColor: '#f5f9f6',
                      border: '1px solid #d9e6dd',
                    }}
                  >
                    <div>
                      <label className="stf-field-label">Material Baris ke-2:</label>
                      <select
                        className="stf-select"
                        value={secondaryCategory}
                        onChange={(e) => setSecondaryCategory(e.target.value)}
                      >
                        <option value="Plastik PET (Bening)">Plastik PET (Bening)</option>
                        <option value="Kertas & Kardus">Kertas & Kardus</option>
                        <option value="Kaleng Logam / Aluminium">Kaleng Logam / Aluminium</option>
                        <option value="Kaca / Botol Beling">Kaca / Botol Beling</option>
                      </select>
                    </div>
                    <div>
                      <label className="stf-field-label">Berat Fisik Baris ke-2 (kg):</label>
                      <input
                        type="number"
                        step="0.1"
                        min="0.1"
                        className="stf-input"
                        value={secondaryWeight}
                        onChange={(e) => setSecondaryWeight(e.target.value)}
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Alasan Tertulis Wajib Minimal 10 Karakter (FR-32) */}
              <div style={{ marginBottom: 14 }}>
                <div className="stf-field-label">
                  <span>Catatan / Alasan Keputusan (Wajib &gt;= 10 Karakter untuk Koreksi/Tolak)</span>
                  <span
                    style={{
                      fontSize: 10.5,
                      fontWeight: 800,
                      padding: '1px 7px',
                      borderRadius: 999,
                      backgroundColor: reasonText.trim().length >= 10 ? '#dcfce7' : '#fef3c7',
                      color: reasonText.trim().length >= 10 ? '#15803d' : '#b45309',
                    }}
                  >
                    {reasonText.trim().length} / 10 karakter
                  </span>
                </div>
                <textarea
                  rows={2}
                  className="stf-textarea"
                  value={reasonText}
                  onChange={(e) => setReasonText(e.target.value)}
                  placeholder="Tulis alasan koreksi berat/kategori atau alasan penolakan setoran..."
                />
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 6 }}>
                  {[
                    'Selisih tara kantong dan ikatan tali rafia 0.3 kg.',
                    'Sebagian kardus lembap sehingga berat fisik dikoreksi.',
                    'Sampah basah dan tercampur residu dapur (ditolak).',
                  ].map((preset, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setReasonText(preset)}
                      className="stf-ghost-btn"
                      style={{ fontSize: 10.5, padding: '3px 9px' }}
                    >
                      + "{preset.slice(0, 30)}..."
                    </button>
                  ))}
                </div>
              </div>

              {/* 4 Tombol Keputusan Pengurus Berstandar Enterprise */}
              <div className="stf-decision-grid">
                <button
                  type="button"
                  disabled={isConfirmLocked}
                  onClick={() => handleDecision('KONFIRMASI')}
                  className="stf-act-btn is-confirm"
                  title={isConfirmLocked ? 'Centang pemeriksaan fisik terlebih dahulu (FR-35)' : 'Setujui setoran'}
                >
                  <div>
                    <div style={{ fontSize: 12.5, fontWeight: 800 }}>1. Konfirmasi Setoran</div>
                    <div style={{ fontSize: 10, opacity: 0.88, fontWeight: 500 }}>
                      {isConfirmLocked ? 'Terkunci (Cek Fisik Duplikat)' : `Kredit +${currentKgNum} kg ke Saldo`}
                    </div>
                  </div>
                  <span>✓</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleDecision('KOREKSI')}
                  className="stf-act-btn is-correct"
                >
                  <div>
                    <div style={{ fontSize: 12.5, fontWeight: 800 }}>2. Koreksi & Simpan</div>
                    <div style={{ fontSize: 10, opacity: 0.85, fontWeight: 600 }}>
                      Ubah Kategori / Berat (Wajib Alasan)
                    </div>
                  </div>
                  <span>✎</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleDecision('TOLAK')}
                  className="stf-act-btn is-reject"
                >
                  <div>
                    <div style={{ fontSize: 12.5, fontWeight: 800 }}>3. Tolak Setoran</div>
                    <div style={{ fontSize: 10, opacity: 0.85, fontWeight: 600 }}>
                      Tidak Layak • Saldo +0 kg
                    </div>
                  </div>
                  <span>✕</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleDecision('DUPLIKAT')}
                  className="stf-act-btn is-duplicate"
                >
                  <div>
                    <div style={{ fontSize: 12.5, fontWeight: 800 }}>4. Tetapkan Duplikat</div>
                    <div style={{ fontSize: 10, opacity: 0.85, fontWeight: 600 }}>
                      Foto Berulang (FR-35) • Saldo +0 kg
                    </div>
                  </div>
                  <span>⊘</span>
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
