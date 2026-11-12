import React, { useState } from 'react';
import {
  SYSTEM_CONFIG,
  MATERIAL_PRESETS,
} from '../data/pilotSpecData';

const CATEGORIES = [
  'Plastik PET (Bening)',
  'Kertas & Kardus',
  'Kaleng Aluminium',
  'Plastik HDPE (Tutup & Botol Tebal)',
  'Kaca Bening',
];

const PilotWorkbench = ({
  queue,
  ledger,
  onAddQueueItem,
  onConfirmItem,
  onCorrectItem,
  onRejectItem,
  onClearQueueForEmptyDemo,
  onRestoreDefaultQueue,
  onOpenQuickDeposit,
}) => {
  const [selectedPresetId, setSelectedPresetId] = useState(MATERIAL_PRESETS[0].id);
  const [viewState, setViewState] = useState('normal');
  const [activeDepositId, setActiveDepositId] = useState(queue[0]?.id || null);
  const [correctionMode, setCorrectionMode] = useState(null);
  const [correctedCategory, setCorrectedCategory] = useState(CATEGORIES[0]);
  const [correctedWeight, setCorrectedWeight] = useState('2.8');
  const [reasonText, setReasonText] = useState('');
  const [reasonError, setReasonError] = useState('');
  const [feedbackBanner, setFeedbackBanner] = useState(null);

  const selectedPreset =
    MATERIAL_PRESETS.find((item) => item.id === selectedPresetId) || MATERIAL_PRESETS[0];

  const activeDeposit =
    queue.find((item) => item.id === activeDepositId) || queue[0] || null;

  const totalLedgerKg = ledger.reduce((sum, item) => sum + item.deltaKg, 0).toFixed(1);

  const handleSimulatePreset = () => {
    setReasonError('');
    setCorrectionMode(null);

    if (selectedPreset.isPublicDatasetMatch) {
      setViewState('error');
      setFeedbackBanner({
        kind: 'error',
        code: 'GAMBAR ARSIP PUBLIK DITOLAK',
        message:
          'Sistem menolak kiriman ini secara otomatis karena sidik gambar cocok dengan arsip foto publik di internet. Setoran tidak masuk ke antrean pos.',
      });
      return;
    }

    if (!selectedPreset.aiAvailable) {
      const manualFallbackId = `SET-2026-0${queue.length + 18}`;
      const fallbackItem = {
        id: manualFallbackId,
        memberCode: 'ANG-052 (Warga Simulasi)',
        submittedAt: 'Baru saja',
        category: 'Menunggu penimbangan manual',
        estimatedWeightKg: 1.5,
        confidence: 0,
        status: 'PERLU_PERHATIAN',
        version: 1,
        isManual: true,
        sha256Short: selectedPreset.sha256Short,
        note: selectedPreset.notes,
      };
      onAddQueueItem(fallbackItem);
      setActiveDepositId(manualFallbackId);
      setViewState('normal');
      setFeedbackBanner({
        kind: 'warning',
        code: 'DIALIHKAN KE TIMBANGAN MANUAL',
        message:
          'Pembacaan foto melewati batas tunggu 30 detik. Sistem tetap menyimpan berkas foto dan meneruskan setoran ke antrean pengurus untuk ditimbang secara manual.',
      });
      return;
    }

    setViewState('loading');
    setFeedbackBanner(null);

    window.setTimeout(() => {
      const nextId = `SET-2026-0${queue.length + 16}`;
      const needsAttention =
        selectedPreset.confidence < SYSTEM_CONFIG.confidenceThreshold;

      const newItem = {
        id: nextId,
        memberCode: 'ANG-041 (Bu Sari)',
        submittedAt: 'Baru saja',
        category: selectedPreset.predictedCategory,
        estimatedWeightKg: selectedPreset.estimatedWeightKg,
        confidence: selectedPreset.confidence,
        status: needsAttention ? 'PERLU_PERHATIAN' : 'MENUNGGU_VERIFIKASI',
        version: 1,
        isManual: false,
        sha256Short: selectedPreset.sha256Short,
        note: selectedPreset.notes,
      };

      onAddQueueItem(newItem);
      setActiveDepositId(nextId);
      setViewState('normal');
      setFeedbackBanner({
        kind: 'success',
        code: `201 CREATED (${nextId})`,
        message: `Setoran lolos pemeriksaan Idempotency-Key, SHA-256, dan pHash. Klasifikasi selesai dengan skor ${selectedPreset.confidence.toFixed(2)}.`,
      });
    }, 450);
  };

  const openCorrectionPanel = (mode, deposit) => {
    setCorrectionMode(mode);
    setCorrectedCategory(deposit.category);
    setCorrectedWeight(String(deposit.estimatedWeightKg));
    setReasonText('');
    setReasonError('');
  };

  const handleConfirm = (deposit) => {
    onConfirmItem(deposit.id);
    setCorrectionMode(null);
    setReasonError('');
    setFeedbackBanner({
      kind: 'success',
      code: `LEDGER APPENDED (${deposit.id})`,
      message: `Setoran ${deposit.id} dikonfirmasi (+${deposit.estimatedWeightKg.toFixed(1)} kg). Entri baru ditulis ke tabel mutasi_saldo dan log_audit.`,
    });
  };

  const handleSubmitDecision = (e) => {
    e.preventDefault();
    if (!activeDeposit) return;

    const trimmedReason = reasonText.trim();
    if (trimmedReason.length < SYSTEM_CONFIG.minReasonLength) {
      setReasonError(
        `Alasan tertulis wajib diisi minimal ${SYSTEM_CONFIG.minReasonLength} karakter untuk catatan audit (saat ini ${trimmedReason.length} karakter).`
      );
      return;
    }

    if (correctionMode === 'correct') {
      const parsedWeight = Number.parseFloat(correctedWeight);
      if (Number.isNaN(parsedWeight) || parsedWeight <= 0 || parsedWeight > 200) {
        setReasonError('Masukkan berat timbangan fisik yang valid antara 0.1 hingga 200 kg.');
        return;
      }

      onCorrectItem(activeDeposit.id, {
        category: correctedCategory,
        weightKg: parsedWeight,
        reason: trimmedReason,
      });

      setFeedbackBanner({
        kind: 'success',
        code: `DIKOREKSI & DICATAT KE BUKU BESAR (${activeDeposit.id})`,
        message: `Setoran ${activeDeposit.id} disesuaikan menjadi ${parsedWeight.toFixed(1)} kg (${correctedCategory}). Angka sebelum dan sesudah koreksi tersimpan di catatan audit.`,
      });
    } else if (correctionMode === 'reject') {
      onRejectItem(activeDeposit.id, trimmedReason);
      setFeedbackBanner({
        kind: 'warning',
        code: `DITOLAK TANPA PERUBAHAN SALDO (${activeDeposit.id})`,
        message: `Setoran ${activeDeposit.id} ditolak beserta alasan tertulis di catatan audit. Saldo warga tidak bertambah.`,
      });
    }

    setCorrectionMode(null);
    setReasonText('');
    setReasonError('');
  };

  const handleStateSwitch = (nextState) => {
    setReasonError('');
    setCorrectionMode(null);
    setFeedbackBanner(null);

    if (nextState === 'empty') {
      onClearQueueForEmptyDemo();
      setViewState('empty');
      return;
    }

    if (viewState === 'empty' && queue.length === 0) {
      onRestoreDefaultQueue();
    }
    setViewState(nextState);
  };

  return (
    <section
      id="simulasi-pilot"
      aria-labelledby="workbench-heading"
      className="bk-container bk-section"
    >
      <div style={{ marginBottom: 36, textAlign: 'left' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10, marginBottom: 14 }}>
          <span className="bk-stamp bk-stamp-grass">SIMULASI OPERASIONAL POS</span>
          <span className="bk-stamp">Verifikasi Timbangan Duduk</span>
          <span className="bk-stamp">Buku Besar Permanen</span>
        </div>
        <h2 id="workbench-heading" className="bk-heading-lg">
          Meja Uji Setoran Warga &amp; Verifikasi Pengurus Pos
        </h2>
        <p className="bk-subheading" style={{ marginTop: 14, maxWidth: 820 }}>
          Klasifikasi kamera hanya membantu mempercepat pencatatan awal. Pengurus pos tetap memeriksa keaslian kiriman dan menimbang barang secara langsung sebelum mengonfirmasi tambahan saldo warga.
        </p>
      </div>

      <div
        className="bk-surface-sandstone"
        style={{
          marginBottom: 24,
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
        }}
      >
        <div className="bk-body-sm" style={{ fontWeight: 500 }}>
          Pilih kondisi antrean yang ingin diuji:
        </div>
        <div
          role="group"
          aria-label="Pilih kondisi antarmuka simulasi"
          style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}
        >
          <button
            type="button"
            className="bk-btn-secondary"
            aria-pressed={viewState === 'normal' && queue.length > 0}
            onClick={() => handleStateSwitch('normal')}
          >
            Antrean Aktif ({queue.length})
          </button>
          <button
            type="button"
            className="bk-btn-secondary"
            aria-pressed={viewState === 'loading'}
            onClick={() => handleStateSwitch('loading')}
          >
            Status Memuat Worker
          </button>
          <button
            type="button"
            className="bk-btn-secondary"
            aria-pressed={viewState === 'empty' || queue.length === 0}
            onClick={() => handleStateSwitch('empty')}
          >
            Antrean Kosong
          </button>
          <button
            type="button"
            className="bk-btn-secondary"
            aria-pressed={viewState === 'error'}
            onClick={() => handleStateSwitch('error')}
          >
            Penolakan Hash &amp; Timeout
          </button>
        </div>
      </div>

      {feedbackBanner && (
        <div
          role="status"
          aria-live="polite"
          className="bk-card-compact"
          style={{
            marginBottom: 24,
            backgroundColor:
              feedbackBanner.kind === 'success'
                ? 'var(--color-fresh-grass)'
                : 'var(--color-pure-white)',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 12,
            }}
          >
            <div>
              <span className="bk-stamp bk-stamp-white" style={{ marginRight: 10 }}>
                {feedbackBanner.code}
              </span>
              <span className="bk-body-sm" style={{ fontWeight: 500 }}>
                {feedbackBanner.message}
              </span>
            </div>
            <button
              type="button"
              className="bk-btn-secondary"
              onClick={() => setFeedbackBanner(null)}
            >
              Tutup Pesan
            </button>
          </div>
        </div>
      )}

      <div className="bk-workbench-grid">
        <div className="bk-card">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, marginBottom: 16 }}>
            <span className="bk-stamp">Langkah 1: Sisi Warga (Anggota)</span>
            <span className="bk-body-sm" style={{ fontWeight: 500 }}>
              Maks. {SYSTEM_CONFIG.maxUploadSizeMb} MB ({SYSTEM_CONFIG.allowedFormats.join(', ')})
            </span>
          </div>

          <h3 className="bk-heading-sm" style={{ marginBottom: 10 }}>
            Kirim Sampel Setoran ke Antrean
          </h3>
          <p className="bk-body-sm" style={{ marginBottom: 20 }}>
            Pilih skenario foto setoran di bawah untuk menguji alur pemeriksaan SHA-256, pHash, ambang kepercayaan AI ({SYSTEM_CONFIG.confidenceThreshold.toFixed(2)}), hingga penanganan kondisi gagal.
          </p>

          <div style={{ marginBottom: 16 }}>
            <label
              htmlFor="preset-scenario-select"
              className="bk-body-sm"
              style={{ display: 'block', fontWeight: 500, marginBottom: 8 }}
            >
              Pilih Skenario Setoran Uji
            </label>
            <select
              id="preset-scenario-select"
              className="bk-select"
              value={selectedPresetId}
              onChange={(e) => setSelectedPresetId(e.target.value)}
            >
              {MATERIAL_PRESETS.map((preset) => (
                <option key={preset.id} value={preset.id}>
                  {preset.label}
                </option>
              ))}
            </select>
          </div>

          <div className="bk-surface-sandstone" style={{ marginBottom: 20 }}>
            <div className="bk-body-sm" style={{ fontWeight: 500, marginBottom: 8 }}>
              Parameter Teknis Skenario Terpilih:
            </div>
            <dl
              className="bk-body-sm"
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '8px 12px',
                margin: 0,
              }}
            >
              <div>
                <dt style={{ fontWeight: 500 }}>Prediksi Material:</dt>
                <dd style={{ margin: 0 }}>{selectedPreset.predictedCategory}</dd>
              </div>
              <div>
                <dt style={{ fontWeight: 500 }}>Berat (Label Estimasi):</dt>
                <dd style={{ margin: 0 }}>
                  {selectedPreset.estimatedWeightKg > 0
                    ? `${selectedPreset.estimatedWeightKg.toFixed(1)} kg (estimasi)`
                    : 'Menunggu timbangan manual'}
                </dd>
              </div>
              <div>
                <dt style={{ fontWeight: 500 }}>Skor Kepercayaan AI:</dt>
                <dd style={{ margin: 0 }}>
                  {selectedPreset.aiAvailable
                    ? `${selectedPreset.confidence.toFixed(2)} (Ambang: ${SYSTEM_CONFIG.confidenceThreshold.toFixed(2)})`
                    : 'Timeout (> 30 detik)'}
                </dd>
              </div>
              <div>
                <dt style={{ fontWeight: 500 }}>Sidik Gambar (SHA-256):</dt>
                <dd style={{ margin: 0 }}>{selectedPreset.sha256Short}</dd>
              </div>
            </dl>
            <p className="bk-body-sm" style={{ marginTop: 12, marginBottom: 0 }}>
              Catatan: {selectedPreset.notes}
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <button
              type="button"
              className="bk-btn-primary"
              onClick={handleSimulatePreset}
              style={{ width: '100%' }}
            >
              <span>Jalankan Skenario Setoran Ini</span>
              <span className="bk-btn-circle" aria-hidden="true">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <circle cx="6" cy="6" r="4" fill="#2c2e2a" />
                </svg>
              </span>
            </button>

            <button
              type="button"
              className="bk-btn-secondary"
              onClick={onOpenQuickDeposit}
              style={{ width: '100%' }}
            >
              Buka Formulir Setoran Custom atau Manual Tanpa HP
            </button>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div className="bk-card">
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 12,
                marginBottom: 16,
              }}
            >
              <span className="bk-stamp">Langkah 2: Antrean Verifikasi Pengurus (Pak Dedi)</span>
              <span className="bk-stamp bk-stamp-grass">
                Total Saldo Terkonfirmasi: {totalLedgerKg} kg [DATA SIMULASI]
              </span>
            </div>

            {viewState === 'loading' && (
              <div
                role="status"
                aria-live="polite"
                className="bk-surface-sandstone"
                style={{ padding: 28 }}
              >
                <div className="bk-stamp bk-stamp-white" style={{ marginBottom: 12 }}>
                  WORKER AKTIF: SELECT ... FOR UPDATE SKIP LOCKED
                </div>
                <h3 className="bk-heading-sm" style={{ marginBottom: 8 }}>
                  Memproses Antrean Klasifikasi Foto...
                </h3>
                <p className="bk-body-sm" style={{ marginBottom: 16 }}>
                  Worker latar belakang sedang mengambil tugas dari tabel PostgreSQL `job_klasifikasi` dan memanggil layanan FastAPI CNN (batas waktu maksimal {SYSTEM_CONFIG.classificationTimeoutSec} detik dengan maksimal 2 kali percobaan ulang).
                </p>
                <button
                  type="button"
                  className="bk-btn-secondary"
                  onClick={() => setViewState('normal')}
                >
                  Selesaikan Proses Sekarang
                </button>
              </div>
            )}

            {viewState === 'error' && (
              <div
                role="alert"
                className="bk-surface-sandstone"
                style={{ padding: 28 }}
              >
                <div className="bk-stamp bk-stamp-white" style={{ marginBottom: 12 }}>
                  PENOLAKAN FOTO &amp; PENGALIHAN MANUAL
                </div>
                <h3 className="bk-heading-sm" style={{ marginBottom: 8 }}>
                  Penanganan Foto Internet &amp; Gangguan Koneksi
                </h3>
                <p className="bk-body-sm" style={{ marginBottom: 12 }}>
                  1. <strong>Daftar blokir foto internet:</strong> Sistem menolak foto yang identik dengan gambar arsip publik agar tidak mengotori antrean pos.
                </p>
                <p className="bk-body-sm" style={{ marginBottom: 16 }}>
                  2. <strong>Batas waktu baca 30 detik:</strong> Apabila layanan pembacaan foto sedang sibuk lebih dari 30 detik, setoran otomatis dialihkan ke pencatatan timbangan manual oleh pengurus pos.
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                  <button
                    type="button"
                    className="bk-btn-primary"
                    onClick={() => handleStateSwitch('normal')}
                  >
                    <span>Kembali ke Antrean Verifikasi</span>
                    <span className="bk-btn-circle" aria-hidden="true">
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                        <circle cx="6" cy="6" r="4" fill="#2c2e2a" />
                      </svg>
                    </span>
                  </button>
                  <button
                    type="button"
                    className="bk-btn-secondary"
                    onClick={onOpenQuickDeposit}
                  >
                    Input Manual oleh Pengurus Pos
                  </button>
                </div>
              </div>
            )}

            {(viewState === 'empty' || (viewState === 'normal' && queue.length === 0)) && (
              <div className="bk-surface-sandstone" style={{ padding: 28 }}>
                <div className="bk-stamp bk-stamp-white" style={{ marginBottom: 12 }}>
                  ANTREAN VERIFIKASI KOSONG
                </div>
                <h3 className="bk-heading-sm" style={{ marginBottom: 8 }}>
                  Seluruh Setoran pada Sesi Ini Sudah Diverifikasi
                </h3>
                <p className="bk-body-sm" style={{ marginBottom: 16 }}>
                  Belum ada foto setoran baru yang menunggu pemeriksaan pengurus. Anda dapat memulihkan sampel antrean pilot atau menambahkan setoran baru dari panel kiri.
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                  <button
                    type="button"
                    className="bk-btn-primary"
                    onClick={() => {
                      onRestoreDefaultQueue();
                      setViewState('normal');
                    }}
                  >
                    <span>Muat Ulang Sampel Antrean Pilot</span>
                    <span className="bk-btn-circle" aria-hidden="true">
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                        <circle cx="6" cy="6" r="4" fill="#2c2e2a" />
                      </svg>
                    </span>
                  </button>
                  <button
                    type="button"
                    className="bk-btn-secondary"
                    onClick={onOpenQuickDeposit}
                  >
                    Catat Setoran Baru
                  </button>
                </div>
              </div>
            )}

            {viewState === 'normal' && queue.length > 0 && activeDeposit && (
              <div>
                <div
                  role="tablist"
                  aria-label="Daftar setoran dalam antrean verifikasi"
                  style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 16 }}
                >
                  {queue.map((item) => {
                    const isSelected = item.id === activeDeposit.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        className="bk-btn-secondary"
                        onClick={() => {
                          setActiveDepositId(item.id);
                          setCorrectionMode(null);
                          setReasonError('');
                        }}
                      >
                        <span>{item.id}</span>
                        <span
                          className="bk-stamp"
                          style={{
                            padding: '2px 8px',
                            backgroundColor:
                              item.status === 'PERLU_PERHATIAN'
                                ? 'var(--color-sandstone)'
                                : 'var(--color-pure-white)',
                          }}
                        >
                          {item.status === 'PERLU_PERHATIAN' ? 'Perlu Perhatian' : 'Siap Periksa'}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="bk-surface-sandstone" style={{ marginBottom: 16 }}>
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      justifyContent: 'space-between',
                      gap: 8,
                      marginBottom: 12,
                    }}
                  >
                    <div>
                      <strong className="bk-body-lg">{activeDeposit.memberCode}</strong>
                      <div className="bk-body-sm">
                        ID: {activeDeposit.id} | Waktu: {activeDeposit.submittedAt} | Versi Data: v{activeDeposit.version}
                      </div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      {activeDeposit.isManual && (
                        <span className="bk-stamp bk-stamp-white">
                          Input Manual Pos RW
                        </span>
                      )}
                      <span
                        className={`bk-stamp ${
                          activeDeposit.status === 'PERLU_PERHATIAN'
                            ? 'bk-stamp-white'
                            : 'bk-stamp-grass'
                        }`}
                      >
                        {activeDeposit.status === 'PERLU_PERHATIAN'
                          ? 'Skor < 0.70: Perlu Periksa Fisik'
                          : 'Skor Bacaan >= 0.70'}
                      </span>
                    </div>
                  </div>

                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
                      gap: 12,
                      backgroundColor: 'var(--color-pure-white)',
                      borderRadius: 'var(--radius-secondary)',
                      padding: 16,
                    }}
                  >
                    <div>
                      <div className="bk-body-sm" style={{ fontWeight: 500 }}>
                        Prediksi Kategori
                      </div>
                      <div className="bk-body-lg" style={{ fontWeight: 500 }}>
                        {activeDeposit.category}
                      </div>
                    </div>
                    <div>
                      <div className="bk-body-sm" style={{ fontWeight: 500 }}>
                        Perkiraan Berat Awal
                      </div>
                      <div className="bk-body-lg" style={{ fontWeight: 500 }}>
                        {activeDeposit.estimatedWeightKg.toFixed(1)} kg (perkiraan)
                      </div>
                    </div>
                    <div>
                      <div className="bk-body-sm" style={{ fontWeight: 500 }}>
                        Skor Kepercayaan Kamera
                      </div>
                      <div className="bk-body-lg" style={{ fontWeight: 500 }}>
                        {activeDeposit.isManual
                          ? 'Input Manual'
                          : `${(activeDeposit.confidence * 100).toFixed(0)}% (${activeDeposit.confidence.toFixed(2)})`}
                      </div>
                    </div>
                  </div>

                  <p className="bk-body-sm" style={{ marginTop: 12, marginBottom: 0 }}>
                    Catatan Pemeriksaan: {activeDeposit.note}
                  </p>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                  <button
                    type="button"
                    className="bk-btn-primary"
                    onClick={() => handleConfirm(activeDeposit)}
                  >
                    <span>Konfirmasi Sesuai Timbangan ({activeDeposit.estimatedWeightKg.toFixed(1)} kg)</span>
                    <span className="bk-btn-circle" aria-hidden="true">
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                        <circle cx="6" cy="6" r="4" fill="#2c2e2a" />
                      </svg>
                    </span>
                  </button>

                  <button
                    type="button"
                    className="bk-btn-secondary"
                    aria-pressed={correctionMode === 'correct'}
                    onClick={() => openCorrectionPanel('correct', activeDeposit)}
                  >
                    Sesuaikan Jenis atau Berat
                  </button>

                  <button
                    type="button"
                    className="bk-btn-secondary"
                    aria-pressed={correctionMode === 'reject'}
                    onClick={() => openCorrectionPanel('reject', activeDeposit)}
                  >
                    Tolak Setoran
                  </button>
                </div>

                {correctionMode && (
                  <form
                    onSubmit={handleSubmitDecision}
                    className="bk-surface-sandstone"
                    style={{ marginTop: 16 }}
                  >
                    <h4 className="bk-body-lg" style={{ fontWeight: 500, marginTop: 0, marginBottom: 12 }}>
                      {correctionMode === 'correct'
                        ? `Formulir Koreksi Pengurus untuk ${activeDeposit.id}`
                        : `Formulir Penolakan Setoran ${activeDeposit.id}`}
                    </h4>

                    {correctionMode === 'correct' && (
                      <div
                        style={{
                          display: 'grid',
                          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                          gap: 12,
                          marginBottom: 12,
                        }}
                      >
                        <div>
                          <label
                            htmlFor="corrected-category-select"
                            className="bk-body-sm"
                            style={{ display: 'block', fontWeight: 500, marginBottom: 6 }}
                          >
                            Kategori Material Aktual
                          </label>
                          <select
                            id="corrected-category-select"
                            className="bk-select"
                            value={correctedCategory}
                            onChange={(e) => setCorrectedCategory(e.target.value)}
                          >
                            {CATEGORIES.map((cat) => (
                              <option key={cat} value={cat}>
                                {cat}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label
                            htmlFor="corrected-weight-input"
                            className="bk-body-sm"
                            style={{ display: 'block', fontWeight: 500, marginBottom: 6 }}
                          >
                            Berat Timbangan Fisik (kg)
                          </label>
                          <input
                            id="corrected-weight-input"
                            type="number"
                            step="0.1"
                            min="0.1"
                            max="200"
                            className="bk-input"
                            value={correctedWeight}
                            onChange={(e) => setCorrectedWeight(e.target.value)}
                          />
                        </div>
                      </div>
                    )}

                    <div style={{ marginBottom: 12 }}>
                      <label
                        htmlFor="audit-reason-textarea"
                        className="bk-body-sm"
                        style={{ display: 'block', fontWeight: 500, marginBottom: 6 }}
                      >
                        Alasan tertulis untuk catatan audit (minimal 10 karakter)
                      </label>
                      <textarea
                        id="audit-reason-textarea"
                        rows={2}
                        className="bk-textarea"
                        placeholder="Contoh: Timbangan duduk menunjukkan 2.8 kg setelah dikurangi botol masih berisi air."
                        value={reasonText}
                        onChange={(e) => {
                          setReasonText(e.target.value);
                          if (reasonError) setReasonError('');
                        }}
                      />
                    </div>

                    {reasonError && (
                      <p
                        role="alert"
                        className="bk-body-sm"
                        style={{
                          fontWeight: 500,
                          backgroundColor: 'var(--color-pure-white)',
                          padding: '8px 12px',
                          borderRadius: 'var(--radius-small)',
                          marginBottom: 12,
                        }}
                      >
                        Perhatian Validasi: {reasonError}
                      </p>
                    )}

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                      <button type="submit" className="bk-btn-primary">
                        <span>
                          {correctionMode === 'correct'
                            ? 'Simpan Koreksi & Tulis ke Ledger'
                            : 'Konfirmasi Penolakan ke Log Audit'}
                        </span>
                        <span className="bk-btn-circle" aria-hidden="true">
                          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                            <circle cx="6" cy="6" r="4" fill="#2c2e2a" />
                          </svg>
                        </span>
                      </button>
                      <button
                        type="button"
                        className="bk-btn-secondary"
                        onClick={() => {
                          setCorrectionMode(null);
                          setReasonError('');
                        }}
                      >
                        Batal
                      </button>
                    </div>
                  </form>
                )}
              </div>
            )}
          </div>

          <div className="bk-card">
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 12,
                marginBottom: 14,
              }}
            >
              <div>
                <h3 className="bk-heading-sm">Buku Besar Mutasi Saldo</h3>
                <p className="bk-body-sm" style={{ margin: '4px 0 0' }}>
                  Setiap baris yang sudah tercatat bersifat permanen dan tidak memiliki tombol hapus dari aplikasi.
                </p>
              </div>
              <span className="bk-stamp">Entri Tercatat: {ledger.length}</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {ledger.map((row) => (
                <div
                  key={row.entryId}
                  className="bk-surface-sandstone"
                  style={{
                    padding: 16,
                    borderRadius: 'var(--radius-secondary)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 6,
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 8,
                    }}
                  >
                    <div className="bk-body-sm" style={{ fontWeight: 500 }}>
                      <span className="bk-stamp bk-stamp-white" style={{ marginRight: 8 }}>
                        {row.entryId}
                      </span>
                      <span>{row.memberCode}</span>
                      <span style={{ marginLeft: 8 }}>({row.depositId})</span>
                    </div>
                    <span className="bk-stamp bk-stamp-grass">
                      +{row.deltaKg.toFixed(1)} kg
                    </span>
                  </div>
                  <div className="bk-body-sm">
                    {row.auditNote}
                  </div>
                  <div className="bk-body-sm" style={{ fontWeight: 500 }}>
                    Otorisasi: {row.verifiedBy} | Waktu: {row.timestamp}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PilotWorkbench;
