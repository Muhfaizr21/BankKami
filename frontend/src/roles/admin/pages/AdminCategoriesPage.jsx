import React, { useState } from 'react';
import {
  Layers,
  Plus,
  Power,
  ShieldCheck,
  Cpu,
  CheckCircle2,
  XCircle,
  FileText,
  Search,
} from 'lucide-react';

/**
 * AdminCategoriesPage - Halaman 6: Master Kategori Material (/admin/categories)
 * 100% Sesuai FITUR.md Bab 5.2.6 & Desain Elegan BankKami
 */
export const AdminCategoriesPage = ({
  categories = [],
  setCategories,
  newCatName,
  setNewCatName,
  auditLogs,
  setAuditLogs,
  setBannerMsg,
  fetchAdminData,
}) => {
  const [newAiLabel, setNewAiLabel] = useState('hdpe_plastic');
  const [newCatDesc, setNewCatDesc] = useState(
    'Botol sampo, jeriken deterjen, dan kemasan plastik HDPE bersih.'
  );
  const [searchCat, setSearchCat] = useState('');

  const activeCount = categories.filter((c) => c.active).length;

  const filteredCategories = categories.filter((c) => {
    return (
      c.name.toLowerCase().includes(searchCat.toLowerCase()) ||
      c.aiLabel.toLowerCase().includes(searchCat.toLowerCase()) ||
      c.desc.toLowerCase().includes(searchCat.toLowerCase())
    );
  });

  const handleAddCategory = async (e) => {
    e.preventDefault();
    if (!newCatName.trim()) return;
    const nextId = `CAT-0${categories.length + 1}`;
    const created = {
      id: nextId,
      name: newCatName.trim(),
      aiLabel: newAiLabel.trim() || 'custom_material',
      desc: newCatDesc.trim() || 'Kategori material daur ulang terdaftar.',
      active: true,
    };

    try {
      const res = await fetch('http://localhost:8080/api/v1/admin/categories', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: created.name,
          kode_ai: created.aiLabel,
          deskripsi: created.desc,
          actor: 'Tim Pengelola (Superadmin)',
        }),
      });
      if (!res.ok) {
        const errJson = await res.json().catch(() => ({}));
        setBannerMsg(`Gagal menambahkan kategori: ${errJson.error || 'Terjadi kesalahan validasi server'}`);
        return;
      }
      const json = await res.json().catch(() => ({}));
      if (json?.id) created.id = json.id;
      if (fetchAdminData) fetchAdminData();
    } catch {
      // Offline fallback
    }

    const updatedCats = [...categories, created];
    setCategories(updatedCats);
    try {
      localStorage.setItem('bankami_categories', JSON.stringify(updatedCats));
    } catch {
      // ignore
    }
    setAuditLogs([
      {
        id: `AUD-09${auditLogs.length + 15}`,
        timestamp: 'Baru saja',
        actor: 'Tim Pengelola (Superadmin)',
        actionType: 'TAMBAH_KATEGORI_MATERIAL',
        beforeVal: 'Belum Ada',
        afterVal: `${created.id}: ${created.name} (AI: ${created.aiLabel})`,
        reason: 'Penambahan master kategori material sampah baru yang dipetakan ke kelas AI.',
      },
      ...auditLogs,
    ]);
    setNewCatName('');
    setBannerMsg(`Kategori material "${created.name}" (${created.aiLabel}) berhasil ditambahkan ke master sistem.`);
  };

  const handleToggleCategory = async (cat) => {
    const nextActive = !cat.active;
    try {
      const res = await fetch('http://localhost:8080/api/v1/admin/categories/toggle', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: cat.id,
          active: nextActive,
          actor: 'Tim Pengelola (Superadmin)',
        }),
      });
      if (!res.ok) {
        const errJson = await res.json().catch(() => ({}));
        setBannerMsg(`Gagal mengubah status kategori: ${errJson.error || 'Terjadi kesalahan server'}`);
        return;
      }
      if (fetchAdminData) fetchAdminData();
    } catch {
      // Offline fallback
    }

    setCategories((prev) => prev.map((c) => (c.id === cat.id ? { ...c, active: nextActive } : c)));
    setAuditLogs([
      {
        id: `AUD-09${auditLogs.length + 15}`,
        timestamp: 'Baru saja',
        actor: 'Tim Pengelola (Superadmin)',
        actionType: 'UBAH_STATUS_KATEGORI_MATERIAL',
        beforeVal: `${cat.name}: ${cat.active ? 'Aktif' : 'Nonaktif'}`,
        afterVal: `${cat.name}: ${nextActive ? 'Aktif' : 'Nonaktif'}`,
        reason: 'Perubahan status operasional master kategori material oleh Superadmin.',
      },
      ...auditLogs,
    ]);
    setBannerMsg(`Status kategori "${cat.name}" berhasil diubah menjadi ${nextActive ? 'Aktif' : 'Nonaktif'}.`);
  };

  return (
    <div className="space-y-6">
      {/* 1. HEADER RINGKASAN MASTER KATEGORI */}
      <section className="bg-white border border-[#ded8c8] rounded-2xl overflow-hidden shadow-sm">
        <div className="p-5 sm:px-6 sm:py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3.5 min-w-0">
            <div className="w-11 h-11 rounded-xl bg-[#26541a] text-white flex items-center justify-center shrink-0 shadow-xs">
              <Layers size={20} />
            </div>
            <div className="min-w-0 space-y-1">
              <div className="flex flex-wrap items-center gap-2.5">
                <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#2c2e2a] leading-tight">
                  Master Kategori Material Sampah
                </h2>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-[11px] font-bold bg-[#eff8eb] text-[#22531c] border border-[#c8e6bf]">
                  Katalog Terpadu
                </span>
              </div>
              <p className="text-xs sm:text-[13px] text-[#5d6058] leading-snug">
                Master data material terpilah yang dipetakan langsung ke model klasifikasi AI dan meja timbang pos (FR-56).
              </p>
            </div>
          </div>
        </div>

        <div className="px-5 sm:px-6 py-2.5 bg-[#faf8f2] border-t border-[#ede7d8] flex flex-wrap items-center justify-between gap-y-2 gap-x-4 text-xs text-[#555850]">
          <div className="flex items-center gap-2">
            <span className="text-[#80827f] font-medium">Sinkronisasi Model:</span>
            <strong className="text-[#2c2e2a] font-bold">Terhubung ke 6-Class Stanford TrashNet Fine-Tuned</strong>
          </div>
          <div className="inline-flex items-center gap-1.5 font-semibold text-[#185e33]">
            <ShieldCheck size={14} className="text-[#16a34a] shrink-0" />
            <span>Kategori aktif otomatis muncul di aplikasi warga & meja timbang pengurus</span>
          </div>
        </div>
      </section>

      {/* 2. 4 KARTU METRIK */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="bg-white border border-[#ded8c8] rounded-2xl p-5 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <div className="w-9 h-9 rounded-xl bg-[#eff8eb] text-[#26541a] border border-[#c8e6bf] flex items-center justify-center">
              <Layers size={18} />
            </div>
            <span className="text-[10.5px] font-bold px-2 py-0.5 rounded-md bg-[#eff8eb] text-[#166534] border border-[#c8e6bf]">
              Master
            </span>
          </div>
          <div>
            <div className="text-xs font-bold text-[#2c2e2a]">Total Kategori Terdaftar</div>
            <div className="text-2xl font-black text-[#2c2e2a] tracking-tight">{categories.length} Kategori</div>
            <div className="text-[11px] text-[#166534] font-semibold mt-0.5">Basis data sistem</div>
          </div>
        </div>

        <div className="bg-white border border-[#ded8c8] rounded-2xl p-5 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <div className="w-9 h-9 rounded-xl bg-[#effaf4] text-[#1f7a4c] border border-[#c6edda] flex items-center justify-center">
              <CheckCircle2 size={18} />
            </div>
            <span className="text-[10.5px] font-bold px-2 py-0.5 rounded-md bg-[#effaf4] text-[#1f7a4c] border border-[#c6edda]">
              Aktif
            </span>
          </div>
          <div>
            <div className="text-xs font-bold text-[#2c2e2a]">Kategori Aktif Ditimbang</div>
            <div className="text-2xl font-black text-[#2c2e2a] tracking-tight">{activeCount} Kategori</div>
            <div className="text-[11px] text-[#1f7a4c] font-semibold mt-0.5">Tersedia di pos RW</div>
          </div>
        </div>

        <div className="bg-white border border-[#ded8c8] rounded-2xl p-5 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <div className="w-9 h-9 rounded-xl bg-[#faf6eb] text-[#8a6116] border border-[#e9d8a6] flex items-center justify-center">
              <Cpu size={18} aria-hidden="true" />
            </div>
            <span className="text-[10.5px] font-bold px-2 py-0.5 rounded-md bg-[#faf6eb] text-[#8a6116] border border-[#e9d8a6]">
              AI Mapping
            </span>
          </div>
          <div>
            <div className="text-xs font-bold text-[#2c2e2a]">Pemetaan Kode AI</div>
            <div className="text-2xl font-black text-[#2c2e2a] tracking-tight tabular-nums">{categories.length} Label</div>
            <div className="text-[11px] text-[#8a6116] font-semibold mt-0.5">MobileNetV3 classes</div>
          </div>
        </div>

        <div className="bg-white border border-[#ded8c8] rounded-2xl p-5 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <div className="w-9 h-9 rounded-xl bg-[#faf8f2] text-[#2c2e2a] border border-[#ded8c8] flex items-center justify-center">
              <ShieldCheck size={18} />
            </div>
            <span className="text-[10.5px] font-bold px-2 py-0.5 rounded-md bg-[#faf8f2] text-[#2c2e2a] border border-[#ded8c8]">
              Harmoni
            </span>
          </div>
          <div>
            <div className="text-xs font-bold text-[#2c2e2a]">Integritas Katalog</div>
            <div className="text-2xl font-black text-[#2c2e2a] tracking-tight">100% Selaras</div>
            <div className="text-[11px] text-[#555850] font-semibold mt-0.5">Warga, AI & Pos Timbang</div>
          </div>
        </div>
      </div>

      {/* 3. 2-COLUMN SPLIT: FORM TAMBAH & DAFTAR KATEGORI */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Kolom Kiri: Form Tambah Kategori (5 Kolom) */}
        <div className="lg:col-span-5 bg-white border border-[#ded8c8] rounded-2xl p-5 sm:p-6 shadow-sm space-y-4">
          <div className="pb-3 border-b border-[#f0ebd9]">
            <h3 className="text-xs font-extrabold text-[#2c2e2a]">
              1. Tambah Kategori Material Baru
            </h3>
            <p className="text-[10.5px] text-[#80827f]">
              Daftarkan material sampah baru dan hubungkan dengan kode inferensi AI
            </p>
          </div>

          <form onSubmit={handleAddCategory} className="space-y-3.5">
            <div>
              <label className="block text-xs font-bold text-[#2c2e2a] mb-1">
                Nama Kategori Material:
              </label>
              <input
                type="text"
                required
                value={newCatName}
                onChange={(e) => setNewCatName(e.target.value)}
                placeholder="Contoh: Plastik HDPE (Keras/Tutup Botol)..."
                className="w-full p-2.5 rounded-xl border border-[#d8d2c3] bg-[#faf8f2] text-xs text-[#2c2e2a] outline-none focus:border-[#26541a]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#2c2e2a] mb-1">
                Kode Pemetaan Kelas AI (Model Mapping):
              </label>
              <input
                type="text"
                value={newAiLabel}
                onChange={(e) => setNewAiLabel(e.target.value)}
                placeholder="Contoh: hdpe_plastic, metal_can..."
                className="w-full p-2.5 rounded-xl border border-[#d8d2c3] bg-[#faf8f2] text-xs text-[#2c2e2a] outline-none focus:border-[#26541a]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#2c2e2a] mb-1">
                Deskripsi & Panduan Pemilahan:
              </label>
              <textarea
                rows={3}
                value={newCatDesc}
                onChange={(e) => setNewCatDesc(e.target.value)}
                placeholder="Jelaskan karakteristik material sampah yang diterima pos..."
                className="w-full p-2.5 rounded-xl border border-[#d8d2c3] bg-[#faf8f2] text-xs text-[#2c2e2a] outline-none focus:border-[#26541a]"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-[#26541a] hover:bg-[#1a3c11] text-white text-xs font-bold shadow-xs cursor-pointer flex items-center justify-center gap-2"
            >
              <Plus size={16} />
              <span>Simpan Kategori ke Master</span>
            </button>
          </form>
        </div>

        {/* Kolom Kanan: Daftar Kategori Material (7 Kolom) */}
        <div className="lg:col-span-7 bg-white border border-[#ded8c8] rounded-2xl p-5 sm:p-6 shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#f0ebd9]">
            <div>
              <h3 className="text-xs font-extrabold text-[#2c2e2a]">
                2. Daftar Master Kategori Material ({filteredCategories.length})
              </h3>
              <p className="text-[10.5px] text-[#80827f]">
                Katalog aktif yang ditampilkan pada sesi penimbangan pos
              </p>
            </div>

            <div className="relative w-full sm:w-48">
              <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#80827f]" />
              <input
                type="text"
                placeholder="Cari kategori..."
                value={searchCat}
                onChange={(e) => setSearchCat(e.target.value)}
                className="w-full bg-[#faf8f2] border border-[#ded7c7] rounded-xl py-1 pl-8 pr-2.5 text-xs text-[#2c2e2a] outline-none"
              />
            </div>
          </div>

          <div className="space-y-3">
            {filteredCategories.map((cat) => (
              <div
                key={cat.id}
                className="p-4 rounded-xl bg-[#faf8f2] border border-[#ede7d8] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <strong className="text-xs text-[#2c2e2a]">{cat.name}</strong>
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-md bg-[#eff8eb] text-[#26541a] border border-[#cde8c3]">
                      {cat.aiLabel}
                    </span>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${
                        cat.active
                          ? 'bg-[#eff8eb] text-[#166534] border border-[#c8e6bf]'
                          : 'bg-[#fee2e2] text-[#dc2626] border border-[#fecaca]'
                      }`}
                    >
                      {cat.active ? 'Aktif' : 'Nonaktif'}
                    </span>
                  </div>

                  <p className="text-[11px] text-[#555850]">{cat.desc}</p>
                </div>

                <button
                  type="button"
                  onClick={() => handleToggleCategory(cat)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 cursor-pointer flex items-center gap-1.5 ${
                    cat.active
                      ? 'bg-[#fee2e2] hover:bg-[#fecaca] text-[#dc2626]'
                      : 'bg-[#eff8eb] hover:bg-[#d8f0e1] text-[#166534]'
                  }`}
                >
                  <Power size={13} />
                  <span>{cat.active ? 'Nonaktifkan' : 'Aktifkan'}</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminCategoriesPage;
