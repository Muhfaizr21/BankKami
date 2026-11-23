import React from 'react';
import { EnterpriseDropdown } from '../components/StaffVisuals';

const HISTORY_CATEGORY_OPTIONS = [
  {
    value: 'ALL',
    label: 'Semua Kategori Material',
    dotColor: '#1f7a46',
    badge: '4 Material',
  },
  {
    value: 'Plastik PET (Bening)',
    label: 'Plastik PET (Bening)',
    code: 'PET-01',
    codeBg: '#ecfdf5',
    codeColor: '#047857',
  },
  {
    value: 'Kertas & Kardus',
    label: 'Kertas & Kardus',
    code: 'PAP-02',
    codeBg: '#eff6ff',
    codeColor: '#1d4ed8',
  },
  {
    value: 'Kaleng Logam / Aluminium',
    label: 'Kaleng Logam / Aluminium',
    code: 'MET-03',
    codeBg: '#f5f3ff',
    codeColor: '#6d28d9',
  },
  {
    value: 'Kaca / Botol Beling',
    label: 'Kaca / Botol Beling',
    code: 'GLS-04',
    codeBg: '#fffbeb',
    codeColor: '#b45309',
  },
];

/**
 * StaffHistoryPage - Halaman 4: Riwayat Setoran Pos (/staff/deposits/history)
 * Terhubung sinkron dengan Controller: backend/internal/controller/pengurus/riwayat_setoran/arsip_setoran_pos.go
 */
