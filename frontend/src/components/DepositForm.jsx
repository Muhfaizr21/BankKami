import React, { useState } from 'react';
import { SYSTEM_CONFIG } from '../data/pilotSpecData';

const DepositForm = ({ onSubmitted }) => {
  const [bankUnit, setBankUnit] = useState('bs-kelurahan-01');
  const [category, setCategory] = useState('Plastik PET (Bening)');
  const [statusMessage, setStatusMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatusMessage(
      `Setoran untuk kategori ${category} berhasil dimasukkan ke antrean verifikasi dengan Idempotency-Key baru.`
    );
    if (onSubmitted) {
      onSubmitted({ bankUnit, category });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bk-card" style={{ maxWidth: 560, border: '2px solid var(--color-ink-black)' }}>
      <div style={{ marginBottom: 16 }}>
        <label
          htmlFor="deposit-bank-select"
          className="bk-body-sm"
          style={{ display: 'block', fontWeight: 500, marginBottom: 6 }}
        >
          Unit Bank Sampah Kelurahan
        </label>
        <select
          id="deposit-bank-select"
          className="bk-select"
          value={bankUnit}
          onChange={(e) => setBankUnit(e.target.value)}
        >
          <option value="bs-kelurahan-01">Bank Sampah Kelurahan Pilot (RW 04)</option>
        </select>
      </div>

      <div style={{ marginBottom: 16 }}>
        <label
          htmlFor="deposit-category-select"
          className="bk-body-sm"
          style={{ display: 'block', fontWeight: 500, marginBottom: 6 }}
        >
          Kategori Material Terpilah
        </label>
        <select
          id="deposit-category-select"
          className="bk-select"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="Plastik PET (Bening)">Plastik PET (Bening)</option>
          <option value="Kertas & Kardus">Kertas &amp; Kardus</option>
          <option value="Kaleng Aluminium">Kaleng Aluminium</option>
        </select>
      </div>

      <div style={{ marginBottom: 16 }}>
        <label
          htmlFor="deposit-photo-input"
          className="bk-body-sm"
          style={{ display: 'block', fontWeight: 500, marginBottom: 6 }}
        >
          Foto Sampah ({SYSTEM_CONFIG.allowedFormats.join(', ')}, maks. {SYSTEM_CONFIG.maxUploadSizeMb} MB)
        </label>
        <input
          id="deposit-photo-input"
          type="file"
          accept=".jpg,.jpeg,.png,.heic"
          className="bk-input"
        />
      </div>

      {statusMessage && (
        <p role="status" className="bk-body-sm" style={{ fontWeight: 500, marginBottom: 14 }}>
          {statusMessage}
        </p>
      )}

      <button type="submit" className="bk-btn-primary">
        <span>Kirim Foto Setoran</span>
        <span className="bk-btn-circle" aria-hidden="true">
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <circle cx="6" cy="6" r="4" fill="#2c2e2a" />
          </svg>
        </span>
      </button>
    </form>
  );
};

export default DepositForm;
