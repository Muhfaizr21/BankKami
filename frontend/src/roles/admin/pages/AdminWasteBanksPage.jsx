import React, { useState } from 'react';
import {
  Building2,
  CheckCircle2,
  XCircle,
  Clock,
  MapPin,
  User,
  Users,
  Plus,
  Power,
  ShieldCheck,
  Search,
} from 'lucide-react';

/**
 * AdminWasteBanksPage - Halaman 4: Manajemen Bank Sampah (/admin/waste-banks)
 * 100% Sesuai FITUR.md Bab 5.2.4 & Desain Elegan BankKami
 */
export const AdminWasteBanksPage = ({
  wasteBanks = [],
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
  const [searchPos, setSearchPos] = useState('');

  const activeCount = wasteBanks.filter((w) => w.active).length;
  const inactiveCount = wasteBanks.filter((w) => !w.active).length;

  const filteredBanks = wasteBanks.filter((w) => {
    const matchSearch =
      w.name.toLowerCase().includes(searchPos.toLowerCase()) ||
      (w.address && w.address.toLowerCase().includes(searchPos.toLowerCase())) ||
      (w.staff && w.staff.toLowerCase().includes(searchPos.toLowerCase()));
    if (!matchSearch) return false;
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
        const errJson = await res.json().catch(() => ({}));
        setBannerMsg(`Gagal menambahkan unit bank sampah: ${errJson.error || 'Terjadi kesalahan validasi server'}`);
        return;
      }
      const json = await res.json().catch(() => ({}));
      if (json?.id) created.id = json.code || json.id;
      if (fetchAdminData) fetchAdminData();
    } catch {
      // Offline fallback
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
    setBannerMsg(`Unit Bank Sampah "${created.name}" (${created.id}) berhasil ditambahkan dan dicatat ke log audit.`);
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
        const errJson = await res.json().catch(() => ({}));
        setBannerMsg(`Gagal mengubah status pos: ${errJson.error || 'Terjadi kesalahan server'}`);
        return;
      }
      if (fetchAdminData) fetchAdminData();
    } catch {
      // Offline fallback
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
        reason: 'Perubahan status operasional unit bank sampah oleh Superadmin.',
      },
      ...auditLogs,
    ]);
    setBannerMsg(`Status operasional "${unit.name}" berhasil diubah menjadi ${nextActive ? 'Aktif' : 'Nonaktif'}.`);
  };

  return (
    <div className="space-y-6">
      {/* 1. HEADER RINGKASAN UNIT POS */}
      <section className="bg-white border border-[#ded8c8] rounded-2xl overflow-hidden shadow-sm">
        <div className="p-5 sm:px-6 sm:py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3.5 min-w-0">
            <div className="w-11 h-11 rounded-xl bg-[#26541a] text-white flex items-center justify-center shrink-0 shadow-xs">
              <Building2 size={20} />
            </div>
            <div className="min-w-0 space-y-1">
              <div className="flex flex-wrap items-center gap-2.5">
                <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#2c2e2a] leading-tight">
                  Manajemen Unit Bank Sampah
                </h2>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-[11px] font-bold bg-[#eff8eb] text-[#22531c] border border-[#c8e6bf]">
                  Kelurahan Sukamaju
                </span>
              </div>
              <p className="text-xs sm:text-[13px] text-[#5d6058] leading-snug">
                Registrasi unit pos penimbangan warga, penugasan petugas pengurus, dan penetapan jadwal operasional (FR-58).
              </p>
            </div>
          </div>
        </div>

        <div className="px-5 sm:px-6 py-2.5 bg-[#faf8f2] border-t border-[#ede7d8] flex flex-wrap items-center justify-between gap-y-2 gap-x-4 text-xs text-[#555850]">
          <div className="flex items-center gap-2">
            <span className="text-[#80827f] font-medium">Struktur Wilayah:</span>
            <strong className="text-[#2c2e2a] font-bold">Terkoneksi ke Koordinator RT/RW & Pos Timbang Warga</strong>
          </div>
          <div className="inline-flex items-center gap-1.5 font-semibold text-[#185e33]">
            <ShieldCheck size={14} className="text-[#16a34a] shrink-0" />
            <span>Perubahan status operasional unit tercatat otomatis di Log Audit</span>
          </div>
        </div>
      </section>

      {/* 2. 4 KARTU METRIK */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <button
          type="button"
          onClick={() => setStatusFilter('ALL')}
          className={`p-5 rounded-2xl border text-left transition-all cursor-pointer space-y-3 ${
            statusFilter === 'ALL'
              ? 'bg-white border-[#26541a] shadow-md ring-1 ring-[#26541a]'
              : 'bg-white border-[#ded8c8] hover:border-[#26541a] shadow-sm'
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="w-9 h-9 rounded-xl bg-[#eff8eb] text-[#26541a] border border-[#c8e6bf] flex items-center justify-center">
              <Building2 size={18} />
            </div>
            <span className="text-[10.5px] font-bold px-2 py-0.5 rounded-md bg-[#eff8eb] text-[#166534] border border-[#c8e6bf]">
              Semua
            </span>
          </div>
          <div>
            <div className="text-xs font-bold text-[#2c2e2a]">Total Unit Pos Terdaftar</div>
            <div className="text-2xl font-black text-[#2c2e2a] tracking-tight">{wasteBanks.length} Unit</div>
            <div className="text-[11px] text-[#166534] font-semibold mt-0.5">Wilayah Kelurahan</div>
          </div>
        </button>

        <button
          type="button"
          onClick={() => setStatusFilter('ACTIVE')}
          className={`p-5 rounded-2xl border text-left transition-all cursor-pointer space-y-3 ${
            statusFilter === 'ACTIVE'
              ? 'bg-white border-[#26541a] shadow-md ring-1 ring-[#26541a]'
              : 'bg-white border-[#ded8c8] hover:border-[#26541a] shadow-sm'
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="w-9 h-9 rounded-xl bg-[#eff8eb] text-[#166534] border border-[#c8e6bf] flex items-center justify-center">
              <CheckCircle2 size={18} />
            </div>
            <span className="text-[10.5px] font-bold px-2 py-0.5 rounded-md bg-[#eff8eb] text-[#166534] border border-[#c8e6bf]">
              Aktif
            </span>
          </div>
          <div>
            <div className="text-xs font-bold text-[#2c2e2a]">Beroperasi Aktif</div>
            <div className="text-2xl font-black text-[#2c2e2a] tracking-tight">{activeCount} Unit</div>
            <div className="text-[11px] text-[#166534] font-semibold mt-0.5">Menerima setoran warga</div>
          </div>
        </button>

        <button
          type="button"
          onClick={() => setStatusFilter('INACTIVE')}
          className={`p-5 rounded-2xl border text-left transition-all cursor-pointer space-y-3 ${
            statusFilter === 'INACTIVE'
              ? 'bg-white border-[#26541a] shadow-md ring-1 ring-[#26541a]'
              : 'bg-white border-[#ded8c8] hover:border-[#26541a] shadow-sm'
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="w-9 h-9 rounded-xl bg-[#fee2e2] text-[#dc2626] border border-[#fecaca] flex items-center justify-center">
              <XCircle size={18} />
            </div>
            <span className="text-[10.5px] font-bold px-2 py-0.5 rounded-md bg-[#fee2e2] text-[#dc2626] border border-[#fecaca]">
              Nonaktif
            </span>
          </div>
          <div>
            <div className="text-xs font-bold text-[#2c2e2a]">Unit Nonaktif</div>
            <div className="text-2xl font-black text-[#2c2e2a] tracking-tight">{inactiveCount} Unit</div>
            <div className="text-[11px] text-[#dc2626] font-semibold mt-0.5">Ditangguhkan sementara</div>
          </div>
        </button>

        <div className="bg-white border border-[#ded8c8] rounded-2xl p-5 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <div className="w-9 h-9 rounded-xl bg-[#faf6eb] text-[#8a6116] border border-[#e9d8a6] flex items-center justify-center">
              <Users size={18} aria-hidden="true" />
            </div>
            <span className="text-[10.5px] font-bold px-2 py-0.5 rounded-md bg-[#faf6eb] text-[#8a6116] border border-[#e9d8a6]">
              100%
            </span>
          </div>
          <div>
            <div className="text-xs font-bold text-[#2c2e2a]">Penugasan Petugas</div>
            <div className="text-2xl font-black text-[#2c2e2a] tracking-tight">Terisi Penuh</div>
            <div className="text-[11px] text-[#8a6116] font-semibold mt-0.5">Pengurus & Koordinator</div>
          </div>
        </div>
      </div>

      {/* 3. 2-COLUMN SPLIT: FORM TAMBAH UNIT & DAFTAR UNIT */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Kolom Kiri: Form Registrasi Unit Pos Baru (5 Kolom) */}
        <div className="lg:col-span-5 bg-white border border-[#ded8c8] rounded-2xl p-5 sm:p-6 shadow-sm space-y-4">
          <div className="pb-3 border-b border-[#f0ebd9]">
            <h3 className="text-xs font-extrabold text-[#2c2e2a]">
              1. Registrasi Unit Pos Bank Sampah Baru
            </h3>
            <p className="text-[10.5px] text-[#80827f]">
              Tambahkan unit pos penimbangan baru beserta penanggung jawab
            </p>
          </div>

          <form onSubmit={handleCreateWasteBank} className="space-y-3.5">
            <div>
              <label className="block text-xs font-bold text-[#2c2e2a] mb-1">
                Nama Unit Pos Bank Sampah:
              </label>
              <input
                type="text"
                required
                value={newPosName}
                onChange={(e) => setNewPosName(e.target.value)}
                placeholder="Contoh: Pos Bank Sampah RT 05 Mawar..."
                className="w-full p-2.5 rounded-xl border border-[#d8d2c3] bg-[#faf8f2] text-xs text-[#2c2e2a] outline-none focus:border-[#26541a]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#2c2e2a] mb-1">
                Alamat / Lokasi Pos:
              </label>
              <input
                type="text"
                value={newPosAddr}
                onChange={(e) => setNewPosAddr(e.target.value)}
                placeholder="Contoh: Balai Warga RT 05 / RW 04..."
                className="w-full p-2.5 rounded-xl border border-[#d8d2c3] bg-[#faf8f2] text-xs text-[#2c2e2a] outline-none focus:border-[#26541a]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-[#2c2e2a] mb-1">
                  Jadwal Operasional:
                </label>
                <input
                  type="text"
                  value={newPosSchedule}
                  onChange={(e) => setNewPosSchedule(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-[#d8d2c3] bg-[#faf8f2] text-xs text-[#2c2e2a] outline-none focus:border-[#26541a]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#2c2e2a] mb-1">
                  Petugas Pengurus Pos:
                </label>
                <input
                  type="text"
                  value={newPosStaff}
                  onChange={(e) => setNewPosStaff(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-[#d8d2c3] bg-[#faf8f2] text-xs text-[#2c2e2a] outline-none focus:border-[#26541a]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#2c2e2a] mb-1">
                Koordinator Wilayah RW:
              </label>
              <input
                type="text"
                value={newPosCoordinator}
                onChange={(e) => setNewPosCoordinator(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-[#d8d2c3] bg-[#faf8f2] text-xs text-[#2c2e2a] outline-none focus:border-[#26541a]"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-[#26541a] hover:bg-[#1a3c11] text-white text-xs font-bold shadow-xs cursor-pointer flex items-center justify-center gap-2 pt-2"
            >
              <Plus size={16} />
              <span>Daftarkan Unit Bank Sampah</span>
            </button>
          </form>
        </div>

        {/* Kolom Kanan: Daftar Unit Bank Sampah (7 Kolom) */}
        <div className="lg:col-span-7 bg-white border border-[#ded8c8] rounded-2xl p-5 sm:p-6 shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#f0ebd9]">
            <div>
              <h3 className="text-xs font-extrabold text-[#2c2e2a]">
                2. Daftar Unit Pos Bank Sampah ({filteredBanks.length})
              </h3>
              <p className="text-[10.5px] text-[#80827f]">
                Status operasional dan penanggung jawab unit
              </p>
            </div>

            <div className="relative w-full sm:w-48">
              <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#80827f]" />
              <input
                type="text"
                placeholder="Cari unit pos..."
                value={searchPos}
                onChange={(e) => setSearchPos(e.target.value)}
                className="w-full bg-[#faf8f2] border border-[#ded7c7] rounded-xl py-1 pl-8 pr-2.5 text-xs text-[#2c2e2a] outline-none"
              />
            </div>
          </div>

          <div className="space-y-3">
            {filteredBanks.map((wb) => (
              <div
                key={wb.id}
                className="p-4 rounded-xl bg-[#faf8f2] border border-[#ede7d8] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <strong className="text-xs text-[#2c2e2a]">{wb.name}</strong>
                    <span className="text-[10px] text-[#80827f] font-mono">({wb.id})</span>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${
                        wb.active
                          ? 'bg-[#eff8eb] text-[#166534] border border-[#c8e6bf]'
                          : 'bg-[#fee2e2] text-[#dc2626] border border-[#fecaca]'
                      }`}
                    >
                      {wb.active ? 'Aktif' : 'Nonaktif'}
                    </span>
                  </div>

                  <div className="text-[11px] text-[#555850] flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span className="flex items-center gap-1">
                      <MapPin size={11} className="text-[#80827f]" />
                      <span>{wb.address || 'Kelurahan Sukamaju'}</span>
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock size={11} className="text-[#80827f]" />
                      <span>{wb.schedule || 'Sabtu (08:00 - 11:30 WIB)'}</span>
                    </span>
                  </div>

                  <div className="text-[11px] text-[#71756d]">
                    Pengurus: <strong className="text-[#2c2e2a]">{wb.staff || 'Pak Dedi'}</strong> • Koordinator: <strong className="text-[#2c2e2a]">{wb.coordinator || 'Pak Hadi'}</strong>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleToggleStatus(wb)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 cursor-pointer flex items-center gap-1.5 ${
                    wb.active
                      ? 'bg-[#fee2e2] hover:bg-[#fecaca] text-[#dc2626]'
                      : 'bg-[#eff8eb] hover:bg-[#d8f0e1] text-[#166534]'
                  }`}
                >
                  <Power size={13} />
                  <span>{wb.active ? 'Nonaktifkan' : 'Aktifkan'}</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminWasteBanksPage;
