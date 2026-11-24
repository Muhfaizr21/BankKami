import React, { useState } from 'react';

/**
 * AdminAuditLogsPage - Halaman 3: Log Audit Global (Append-Only) (/admin/audit-logs)
 * 100% Sesuai FITUR.md Bab 5.2.3 (FR-74, FR-81, FR-82)
 */
export const AdminAuditLogsPage = ({ auditLogs = [], searchQuery = '' }) => {
  const [actionFilter, setActionFilter] = useState('ALL');
  const [selectedLogId, setSelectedLogId] = useState(auditLogs[0]?.id || '');

  const filteredLogs = auditLogs.filter((l) => {
    const matchSearch =
      l.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.actor.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.actionType.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.reason.toLowerCase().includes(searchQuery.toLowerCase());
    if (!matchSearch) return false;
    if (actionFilter === 'ALL') return true;
    if (actionFilter === 'KOREKSI') return l.actionType.includes('KOREKSI');
    if (actionFilter === 'MANUAL') return l.actionType.includes('MANUAL');
    if (actionFilter === 'CONFIG') return l.actionType.includes('KONFIGURASI') || l.actionType.includes('UNIT') || l.actionType.includes('AKUN');
    return true;
  });

  const activeLog = auditLogs.find((l) => l.id === selectedLogId) || filteredLogs[0] || auditLogs[0];

  const handleExportAuditCsv = () => {
    const csv =
      'ID_Log,Timestamp,Pelaku,Jenis_Aksi,Nilai_Sebelum,Nilai_Sesudah,Alasan\n' +
      auditLogs
        .map((l) => `${l.id},"${l.timestamp}","${l.actor}","${l.actionType}","${l.beforeVal}","${l.afterVal}","${l.reason}"`)
        .join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Log_Audit_Global_AppendOnly_Bankami.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      {/* 4 Kartu Ringkasan Integritas Log Audit Global */}
      <div className="flw-stat-row" style={{ padding: 0, backgroundColor: 'transparent' }}>
        <div className="flw-stat-pill is-green" style={{ backgroundColor: '#ffffff', borderColor: '#d8f0e1' }}>
          <div className="flw-stat-icon" style={{ backgroundColor: '#2ea866' }}>
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
          </div>
          <div>
            <div className="flw-stat-label">Total Baris Log Audit</div>
            <div className="flw-stat-val">{auditLogs.length} Kejadian</div>
            <div className="flw-stat-sub" style={{ color: '#21834b' }}>
              Tercatat Permanen (FR-74)
            </div>
          </div>
        </div>

        <div className="flw-stat-pill is-purple" style={{ backgroundColor: '#ffffff', borderColor: '#e4dffc' }}>
          <div className="flw-stat-icon" style={{ backgroundColor: '#7c5dfa' }}>
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <rect width="18" height="18" x="3" y="3" rx="4" />
              <path d="m9 12 2 2 4-4" />
            </svg>
          </div>
          <div>
            <div className="flw-stat-label">Otorisasi Koreksi Saldo</div>
            <div className="flw-stat-val">
              {auditLogs.filter((l) => l.actionType.includes('KOREKSI')).length} Aksi
            </div>
            <div className="flw-stat-sub" style={{ color: '#6d4ce6' }}>
              Maker-Checker (FR-42 & FR-43)
            </div>
          </div>
        </div>

        <div className="flw-stat-pill is-pink" style={{ backgroundColor: '#ffffff', borderColor: '#fadce4' }}>
          <div className="flw-stat-icon" style={{ backgroundColor: '#f06a99' }}>
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" x2="12" y1="8" y2="12" />
              <line x1="12" x2="12.01" y1="16" y2="16" />
            </svg>
          </div>
          <div>
            <div className="flw-stat-label">Setoran Manual Pos</div>
            <div className="flw-stat-val">
              {auditLogs.filter((l) => l.actionType.includes('MANUAL')).length} Aksi
            </div>
            <div className="flw-stat-sub" style={{ color: '#d9487b' }}>
              Flag Tanpa Verifikasi Kedua (FR-82)
            </div>
          </div>
        </div>

        <div className="flw-stat-pill is-emerald" style={{ backgroundColor: '#ffffff', borderColor: '#d6ede2' }}>
          <div className="flw-stat-icon" style={{ backgroundColor: '#2e9e6b' }}>
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
          <div>
            <div className="flw-stat-label">Sifat Tabel log_audit</div>
            <div className="flw-stat-val">Immutable</div>
            <div className="flw-stat-sub" style={{ color: '#1f7a4c' }}>
              Tanpa Edit / Hapus (FR-81)
            </div>
          </div>
        </div>
      </div>

      {/* Filter Bar Jenis Aksi & Ekspor CSV Audit */}
      <section className="flw-card" style={{ padding: '12px 16px' }}>
        <div className="flw-filter-bar">
          <div className="flw-filter-pills">
            {[
              { id: 'ALL', label: `Semua Log Audit (${auditLogs.length})` },
              { id: 'KOREKSI', label: 'Persetujuan Koreksi Saldo (FR-43)' },
              { id: 'MANUAL', label: 'Setoran Manual Tanpa Verifikasi Kedua (FR-82)' },
              { id: 'CONFIG', label: 'Konfigurasi & Master Sistem (FR-72)' },
            ].map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setActionFilter(f.id)}
                className={`flw-filter-pill ${actionFilter === f.id ? 'is-active' : ''}`}
              >
                {f.label}
              </button>
            ))}
          </div>
          <button type="button" className="flw-promo-btn" onClick={handleExportAuditCsv}>
            Unduh CSV Log Audit →
          </button>
        </div>
      </section>

      {/* 2-Column Split: Tabel Log Audit Immutable & Panel Inspeksi Diff Before/After */}
      <div className="flw-ledger-grid">
        <section className="flw-card">
          <div className="flw-card-header">
            <div>
              <h2 className="flw-card-title">Tabel Log Audit Global Permanen (Append-Only - FR-74 & FR-81)</h2>
              <div style={{ fontSize: 11.5, color: '#68776d', marginTop: 2 }}>
                Tabel bersifat read-only. Klik salah satu baris untuk memeriksa perbandingan nilai Sebelum (Before) dan Sesudah (After).
              </div>
            </div>
          </div>

          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12, textAlign: 'left' }}>
              <thead>
                <tr style={{ backgroundColor: '#f3f7f4', borderBottom: '2px solid #e1ebe4' }}>
                  <th style={{ padding: 10 }}>ID & Waktu</th>
                  <th style={{ padding: 10 }}>Pelaku (User & Role)</th>
                  <th style={{ padding: 10 }}>Jenis Aksi</th>
                  <th style={{ padding: 10 }}>Sebelum (Before)</th>
                  <th style={{ padding: 10 }}>Sesudah (After)</th>
                </tr>
              </thead>
              <tbody>
                {filteredLogs.length === 0 ? (
                  <tr>
                    <td colSpan={5} style={{ padding: 24, textAlign: 'center', color: '#68776d' }}>
                      Belum ada catatan log audit yang terekam di sistem.
                    </td>
                  </tr>
                ) : (
                  filteredLogs.map((l) => {
                    const isSel = l.id === activeLog?.id;
                    return (
                      <tr
                        key={l.id}
                        onClick={() => setSelectedLogId(l.id)}
                        style={{
                          borderBottom: '1px solid #edf3ef',
                          backgroundColor: isSel ? '#eef9f2' : 'transparent',
                          cursor: 'pointer',
                        }}
                      >
                        <td style={{ padding: 10 }}>
                          <strong>{l.id}</strong>
                          <div style={{ fontSize: 10.5, color: '#78877d' }}>{l.timestamp}</div>
                        </td>
                        <td style={{ padding: 10, fontWeight: 600 }}>{l.actor}</td>
                        <td style={{ padding: 10 }}>
                          <span
                            style={{
                              fontSize: 10,
                              fontWeight: 700,
                              padding: '2px 7px',
                              borderRadius: 6,
                              backgroundColor: l.actionType.includes('MANUAL') ? '#fef3c7' : '#e8f5ec',
                              color: l.actionType.includes('MANUAL') ? '#92400e' : '#1f6e3d',
                            }}
                          >
                            {l.actionType}
                          </span>
                        </td>
                        <td style={{ padding: 10, color: '#64756a' }}>{l.beforeVal}</td>
                        <td style={{ padding: 10, fontWeight: 700, color: '#1f7a4c' }}>{l.afterVal}</td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* Panel Inspeksi Baris Log Audit */}
        {activeLog ? (
          <section className="flw-card">
            <div className="flw-card-header">
              <h2 className="flw-card-title">Inspeksi Jejak Audit: {activeLog.id}</h2>
              <span
                style={{
                  fontSize: 10.5,
                  fontWeight: 800,
                  padding: '2px 8px',
                  borderRadius: 9999,
                  backgroundColor: '#eef9f2',
                  color: '#194d2e',
                }}
              >
                IMMUTABLE RECORD
              </span>
            </div>

            <div style={{ display: 'grid', gap: 8, fontSize: 12, marginBottom: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 10px', borderRadius: 9, backgroundColor: '#f7faf8' }}>
                <span style={{ color: '#5c6b61' }}>Waktu Kejadian:</span>
                <strong>{activeLog.timestamp}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 10px', borderRadius: 9, backgroundColor: '#f7faf8' }}>
                <span style={{ color: '#5c6b61' }}>Pelaku Aksi:</span>
                <strong>{activeLog.actor}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 10px', borderRadius: 9, backgroundColor: '#f7faf8' }}>
                <span style={{ color: '#5c6b61' }}>Kategori Aksi:</span>
                <code>{activeLog.actionType}</code>
              </div>
            </div>

            {/* Diff Sebelum vs Sesudah */}
            <div style={{ display: 'grid', gap: 8, marginBottom: 12 }}>
              <div style={{ padding: 10, borderRadius: 10, backgroundColor: '#fef2f2', border: '1px solid #fecaca', fontSize: 12 }}>
                <div style={{ fontSize: 10.5, fontWeight: 800, color: '#991b1b', marginBottom: 2 }}>
                  NILAI SEBELUM (BEFORE):
                </div>
                <div style={{ fontWeight: 700, color: '#7f1d1d' }}>{activeLog.beforeVal}</div>
              </div>
              <div style={{ padding: 10, borderRadius: 10, backgroundColor: '#eef9f2', border: '1px solid #cce8d6', fontSize: 12 }}>
                <div style={{ fontSize: 10.5, fontWeight: 800, color: '#194d2e', marginBottom: 2 }}>
                  NILAI SESUDAH (AFTER):
                </div>
                <div style={{ fontWeight: 700, color: '#14532d' }}>{activeLog.afterVal}</div>
              </div>
            </div>

            <div
              style={{
                backgroundColor: '#f7faf8',
                border: '1px solid #e3ece6',
                borderRadius: 12,
                padding: 12,
                fontSize: 11.5,
                color: '#2b3a30',
                lineHeight: 1.5,
              }}
            >
              <div style={{ fontWeight: 800, marginBottom: 3 }}>Alasan & Konteks Verifikasi:</div>
              <div>{activeLog.reason}</div>
            </div>
          </section>
        ) : (
          <section className="flw-card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 280, color: '#68776d', textAlign: 'center', padding: 24 }}>
            <div>
              <div style={{ fontSize: 32, marginBottom: 8 }}>📜</div>
              <strong style={{ display: 'block', fontSize: 13, color: '#16221a', marginBottom: 4 }}>
                Belum Ada Log Terpilih
              </strong>
              <span style={{ fontSize: 12 }}>
                Pilih salah satu baris log audit di sebelah kiri untuk melihat detail inspeksi before-after.
              </span>
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default AdminAuditLogsPage;
