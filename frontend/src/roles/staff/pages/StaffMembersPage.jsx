import React from 'react';

/**
 * StaffMembersPage - Halaman 6: Daftar Anggota Pos (/staff/members)
 * 100% Sesuai FITUR.md Bab 3.2.6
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
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div className="flw-stat-row" style={{ padding: 0, backgroundColor: 'transparent' }}>
        <div className="flw-stat-pill is-green" style={{ backgroundColor: '#ffffff', borderColor: '#d8f0e1' }}>
          <div className="flw-stat-icon" style={{ backgroundColor: '#2ea866' }}>
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
            </svg>
          </div>
          <div>
            <div className="flw-stat-label">Anggota Terdaftar</div>
            <div className="flw-stat-val">{membersList.length} Warga</div>
            <div className="flw-stat-sub" style={{ color: '#21834b' }}>
              Pos Bank Sampah RW 04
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
            <div className="flw-stat-label">Penyetor Kamera AI</div>
            <div className="flw-stat-val">4 Warga</div>
            <div className="flw-stat-sub" style={{ color: '#1f7a4c' }}>
              Unggah Mandiri dari Rumah
            </div>
          </div>
        </div>

        <div className="flw-stat-pill is-purple" style={{ backgroundColor: '#ffffff', borderColor: '#e4dffc' }}>
          <div className="flw-stat-icon" style={{ backgroundColor: '#7c5dfa' }}>
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <rect width="18" height="18" x="3" y="4" rx="2" />
            </svg>
          </div>
          <div>
            <div className="flw-stat-label">Layanan Manual Pos</div>
            <div className="flw-stat-val">2 Lansia</div>
            <div className="flw-stat-sub" style={{ color: '#6d4ce6' }}>
              Meja Timbang Tanpa HP
            </div>
          </div>
        </div>

        <div className="flw-stat-pill is-pink" style={{ backgroundColor: '#ffffff', borderColor: '#fadce4' }}>
          <div className="flw-stat-icon" style={{ backgroundColor: '#f06a99' }}>
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
              <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
            </svg>
          </div>
          <div>
            <div className="flw-stat-label">Total Saldo Anggota</div>
            <div className="flw-stat-val">84.5 kg</div>
            <div className="flw-stat-sub" style={{ color: '#d9487b' }}>
              Akumulasi Resmi Pos RW 04
            </div>
          </div>
        </div>
      </div>

      <section className="flw-card" style={{ padding: '12px 16px' }}>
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
            Klik baris anggota untuk pelayanan cepat meja timbang
          </div>
        </div>
      </section>

      <div className="flw-ledger-grid">
        <section className="flw-card">
          <div className="flw-card-header">
            <h2 className="flw-card-title">Daftar Anggota Pos Bank Sampah RW 04 Melati</h2>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12.5, textAlign: 'left' }}>
              <thead>
                <tr style={{ backgroundColor: '#f3f7f4', borderBottom: '2px solid #e1ebe4' }}>
                  <th style={{ padding: 10 }}>Kode</th>
                  <th style={{ padding: 10 }}>Nama Warga</th>
                  <th style={{ padding: 10 }}>RT</th>
                  <th style={{ padding: 10 }}>Status Keaktifan</th>
                  <th style={{ padding: 10, textAlign: 'right' }}>Setoran</th>
                  <th style={{ padding: 10, textAlign: 'right' }}>Saldo Total</th>
                </tr>
              </thead>
              <tbody>
                {filteredMembers.map((m) => {
                  const isSel = m.code === activeMemberDetail?.code;
                  return (
                    <tr
                      key={m.code}
                      onClick={() => setSelectedMemberCode(m.code)}
                      style={{
                        borderBottom: '1px solid #edf3ef',
                        backgroundColor: isSel ? '#eef9f2' : 'transparent',
                        cursor: 'pointer',
                      }}
                    >
                      <td style={{ padding: 10, fontWeight: 800 }}>{m.code}</td>
                      <td style={{ padding: 10, fontWeight: 600 }}>{m.name}</td>
                      <td style={{ padding: 10 }}>{m.rt}</td>
                      <td style={{ padding: 10 }}>
                        <span style={{ fontSize: 10.5, fontWeight: 700, padding: '2px 8px', borderRadius: 9999, backgroundColor: '#e8f5ec', color: '#1f6e3d' }}>
                          {m.status}
                        </span>
                      </td>
                      <td style={{ padding: 10, textAlign: 'right' }}>{m.totalDeposits}x</td>
                      <td style={{ padding: 10, textAlign: 'right', fontWeight: 800, color: '#1f7a4c' }}>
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
              <h2 className="flw-card-title">Kartu Pelayanan: {activeMemberDetail.name}</h2>
              <span style={{ fontSize: 11, fontWeight: 800, color: '#21834b' }}>{activeMemberDetail.code}</span>
            </div>

            <div style={{ display: 'grid', gap: 8, fontSize: 12, marginBottom: 14 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 10px', borderRadius: 9, backgroundColor: '#f7faf8' }}>
                <span style={{ color: '#5c6b61' }}>Wilayah Domisili:</span>
                <strong>{activeMemberDetail.rt} / RW 04</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 10px', borderRadius: 9, backgroundColor: '#f7faf8' }}>
                <span style={{ color: '#5c6b61' }}>Jalur Setoran Utama:</span>
                <strong>{activeMemberDetail.channel}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 10px', borderRadius: 9, backgroundColor: '#f7faf8' }}>
                <span style={{ color: '#5c6b61' }}>Setoran Terakhir:</span>
                <strong>{activeMemberDetail.lastDeposit}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 10px', borderRadius: 9, backgroundColor: '#eef9f2' }}>
                <span style={{ color: '#194d2e' }}>Saldo Resmi Terkonfirmasi:</span>
                <strong style={{ color: '#1f7a4c', fontSize: 14 }}>{activeMemberDetail.balanceKg.toFixed(1)} kg</strong>
              </div>
            </div>

            <div style={{ display: 'grid', gap: 8 }}>
              <button
                type="button"
                className="flw-promo-btn"
                onClick={() => {
                  setManualMember(`${activeMemberDetail.code} (${activeMemberDetail.name} - ${activeMemberDetail.rt})`);
                  setActiveTab('manual');
                }}
                style={{ justifyContent: 'center', padding: 10 }}
              >
                + Catat Setoran Manual Warga Ini
              </button>
              <button
                type="button"
                onClick={() => {
                  setCorrMember(`${activeMemberDetail.code} (${activeMemberDetail.name})`);
                  setActiveTab('correction');
                }}
                style={{
                  padding: 9,
                  borderRadius: 9999,
                  border: '1px solid #237443',
                  backgroundColor: '#ffffff',
                  color: '#237443',
                  fontSize: 12,
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                Ajukan Koreksi Saldo Warga Ini
              </button>
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default StaffMembersPage;
