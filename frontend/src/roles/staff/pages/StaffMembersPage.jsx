import React from 'react';
import { AvatarCircle } from '../../../components/flowora/FloworaIcons';

/**
 * StaffMembersPage - Halaman 6: Daftar Anggota Pos (/staff/members)
 * Terhubung sinkron dengan Controller: backend/internal/controller/pengurus/daftar_anggota/anggota_pos.go
 */
export const StaffMembersPage = ({
  membersList,
  filteredMembers,
  memberRtFilter,
  setMemberRtFilter,
  setSelectedMemberCode,
  activeMemberDetail,
  setManualMember,
  setCorrMember,
  setActiveTab,
}) => {
  const totalBalancePos = membersList.reduce((acc, m) => acc + (m.balanceKg || 0), 0);

  return (
    <div className="stf-page">
      <div className="flw-stat-row" style={{ padding: 0, backgroundColor: 'transparent' }}>
        <div className="flw-stat-pill is-green" style={{ backgroundColor: '#ffffff', borderColor: '#d8f0e1' }}>
          <div className="flw-stat-icon" style={{ backgroundColor: '#228b4e' }}>
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
            </svg>
          </div>
          <div>
            <div className="flw-stat-label">Anggota Terdaftar</div>
            <div className="flw-stat-val">{membersList.length} Warga</div>
            <div className="flw-stat-sub" style={{ color: '#1f7a46' }}>
              Pos Bank Sampah RW 04
            </div>
          </div>
        </div>

        <div className="flw-stat-pill is-emerald" style={{ backgroundColor: '#ffffff', borderColor: '#d6ede2' }}>
          <div className="flw-stat-icon" style={{ backgroundColor: '#1f8a5c' }}>
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
          <div>
            <div className="flw-stat-label">Penyetor Kamera AI</div>
            <div className="flw-stat-val">
              {membersList.filter((m) => !m.status.includes('Manual')).length} Warga
            </div>
            <div className="flw-stat-sub" style={{ color: '#186b46' }}>
              Unggah Mandiri dari Rumah
            </div>
          </div>
        </div>

        <div className="flw-stat-pill is-purple" style={{ backgroundColor: '#ffffff', borderColor: '#e4dffc' }}>
          <div className="flw-stat-icon" style={{ backgroundColor: '#6d4ce6' }}>
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <rect width="18" height="18" x="3" y="4" rx="2" />
            </svg>
          </div>
          <div>
            <div className="flw-stat-label">Layanan Manual Pos</div>
            <div className="flw-stat-val">
              {membersList.filter((m) => m.status.includes('Manual')).length} Lansia
            </div>
            <div className="flw-stat-sub" style={{ color: '#5b3cc4' }}>
              Meja Timbang Tanpa HP
            </div>
          </div>
        </div>

        <div className="flw-stat-pill is-pink" style={{ backgroundColor: '#ffffff', borderColor: '#fadce4' }}>
          <div className="flw-stat-icon" style={{ backgroundColor: '#e14d7c' }}>
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
              <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
            </svg>
          </div>
          <div>
            <div className="flw-stat-label">Total Saldo Anggota</div>
            <div className="flw-stat-val">{totalBalancePos.toFixed(1)} kg</div>
            <div className="flw-stat-sub" style={{ color: '#be3460' }}>
              Akumulasi Resmi Pos RW 04
            </div>
          </div>
        </div>
      </div>

      <section className="flw-card" style={{ padding: '10px 16px' }}>
        <div className="flw-filter-bar">
          <div className="flw-filter-pills">
            {['ALL', 'RT 01', 'RT 02', 'RT 03', 'RT 04', 'RT 05'].map((rt) => (
              <button
                key={rt}
                type="button"
                onClick={() => setMemberRtFilter(rt)}
                className={`flw-filter-pill ${memberRtFilter === rt ? 'is-active' : ''}`}
              >
                {rt === 'ALL' ? 'Semua RT (RW 04)' : rt}
              </button>
            ))}
          </div>
          <div style={{ fontSize: 11.5, color: '#5c6b61', fontWeight: 600 }}>
            Klik baris anggota untuk membuka kartu pelayanan meja timbang
          </div>
        </div>
      </section>

      <div className="flw-ledger-grid">
        <section className="flw-card">
          <div className="flw-card-header">
            <h2 className="flw-card-title">Buku Induk Anggota Pos Bank Sampah RW 04 Melati</h2>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table className="stf-table">
              <thead>
                <tr>
                  <th>Kode & Nama Warga</th>
                  <th>Domisili</th>
                  <th>Jalur Pelayanan</th>
                  <th style={{ textAlign: 'right' }}>Frekuensi</th>
                  <th style={{ textAlign: 'right' }}>Saldo Resmi</th>
                </tr>
              </thead>
              <tbody>
                {filteredMembers.map((m) => {
                  const isSel = m.code === activeMemberDetail?.code;
                  const initials = m.name
                    .split(' ')
                    .map((n) => n[0])
                    .join('')
                    .slice(0, 2)
                    .toUpperCase();
                  return (
                    <tr
                      key={m.code}
                      className={isSel ? 'is-selected' : ''}
                      onClick={() => setSelectedMemberCode(m.code)}
                      style={{ cursor: 'pointer' }}
                    >
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                          <AvatarCircle
                            initials={initials}
                            bg={m.status.includes('Manual') ? '#6d4ce6' : '#1f7a46'}
                            size={28}
                          />
                          <div>
                            <div style={{ fontWeight: 700, color: '#142018' }}>{m.name}</div>
                            <div style={{ fontSize: 10.5, color: '#68786e', fontWeight: 700 }}>{m.code}</div>
                          </div>
                        </div>
                      </td>
                      <td style={{ fontWeight: 600 }}>{m.rt}</td>
                      <td>
                        <span
                          style={{
                            fontSize: 10.5,
                            fontWeight: 700,
                            padding: '3px 9px',
                            borderRadius: 9999,
                            backgroundColor: m.status.includes('Manual') ? '#f3e8ff' : '#dcfce7',
                            color: m.status.includes('Manual') ? '#6b21a8' : '#15803d',
                          }}
                        >
                          {m.status}
                        </span>
                      </td>
                      <td style={{ textAlign: 'right', fontWeight: 600 }}>{m.totalDeposits}x Setor</td>
                      <td style={{ textAlign: 'right', fontWeight: 800, color: '#15803d', fontSize: 13 }}>
                        {m.balanceKg.toFixed(1)} kg
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {activeMemberDetail && (
          <section className="flw-card">
            <div className="flw-card-header">
              <div>
                <h2 className="flw-card-title">Kartu Pelayanan: {activeMemberDetail.name}</h2>
                <div style={{ fontSize: 11, color: '#68776d', marginTop: 2 }}>
                  ID Anggota: <strong>{activeMemberDetail.code}</strong> • Pos RW 04 Melati
                </div>
              </div>
            </div>

            <div style={{ display: 'grid', gap: 8, fontSize: 12, marginBottom: 14 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '9px 11px', borderRadius: 9, backgroundColor: '#f7faf8' }}>
                <span style={{ color: '#5c6b61' }}>Wilayah Domisili:</span>
                <strong>{activeMemberDetail.rt} / RW 04</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '9px 11px', borderRadius: 9, backgroundColor: '#f7faf8' }}>
                <span style={{ color: '#5c6b61' }}>Jalur Setoran Utama:</span>
                <strong>{activeMemberDetail.channel}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '9px 11px', borderRadius: 9, backgroundColor: '#f7faf8' }}>
                <span style={{ color: '#5c6b61' }}>Setoran Terakhir:</span>
                <strong>{activeMemberDetail.lastDeposit}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 11px', borderRadius: 9, backgroundColor: '#eef9f2', border: '1px solid #cce8d6' }}>
                <span style={{ color: '#194d2e', fontWeight: 700 }}>Saldo Resmi Terkonfirmasi:</span>
                <strong style={{ color: '#15803d', fontSize: 15 }}>{activeMemberDetail.balanceKg.toFixed(1)} kg</strong>
              </div>
            </div>

            <div style={{ display: 'grid', gap: 9 }}>
              <button
                type="button"
                className="flw-promo-btn"
                onClick={() => {
                  setManualMember(`${activeMemberDetail.code} (${activeMemberDetail.name} - ${activeMemberDetail.rt})`);
                  setActiveTab('manual');
                }}
                style={{ justifyContent: 'center', padding: 11, fontSize: 12.5 }}
              >
                + Catat Setoran Manual Warga Ini →
              </button>
              <button
                type="button"
                className="stf-ghost-btn"
                onClick={() => {
                  setCorrMember(`${activeMemberDetail.code} (${activeMemberDetail.name})`);
                  setActiveTab('correction');
                }}
                style={{ justifyContent: 'center', padding: 10, fontSize: 12, color: '#1e5e36', borderColor: '#b7d9c4' }}
              >
                Ajukan Koreksi Saldo Warga Ini (FR-41)
              </button>
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default StaffMembersPage;
