import React, { useState } from 'react';
import {
  TrendingUp,
  PieChart,
  Scale,
  Building2,
  FileSpreadsheet,
  ShieldCheck,
  ChevronRight,
  Printer,
  CheckCircle2,
  Layers,
  Calendar,
} from 'lucide-react';
import {
  BankamiTable,
  BankamiBadge,
  BankamiActionBtn,
  BankamiMetaLine,
} from '../../../components/common/BankamiTable';

/**
 * CoordinatorAnalyticsPage - Halaman 3: Tren & Komposisi Material (/coordinator/analytics)
 * Struktur UI/UX Executive Ledger Header, Interactive Material Cards, & Tabel Buku Kas Hijau.
 * 100% Sesuai FITUR.md Bab 4.2.3 (FR-60) & Batasan Privasi Zero PII (FR-63 / NFR-05).
 */
export const CoordinatorAnalyticsPage = ({
  monthlyTrends,
  materialComposition,
  wasteBanks,
  setActiveTab,
}) => {
  const [selectedCategory, setSelectedCategory] = useState(
    materialComposition[0]?.category || ''
  );

  const totalWeight = materialComposition.reduce((acc, m) => acc + m.weightKg, 0);
  const totalTx = materialComposition.reduce((acc, m) => acc + m.transactions, 0);
  const totalMembers = wasteBanks.reduce((acc, w) => acc + w.activeMembers, 0);

  const activeMaterial =
    materialComposition.find((m) => m.category === selectedCategory) ||
    materialComposition[0];

  // Tambahkan data pertumbuhan bulanan & rata-rata ke tiap baris tren
  const enrichedTrends = monthlyTrends.map((m, idx) => {
    const prev = idx > 0 ? monthlyTrends[idx - 1] : null;
    const diffKg = prev ? Number((m.weightKg - prev.weightKg).toFixed(1)) : 0;
    const growthPct = prev
      ? Number((((m.weightKg - prev.weightKg) / prev.weightKg) * 100).toFixed(1))
      : 0;
    const avgPerMember = Number((m.weightKg / m.activeMembers).toFixed(2));
    const avgPerSession = Number((m.weightKg / m.deposits).toFixed(2));

    // Estimasi distribusi per kategori material untuk bulan tersebut
    const dominantWeight = Number(((m.weightKg * (activeMaterial?.pct || 42)) / 100).toFixed(1));

    return {
      ...m,
      diffKg,
      growthPct,
      avgPerMember,
      avgPerSession,
      dominantWeight,
      status: idx === monthlyTrends.length - 1 ? 'Periode Aktif' : 'Terarsip',
    };
  });

  // Profil logistik & teknis per kategori material
  const materialSpecs = {
    'Plastik PET (Bening & Kemasan)': {
      code: 'MAT-RW04-PET',
      storage: 'Karung Jaring Besar (Kapasitas 25 kg/karung)',
      schedule: 'Penjemputan Pengepul: Setiap Sabtu Sore',
      condition: 'Botol bersih, tutup terpisah, sudah dipipihkan',
      topPos: 'Pos RW 04 Melati (257,2 kg)',
    },
    'Kardus & Kertas Lipat': {
      code: 'MAT-RW04-KRD',
      storage: 'Palet Kayu Kering & Ikat Tali Rafia',
      schedule: 'Penjemputan Pengepul: 2 Minggu Sekali',
      condition: 'Bebas minyak/air, dilipat rata dan diikat',
      topPos: 'Pos RW 04 Melati (196,0 kg)',
    },
    'Logam & Kaleng Aluminium': {
      code: 'MAT-RW04-LGM',
      storage: 'Keranjang Kontainer Keras (Besi/Kaleng)',
      schedule: 'Penjemputan Pengepul: Akhir Bulan',
      condition: 'Bebas sisa makanan dan benda tajam terbuka',
      topPos: 'Pos RT 02 Asri (98,4 kg)',
    },
    'Kaca & Botol Beling': {
      code: 'MAT-RW04-KCA',
      storage: 'Peti Kayu Bersekat Aman Benturan',
      schedule: 'Penjemputan Pengepul: Akhir Bulan',
      condition: 'Botol utuh tidak pecah, bebas tutup logam',
      topPos: 'Pos RT 04 Bersih (58,2 kg)',
    },
  };

  const activeSpec =
    materialSpecs[activeMaterial?.category] ||
    materialSpecs['Plastik PET (Bening & Kemasan)'];

  return (
    <div className="space-y-6">
      {/* 1. HEADER ANALISIS TREN & KOMPOSISI (2-LAYER STRUCTURED LEDGER HEADER) */}
      <section className="bg-white border border-[#ded8c8] rounded-2xl overflow-hidden shadow-sm">
        {/* Layer Atas: Ikon + Judul 1 Baris + Tombol Aksi Sejajar */}
        <div className="p-5 sm:px-6 sm:py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3.5 min-w-0">
            <div className="w-11 h-11 rounded-xl bg-[#26541a] text-white flex items-center justify-center shrink-0 shadow-xs">
              <TrendingUp size={20} />
            </div>
            <div className="min-w-0 space-y-1">
              <div className="flex flex-wrap items-center gap-2.5">
                <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#2c2e2a] leading-tight">
                  Tren Pertumbuhan & Komposisi Material
                </h2>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-[11px] font-bold bg-[#eff8eb] text-[#22531c] border border-[#c8e6bf]">
                  Juli – November 2026
                </span>
              </div>
              <p className="text-xs sm:text-[13px] text-[#5d6058] leading-snug">
                Evaluasi laju tonase bulanan dan proporsi 4 jenis sampah terpilah untuk perencanaan daya tampung gudang pos RW 04.
              </p>
            </div>
          </div>

          {/* Action Toolbar Sejajar Horizontal */}
          <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setActiveTab('waste-banks')}
              className="inline-flex items-center gap-2 bg-[#faf8f2] hover:bg-[#f0ebd9] text-[#2c2e2a] border border-[#d8d2c3] text-xs font-bold px-4 py-2.5 rounded-xl transition-all"
            >
              <Building2 size={15} className="text-[#26541a]" />
              <span>Studio Pos Wilayah</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('reports')}
              className="inline-flex items-center gap-2 bg-[#26541a] hover:bg-[#1a3c11] text-white text-xs font-bold px-4 py-2.5 rounded-xl transition-all shadow-xs"
            >
              <FileSpreadsheet size={15} />
              <span>Rekap & Unduh Laporan</span>
            </button>
          </div>
        </div>

        {/* Layer Bawah: Grounded Metadata & Ringkasan Proporsi */}
        <div className="px-5 sm:px-6 py-2.5 bg-[#faf8f2] border-t border-[#ede7d8] flex flex-wrap items-center justify-between gap-y-2 gap-x-4 text-xs text-[#555850]">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="inline-flex items-center gap-1.5">
              <span className="text-[#80827f] font-medium">Total Terkelola:</span>
              <strong className="text-[#26541a] font-bold">
                {totalWeight.toLocaleString('id-ID', { minimumFractionDigits: 1 })} kg ({totalTx} Sesi)
              </strong>
            </span>
            <span className="text-[#d4cebe] hidden sm:inline">|</span>
            <span className="inline-flex items-center gap-1.5">
              <span className="text-[#80827f] font-medium">Kategori Dominan:</span>
              <strong className="text-[#2c2e2a] font-bold">Plastik PET (42% / 621,8 kg)</strong>
            </span>
          </div>

          <div className="inline-flex items-center gap-1.5 font-semibold text-[#185e33]">
            <ShieldCheck size={14} className="text-[#16a34a] shrink-0" />
            <span>Agregat Kolektif 4 Pos (Zero PII Compliant)</span>
          </div>
        </div>
      </section>

      {/* 2. 4 KARTU KATEGORI MATERIAL INTERAKTIF (EXECUTIVE LEDGER KPI CARDS) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {materialComposition.map((mc) => {
          const isSelected = activeMaterial?.category === mc.category;
          const avgPerTx = (mc.weightKg / mc.transactions).toFixed(1).replace('.', ',');
          const spec = materialSpecs[mc.category] || {};

          return (
            <button
              key={mc.category}
              type="button"
              onClick={() => setSelectedCategory(mc.category)}
              className={`text-left bg-white border rounded-2xl overflow-hidden transition-all shadow-sm hover:shadow-md group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#26541a] flex flex-col justify-between ${
                isSelected
                  ? 'border-[#26541a] ring-1 ring-[#26541a]'
                  : 'border-[#ded8c8] hover:border-[#26541a]'
              }`}
            >
              <div className="p-5 pb-4 w-full space-y-4">
                {/* Top Header */}
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div
                      className={`w-9 h-9 rounded-xl border transition-colors flex items-center justify-center shrink-0 ${
                        isSelected
                          ? 'bg-[#26541a] text-white border-[#26541a]'
                          : 'bg-[#eff8eb] border-[#cde8c3] text-[#26541a] group-hover:bg-[#26541a] group-hover:text-white'
                      }`}
                    >
                      <Scale size={17} />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-[#2c2e2a] truncate">
                        {mc.category.split(' (')[0]}
                      </div>
                      <div className="text-[11px] font-mono text-[#7a7d75] truncate">
                        {spec.code || 'MAT-RW04'}
                      </div>
                    </div>
                  </div>
                  <span
                    className="inline-flex items-center px-2 py-0.5 rounded-md text-[10.5px] font-bold shrink-0"
                    style={{
                      backgroundColor: `${mc.color}15`,
                      color: mc.color,
                      border: `1px solid ${mc.color}40`,
                    }}
                  >
                    {mc.pct}% RW
                  </span>
                </div>

                {/* Hero Numeral */}
                <div className="flex items-baseline gap-1.5 pt-0.5">
                  <span className="text-3xl font-black tracking-tight text-[#2c2e2a] tabular-nums leading-none">
                    {mc.weightKg.toLocaleString('id-ID', { minimumFractionDigits: 1 })}
                  </span>
                  <span className="text-xs font-bold text-[#686b63]">kg Terpilah</span>
                </div>

                {/* Micro-Visual: Progress Bar & Rata-rata Setoran */}
                <div className="space-y-1.5 pt-1">
                  <div className="w-full h-2 bg-[#f0ebd9] rounded-full overflow-hidden">
                    <div
                      style={{ width: `${mc.pct}%`, backgroundColor: mc.color }}
                      className="h-full rounded-full transition-all duration-500"
                    />
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-[#686b63]">
                    <span>{mc.transactions} transaksi sesi</span>
                    <span className="font-bold text-[#2c2e2a]">{avgPerTx} kg / setoran</span>
                  </div>
                </div>
              </div>

              {/* Grounded Footer Strip */}
              <div
                className={`w-full px-5 py-2.5 border-t border-[#ede7d8] flex items-center justify-between text-[11px] font-semibold transition-colors ${
                  isSelected
                    ? 'bg-[#eff8eb] text-[#26541a]'
                    : 'bg-[#faf8f2] text-[#555850] group-hover:bg-[#f1f8ec] group-hover:text-[#26541a]'
                }`}
              >
                <span>{isSelected ? 'Sedang diinspeksi di bawah' : 'Inspeksi sebaran pos'}</span>
                <ChevronRight
                  size={13}
                  className={`transition-all ${
                    isSelected
                      ? 'text-[#26541a] translate-x-0.5'
                      : 'text-[#8a8e84] group-hover:text-[#26541a] group-hover:translate-x-0.5'
                  }`}
                />
              </div>
            </button>
          );
        })}
      </div>

      {/* 3. WORKSPACE TENGAH: GRAFIK TREN 5 BULAN (7 KOLOM) & BEDAH MATERIAL TERPILIH (5 KOLOM) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* KIRI (7 KOLOM): VISUALISASI PERTUMBUHAN TONASE & PARTISIPASI 5 BULAN */}
        <section className="lg:col-span-7 bg-white border border-[#ded8c8] rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between">
          {/* Header Panel */}
          <div className="p-5 sm:px-6 py-4 bg-[#faf8f2] border-b border-[#ede7d8] flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-sm sm:text-base font-extrabold text-[#2c2e2a] flex items-center gap-2">
                <TrendingUp size={17} className="text-[#26541a]" />
                <span>Kurva Pertumbuhan Tonase & Partisipasi Warga</span>
              </h3>
              <p className="text-xs text-[#686b63] mt-0.5">
                Perbandingan lonjakan berat sampah terkelola (kg) selama 5 bulan terakhir
              </p>
            </div>
            <span className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-bold bg-[#eff8eb] text-[#22531c] border border-[#c8e6bf]">
              +126,7% sejak Juli 2026
            </span>
          </div>

          {/* Isi Visualisasi Bar Chart */}
          <div className="p-5 sm:p-6 space-y-5 flex-1 flex flex-col justify-between">
            {/* Grid 5 Bulan */}
            <div className="grid grid-cols-5 gap-2.5 sm:gap-3.5 items-end pt-2">
              {enrichedTrends.map((m, idx) => {
                const heightPct = Math.round((m.weightKg / 430) * 100);
                const isPeak = idx === enrichedTrends.length - 1;
                return (
                  <div
                    key={m.month}
                    className={`rounded-xl p-3 border flex flex-col items-center text-center transition-all ${
                      isPeak
                        ? 'bg-[#f4f9f0] border-[#c8e6bf]'
                        : 'bg-[#faf8f2] hover:bg-[#f3eee0] border-[#eee8d8]'
                    }`}
                  >
                    <div className="flex items-center justify-between w-full mb-1.5">
                      <span className="text-[10.5px] font-bold text-[#686b63] mx-auto">
                        {m.month}
                      </span>
                    </div>

                    {/* Bar Container */}
                    <div className="h-32 w-full flex items-end justify-center my-1.5 bg-white/70 rounded-lg p-1.5 border border-[#ede7d8]">
                      <div
                        style={{ height: `${heightPct}%` }}
                        className={`w-full max-w-[34px] rounded-md transition-all shadow-2xs flex flex-col justify-end overflow-hidden ${
                          isPeak ? 'bg-[#26541a]' : 'bg-[#468932]'
                        }`}
                      >
                        <div
                          style={{ height: `${activeMaterial?.pct || 42}%` }}
                          className="w-full bg-[#8ed462]/80 border-t border-white/30"
                          title={`Proporsi ${activeMaterial?.category}: ~${m.dominantWeight} kg`}
                        />
                      </div>
                    </div>

                    <strong className="text-xs sm:text-[13px] font-extrabold text-[#2c2e2a] tabular-nums">
                      {m.weightKg} kg
                    </strong>
                    <span className="text-[10.5px] font-semibold text-[#555850] mt-0.5">
                      {m.activeMembers} Warga
                    </span>
                    <span
                      className={`mt-1 px-1.5 py-0.5 rounded text-[9.5px] font-bold ${
                        m.growthPct > 0
                          ? 'bg-[#eaf6ee] text-[#166534]'
                          : 'bg-[#ede7d8] text-[#555850]'
                      }`}
                    >
                      {m.growthPct > 0 ? `+${m.growthPct}%` : 'Awal Pilot'}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Legend & Ringkasan Bawah */}
            <div className="p-3.5 rounded-xl bg-[#fcfbf8] border border-[#e5dfcf] flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="flex flex-wrap items-center gap-4">
                <div className="inline-flex items-center gap-2">
                  <span className="w-3 h-3 rounded-xs bg-[#26541a]" />
                  <span className="font-semibold text-[#2c2e2a]">Total Tonase Bulanan</span>
                </div>
                <div className="inline-flex items-center gap-2">
                  <span className="w-3 h-3 rounded-xs bg-[#8ed462]" />
                  <span className="text-[#555850]">
                    Porsi <strong>{activeMaterial?.category.split(' (')[0]}</strong> ({activeMaterial?.pct}%)
                  </span>
                </div>
              </div>
              <span className="font-bold text-[#26541a]">
                Rata-rata RW: {(totalWeight / totalMembers).toFixed(1).replace('.', ',')} kg/warga
              </span>
            </div>
          </div>

          {/* Grounded Footer */}
          <div className="px-5 sm:px-6 py-3 bg-[#faf8f2] border-t border-[#ede7d8] flex items-center justify-between text-xs text-[#555850]">
            <span>Puncak Tonase: November 2026 (409,0 kg dari 318 sesi setoran)</span>
            <span className="font-bold text-[#185e33]">Tren Positif 5 Bulan</span>
          </div>
        </section>

        {/* KANAN (5 KOLOM): INSPEKSI MATERIAL TERPILIH & SEBARAN POS */}
        <section className="lg:col-span-5 bg-white border border-[#ded8c8] rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between">
          {/* Header Inspeksi Material */}
          <div className="p-5 sm:px-6 py-4 bg-[#faf8f2] border-b border-[#ede7d8] flex items-center justify-between gap-2">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <PieChart size={16} className="text-[#26541a] shrink-0" />
                <h3 className="text-sm sm:text-base font-extrabold text-[#2c2e2a] truncate">
                  Inspeksi: {activeMaterial?.category.split(' (')[0]}
                </h3>
              </div>
              <p className="text-xs text-[#686b63] mt-0.5 truncate">
                Distribusi kontribusi pos & spesifikasi penyimpanan gudang
              </p>
            </div>
            <BankamiBadge variant="solid-green">{activeMaterial?.pct}% Proporsi</BankamiBadge>
          </div>

          {/* Body Inspeksi Material */}
          <div className="p-5 sm:p-6 space-y-5 flex-1">
            {/* Estimasi Kontribusi per Unit Pos untuk Material Ini */}
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-[#2c2e2a]">
                  Sebaran {activeMaterial?.category.split(' (')[0]} per Pos
                </span>
                <span className="text-[#686b63] font-semibold">
                  Total: {activeMaterial?.weightKg} kg
                </span>
              </div>

              <div className="space-y-2.5">
                {wasteBanks.map((wb) => {
                  const bankShareRatio = wb.totalWeightKg / totalWeight;
                  const estimatedMatKg = (activeMaterial.weightKg * bankShareRatio).toFixed(1);
                  const bankPct = Math.round(bankShareRatio * 100);

                  return (
                    <div key={wb.id} className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-[#2c2e2a] truncate max-w-[200px]">
                          {wb.name.replace('Pos Bank Sampah ', 'Pos ')}
                        </span>
                        <span className="font-bold text-[#26541a] tabular-nums">
                          {estimatedMatKg} kg{' '}
                          <span className="text-[#686b63] font-normal">({bankPct}%)</span>
                        </span>
                      </div>
                      <div className="w-full h-1.5 bg-[#f0ebd9] rounded-full overflow-hidden">
                        <div
                          style={{
                            width: `${bankPct}%`,
                            backgroundColor: activeMaterial.color,
                          }}
                          className="h-full rounded-full transition-all duration-300"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Rincian Penanganan Logistik Material */}
            <div className="border border-[#e2ddd0] rounded-xl overflow-hidden text-xs">
              <div className="px-3.5 py-2 bg-[#faf8f2] border-b border-[#e2ddd0] font-bold text-[#2c2e2a] flex items-center justify-between">
                <span>Standar Logistik & Penjemputan</span>
                <span className="font-mono text-[11px] text-[#26541a]">{activeSpec.code}</span>
              </div>
              <div className="p-3.5 space-y-2 bg-[#fcfbf8]">
                <BankamiMetaLine label="Wadah Simpan" value={activeSpec.storage} />
                <BankamiMetaLine label="Syarat Pilah" value={activeSpec.condition} />
                <BankamiMetaLine label="Jadwal Angkut" value={activeSpec.schedule} />
                <BankamiMetaLine label="Pos Tertinggi" value={activeSpec.topPos} />
              </div>
            </div>
          </div>

          {/* Grounded Footer */}
          <div className="px-5 sm:px-6 py-3 bg-[#faf8f2] border-t border-[#ede7d8] flex items-center justify-between text-xs text-[#555850]">
            <span>Klik kartu material di atas untuk mengganti fokus</span>
            <button
              type="button"
              onClick={() => setActiveTab('reports')}
              className="font-bold text-[#26541a] hover:underline inline-flex items-center gap-1"
            >
              <span>Cetak Rekap</span>
              <ChevronRight size={13} />
            </button>
          </div>
        </section>
      </div>

      {/* 4. BARIS UTAMA: TABEL BUKU KAS RIWAYAT PERTUMBUHAN BULANAN (LEBAR PENUH 100%) */}
      <section className="space-y-3">
        <BankamiTable
          cardTitle="Buku Induk Perkembangan Tonase Bulanan Wilayah RW 04"
          cardSubtitle="Catatan historis pertumbuhan partisipasi warga, frekuensi sesi penimbangan, dan akumulasi tonase sampah terpilah"
          cardAction={
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#22531c] bg-[#eff8eb] px-3 py-1.5 rounded-xl border border-[#c8e6bf]">
              <CheckCircle2 size={14} className="text-[#16a34a]" />
              <span>Akumulasi 5 Bulan: {totalWeight.toFixed(1)} kg</span>
            </span>
          }
          searchPlaceholder="Cari periode bulan atau tonase..."
          columns={[
            {
              key: 'month',
              label: 'Periode Laporan',
              render: (m, idx) => (
                <div className="space-y-1">
                  <strong className="text-[#26541a] block text-xs sm:text-sm font-bold">
                    Periode {m.month}
                  </strong>
                  <BankamiMetaLine label="Kode Buku" value={`BKM-RW04-2026-0${idx + 7}`} />
                  <BankamiMetaLine label="Cakupan" value="4 Unit Pos (RT 01 – RT 05)" />
                </div>
              ),
            },
            {
              key: 'status',
              label: 'Status & Laju',
              render: (m) => (
                <div className="space-y-1.5">
                  <BankamiBadge
                    variant={m.status === 'Periode Aktif' ? 'solid-green' : 'neutral'}
                  >
                    {m.status}
                  </BankamiBadge>
                  <div className="text-[11px] font-semibold text-[#185e33]">
                    {m.growthPct > 0
                      ? `↑ Naik +${m.growthPct}% (+${m.diffKg} kg)`
                      : 'Bulan Pertama Pilot'}
                  </div>
                </div>
              ),
            },
            {
              key: 'weightKg',
              label: 'Tonase Terkelola',
              align: 'right',
              render: (m) => (
                <div className="space-y-0.5 text-right">
                  <strong className="text-sm font-bold text-[#26541a] block">
                    {m.weightKg.toFixed(1)} kg
                  </strong>
                  <span className="text-[11px] text-[#555850] font-semibold block">
                    {m.activeMembers} Warga Aktif
                  </span>
                  <span className="text-[10.5px] text-[#185e33] font-bold">
                    {m.deposits} Sesi Setoran
                  </span>
                </div>
              ),
            },
            {
              key: 'avgPerMember',
              label: 'Rasio & Dominasi Material',
              tinted: true,
              render: (m) => (
                <div className="space-y-1">
                  <BankamiMetaLine label="Rata-rata Warga" value={`${m.avgPerMember} kg / warga`} />
                  <BankamiMetaLine label="Rata-rata Sesi" value={`${m.avgPerSession} kg / setoran`} />
                  <BankamiMetaLine
                    label="Dominan (PET)"
                    value={`~${((m.weightKg * 42) / 100).toFixed(1)} kg (42%)`}
                  />
                </div>
              ),
            },
            {
              key: 'actions',
              label: 'Berkas / Aksi',
              sortable: false,
              align: 'center',
              render: () => (
                <div className="flex items-center justify-center gap-2">
                  <BankamiActionBtn
                    icon={FileSpreadsheet}
                    label="Rekap"
                    onClick={() => setActiveTab('reports')}
                    title="Lihat Pratinjau Rekapitulasi"
                  />
                  <BankamiActionBtn
                    icon={Printer}
                    label="Kwitansi"
                    onClick={() => setActiveTab('reports')}
                    title="Cetak Berkas Musyawarah"
                  />
                </div>
              ),
            },
          ]}
          data={enrichedTrends}
          keyField="month"
          footerRow={[
            { content: 'TOTAL AKUMULASI 5 BULAN (JULI – NOVEMBER 2026)', colSpan: 2 },
            {
              content: (
                <strong className="text-sm font-bold text-[#26541a]">
                  {totalWeight.toFixed(1)} kg (142 Warga Aktif)
                </strong>
              ),
              align: 'right',
            },
            {
              content: 'Rata-rata Pertumbuhan: +23,2% / bulan',
              align: 'center',
              colSpan: 2,
            },
          ]}
        />
      </section>
    </div>
  );
};

export default CoordinatorAnalyticsPage;
