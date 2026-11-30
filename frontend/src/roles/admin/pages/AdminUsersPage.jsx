import React, { useState } from 'react';
import {
  Users,
  ShieldCheck,
  Lock,
  Unlock,
  UserCheck,
  Plus,
  KeyRound,
  Search,
  CheckCircle2,
  AlertTriangle,
  Building2,
} from 'lucide-react';

/**
 * AdminUsersPage - Halaman 5: Manajemen Akun & Penugasan (/admin/users)
 * 100% Sesuai FITUR.md Bab 5.2.5 & Desain Elegan BankKami
 */
export const AdminUsersPage = ({
  userAccounts = [],
  setUserAccounts,
  newUserEmail,
  setNewUserEmail,
  newUserName,
  setNewUserName,
  newUserRole,
  setNewUserRole,
  wasteBanks = [],
  auditLogs,
  setAuditLogs,
  setBannerMsg,
  fetchAdminData,
}) => {
  const [assignedUnit, setAssignedUnit] = useState(wasteBanks[0]?.name || 'Pos Bank Sampah RW 04 Melati');
  const [roleFilter, setRoleFilter] = useState('ALL');
  const [searchUser, setSearchUser] = useState('');

  const lockedCount = userAccounts.filter((u) => u.status.includes('Terkunci')).length;
  const pengurusCount = userAccounts.filter((u) => u.role === 'Pengurus').length;
  const koordinatorCount = userAccounts.filter((u) => u.role === 'Koordinator').length;

  const filteredUsers = userAccounts.filter((u) => {
    const matchSearch =
      u.name.toLowerCase().includes(searchUser.toLowerCase()) ||
      u.username.toLowerCase().includes(searchUser.toLowerCase()) ||
      (u.unit && u.unit.toLowerCase().includes(searchUser.toLowerCase()));
    if (!matchSearch) return false;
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
        const errJson = await res.json().catch(() => ({}));
        setBannerMsg(`Gagal membuat akun: ${errJson.error || 'Terjadi kesalahan validasi server'}`);
        return;
      }
      const json = await res.json().catch(() => ({}));
      if (json?.id) created.id = json.id;
      if (fetchAdminData) fetchAdminData();
    } catch {
      // Offline fallback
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
        reason: 'Pembuatan akun & penetapan penugasan unit oleh Superadmin.',
      },
      ...auditLogs,
    ]);
    setNewUserEmail('');
    setNewUserName('');
    setBannerMsg(`Akun ${created.role} (${created.name}) berhasil dibuat dan ditugaskan ke ${created.unit}.`);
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
        const errJson = await res.json().catch(() => ({}));
        setBannerMsg(`Gagal membuka kunci akun: ${errJson.error || 'Terjadi kesalahan server'}`);
        return;
      }
      if (fetchAdminData) fetchAdminData();
    } catch {
      // Offline fallback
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
    <div className="space-y-6">
      {/* 1. HEADER RINGKASAN AKUN */}
      <section className="bg-white border border-[#ded8c8] rounded-2xl overflow-hidden shadow-sm">
        <div className="p-5 sm:px-6 sm:py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3.5 min-w-0">
            <div className="w-11 h-11 rounded-xl bg-[#26541a] text-white flex items-center justify-center shrink-0 shadow-xs">
              <Users size={20} />
            </div>
            <div className="min-w-0 space-y-1">
              <div className="flex flex-wrap items-center gap-2.5">
                <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#2c2e2a] leading-tight">
                  Manajemen Akun & Penugasan Role (RBAC)
                </h2>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-[11px] font-bold bg-[#eff8eb] text-[#22531c] border border-[#c8e6bf]">
                  Role-Based Access Control
                </span>
              </div>
              <p className="text-xs sm:text-[13px] text-[#5d6058] leading-snug">
                Pembuatan akun Pengurus Pos RW dan Koordinator Wilayah, penetapan unit pos, serta pengawasan lockout keamanan (FR-57 & FR-59).
              </p>
            </div>
          </div>
        </div>

        <div className="px-5 sm:px-6 py-2.5 bg-[#faf8f2] border-t border-[#ede7d8] flex flex-wrap items-center justify-between gap-y-2 gap-x-4 text-xs text-[#555850]">
          <div className="flex items-center gap-2">
            <span className="text-[#80827f] font-medium">Kebijakan Keamanan:</span>
            <strong className="text-[#2c2e2a] font-bold">Lockout Otomatis 15 Menit setelah 5x Gagal Login</strong>
          </div>
          <div className="inline-flex items-center gap-1.5 font-semibold text-[#185e33]">
            <ShieldCheck size={14} className="text-[#16a34a] shrink-0" />
            <span>Kredensial disimpan dengan algoritma hash bcrypt aman</span>
          </div>
        </div>
      </section>

      {/* 2. 4 KARTU METRIK AKUN */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <button
          type="button"
          onClick={() => setRoleFilter('ALL')}
          className={`p-5 rounded-2xl border text-left transition-all cursor-pointer space-y-3 ${
            roleFilter === 'ALL'
              ? 'bg-white border-[#26541a] shadow-md ring-1 ring-[#26541a]'
              : 'bg-white border-[#ded8c8] hover:border-[#26541a] shadow-sm'
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="w-9 h-9 rounded-xl bg-[#eff8eb] text-[#26541a] border border-[#c8e6bf] flex items-center justify-center">
              <Users size={18} />
            </div>
            <span className="text-[10.5px] font-bold px-2 py-0.5 rounded-md bg-[#eff8eb] text-[#166534] border border-[#c8e6bf]">
              Semua
            </span>
          </div>
          <div>
            <div className="text-xs font-bold text-[#2c2e2a]">Total Akun Petugas</div>
            <div className="text-2xl font-black text-[#2c2e2a] tracking-tight">{userAccounts.length} Akun</div>
            <div className="text-[11px] text-[#166534] font-semibold mt-0.5">Pengurus & Koordinator</div>
          </div>
        </button>

        <button
          type="button"
          onClick={() => setRoleFilter('PENGURUS')}
          className={`p-5 rounded-2xl border text-left transition-all cursor-pointer space-y-3 ${
            roleFilter === 'PENGURUS'
              ? 'bg-white border-[#26541a] shadow-md ring-1 ring-[#26541a]'
              : 'bg-white border-[#ded8c8] hover:border-[#26541a] shadow-sm'
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="w-9 h-9 rounded-xl bg-[#effaf4] text-[#1f7a4c] border border-[#c6edda] flex items-center justify-center">
              <UserCheck size={18} />
            </div>
            <span className="text-[10.5px] font-bold px-2 py-0.5 rounded-md bg-[#effaf4] text-[#1f7a4c] border border-[#c6edda]">
              Pos
            </span>
          </div>
          <div>
            <div className="text-xs font-bold text-[#2c2e2a]">Pengurus Pos RW</div>
            <div className="text-2xl font-black text-[#2c2e2a] tracking-tight">{pengurusCount} Petugas</div>
            <div className="text-[11px] text-[#1f7a4c] font-semibold mt-0.5">Verifikator meja timbang</div>
          </div>
        </button>

        <button
          type="button"
          onClick={() => setRoleFilter('KOORDINATOR')}
          className={`p-5 rounded-2xl border text-left transition-all cursor-pointer space-y-3 ${
            roleFilter === 'KOORDINATOR'
              ? 'bg-white border-[#26541a] shadow-md ring-1 ring-[#26541a]'
              : 'bg-white border-[#ded8c8] hover:border-[#26541a] shadow-sm'
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="w-9 h-9 rounded-xl bg-[#faf6eb] text-[#8a6116] border border-[#e9d8a6] flex items-center justify-center">
              <Building2 size={18} aria-hidden="true" />
            </div>
            <span className="text-[10.5px] font-bold px-2 py-0.5 rounded-md bg-[#faf6eb] text-[#8a6116] border border-[#e9d8a6]">
              RW
            </span>
          </div>
          <div>
            <div className="text-xs font-bold text-[#2c2e2a]">Koordinator RW</div>
            <div className="text-2xl font-black text-[#2c2e2a] tracking-tight tabular-nums">{koordinatorCount} Pejabat</div>
            <div className="text-[11px] text-[#8a6116] font-semibold mt-0.5">Akses agregat hanya-baca</div>
          </div>
        </button>

        <button
          type="button"
          onClick={() => setRoleFilter('LOCKED')}
          className={`p-5 rounded-2xl border text-left transition-all cursor-pointer space-y-3 ${
            roleFilter === 'LOCKED'
              ? 'bg-white border-[#26541a] shadow-md ring-1 ring-[#26541a]'
              : 'bg-white border-[#ded8c8] hover:border-[#26541a] shadow-sm'
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="w-9 h-9 rounded-xl bg-[#fee2e2] text-[#dc2626] border border-[#fecaca] flex items-center justify-center">
              <Lock size={18} />
            </div>
            <span className="text-[10.5px] font-bold px-2 py-0.5 rounded-md bg-[#fee2e2] text-[#dc2626] border border-[#fecaca]">
              Lockout
            </span>
          </div>
          <div>
            <div className="text-xs font-bold text-[#2c2e2a]">Terkunci Otomatis</div>
            <div className="text-2xl font-black text-[#2c2e2a] tracking-tight">{lockedCount} Akun</div>
            <div className="text-[11px] text-[#dc2626] font-semibold mt-0.5">Gagal login 5 kali</div>
          </div>
        </button>
      </div>

      {/* 3. 2-COLUMN SPLIT: FORM PEMBUATAN AKUN & DAFTAR AKUN */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Kolom Kiri: Form Buat Akun & Penugasan (5 Kolom) */}
        <div className="lg:col-span-5 bg-white border border-[#ded8c8] rounded-2xl p-5 sm:p-6 shadow-sm space-y-4">
          <div className="pb-3 border-b border-[#f0ebd9]">
            <h3 className="text-xs font-extrabold text-[#2c2e2a]">
              1. Pembuatan Akun & Penetapan Penugasan
            </h3>
            <p className="text-[10.5px] text-[#80827f]">
              Buat akun baru untuk Pengurus Pos atau Koordinator RW
            </p>
          </div>

          <form onSubmit={handleCreateAccount} className="space-y-3.5">
            <div>
              <label className="block text-xs font-bold text-[#2c2e2a] mb-1">
                Nama Lengkap Petugas / Pejabat:
              </label>
              <input
                type="text"
                required
                value={newUserName}
                onChange={(e) => setNewUserName(e.target.value)}
                placeholder="Contoh: Pak Bambang..."
                className="w-full p-2.5 rounded-xl border border-[#d8d2c3] bg-[#faf8f2] text-xs text-[#2c2e2a] outline-none focus:border-[#26541a]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#2c2e2a] mb-1">
                Email / Username Login:
              </label>
              <input
                type="email"
                required
                value={newUserEmail}
                onChange={(e) => setNewUserEmail(e.target.value)}
                placeholder="Contoh: bambang.pos@bankami.id..."
                className="w-full p-2.5 rounded-xl border border-[#d8d2c3] bg-[#faf8f2] text-xs text-[#2c2e2a] outline-none focus:border-[#26541a]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-[#2c2e2a] mb-1">
                  Role Hak Akses:
                </label>
                <select
                  value={newUserRole}
                  onChange={(e) => setNewUserRole(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-[#d8d2c3] bg-[#faf8f2] text-xs font-bold text-[#2c2e2a] outline-none focus:border-[#26541a]"
                >
                  <option value="Pengurus">Pengurus Pos RW</option>
                  <option value="Koordinator">Koordinator RW</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#2c2e2a] mb-1">
                  Unit Penugasan:
                </label>
                <select
                  value={assignedUnit}
                  onChange={(e) => setAssignedUnit(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-[#d8d2c3] bg-[#faf8f2] text-xs text-[#2c2e2a] outline-none focus:border-[#26541a]"
                >
                  {wasteBanks.map((wb) => (
                    <option key={wb.id} value={wb.name}>
                      {wb.name}
                    </option>
                  ))}
                  <option value="Wilayah RW 04">Seluruh Wilayah RW 04</option>
                </select>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-[#faf8f2] border border-[#ede7d8] text-[11px] text-[#555850] flex items-center gap-2">
              <KeyRound size={14} className="text-[#80827f] shrink-0" />
              <span>Password awal di-hash otomatis dengan bcrypt dan akun dilindungi lockout 15 menit.</span>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-[#26541a] hover:bg-[#1a3c11] text-white text-xs font-bold shadow-xs cursor-pointer flex items-center justify-center gap-2"
            >
              <Plus size={16} />
              <span>Buat Akun & Tetapkan Penugasan</span>
            </button>
          </form>
        </div>

        {/* Kolom Kanan: Daftar Akun Petugas & Lockout (7 Kolom) */}
        <div className="lg:col-span-7 bg-white border border-[#ded8c8] rounded-2xl p-5 sm:p-6 shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#f0ebd9]">
            <div>
              <h3 className="text-xs font-extrabold text-[#2c2e2a]">
                2. Daftar Akun Petugas & Status Lockout ({filteredUsers.length})
              </h3>
              <p className="text-[10.5px] text-[#80827f]">
                Status operasional dan verifikasi hak akses
              </p>
            </div>

            <div className="relative w-full sm:w-48">
              <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#80827f]" />
              <input
                type="text"
                placeholder="Cari akun..."
                value={searchUser}
                onChange={(e) => setSearchUser(e.target.value)}
                className="w-full bg-[#faf8f2] border border-[#ded7c7] rounded-xl py-1 pl-8 pr-2.5 text-xs text-[#2c2e2a] outline-none"
              />
            </div>
          </div>

          <div className="space-y-3">
            {filteredUsers.length === 0 ? (
              <div className="p-8 text-center text-xs text-[#80827f] bg-[#faf8f2] rounded-xl border border-[#ede7d8]">
                Tidak ada akun yang sesuai dengan filter.
              </div>
            ) : (
              filteredUsers.map((u) => {
                const isLocked = u.status.includes('Terkunci');
                const isKoord = u.role === 'Koordinator';
                return (
                  <div
                    key={u.username}
                    className="p-4 rounded-xl bg-[#faf8f2] border border-[#ede7d8] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-9 h-9 rounded-full bg-[#2c2e2a] text-[#8ed462] flex items-center justify-center font-bold text-xs shrink-0">
                        {u.name.slice(0, 2).toUpperCase()}
                      </div>
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-2">
                          <strong className="text-xs text-[#2c2e2a]">{u.name}</strong>
                          <span
                            className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${
                              isKoord
                                ? 'bg-[#faf6eb] text-[#8a6116] border border-[#e9d8a6]'
                                : 'bg-[#eff8eb] text-[#22531c] border border-[#c8e6bf]'
                            }`}
                          >
                            {u.role}
                          </span>
                          <span
                            className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${
                              isLocked
                                ? 'bg-[#fee2e2] text-[#dc2626] border border-[#fecaca]'
                                : 'bg-[#eff8eb] text-[#166534] border border-[#c8e6bf]'
                            }`}
                          >
                            {u.status}
                          </span>
                        </div>
                        <div className="text-[11px] text-[#80827f]">{u.username}</div>
                        <div className="text-[11px] text-[#555850]">
                          Unit Penugasan: <strong className="text-[#2c2e2a]">{u.unit}</strong>
                        </div>
                      </div>
                    </div>

                    {isLocked ? (
                      <button
                        type="button"
                        onClick={() => handleUnlockAccount(u)}
                        className="px-3.5 py-1.5 rounded-xl bg-[#26541a] hover:bg-[#1a3c11] text-white text-xs font-bold transition-all shrink-0 cursor-pointer flex items-center gap-1.5 shadow-xs"
                      >
                        <Unlock size={13} />
                        <span>Buka Kunci Akun</span>
                      </button>
                    ) : (
                      <span className="text-[11px] text-[#166534] font-semibold flex items-center gap-1 shrink-0">
                        <CheckCircle2 size={13} />
                        <span>Siap Bertugas</span>
                      </span>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminUsersPage;
