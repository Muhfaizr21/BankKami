import React, { useEffect, useRef, useState } from 'react';
import { SYSTEM_CONFIG } from '../data/pilotSpecData';

const QuickDepositModal = ({ isOpen, onClose, onSubmitDeposit }) => {
  const [depositMode, setDepositMode] = useState('photo');
  const [memberName, setMemberName] = useState('ANG-041 (Bu Sari)');
  const [sessionName, setSessionName] = useState('Sesi Timbang Sabtu Pagi, RW 04');
  const [category, setCategory] = useState('Plastik PET (Bening)');
  const [weightKg, setWeightKg] = useState('1.9');
  const [fileMeta, setFileMeta] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');
  const firstControlRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;

    if (firstControlRef.current) {
      firstControlRef.current.focus();
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleFileChange = (event) => {
    setErrorMessage('');
    const file = event.target.files?.[0];
    if (!file) {
      setFileMeta(null);
      return;
    }

    const maxBytes = SYSTEM_CONFIG.maxUploadSizeMb * 1024 * 1024;
    const ext = file.name.split('.').pop()?.toUpperCase() || '';
    const validExts = ['JPG', 'JPEG', 'PNG', 'HEIC'];

    if (!validExts.includes(ext)) {
      setErrorMessage(
        'Format berkas ditolak: silakan pilih foto berformat JPG, PNG, atau HEIC.'
      );
      setFileMeta(null);
      return;
    }

    if (file.size > maxBytes) {
      setErrorMessage(
        `Ukuran berkas melebihi batas ${SYSTEM_CONFIG.maxUploadSizeMb} MB. Silakan pilih foto yang lebih kecil.`
      );
      setFileMeta(null);
      return;
    }

    setFileMeta({
      name: file.name,
      sizeKb: Math.max(1, Math.round(file.size / 1024)),
      ext,
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setErrorMessage('');

    const parsedWeight = Number.parseFloat(weightKg);
    if (Number.isNaN(parsedWeight) || parsedWeight <= 0 || parsedWeight > 200) {
      setErrorMessage('Masukkan berat setoran yang valid antara 0.1 hingga 200 kg.');
      return;
    }

    onSubmitDeposit({
      memberCode: memberName.trim() || 'ANG-041 (Bu Sari)',
      sessionName,
      category,
      estimatedWeightKg: parsedWeight,
      isManual: depositMode === 'manual',
      fileName: fileMeta ? fileMeta.name : 'sampel_kamera_warga.jpg',
    });

    onClose();
  };

  return (
    <div
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 100,
        backgroundColor: 'rgba(44, 46, 42, 0.65)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
        overflowY: 'auto',
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="quick-deposit-modal-title"
        className="bk-card"
        style={{
          width: '100%',
          maxWidth: 620,
          maxHeight: '92dvh',
          overflowY: 'auto',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
            marginBottom: 20,
          }}
        >
          <span className="bk-stamp bk-stamp-grass">SIMULASI FORMULIR SETORAN</span>
          <button
            type="button"
            className="bk-btn-secondary"
            onClick={onClose}
            aria-label="Tutup dialog formulir setoran"
          >
            Tutup (Esc)
          </button>
        </div>

        <h2 id="quick-deposit-modal-title" className="bk-heading-sm" style={{ marginBottom: 8 }}>
          Tambah Setoran ke Antrean Pos
        </h2>
        <p className="bk-body-sm" style={{ marginBottom: 20 }}>
          Pilih pengiriman menggunakan foto kamera warga atau pencatatan manual oleh pengurus bagi warga yang datang langsung tanpa membawa ponsel.
        </p>

        <div
          role="group"
          aria-label="Pilih jenis pencatatan setoran"
          style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 24 }}
        >
          <button
            ref={firstControlRef}
            type="button"
            className="bk-btn-secondary"
            aria-pressed={depositMode === 'photo'}
            onClick={() => setDepositMode('photo')}
          >
            Kiriman Foto Warga
          </button>
          <button
            type="button"
            className="bk-btn-secondary"
            aria-pressed={depositMode === 'manual'}
            onClick={() => setDepositMode('manual')}
          >
            Input Manual di Meja Timbang
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: 16 }}>
            <label
              htmlFor="modal-member-input"
              className="bk-body-sm"
              style={{ display: 'block', fontWeight: 500, marginBottom: 6 }}
            >
              Identitas Anggota Bank Sampah
            </label>
            <input
              id="modal-member-input"
              type="text"
              className="bk-input"
              value={memberName}
              onChange={(e) => setMemberName(e.target.value)}
              placeholder="Contoh: ANG-041 (Bu Sari)"
              required
            />
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: 14,
              marginBottom: 16,
            }}
          >
            <div>
              <label
                htmlFor="modal-session-select"
                className="bk-body-sm"
                style={{ display: 'block', fontWeight: 500, marginBottom: 6 }}
              >
                Unit Bank Sampah &amp; Sesi
              </label>
              <select
                id="modal-session-select"
                className="bk-select"
                value={sessionName}
                onChange={(e) => setSessionName(e.target.value)}
              >
                <option value="Sesi Timbang Sabtu Pagi, RW 04">
                  Bank Sampah Kelurahan Pilot (Sesi Sabtu Pagi)
                </option>
                <option value="Sesi Timbang Minggu Sore, RW 04">
                  Bank Sampah Kelurahan Pilot (Sesi Minggu Sore)
                </option>
              </select>
            </div>

            <div>
              <label
                htmlFor="modal-category-select"
                className="bk-body-sm"
                style={{ display: 'block', fontWeight: 500, marginBottom: 6 }}
              >
                Kategori Sampah Terpilah
              </label>
              <select
                id="modal-category-select"
                className="bk-select"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <option value="Plastik PET (Bening)">Plastik PET (Bening)</option>
                <option value="Kertas & Kardus">Kertas &amp; Kardus</option>
                <option value="Kaleng Aluminium">Kaleng Aluminium</option>
                <option value="Plastik HDPE (Tutup & Botol Tebal)">
                  Plastik HDPE (Tutup &amp; Botol Tebal)
                </option>
              </select>
            </div>
          </div>

          <div style={{ marginBottom: 16 }}>
            <label
              htmlFor="modal-weight-input"
              className="bk-body-sm"
              style={{ display: 'block', fontWeight: 500, marginBottom: 6 }}
            >
              {depositMode === 'photo'
                ? 'Perkiraan Berat Awal dari Foto (kg)'
                : 'Berat Timbangan Duduk oleh Pengurus (kg)'}
            </label>
            <input
              id="modal-weight-input"
              type="number"
              step="0.1"
              min="0.1"
              max="200"
              className="bk-input"
              value={weightKg}
              onChange={(e) => setWeightKg(e.target.value)}
              required
            />
          </div>

          {depositMode === 'photo' ? (
            <div className="bk-surface-sandstone" style={{ marginBottom: 20 }}>
              <label
                htmlFor="modal-photo-file"
                className="bk-body-sm"
                style={{ display: 'block', fontWeight: 500, marginBottom: 6 }}
              >
                Unggah Foto Sampah Terpilah (opsional pada simulasi, maks. 5 MB JPG/PNG/HEIC)
              </label>
              <input
                id="modal-photo-file"
                type="file"
                accept=".jpg,.jpeg,.png,.heic"
                className="bk-input"
                onChange={handleFileChange}
              />
              <p className="bk-body-sm" style={{ marginTop: 8, marginBottom: 0 }}>
                {fileMeta
                  ? `Berkas dipilih: ${fileMeta.name} (${fileMeta.sizeKb} KB, format ${fileMeta.ext} siap dikirim).`
                  : 'Jika tidak memilih berkas dari perangkat, sistem menggunakan contoh foto kamera warga untuk simulasi antrean.'}
              </p>
            </div>
          ) : (
            <div className="bk-surface-sandstone" style={{ marginBottom: 20 }}>
              <div className="bk-stamp bk-stamp-white" style={{ marginBottom: 6 }}>
                CATATAN MEJA TIMBANG
              </div>
              <p className="bk-body-sm" style={{ margin: 0 }}>
                Setoran manual tanpa foto tetap masuk ke daftar pemeriksaan pos dan diberi penanda khusus pada riwayat transaksi.
              </p>
            </div>
          )}

          {errorMessage && (
            <p
              role="alert"
              className="bk-body-sm"
              style={{
                fontWeight: 500,
                backgroundColor: 'var(--color-sandstone)',
                padding: '10px 14px',
                borderRadius: 'var(--radius-small)',
                marginBottom: 16,
              }}
            >
              {errorMessage}
            </p>
          )}

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            <button type="submit" className="bk-btn-primary">
              <span>Kirim ke Antrean Verifikasi</span>
              <span className="bk-btn-circle" aria-hidden="true">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <circle cx="6" cy="6" r="4" fill="#2c2e2a" />
                </svg>
              </span>
            </button>
            <button type="button" className="bk-btn-secondary" onClick={onClose}>
              Batal
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default QuickDepositModal;
