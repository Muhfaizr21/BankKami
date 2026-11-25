import React from 'react';
import {
  PenTool,
  Scale,
  History,
  ShieldCheck,
  User,
  Users,
  CheckCircle2,
  ChevronRight,
  ArrowRight,
  FileText,
  AlertCircle,
  Clock,
  Sparkles,
} from 'lucide-react';
import {
  WasteIllustrationSvg,
  EnterpriseDropdown,
  MaterialCategoryIcon,
} from '../components/StaffVisuals';

const MATERIAL_DESCRIPTIONS = {
  'PET-01': 'Botol minuman plastik bening bersih tanpa label/tutup',
  'PAP-02': 'Kardus lipat kering, koran, buku, & kertas HVS',
  'MET-03': 'Kaleng minuman aluminium, kaleng susu, & wadah logam',
  'GLS-04': 'Botol kaca sirup/kecap utuh & toples beling bersih',
};

const PRESET_WEIGHTS = ['1.0', '1.5', '2.5', '3.5', '5.0', '10.0'];

const QUICK_NOTES = [
  { label: 'Lansia Tanpa HP', text: 'Warga lansia hadir langsung di meja timbang tanpa ponsel.' },
  { label: 'Karung Kering Bersih', text: 'Material kering terpilah rapi, ditimbang langsung di pos RW 04.' },
  { label: 'Diwakilkan Cucu', text: 'Setoran lansia diantar oleh cucu warga langsung ke pos.' },
];

/**
 * StaffManualDepositPage - Halaman 3: Input Setoran Manual (/staff/deposits/manual)
 * Standar Desain Executive Ledger & Buku Kas Hijau:
 * 1. 2-Layer Structured Ledger Header dengan Jaminan Audit FR-34 & FR-82.
 * 2. 4 Kartu KPI Ringkasan Pelayanan Meja Timbang.
 * 3. Split 7:5 Dual-Column Workspace:
 *    - Kiri (7 Kolom): Formulir Pencatatan Fisik Meja Timbang (Warga, 4 Kategori Interaktif, Stepper Timbangan, & Catatan).
 *    - Kanan (5 Kolom): Pratinjau Struk Timbangan Pos (Live POS Slip), Quick Picker Warga Lansia, & Ketentuan Kepatuhan Audit.
 * Bebas CSS Terpisah (100% Tailwind CSS & Lucide React).
 */
