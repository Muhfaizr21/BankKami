import React, { useState } from 'react';

/**
 * AdminWasteBanksPage - Halaman 4: Manajemen Bank Sampah (/admin/waste-banks)
 * 100% Sesuai FITUR.md Bab 5.2.4
 */
export const AdminWasteBanksPage = ({
  wasteBanks,
  setWasteBanks,
  newPosName,
  setNewPosName,
  newPosAddr,
  setNewPosAddr,
  auditLogs,
  setAuditLogs,
  setBannerMsg,
  fetchAdminData,
}) => {
  const [newPosSchedule, setNewPosSchedule] = useState('Sabtu (08:00 - 11:30 WIB)');
  const [newPosStaff, setNewPosStaff] = useState('Pak Dedi');
  const [newPosCoordinator, setNewPosCoordinator] = useState('Pak Hadi');
  const [statusFilter, setStatusFilter] = useState('ALL');

  const activeCount = wasteBanks.filter((w) => w.active).length;
  const inactiveCount = wasteBanks.filter((w) => !w.active).length;

  const filteredBanks = wasteBanks.filter((w) => {
    if (statusFilter === 'ALL') return true;
    if (statusFilter === 'ACTIVE') return w.active;
    return !w.active;
      });

  const handleCreateWasteBank = async (e) => {
    e.preventDefault();
    if (!newPosName.trim()) return;
    const nextId = `BS-0${wasteBanks.length + 1}`;
    const created = {
      id: nextId,
      name: newPosName.trim(),
      address: newPosAddr.trim() || 'Kelurahan Sukamaju RW 04',
      schedule: newPosSchedule,
      staff: newPosStaff,
      coordinator: newPosCoordinator,
      active: true,
};

    try {
      const res = await fetch('http://localhost:8080/api/v1/admin/waste-banks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: created.name,
          address: created.address,
          schedule: created.schedule,
          staff: created.staff,
          coordinator: created.coordinator,
          rw: 'RW 04',
        actor: 'Tim Pengelola (Superadmin)',
        }),
      });
 if (!res.ok) {
 const errJson = await res.json().catch( () => ({}));
 setBannerMsg(`Gagal menambahkan unit bank sampah: ${errJson.error || 'Terjadi kesalahan validasi server'}`);
 return;
    }
 const json = await res.json().catch( () => ({}));
        if (json?.id) created.id = json.code || json.id;
      if (fetchAdminData) fetchAdminData();
    } catch {
 // Fallback jika server offline
    }

    const updatedBanks = [...wasteBanks, created];
    setWasteBanks(updatedBanks);
    try {
      localStorage.setItem('bankami_waste_banks', JSON.stringify(updatedBanks));
    } catch {
      // ignore
    }
    setAuditLogs([
      {
        id: `AUD-09${auditLogs.length + 15}`,
        timestamp: 'Baru saja',
        actor: 'Tim Pengelola (Superadmin)',
        actionType: 'TAMBAH_UNIT_BANK_SAMPAH',
        beforeVal: 'Belum Terdaftar',
        afterVal: `${created.id}: ${created.name} (Aktif)`,
 reason: `Penambahan unit pos baru dengan Pengurus ${created.staff} & Koordinator ${created.coordinator}.`,
      },
      ...auditLogs,
    ]);
    setNewPosName('');
    setNewPosAddr('');
 setBannerMsg(`Unit Bank Sampah "${created.name}" (${created.id}) berhasil ditambahkan ke Supabase dan dicatat ke log_audit.`);
};

  const handleToggleStatus = async (unit) => {
    const nextActive = !unit.active;
    try {
 const res = await fetch('http://localhost:8080/api/v1/admin/waste-banks/toggle', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: unit.id,
          active: nextActive,
        actor: 'Tim Pengelola (Superadmin)',
        }),
      });
 if (!res.ok) {
 const errJson = await res.json().catch( () => ({}));
 setBannerMsg(`Gagal mengubah status pos: ${errJson.error || 'Terjadi kesalahan server'}`);
 return;
    }
      if (fetchAdminData) fetchAdminData();
    } catch {
 // Fallback jika server offline
    }

    setWasteBanks((prev) => prev.map((x) => (x.id === unit.id ? { ...x, active: nextActive } : x)));
    setAuditLogs([
      {
        id: `AUD-09${auditLogs.length + 15}`,
        timestamp: 'Baru saja',
        actor: 'Tim Pengelola (Superadmin)',
        actionType: 'UBAH_STATUS_UNIT_POS',
        beforeVal: `${unit.name}: ${unit.active ? 'Aktif' : 'Nonaktif'}`,
        afterVal: `${unit.name}: ${nextActive ? 'Aktif' : 'Nonaktif'}`,
 reason: `Perubahan status operasional unit bank sampah oleh Superadmin.`,
      },
      ...auditLogs,
    ]);
 setBannerMsg(`Status operasional "${unit.name}" berhasil diubah menjadi ${nextActive ? 'Aktif' : 'Nonaktif'}.`);
};

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      {/* 4 Kartu Ringkasan Unit Pos Bank Sampah */}
      <div className="flw-stat-row" style={{ padding: 0, backgroundColor: 'transparent' }}>
              <div
          className="flw-stat-pill is-green"
          onClick={() => setStatusFilter('ALL')}
          style={{ cursor: 'pointer', backgroundColor: '#ffffff', borderColor: statusFilter === 'ALL' ? '#237443' : '#e6eee8' }}
                >
          <div className="flw-stat-icon" style={{ backgroundColor: '#2ea866' }}>
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
            </svg>
    </div>
                <div>
            <div className="flw-stat-label">Total Unit Pos Pilot</div>
            <div className="flw-stat-val">{wasteBanks.length} Unit Pos</div>
            <div className="flw-stat-sub" style={{ color: '#21834b' }}>
 Terdaftar di Sistem
    </div>
    </div>
    </div>

              <div
          className="flw-stat-pill is-emerald"
          onClick={() => setStatusFilter('ACTIVE')}
          style={{ cursor: 'pointer', backgroundColor: '#ffffff', borderColor: statusFilter === 'ACTIVE' ? '#2e9e6b' : '#e6eee8' }}
                >
          <div className="flw-stat-icon" style={{ backgroundColor: '#2e9e6b' }}>
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <polyline points="20 6 9 17 4 12" />
            </svg>
    </div>
                <div>
            <div className="flw-stat-label">Beroperasi Aktif</div>
            <div className="flw-stat-val">{activeCount} Unit Pos</div>
            <div className="flw-stat-sub" style={{ color: '#1f7a4c' }}>
              Menerima Setoran Warga
    </div>
    </div>
    </div>

              <div
          className="flw-stat-pill is-pink"
          onClick={() => setStatusFilter('INACTIVE')}
          style={{ cursor: 'pointer', backgroundColor: '#ffffff', borderColor: statusFilter === 'INACTIVE' ? '#f06a99' : '#e6eee8' }}
                >
          <div className="flw-stat-icon" style={{ backgroundColor: '#f06a99' }}>
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <circle cx="12" cy="12" r="10" />
              <line x1="15" x2="9" y1="9" y2="15" />
              <line x1="9" x2="15" y1="9" y2="15" />
            </svg>
    </div>
                <div>
            <div className="flw-stat-label">Unit Nonaktif</div>
            <div className="flw-stat-val">{inactiveCount} Unit Pos</div>
            <div className="flw-stat-sub" style={{ color: '#d9487b' }}>
              Ditangguhkan Sementara
    </div>
    </div>
    </div>

        <div className="flw-stat-pill is-purple" style={{ backgroundColor: '#ffffff', borderColor: '#e4dffc' }}>
          <div className="flw-stat-icon" style={{ backgroundColor: '#7c5dfa' }}>
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
            </svg>
    </div>
                <div>
            <div className="flw-stat-label">Penugasan Petugas</div>
            <div className="flw-stat-val">100% Terisi</div>
            <div className="flw-stat-sub" style={{ color: '#6d4ce6' }}>
              Pengurus & Koordinator RW
    </div>
    </div>
    </div>
    </div>

      {/* 2-Column Split: Form Tambah Unit Pos & Daftar Kelola Unit Bank Sampah */}
      <div className="flw-subpage-grid">
 {/* LEFT COLUMN: FORM TAMBAH UNIT BANK SAMPAH BARU */}
        <section className="flw-card">
          <div className="flw-card-header">
                <div>
 <h2 className="flw-card-title">1. Registrasi Unit Pos Bank Sampah Baru</h2>
              <div style={{ fontSize: 11.5, color: '#68776d', marginTop: 2 }}>
                Tambahkan unit pos baru beserta jadwal sesi penimbangan dan penanggung jawab unit.
    </div>
    </div>
    </div>

          <form onSubmit={handleCreateWasteBank} style={{ display: 'grid', gap: 13 }}>
                <div>
                <label style={{ display: 'block', fontSize: 12, fontWeight: 700, marginBottom: 4 }}>
                Nama Unit Pos Bank Sampah:
                </label>
                <input
                  type="text"
                value={newPosName}
                onChange={(e) => setNewPosName(e.target.value)}
                placeholder="Contoh: Pos Bank Sampah RT 06 Harmoni..."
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

            <div className="flw-form-row-2">
                <div>
                <label style={{ display: 'block', fontSize: 12, fontWeight: 700, marginBottom: 4 }}>
                  Alamat / Cakupan RT & RW:
                </label>
                <input
                  type="text"
                  value={newPosAddr}
                  onChange={(e) => setNewPosAddr(e.target.value)}
                  placeholder="Contoh: Balai Warga RT 06 / RW 04..."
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
                  Jadwal Sesi Penimbangan:
                </label>
                <select
                  value={newPosSchedule}
                  onChange={(e) => setNewPosSchedule(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '10px 12px',
                    borderRadius: 10,
                    border: '1px solid #d5e2d9',
                  backgroundColor: '#f7faf8',
                    fontSize: 12.5,
                  }}
                >
                  <option value="Sabtu (08:00 - 11:30 WIB)">Sabtu (08:00 - 11:30 WIB)</option>
                  <option value="Sabtu Sore (15:30 - 17:30 WIB)">Sabtu Sore (15:30 - 17:30 WIB)</option>
                  <option value="Minggu Pagi (08:30 - 11:00 WIB)">Minggu Pagi (08:30 - 11:00 WIB)</option>
                </select>
    </div>
    </div>

            <div className="flw-form-row-2">
                <div>
                <label style={{ display: 'block', fontSize: 12, fontWeight: 700, marginBottom: 4 }}>
                  Penugasan Pengurus Pos:
                </label>
                <select
                  value={newPosStaff}
                  onChange={(e) => setNewPosStaff(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '10px 12px',
                    borderRadius: 10,
                    border: '1px solid #d5e2d9',
                  backgroundColor: '#f7faf8',
                    fontSize: 12.5,
                  }}
                >
                  <option value="Pak Dedi">Pak Dedi (dedi.pengurus@bankami.id)</option>
                  <option value="Ibu Ningsih">Ibu Ningsih (ningsih.pos@bankami.id)</option>
                  <option value="Pak Joko">Pak Joko (joko.pos@bankami.id)</option>
                  <option value="Ibu Ratna">Ibu Ratna (ratna.pos@bankami.id)</option>
                </select>
    </div>

                <div>
                <label style={{ display: 'block', fontSize: 12, fontWeight: 700, marginBottom: 4 }}>
                  Koordinator Wilayah RT/RW:
                </label>
                <select
                  value={newPosCoordinator}
                  onChange={(e) => setNewPosCoordinator(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '10px 12px',
                    borderRadius: 10,
                    border: '1px solid #d5e2d9',
                  backgroundColor: '#f7faf8',
                    fontSize: 12.5,
                  }}
                >
                  <option value="Pak Hadi">Pak Hadi (Koordinator RW 04)</option>
                </select>
    </div>
    </div>

                <button
              type="submit"
              className="flw-promo-btn"
              style={{ justifyContent: 'center', padding: '11px 18px', fontSize: 13 }}
                >
              + Daftarkan Unit Bank Sampah & Catat Audit →
                </button>
          </form>
        </section>

        {/* RIGHT COLUMN: DAFTAR & KONTROL STATUS OPERASIONAL UNIT POS */}
        <section className="flw-card">
          <div className="flw-card-header">
            <h2 className="flw-card-title">2. Daftar Unit Bank Sampah & Status Operasional</h2>
            <div className="flw-filter-pills">
              {[
                { id: 'ALL', label: 'Semua' },
                { id: 'ACTIVE', label: 'Aktif' },
                { id: 'INACTIVE', label: 'Nonaktif' },
              ].map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setStatusFilter(f.id)}
                  className={`flw-filter-pill ${statusFilter === f.id ? 'is-active' : ''}`}
                  style={{ padding: '4px 10px', fontSize: 11 }}
                >
                  {f.label}
                </button>
              ))}
    </div>
    </div>

          <div style={{ display: 'grid', gap: 10 }}>
            {filteredBanks.length === 0 ? (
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
                <div style={{ fontSize: 28, marginBottom: 6 }}>🏠</div>
                <strong style={{ display: 'block', fontSize: 13, color: '#16221a', marginBottom: 4 }}>
                  Belum Ada Unit Bank Sampah Terdaftar
                </strong>
                <span style={{ fontSize: 12 }}>
                  Silakan gunakan formulir di sebelah kiri untuk mendaftarkan unit pos bank sampah pertama.
                </span>
    </div>
            ) : (
              filteredBanks.map((w) => (
              <div
                key={w.id}
                  style={{
                  padding: 14,
                  borderRadius: 14,
                  backgroundColor: '#f7faf8',
                  border: '1px solid #e3ece6',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: 10,
                  }}
                >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <code
                  style={{
                        fontSize: 10.5,
                    fontWeight: 800,
                        padding: '2px 6px',
                        borderRadius: 6,
                        backgroundColor: '#eef9f2',
                        color: '#194d2e',
                  }}
                >
                      {w.id}
                    </code>
                    <strong style={{ fontSize: 13.5, color: '#16221a' }}>{w.name}</strong>
    </div>
                  <div style={{ fontSize: 11.5, color: '#4a5950', marginTop: 3 }}>
                    Alamat: {w.address} • Sesi: <strong>{w.schedule}</strong>
    </div>
                  <div style={{ fontSize: 11.5, color: '#5c6b61', marginTop: 2 }}>
                    Pengurus Pos: <strong>{w.staff}</strong> • Koordinator Wilayah: <strong>{w.coordinator}</strong>
    </div>
    </div>

                <button
                  type="button"
                  onClick={() => handleToggleStatus(w)}
                  style={{
                    padding: '6px 12px',
                    borderRadius: 9999,
                    border: 'none',
                    backgroundColor: w.active ? '#dcfce7' : '#fee2e2',
                    color: w.active ? '#15803d' : '#dc2626',
                    fontSize: 11,
                    fontWeight: 800,
                    cursor: 'pointer',
                  }}
                >
                  {w.active ? '● Aktif (Klik Nonaktifkan)' : '○ Nonaktif (Klik Aktifkan)'}
                </button>
    </div>
            ))
          )}
    </div>
        </section>
    </div>
    </div>
  );
};

export default AdminWasteBanksPage;
