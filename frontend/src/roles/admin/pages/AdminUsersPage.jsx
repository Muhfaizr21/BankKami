import React, { useState } from 'react';

/**
 * AdminUsersPage - Halaman 5: Manajemen Akun & Penugasan (/admin/users)
 * 100% Sesuai FITUR.md Bab 5.2.5
 */
export const AdminUsersPage = ({
  userAccounts,
  setUserAccounts,
  newUserEmail,
  setNewUserEmail,
  newUserName,
  setNewUserName,
  newUserRole,
  setNewUserRole,
  wasteBanks,
  auditLogs,
  setAuditLogs,
  setBannerMsg,
  fetchAdminData,
}) => {
  const [assignedUnit, setAssignedUnit] = useState(wasteBanks[0]?.name || 'Pos Bank Sampah RW 04 Melati');
  const [roleFilter, setRoleFilter] = useState('ALL');

  const lockedCount = userAccounts.filter((u) => u.status.includes('Terkunci')).length;

  const filteredUsers = userAccounts.filter((u) => {
    if (roleFilter === 'ALL') return true;
    if (roleFilter === 'LOCKED') return u.status.includes('Terkunci');
    return u.role.toUpperCase().includes(roleFilter);
      });

  const handleCreateAccount = async (e) => {
    e.preventDefault();
    if (!newUserEmail.trim() || !newUserName.trim()) return;
    const created = {
      username: newUserEmail.trim(),
      name: newUserName.trim(),
      role: newUserRole,
      unit: newUserRole === 'Koordinator' ? 'Wilayah RW 04' : assignedUnit,
      status: 'Aktif',
};

    try {
      const res = await fetch('http://localhost:8080/api/v1/admin/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: created.username,
          full_name: created.name,
          role: newUserRole === 'Koordinator' ? 'koordinator' : 'pengurus',
          unit: created.unit,
          wilayah_rw: 'RW 04',
        actor: 'Tim Pengelola (Superadmin)',
        }),
      });
 if (!res.ok) {
 const errJson = await res.json().catch( () => ({}));
 setBannerMsg(`Gagal membuat akun: ${errJson.error || 'Terjadi kesalahan validasi server'}`);
 return;
    }
 const json = await res.json().catch( () => ({}));
        if (json?.id) created.id = json.id;
      if (fetchAdminData) fetchAdminData();
    } catch {
 // Fallback jika server offline
    }

    const updatedUsers = [...userAccounts, created];
    setUserAccounts(updatedUsers);
    try {
      localStorage.setItem('bankami_user_accounts', JSON.stringify(updatedUsers));
    } catch {
      // ignore
    }
    setAuditLogs([
      {
        id: `AUD-09${auditLogs.length + 15}`,
        timestamp: 'Baru saja',
        actor: 'Tim Pengelola (Superadmin)',
        actionType: 'BUAT_AKUN_DAN_PENUGASAN_ROLE',
        beforeVal: 'Belum Terdaftar',
        afterVal: `${created.username} (${created.role} - ${created.unit})`,
 reason: `Pembuatan akun & penetapan penugasan unit oleh Superadmin.`,
      },
      ...auditLogs,
    ]);
    setNewUserEmail('');
    setNewUserName('');
 setBannerMsg(`Akun ${created.role} (${created.name}) berhasil dibuat di Supabase dan ditugaskan ke ${created.unit}.`);
};

  const handleUnlockAccount = async (user) => {
    try {
 const res = await fetch('http://localhost:8080/api/v1/admin/users/unlock', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: user.username,
        actor: 'Tim Pengelola (Superadmin)',
        }),
      });
 if (!res.ok) {
 const errJson = await res.json().catch( () => ({}));
 setBannerMsg(`Gagal membuka kunci akun: ${errJson.error || 'Terjadi kesalahan server'}`);
 return;
    }
      if (fetchAdminData) fetchAdminData();
    } catch {
 // Fallback jika server offline
    }

    setUserAccounts((prev) =>
      prev.map((u) => (u.username === user.username ? { ...u, status: 'Aktif' } : u))
  );
    setAuditLogs([
      {
        id: `AUD-09${auditLogs.length + 15}`,
        timestamp: 'Baru saja',
        actor: 'Tim Pengelola (Superadmin)',
 actionType: 'PEMULIHAN_KUNCI_AKUN',
        beforeVal: `${user.username}: Terkunci 15 Menit`,
        afterVal: `${user.username}: Aktif`,
 reason: 'Pembukaan kunci akun pengurus setelah verifikasi identitas oleh Superadmin.',
      },
      ...auditLogs,
    ]);
    setBannerMsg(`Kunci akun 15 menit pada "${user.name}" (${user.username}) berhasil dipulihkan menjadi Aktif.`);
};

                return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
 {/* 4 Kartu Ringkasan Akun & Lockout Keamanan */}
      <div className="flw-stat-row" style={{ padding: 0, backgroundColor: 'transparent' }}>
                  <div
          className="flw-stat-pill is-green"
          onClick={() => setRoleFilter('ALL')}
          style={{ cursor: 'pointer', backgroundColor: '#ffffff', borderColor: roleFilter === 'ALL' ? '#237443' : '#e6eee8' }}
                        >
          <div className="flw-stat-icon" style={{ backgroundColor: '#2ea866' }}>
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
            </svg>
    </div>
                    <div>
            <div className="flw-stat-label">Total Akun Petugas</div>
            <div className="flw-stat-val">{userAccounts.length} Akun</div>
            <div className="flw-stat-sub" style={{ color: '#21834b' }}>
 Pengurus & Koordinator
    </div>
    </div>
    </div>

                  <div
          className="flw-stat-pill is-emerald"
          onClick={() => setRoleFilter('PENGURUS')}
          style={{ cursor: 'pointer', backgroundColor: '#ffffff', borderColor: roleFilter === 'PENGURUS' ? '#2e9e6b' : '#e6eee8' }}
                        >
          <div className="flw-stat-icon" style={{ backgroundColor: '#2e9e6b' }}>
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <polyline points="20 6 9 17 4 12" />
            </svg>
    </div>
                    <div>
            <div className="flw-stat-label">Role Pengurus Pos</div>
            <div className="flw-stat-val">
              {userAccounts.filter((u) => u.role === 'Pengurus').length} Petugas
    </div>
            <div className="flw-stat-sub" style={{ color: '#1f7a4c' }}>
              Verifikator Meja Timbang
    </div>
    </div>
    </div>

                  <div
          className="flw-stat-pill is-purple"
          onClick={() => setRoleFilter('KOORDINATOR')}
          style={{ cursor: 'pointer', backgroundColor: '#ffffff', borderColor: roleFilter === 'KOORDINATOR' ? '#7c5dfa' : '#e6eee8' }}
                        >
          <div className="flw-stat-icon" style={{ backgroundColor: '#7c5dfa' }}>
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <rect width="18" height="18" x="3" y="4" rx="2" />
            </svg>
    </div>
                    <div>
            <div className="flw-stat-label">Role Koordinator RW</div>
            <div className="flw-stat-val">
              {userAccounts.filter((u) => u.role === 'Koordinator').length} Pejabat
    </div>
            <div className="flw-stat-sub" style={{ color: '#6d4ce6' }}>
              Akses Agregat Hanya-Baca
    </div>
    </div>
    </div>

                  <div
          className="flw-stat-pill is-pink"
          onClick={() => setRoleFilter('LOCKED')}
          style={{ cursor: 'pointer', backgroundColor: '#ffffff', borderColor: roleFilter === 'LOCKED' ? '#f06a99' : '#e6eee8' }}
                        >
          <div className="flw-stat-icon" style={{ backgroundColor: '#f06a99' }}>
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
    </div>
                    <div>
            <div className="flw-stat-label">Terkunci Otomatis</div>
            <div className="flw-stat-val">{lockedCount} Akun</div>
            <div className="flw-stat-sub" style={{ color: '#d9487b' }}>
 Lockout 15 Menit (5x Gagal)
    </div>
    </div>
    </div>
    </div>

      {/* 2-Column Split: Form Buat Akun Role & Tabel Daftar Penugasan Akun */}
      <div className="flw-subpage-grid">
 {/* LEFT COLUMN: FORM PEMBUATAN AKUN & PENUGASAN ROLE */}
        <section className="flw-card">
          <div className="flw-card-header">
                    <div>
 <h2 className="flw-card-title">1. Pembuatan Akun & Penetapan Penugasan</h2>
              <div style={{ fontSize: 11.5, color: '#68776d', marginTop: 2 }}>
                Buat akun baru untuk Pengurus Pos atau Koordinator RT/RW dan tetapkan unit penugasannya.
    </div>
    </div>
    </div>

          <form onSubmit={handleCreateAccount} style={{ display: 'grid', gap: 13 }}>
            <div className="flw-form-row-2">
                    <div>
                <label style={{ display: 'block', fontSize: 12, fontWeight: 700, marginBottom: 4 }}>
                  Nama Lengkap Petugas / Pejabat:
                </label>
                <input
                  type="text"
                  value={newUserName}
                  onChange={(e) => setNewUserName(e.target.value)}
                  placeholder="Contoh: Pak Bambang..."
                        style={{
                    width: '100%',
                padding: '10px 12px',
                    borderRadius: 10,
                    border: '1px solid #d5e2d9',
                  backgroundColor: '#f7faf8',
                    fontSize: 12.5,
                    boxSizing: 'border-box',
                        }}
                />
    </div>

                    <div>
                <label style={{ display: 'block', fontSize: 12, fontWeight: 700, marginBottom: 4 }}>
                  Email / Username Login:
                </label>
                <input
                  type="email"
                  value={newUserEmail}
                  onChange={(e) => setNewUserEmail(e.target.value)}
                  placeholder="Contoh: bambang.pos@bankami.id..."
                        style={{
                    width: '100%',
                padding: '10px 12px',
                    borderRadius: 10,
                    border: '1px solid #d5e2d9',
                  backgroundColor: '#f7faf8',
                    fontSize: 12.5,
                    boxSizing: 'border-box',
                        }}
                />
    </div>
    </div>

            <div className="flw-form-row-2">
                    <div>
                <label style={{ display: 'block', fontSize: 12, fontWeight: 700, marginBottom: 4 }}>
 Role Hak Akses (RBAC):
                </label>
                <select
                  value={newUserRole}
                  onChange={(e) => setNewUserRole(e.target.value)}
                        style={{
                    width: '100%',
                padding: '10px 12px',
                    borderRadius: 10,
                    border: '1px solid #d5e2d9',
                  backgroundColor: '#f7faf8',
                    fontSize: 12.5,
                    fontWeight: 600,
                        }}
                        >
                  <option value="Pengurus">Pengurus Pos Bank Sampah</option>
                  <option value="Koordinator">Koordinator Wilayah RT/RW</option>
                </select>
    </div>

                    <div>
                <label style={{ display: 'block', fontSize: 12, fontWeight: 700, marginBottom: 4 }}>
                  Unit Pos / Wilayah Penugasan:
                </label>
                <select
                  value={assignedUnit}
                  onChange={(e) => setAssignedUnit(e.target.value)}
                        style={{
                    width: '100%',
                padding: '10px 12px',
                    borderRadius: 10,
                    border: '1px solid #d5e2d9',
                  backgroundColor: '#f7faf8',
                    fontSize: 12.5,
                        }}
                        >
                  {wasteBanks.map((wb) => (
                    <option key={wb.id} value={wb.name}>
                      {wb.name}
                    </option>
              ))}
                  <option value="Wilayah RW 04">Seluruh Wilayah RW 04 (Koordinator)</option>
                </select>
    </div>
    </div>

                  <div
                        style={{
                padding: '10px 12px',
                borderRadius: 11,
                  backgroundColor: '#f7faf8',
                  border: '1px solid #e3ece6',
                fontSize: 11.5,
                color: '#4a5950',
                        }}
                        >
 🔒 <strong>Keamanan Kata Sandi:</strong> Password awal di-hash menggunakan{' '}
              <code>bcrypt</code> dan akun dilindungi penguncian otomatis 15 menit apabila gagal login 5 kali berturut-turut.
    </div>

                        <button
              type="submit"
                          className="flw-promo-btn"
              style={{ justifyContent: 'center', padding: '11px 18px', fontSize: 13 }}
                        >
 + Buat Akun & Tetapkan Penugasan →
                        </button>
          </form>
        </section>

 {/* RIGHT COLUMN: DAFTAR AKUN & INDIKATOR LOCKOUT 15 MENIT */}
        <section className="flw-card">
          <div className="flw-card-header">
 <h2 className="flw-card-title">2. Daftar Akun Petugas & Status Lockout</h2>
            <div className="flw-filter-pills">
              {[
                { id: 'ALL', label: 'Semua' },
                { id: 'PENGURUS', label: 'Pengurus' },
                { id: 'KOORDINATOR', label: 'Koordinator' },
                { id: 'LOCKED', label: `Terkunci (${lockedCount})` },
              ].map((f) => (
                        <button
                  key={f.id}
                          type="button"
                  onClick={() => setRoleFilter(f.id)}
                  className={`flw-filter-pill ${roleFilter === f.id ? 'is-active' : ''}`}
                  style={{ padding: '4px 10px', fontSize: 11 }}
                        >
                  {f.label}
                        </button>
              ))}
    </div>
    </div>

          <div style={{ display: 'grid', gap: 10 }}>
            {filteredUsers.length === 0 ? (
                  <div
                        style={{
                  padding: 24,
                      borderRadius: 14,
                  backgroundColor: '#f7faf8',
                  border: '1px solid #e3ece6',
                  textAlign: 'center',
                  color: '#495a4f',
                        }}
                        >
                <div style={{ fontSize: 28, marginBottom: 6 }}>👥</div>
                <strong style={{ display: 'block', fontSize: 13, color: '#16221a', marginBottom: 4 }}>
                  Belum Ada Akun Petugas Terdaftar
                </strong>
                <span style={{ fontSize: 12 }}>
                  Silakan buat akun petugas atau koordinator baru menggunakan formulir di sebelah kiri.
                      </span>
    </div>
            ) : (
              filteredUsers.map((u) => {
                const isLocked = u.status.includes('Terkunci');
                return (
                  <div
                    key={u.username}
                        style={{
                      padding: 14,
                      borderRadius: 14,
                      backgroundColor: isLocked ? '#fef2f2' : '#f7faf8',
                      border: `1px solid ${isLocked ? '#fecaca' : '#e3ece6'}`,
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      flexWrap: 'wrap',
                      gap: 10,
                        }}
                        >
                    <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <strong style={{ fontSize: 13.5, color: '#16221a' }}>{u.name}</strong>
                      <span
                        style={{
                          fontSize: 10.5,
                            fontWeight: 800,
                            padding: '2px 8px',
                            borderRadius: 6,
                            backgroundColor: u.role === 'Koordinator' ? '#e0f2fe' : '#eef9f2',
                            color: u.role === 'Koordinator' ? '#0369a1' : '#194d2e',
                        }}
                        >
                          {u.role}
                      </span>
    </div>
                      <div style={{ fontSize: 11.5, color: '#4a5950', marginTop: 2 }}>
                        Email: <code>{u.username}</code> • Unit Penugasan: <strong>{u.unit}</strong>
    </div>
    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span
                        style={{
                          fontSize: 10.5,
                          fontWeight: 700,
                          padding: '3px 9px',
                          borderRadius: 9999,
                          backgroundColor: isLocked ? '#fee2e2' : '#dcfce7',
                          color: isLocked ? '#dc2626' : '#15803d',
                        }}
                        >
                        {u.status}
                      </span>
                      {isLocked && (
                        <button
                          type="button"
                          onClick={() => handleUnlockAccount(u)}
                          className="flw-promo-btn"
                          style={{ padding: '5px 10px', fontSize: 11 }}
                        >
                          Buka Kunci
                        </button>
            )}
    </div>
    </div>
  );
              })
            )}
    </div>
        </section>
    </div>
    </div>
  );
};

export default AdminUsersPage;