export const StaffManualDepositPage = ({
  manualMember,
  setManualMember,
  manualCat,
  setManualCat,
  manualKg,
  setManualKg,
  manualNote,
  setManualNote,
  membersList = [],
  materialCatalog = [],
  handleManualSubmit,
  setActiveTab,
}) => {
  const currentKgNum = parseFloat(manualKg) || 1.0;

  const memberOptions = membersList.map((m) => {
    const initials = m.name
      .split(' ')
      .filter(Boolean)
      .map((n) => n[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();
    const isManualCitizen = m.status?.includes('Manual');
    return {
      value: `${m.code} (${m.name} - ${m.rt})`,
      label: `${m.code} — ${m.name}`,
      sublabel: `${m.rt} • ${m.channel || m.status}`,
      badge: `Saldo: ${m.balanceKg} kg`,
      badgeBg: isManualCitizen ? '#faf6eb' : '#eff8eb',
      badgeColor: isManualCitizen ? '#8a6116' : '#22531c',
      avatarText: initials,
      avatarBg: isManualCitizen ? '#8a6116' : '#26541a',
    };
  });

  const selectedMemberData = membersList.find((m) =>
    manualMember?.includes(m.code) || manualMember?.includes(m.name)
  ) || membersList[0];

  const elderlyMembers = membersList.filter((m) => m.status?.includes('Manual'));

  return (
    <div className="space-y-6">
      {/* 1. HEADER INPUT SETORAN MANUAL (2-LAYER STRUCTURED LEDGER HEADER) */}
      <section className="bg-white border border-[#ded8c8] rounded-2xl overflow-hidden shadow-sm">
        {/* Layer Atas: Ikon + Judul + Aksi Sejajar */}
        <div className="p-5 sm:px-6 sm:py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3.5 min-w-0">
            <div className="w-11 h-11 rounded-xl bg-[#26541a] text-white flex items-center justify-center shrink-0 shadow-xs">
              <PenTool size={20} />
            </div>
            <div className="min-w-0 space-y-1">
              <div className="flex flex-wrap items-center gap-2.5">
                <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#2c2e2a] leading-tight">
                  Input Setoran Manual Meja Timbang
                </h2>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-[11px] font-bold bg-[#faf6eb] text-[#8a6116] border border-[#e9d8a6]">
                  Warga Lansia & Non-Ponsel
                </span>
              </div>
              <p className="text-xs sm:text-[13px] text-[#5d6058] leading-snug">
                Pencatatan langsung sampah terpilah di pos penimbangan untuk warga tanpa ponsel sesuai ketentuan FR-34 & FR-82.
              </p>
            </div>
          </div>

          {/* Action Toolbar Sejajar Horizontal */}
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setActiveTab && setActiveTab('queue')}
              className="inline-flex items-center gap-2 bg-[#faf8f2] hover:bg-[#f0ebd9] text-[#2c2e2a] border border-[#d8d2c3] text-xs font-bold px-4 py-2.5 rounded-xl transition-all cursor-pointer"
            >
              <Scale size={15} className="text-[#26541a]" />
              <span>Buka Antrean Verifikasi</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab && setActiveTab('history')}
              className="inline-flex items-center gap-2 bg-white hover:bg-[#faf8f2] text-[#2c2e2a] border border-[#d8d2c3] text-xs font-bold px-4 py-2.5 rounded-xl transition-all cursor-pointer"
            >
              <History size={15} className="text-[#686b63]" />
              <span>Riwayat Setoran Pos</span>
            </button>
          </div>
        </div>

        {/* Layer Bawah: Grounded Metadata & Info Audit Flag */}
        <div className="px-5 sm:px-6 py-2.5 bg-[#faf8f2] border-t border-[#ede7d8] flex flex-wrap items-center justify-between gap-y-2 gap-x-4 text-xs text-[#555850]">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="inline-flex items-center gap-1.5">
              <span className="text-[#80827f] font-medium">Petugas Pencatat:</span>
              <strong className="text-[#2c2e2a] font-bold">Pak Dedi (Pengurus RW 04)</strong>
            </span>
            <span className="text-[#d4cebe] hidden sm:inline">|</span>
            <span className="inline-flex items-center gap-1.5">
              <span className="text-[#80827f] font-medium">Penanda Audit:</span>
              <span className="inline-flex items-center px-2 py-0.2 rounded text-[10.5px] font-bold bg-[#faf6eb] text-[#8a6116] border border-[#e9d8a6]">
                "tanpa verifikasi kedua" (FR-82)
              </span>
            </span>
          </div>

          <div className="inline-flex items-center gap-1.5 font-semibold text-[#185e33]">
            <ShieldCheck size={14} className="text-[#16a34a] shrink-0" />
            <span>Tercatat Resmi ke Ledger Mutasi Saldo & Log Audit ACID</span>
          </div>
        </div>
      </section>

      {/* 2. 4 KARTU RINGKASAN PELAYANAN MEJA TIMBANG (EXECUTIVE LEDGER KPI CARDS) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {/* Card 1: Warga Lansia Terdaftar */}
        <div className="bg-white border border-[#ded8c8] rounded-2xl overflow-hidden p-5 space-y-3 shadow-sm flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#faf6eb] border border-[#e9d8a6] text-[#8a6116] flex items-center justify-center shrink-0">
                  <User size={17} />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#2c2e2a]">Warga Non-Ponsel</div>
                  <div className="text-[11px] text-[#7a7d75]">Lansia terdaftar di pos</div>
                </div>
              </div>
              <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10.5px] font-bold bg-[#eff8eb] text-[#22531c] border border-[#c8e6bf]">
                Prioritas
              </span>
            </div>
            <div className="flex items-baseline gap-1.5 pt-0.5">
              <span className="text-3xl font-black tracking-tight text-[#2c2e2a] tabular-nums leading-none">
                {elderlyMembers.length}
              </span>
              <span className="text-xs font-bold text-[#686b63]">Warga Lansia</span>
            </div>
          </div>
          <div className="pt-2 border-t border-[#ede7d8] text-[11px] text-[#555850] flex items-center justify-between">
            <span>Mbah Joyo & Pak Hendra</span>
            <span className="font-bold text-[#26541a]">Pelayanan Meja</span>
          </div>
        </div>

        {/* Card 2: Akurasi Timbangan Fisik */}
        <div className="bg-white border border-[#ded8c8] rounded-2xl overflow-hidden p-5 space-y-3 shadow-sm flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#eff8eb] border border-[#cde8c3] text-[#26541a] flex items-center justify-center shrink-0">
                  <Scale size={17} />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#2c2e2a]">Akurasi Timbangan</div>
                  <div className="text-[11px] text-[#7a7d75]">Timbangan duduk tera pos</div>
                </div>
              </div>
              <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10.5px] font-bold bg-[#eff8eb] text-[#22531c] border border-[#c8e6bf]">
                Tera Pos
              </span>
            </div>
            <div className="flex items-baseline gap-1.5 pt-0.5">
              <span className="text-3xl font-black tracking-tight text-[#26541a] tabular-nums leading-none">
                ±0.1
              </span>
              <span className="text-xs font-bold text-[#185e33]">kg Presisi</span>
            </div>
          </div>
          <div className="pt-2 border-t border-[#ede7d8] text-[11px] text-[#555850] flex items-center justify-between">
            <span>Kalibrasi Sesi Pagi</span>
            <span className="font-bold text-[#26541a]">Lolos Uji</span>
          </div>
        </div>

        {/* Card 3: Penanda Jejak Audit */}
        <div className="bg-white border border-[#ded8c8] rounded-2xl overflow-hidden p-5 space-y-3 shadow-sm flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#faf6eb] border border-[#e9d8a6] text-[#8a6116] flex items-center justify-center shrink-0">
                  <AlertCircle size={17} />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#2c2e2a]">Audit Pengurus Tunggal</div>
                  <div className="text-[11px] text-[#7a7d75]">Pencegahan fraud FR-82</div>
                </div>
              </div>
              <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10.5px] font-bold bg-[#faf6eb] text-[#8a6116] border border-[#e9d8a6]">
                FR-82
              </span>
            </div>
            <div className="pt-0.5">
              <div className="text-base font-extrabold text-[#8a6116] leading-tight">
                "tanpa verifikasi kedua"
              </div>
              <div className="text-xs text-[#686b63] mt-0.5">Penanda otomatis sistem</div>
            </div>
          </div>
          <div className="pt-2 border-t border-[#ede7d8] text-[11px] text-[#555850] flex items-center justify-between">
            <span>Tercatat permanen</span>
            <span className="font-bold text-[#8a6116]">100% Diaudit</span>
          </div>
        </div>

        {/* Card 4: Inklusi Pelayanan Warga */}
        <div className="bg-white border border-[#ded8c8] rounded-2xl overflow-hidden p-5 space-y-3 shadow-sm flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#eff8eb] border border-[#cde8c3] text-[#26541a] flex items-center justify-center shrink-0">
                  <Users size={17} />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#2c2e2a]">Inklusi Pelayanan Pos</div>
                  <div className="text-[11px] text-[#7a7d75]">Kanal setoran warga</div>
                </div>
              </div>
              <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10.5px] font-bold bg-[#eff8eb] text-[#22531c] border border-[#c8e6bf]">
                100% Terlayani
              </span>
            </div>
            <div className="flex items-baseline gap-1.5 pt-0.5">
              <span className="text-3xl font-black tracking-tight text-[#2c2e2a] tabular-nums leading-none">
                33%
              </span>
              <span className="text-xs font-bold text-[#686b63]">Kanal Manual</span>
            </div>
          </div>
          <div className="pt-2 border-t border-[#ede7d8] text-[11px] text-[#555850] flex items-center justify-between">
            <span>67% Aplikasi HP • 33% Manual</span>
            <span className="font-bold text-[#26541a]">Buku Kas Hijau</span>
          </div>
        </div>
      </div>

      {/* 3. DUAL-COLUMN WORKSPACE (7:5 SPLIT): FORMULIR MEJA POS & PRATINJAU STRUK AUDIT */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* KOLOM KIRI (7 KOLOM): FORMULIR PENCATATAN FISIK MEJA TIMBANG */}
        <section className="lg:col-span-7 bg-white border border-[#ded8c8] rounded-2xl overflow-hidden shadow-sm">
          {/* Card Header */}
          <div className="p-5 sm:px-6 sm:py-4 bg-[#faf8f2] border-b border-[#ede7d8]">
            <h3 className="text-base font-extrabold text-[#2c2e2a]">
              Formulir Pencatatan Fisik Meja Timbang
            </h3>
            <p className="text-xs text-[#686b63] mt-0.5">
              Lengkapi identitas warga, jenis material terpilah, dan angka berat timbangan duduk fisik
            </p>
          </div>

          {/* Form Body */}
          <form onSubmit={handleManualSubmit} className="p-5 sm:p-6 space-y-5">
            {/* 1. Pilih Warga Penyetor */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-[#2c2e2a]">
                  1. Pilih Anggota Warga Terdaftar di Pos RW 04
                </label>
                <span className="text-[10.5px] font-bold text-[#22531c] bg-[#eff8eb] px-2 py-0.5 rounded-md border border-[#c8e6bf]">
                  {membersList.length} Warga Terdaftar
                </span>
              </div>
              <EnterpriseDropdown
                value={manualMember}
                onChange={setManualMember}
                options={memberOptions}
                searchable={true}
                searchPlaceholder="Cari nama warga, kode ANG, atau nomor RT..."
                headerLabel="Buku Induk Anggota Pos RW 04 Melati"
              />

              {/* Quick elderly selector chips */}
              <div className="flex items-center gap-1.5 flex-wrap pt-1">
                <span className="text-[10.5px] font-semibold text-[#7a7d75]">Pilih Cepat:</span>
                {elderlyMembers.map((m) => {
                  const fullVal = `${m.code} (${m.name} - ${m.rt})`;
                  const isPicked = manualMember === fullVal;
                  return (
                    <button
                      key={m.code}
                      type="button"
                      onClick={() => setManualMember(fullVal)}
                      className={`px-2.5 py-0.5 rounded-md text-[11px] font-bold border transition-all cursor-pointer ${
                        isPicked
                          ? 'bg-[#eff8eb] border-[#26541a] text-[#22531c]'
                          : 'bg-[#faf8f2] border-[#ded8c8] text-[#555850] hover:bg-white'
                      }`}
                    >
                      {m.name} ({m.rt})
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Pilih Kategori Material Sampah Terpilah (Interactive 2x2 Grid) */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-[#2c2e2a]">
                  2. Pilih Kategori Material Sampah Terpilah
                </label>
                <span className="text-[10.5px] font-semibold text-[#686b63]">
                  4 Kategori Standar Pos
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {materialCatalog.map((mc) => {
                  const isPicked = manualCat === mc.name;
                  return (
                    <button
                      key={mc.code}
                      type="button"
                      onClick={() => setManualCat(mc.name)}
                      className={`text-left p-3.5 rounded-xl border transition-all flex items-start gap-3 cursor-pointer ${
                        isPicked
                          ? 'bg-[#eff8eb] border-[#26541a] ring-1 ring-[#26541a] shadow-2xs'
                          : 'bg-white hover:bg-[#faf8f2] border-[#ded8c8] hover:border-[#26541a]'
                      }`}
                    >
                      <div
                        className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0 border"
                        style={{
                          backgroundColor: isPicked ? '#ffffff' : mc.bg || '#eff8eb',
                          borderColor: isPicked ? '#26541a' : '#ded8c8',
                        }}
                      >
                        <MaterialCategoryIcon code={mc.code} color={isPicked ? '#26541a' : mc.color || '#26541a'} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-1">
                          <span
                            className="px-1.5 py-0.2 rounded text-[9.5px] font-mono font-extrabold uppercase"
                            style={{
                              backgroundColor: isPicked ? '#26541a' : '#faf8f2',
                              color: isPicked ? '#ffffff' : '#2c2e2a',
                            }}
                          >
                            {mc.code}
                          </span>
                          <span
                            className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-black shrink-0 ${
                              isPicked
                                ? 'bg-[#26541a] text-white'
                                : 'border border-[#d0cbbe] text-transparent'
                            }`}
                          >
                            ✓
                          </span>
                        </div>
                        <div className="text-xs font-extrabold text-[#2c2e2a] mt-1 truncate">
                          {mc.name}
                        </div>
                        <div className="text-[11px] text-[#686b63] line-clamp-1 mt-0.5">
                          {MATERIAL_DESCRIPTIONS[mc.code] || 'Material terpilah siap timbang'}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Terminal Berat Timbangan Duduk Fisik */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-[#2c2e2a]">
                  3. Berat Timbangan Duduk Fisik
                </label>
                <span className="text-[10.5px] font-extrabold text-[#22531c]">
                  Presisi 0.1 kg
                </span>
              </div>

              {/* Digital Scale Stepper Terminal */}
              <div className="p-4 rounded-xl bg-[#faf8f2] border border-[#ded8c8] space-y-2.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[10.5px] font-bold uppercase tracking-wider text-[#686b63]">
                    Angka Jarum / Display Timbangan
                  </span>
                  <span className="text-[11px] font-bold text-[#26541a]">
                    Setoran Bersih
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      setManualKg((w) =>
                        Math.max(0.1, parseFloat((parseFloat(w || 1) - 0.5).toFixed(1))).toString()
                      )
                    }
                    title="Kurangi 0.5 kg"
                    className="w-12 h-12 rounded-xl border border-[#ded8c8] bg-white hover:bg-[#eff8eb] hover:border-[#26541a] text-[#2c2e2a] text-xl font-black flex items-center justify-center transition-all cursor-pointer shrink-0 shadow-2xs"
                  >
                    −
                  </button>
                  <div className="relative flex-1">
                    <input
                      type="number"
                      step="0.1"
                      min="0.1"
                      value={manualKg}
                      onChange={(e) => setManualKg(e.target.value)}
                      className="w-full h-12 pr-12 pl-4 rounded-xl border-2 border-[#26541a] bg-white text-[#26541a] text-2xl font-black text-center tabular-nums outline-none shadow-2xs"
                    />
                    <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-black text-[#26541a] bg-[#eff8eb] px-2 py-0.5 rounded uppercase pointer-events-none">
                      KG
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setManualKg((w) =>
                        parseFloat((parseFloat(w || 1) + 0.5).toFixed(1)).toString()
                      )
                    }
                    title="Tambah 0.5 kg"
                    className="w-12 h-12 rounded-xl border border-[#ded8c8] bg-white hover:bg-[#eff8eb] hover:border-[#26541a] text-[#2c2e2a] text-xl font-black flex items-center justify-center transition-all cursor-pointer shrink-0 shadow-2xs"
                  >
                    +
                  </button>
                </div>

                {/* Quick Preset Pills */}
                <div className="flex items-center gap-1.5 flex-wrap pt-1">
                  <span className="text-[10.5px] font-semibold text-[#7a7d75]">Preset Cepat:</span>
                  {PRESET_WEIGHTS.map((presetKg) => {
                    const isPicked = parseFloat(manualKg) === parseFloat(presetKg);
                    return (
                      <button
                        key={presetKg}
                        type="button"
                        onClick={() => setManualKg(presetKg)}
                        className={`px-2.5 py-1 rounded-lg border text-xs font-bold transition-all cursor-pointer ${
                          isPicked
                            ? 'bg-[#26541a] text-white border-[#26541a]'
                            : 'bg-white border-[#ded8c8] text-[#2c2e2a] hover:bg-[#eff8eb]'
                        }`}
                      >
                        {presetKg} kg
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* 4. Catatan Pelayanan Meja Pos (Jejak Audit) */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-[#2c2e2a]">
                  4. Catatan Pelayanan Meja Pos
                </label>
                <span className="text-[10.5px] font-semibold text-[#686b63]">
                  Jejak Audit FR-82
                </span>
              </div>
              <textarea
                rows={2}
                value={manualNote}
                onChange={(e) => setManualNote(e.target.value)}
                placeholder="Catatan kondisi fisik sampah di meja timbang..."
                className="w-full p-3 rounded-xl border border-[#ded8c8] bg-[#faf8f2] focus:bg-white focus:border-[#26541a] text-xs font-semibold text-[#2c2e2a] outline-none transition-colors"
              />
              <div className="flex items-center gap-1.5 flex-wrap pt-0.5">
                {QUICK_NOTES.map((chip) => (
                  <button
                    key={chip.label}
                    type="button"
                    onClick={() => setManualNote(chip.text)}
                    className="px-2.5 py-1 rounded-lg border border-[#ded8c8] bg-[#faf8f2] hover:bg-[#eff8eb] text-[11px] font-semibold text-[#2c2e2a] transition-colors cursor-pointer"
                  >
                    + {chip.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-2 border-t border-[#ede7d8]">
              <button
                type="submit"
                className="w-full py-3.5 px-5 rounded-xl bg-[#26541a] hover:bg-[#1a3c11] text-white text-xs sm:text-sm font-extrabold flex items-center justify-center gap-2 transition-all shadow-xs cursor-pointer"
              >
                <CheckCircle2 size={16} />
                <span>Simpan & Daftarkan Setoran Manual (+{currentKgNum.toFixed(1)} kg) →</span>
              </button>
              <div className="text-[11px] text-[#7a7d75] text-center mt-2">
                Setoran akan langsung masuk ke Antrean Verifikasi dengan penanda audit <span className="font-mono font-bold">"tanpa verifikasi kedua"</span>.
              </div>
            </div>
          </form>
        </section>

        {/* KOLOM KANAN (5 KOLOM): PRATINJAU STRUK TIMBANGAN & AKSES CEPAT WARGA LANSIA */}
        <div className="lg:col-span-5 space-y-4">
          {/* A. PRATINJAU STRUK TIMBANGAN POS (PHYSICAL POS SLIP) */}
          <section className="bg-white border border-[#ded8c8] rounded-2xl overflow-hidden shadow-sm">
            <div className="p-4 sm:px-5 sm:py-3.5 bg-[#faf8f2] border-b border-[#ded8c8] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FileText size={16} className="text-[#26541a]" />
                <h3 className="text-xs font-bold text-[#26541a] uppercase tracking-wider">
                  Pratinjau Struk Timbangan Pos
                </h3>
              </div>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#faf6eb] text-[#8a6116] border border-[#e9d8a6]">
                Flag Audit
              </span>
            </div>

            <div className="p-5 space-y-4">
              {/* Slip Visual Box */}
              <div className="bg-[#faf8f2] border border-[#ded8c8] rounded-xl p-4 flex items-center gap-4">
                <div className="w-24 h-20 bg-white border border-[#ded8c8] rounded-lg p-1.5 flex items-center justify-center shrink-0">
                  <WasteIllustrationSvg category={manualCat} isManual={true} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-xs font-extrabold text-[#2c2e2a] truncate">
                    {manualMember}
                  </div>
                  <div className="text-[11.5px] text-[#555850] mt-0.5">
                    Material: <strong className="text-[#26541a]">{manualCat}</strong>
                  </div>
                  <div className="text-xl font-black text-[#26541a] tabular-nums mt-1">
                    {currentKgNum.toFixed(1)} kg
                  </div>
                </div>
              </div>

              {/* Detail Audit Metadata Rows */}
              <div className="rounded-xl border border-[#ded8c8] overflow-hidden divide-y divide-[#ede7d8] text-xs">
                <div className="flex items-center justify-between px-3.5 py-2.5 bg-white">
                  <span className="text-[#686b63]">Petugas Pencatat:</span>
                  <strong className="text-[#2c2e2a]">Pak Dedi (Pengurus RW 04)</strong>
                </div>
                <div className="flex items-center justify-between px-3.5 py-2.5 bg-[#faf6eb]">
                  <span className="text-[#8a6116] font-semibold">Penanda Audit Otomatis:</span>
                  <strong className="text-[#8a6116] font-mono">"tanpa verifikasi kedua"</strong>
                </div>
                <div className="flex items-center justify-between px-3.5 py-2.5 bg-white">
                  <span className="text-[#686b63]">Alur Pemrosesan:</span>
                  <strong className="text-[#26541a]">Masuk Antrean Verifikasi</strong>
                </div>
                <div className="flex items-center justify-between px-3.5 py-2.5 bg-[#faf8f2]">
                  <span className="text-[#686b63]">Estimasi Saldo Baru:</span>
                  <strong className="text-[#26541a] tabular-nums">
                    +{currentKgNum.toFixed(1)} kg
                  </strong>
                </div>
              </div>
            </div>
          </section>

          {/* B. PILIH CEPAT WARGA LANSIA / TANPA PONSEL */}
          <section className="bg-white border border-[#ded8c8] rounded-2xl overflow-hidden shadow-sm">
            <div className="p-4 sm:px-5 sm:py-3.5 bg-[#faf8f2] border-b border-[#ded8c8] flex items-center justify-between">
              <div>
                <h3 className="text-xs font-bold text-[#2c2e2a] uppercase tracking-wider">
                  Prioritas Warga Lansia (Non-HP)
                </h3>
                <p className="text-[11px] text-[#7a7d75]">Klik warga untuk mengisi formulir seketika</p>
              </div>
              <span className="text-[10.5px] font-bold text-[#26541a] bg-[#eff8eb] px-2 py-0.5 rounded border border-[#c8e6bf]">
                Prioritas Pos
              </span>
            </div>

            <div className="p-3.5 space-y-2">
              {elderlyMembers.map((m) => {
                const fullVal = `${m.code} (${m.name} - ${m.rt})`;
                const isActive = manualMember === fullVal;
                const initials = m.name
                  .split(' ')
                  .filter(Boolean)
                  .map((n) => n[0])
                  .join('')
                  .slice(0, 2)
                  .toUpperCase();

                return (
                  <button
                    key={m.code}
                    type="button"
                    onClick={() => setManualMember(fullVal)}
                    className={`w-full p-3 rounded-xl border text-left transition-all flex items-center justify-between gap-3 cursor-pointer ${
                      isActive
                        ? 'bg-[#eff8eb] border-[#26541a] ring-1 ring-[#26541a]'
                        : 'bg-[#faf8f2] hover:bg-white border-[#ded8c8] hover:border-[#26541a]'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className="w-8 h-8 rounded-lg text-white text-xs font-extrabold flex items-center justify-center shrink-0"
                        style={{ backgroundColor: isActive ? '#26541a' : '#2c2e2a' }}
                      >
                        {initials}
                      </span>
                      <div className="min-w-0">
                        <div className="text-xs font-extrabold text-[#2c2e2a] truncate">
                          {m.code} • {m.name} ({m.rt})
                        </div>
                        <div className="text-[11px] text-[#686b63]">
                          Saldo Resmi: <strong className="text-[#26541a]">{m.balanceKg} kg</strong> • {m.totalDeposits}x Setor
                        </div>
                      </div>
                    </div>

                    <span
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-bold shrink-0 transition-colors ${
                        isActive
                          ? 'bg-[#26541a] text-white'
                          : 'bg-white border border-[#ded8c8] text-[#555850]'
                      }`}
                    >
                      {isActive ? '✓ Terpilih' : 'Pilih →'}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* C. KETENTUAN AUDIT & KEBIJAKAN PENGURUS TUNGGAL */}
          <div className="p-4 rounded-2xl bg-[#faf8f2] border border-[#ded8c8] text-xs text-[#555850] space-y-2">
            <div className="font-extrabold text-[#2c2e2a] flex items-center gap-1.5">
              <ShieldCheck size={14} className="text-[#16a34a] shrink-0" />
              <span>Ketentuan Kepatuhan Audit (FR-34 & FR-82)</span>
            </div>
            <p className="text-[11.5px] leading-relaxed">
              Karena pos bank sampah dioperasikan oleh 1 pengurus aktif, setoran manual wajib menyertakan catatan kondisi fisik dan otomatis dicap audit <strong className="text-[#8a6116]">"tanpa verifikasi kedua"</strong> guna mencegah entri fiktif.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StaffManualDepositPage;