export const StaffHistoryPage = ({
  historyList,
  filteredHistory,
  historyStatusFilter,
  setHistoryStatusFilter,
  historyCategoryFilter,
  setHistoryCategoryFilter,
  setSelectedHistoryId,
  activeHistoryDetail,
  handleDownloadReport,
  setCorrMember,
  setCorrRef,
  setActiveTab,
}) => {
  return (
    <div className="stf-page">
      {/* 4 Kartu Ringkasan Riwayat Pos */}
      <div className="flw-stat-row" style={{ padding: 0, backgroundColor: 'transparent' }}>
        <div className="flw-stat-pill is-green" style={{ backgroundColor: '#ffffff', borderColor: '#d8f0e1' }}>
          <div className="flw-stat-icon" style={{ backgroundColor: '#228b4e' }}>
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
          <div>
            <div className="flw-stat-label">Total Selesai Diproses</div>
            <div className="flw-stat-val">{historyList.length} Transaksi</div>
            <div className="flw-stat-sub" style={{ color: '#1f7a46' }}>
              Tercatat di Buku Pos RW 04
            </div>
          </div>
        </div>

        <div className="flw-stat-pill is-emerald" style={{ backgroundColor: '#ffffff', borderColor: '#d6ede2' }}>
          <div className="flw-stat-icon" style={{ backgroundColor: '#1f8a5c' }}>
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <rect width="18" height="18" x="3" y="3" rx="4" />
              <path d="m9 12 2 2 4-4" />
            </svg>
          </div>
          <div>
            <div className="flw-stat-label">Dikonfirmasi & Manual</div>
            <div className="flw-stat-val">
              {historyList.filter((h) => h.status.toUpperCase().includes('DIKONFIRMASI')).length} Setoran
            </div>
            <div className="flw-stat-sub" style={{ color: '#186b46' }}>
              Sesuai Timbangan Fisik
            </div>
          </div>
        </div>

        <div className="flw-stat-pill is-purple" style={{ backgroundColor: '#ffffff', borderColor: '#e4dffc' }}>
          <div className="flw-stat-icon" style={{ backgroundColor: '#6d4ce6' }}>
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M12 20h9" />
              <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
            </svg>
          </div>
          <div>
            <div className="flw-stat-label">Dikoreksi Pengurus</div>
            <div className="flw-stat-val">
              {historyList.filter((h) => h.status.toUpperCase().includes('DIKOREKSI')).length} Setoran
            </div>
            <div className="flw-stat-sub" style={{ color: '#5b3cc4' }}>
              Disertai Alasan Tertulis FR-32
            </div>
          </div>
        </div>

        <div className="flw-stat-pill is-pink" style={{ backgroundColor: '#ffffff', borderColor: '#fadce4' }}>
          <div className="flw-stat-icon" style={{ backgroundColor: '#e14d7c' }}>
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <circle cx="12" cy="12" r="10" />
              <line x1="15" x2="9" y1="9" y2="15" />
              <line x1="9" x2="15" y1="9" y2="15" />
            </svg>
          </div>
          <div>
            <div className="flw-stat-label">Ditolak & Duplikat</div>
            <div className="flw-stat-val">
              {historyList.filter((h) => h.status.toUpperCase().includes('DITOLAK') || h.status.toUpperCase().includes('DUPLIKAT')).length} Setoran
            </div>
            <div className="flw-stat-sub" style={{ color: '#be3460' }}>
              0 kg (Saldo Tidak Bertambah)
            </div>
          </div>
        </div>
      </div>

      {/* Filter Bar Status & Kategori Material (Enterprise Dropdown) */}
      <section className="flw-card" style={{ padding: '10px 16px' }}>
        <div className="flw-filter-bar">
          <div className="flw-filter-pills">
            {[
              { id: 'ALL', label: 'Semua Status' },
              { id: 'DIKONFIRMASI', label: 'Dikonfirmasi' },
              { id: 'DIKOREKSI', label: 'Dikoreksi' },
              { id: 'DITOLAK', label: 'Ditolak' },
              { id: 'DUPLIKAT', label: 'Duplikat' },
            ].map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setHistoryStatusFilter(f.id)}
                className={`flw-filter-pill ${historyStatusFilter === f.id ? 'is-active' : ''}`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <EnterpriseDropdown
            value={historyCategoryFilter}
            onChange={setHistoryCategoryFilter}
            options={HISTORY_CATEGORY_OPTIONS}
            headerLabel="Filter Kategori Material"
            compact={true}
            alignRight={true}
          />
        </div>
      </section>

      <div className="flw-ledger-grid">
        <section className="flw-card">
          <div className="flw-card-header">
            <h2 className="flw-card-title">Daftar Arsip Setoran Pos RW 04 Melati</h2>
            <button type="button" className="flw-promo-btn" onClick={() => handleDownloadReport('CSV')}>
              Unduh CSV Riwayat →
            </button>
          </div>
          <div className="stf-table-wrap">
            <table className="stf-table">
              <thead>
                <tr>
                  <th>Kode & Tanggal</th>
                  <th>Anggota Warga</th>
                  <th>Kategori Material</th>
                  <th style={{ textAlign: 'right' }}>Estimasi AI</th>
                  <th style={{ textAlign: 'right' }}>Berat Fisik</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredHistory.map((h) => {
                  const isSel = h.id === activeHistoryDetail?.id;
                  const stUpper = h.status.toUpperCase();
                  const badge =
                    stUpper.includes('DITOLAK') || stUpper.includes('DUPLIKAT')
                      ? { bg: '#fee2e2', color: '#b91c1c' }
                      : stUpper.includes('DIKOREKSI')
                      ? { bg: '#dbeafe', color: '#1d4ed8' }
                      : { bg: '#dcfce7', color: '#15803d' };

                  return (
                    <tr
                      key={h.id}
                      className={isSel ? 'is-selected' : ''}
                      onClick={() => setSelectedHistoryId(h.id)}
                      style={{ cursor: 'pointer' }}
                    >
                      <td>
                        <strong>{h.id}</strong>
                        <div style={{ fontSize: 10.5, color: '#6e7f74' }}>{h.date}</div>
                      </td>
                      <td style={{ fontWeight: 600 }}>{h.member}</td>
                      <td>{h.category}</td>
                      <td style={{ textAlign: 'right', color: '#68786e' }}>{h.estimatedKg} kg</td>
                      <td style={{ textAlign: 'right', fontWeight: 800, color: '#142018' }}>{h.weightKg} kg</td>
                      <td>
                        <span
                          style={{
                            fontSize: 10.5,
                            fontWeight: 700,
                            padding: '3px 9px',
                            borderRadius: 9999,
                            backgroundColor: badge.bg,
                            color: badge.color,
                            whiteSpace: 'nowrap',
                          }}
                        >
                          {h.status}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {activeHistoryDetail && (
          <section className="flw-card">
            <div className="flw-card-header">
              <div>
                <h2 className="flw-card-title">Inspektor Mutasi: {activeHistoryDetail.id}</h2>
                <div style={{ fontSize: 11, color: '#68776d', marginTop: 2 }}>
                  Bukti verifikasi meja timbang & jejak audit append-only
                </div>
              </div>
              <span
                style={{
                  fontSize: 13,
                  fontWeight: 800,
                  padding: '3px 10px',
                  borderRadius: 8,
                  backgroundColor: '#eef9f2',
                  color: '#15803d',
                }}
              >
                +{activeHistoryDetail.weightKg} kg
              </span>
            </div>

            <div style={{ display: 'grid', gap: 8, fontSize: 12, marginBottom: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, padding: '8px 11px', borderRadius: 9, backgroundColor: '#f7faf8' }}>
                <span style={{ color: '#5c6b61' }}>Anggota Penyetor:</span>
                <strong>{activeHistoryDetail.member}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, padding: '8px 11px', borderRadius: 9, backgroundColor: '#f7faf8' }}>
                <span style={{ color: '#5c6b61' }}>Kategori Material:</span>
                <strong>{activeHistoryDetail.category}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, padding: '8px 11px', borderRadius: 9, backgroundColor: '#f7faf8' }}>
                <span style={{ color: '#5c6b61' }}>Perbandingan Berat:</span>
                <strong>
                  AI {activeHistoryDetail.estimatedKg} kg → Fisik {activeHistoryDetail.weightKg} kg
                </strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, padding: '8px 11px', borderRadius: 9, backgroundColor: '#f7faf8' }}>
                <span style={{ color: '#5c6b61' }}>Pengurus Verifikator:</span>
                <strong>{activeHistoryDetail.verifier}</strong>
              </div>
            </div>

            <div
              style={{
                backgroundColor: '#f8fbf9',
                border: '1px solid #e1ece4',
                borderRadius: 12,
                padding: 12,
                fontSize: 11.5,
                lineHeight: 1.5,
                marginBottom: 12,
              }}
            >
              <div style={{ fontWeight: 800, color: '#16221a', marginBottom: 4 }}>Catatan & Alasan Keputusan:</div>
              <div style={{ color: '#3b4b40' }}>{activeHistoryDetail.note}</div>
              <div style={{ fontSize: 10.5, color: '#6c7d72', marginTop: 8, fontFamily: 'monospace' }}>
                Ledger Audit Hash: {activeHistoryDetail.auditHash}
              </div>
            </div>

            {setActiveTab && (
              <button
                type="button"
                className="stf-ghost-btn"
                style={{ width: '100%', justifyContent: 'center', padding: '9px 12px', color: '#1e5e36', borderColor: '#b7d9c4' }}
                onClick={() => {
                  if (setCorrMember) setCorrMember(activeHistoryDetail.member);
                  if (setCorrRef) setCorrRef(activeHistoryDetail.id);
                  setActiveTab('correction');
                }}
              >
                Ajukan Koreksi Saldo untuk Transaksi Ini (FR-41) →
              </button>
            )}
          </section>
        )}
      </div>
    </div>
  );
};

export default StaffHistoryPage;
