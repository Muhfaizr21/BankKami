import React, { useState } from 'react';
import {
  FileText,
  Download,
  ShieldCheck,
  FileSpreadsheet,
  Printer,
  Building2,
  Scale,
  Users,
  CheckCircle2,
  Calendar,
  Layers,
  ChevronRight,
} from 'lucide-react';
import {
  BankamiTable,
  BankamiBadge,
  BankamiActionBtn,
  BankamiMetaLine,
} from '../../../components/common/BankamiTable';

/**
 * CoordinatorReportsPage - Halaman 4: Unduh Rekap Agregat Bulanan (/coordinator/reports)
 * Struktur UI/UX Executive Ledger Header, 4 KPI Cards, Switcher Tabel Buku Kas Hijau, & Dokumen Resmi.
 * 100% Sesuai FITUR.md Bab 4.2.4 (FR-62) & Batasan Privasi Zero PII (FR-63 / NFR-05).
 */
export const CoordinatorReportsPage = ({
  wasteBanks,
  materialComposition,
  reportMonth,
  setReportMonth,
  reportYear,
  setReportYear,
  handleDownloadAggregate,
  setActiveTab,
}) => {
  const [activeReportSection, setActiveReportSection] = useState('all'); // 'all' | 'pos' | 'material'

  const totalMembers = wasteBanks.reduce((acc, w) => acc + w.activeMembers, 0);
  const totalWeight = wasteBanks.reduce((acc, w) => acc + w.totalWeightKg, 0);
  const totalTx = materialComposition.reduce((acc, m) => acc + m.transactions, 0);
  const activeBanksCount = wasteBanks.filter((w) => w.status === 'Aktif').length;

  const docNumber = `BKM/RW04/${reportYear}/${
    reportMonth === 'November'
      ? '11'
      : reportMonth === 'Oktober'
      ? '10'
      : reportMonth === 'September'
      ? '09'
      : '08'
  }/AGR-01`;

  return (
    <div className="space-y-6">
      {/* 1. HEADER REKAPITULASI RESMI (2-LAYER STRUCTURED LEDGER HEADER) */}
      <section className="bg-white border border-[#ded8c8] rounded-2xl overflow-hidden shadow-sm">
        {/* Layer Atas: Ikon + Judul 1 Baris + Pemilih Periode & Tombol Ekspor */}
        <div className="p-5 sm:px-6 sm:py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3.5 min-w-0">
            <div className="w-11 h-11 rounded-xl bg-[#26541a] text-white flex items-center justify-center shrink-0 shadow-xs">
              <FileText size={20} />
            </div>
            <div className="min-w-0 space-y-1">
              <div className="flex flex-wrap items-center gap-2.5">
                <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#2c2e2a] leading-tight">
                  Rekapitulasi Agregat Bulanan Wilayah
                </h2>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-[11px] font-bold bg-[#eff8eb] text-[#22531c] border border-[#c8e6bf]">
                  {docNumber}
                </span>
              </div>
              <p className="text-xs sm:text-[13px] text-[#5d6058] leading-snug">
                Pratinjau dan pusat pengunduhan berkas resmi musyawarah warga RW 04 dalam format agregat murni tanpa identitas pribadi.
              </p>
            </div>
          </div>

          {/* Kontrol Periode & Tombol Ekspor Cepat Sejajar Horizontal */}
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <div className="inline-flex items-center gap-1.5 bg-[#faf8f2] border border-[#d8d2c3] rounded-xl px-3 py-1.5">
              <Calendar size={14} className="text-[#26541a]" />
              <select
                value={reportMonth}
                onChange={(e) => setReportMonth(e.target.value)}
                aria-label="Pilih Bulan Laporan"
                className="bg-transparent text-xs font-bold text-[#2c2e2a] outline-none cursor-pointer pr-1"
              >
                <option value="November">November</option>
                <option value="Oktober">Oktober</option>
                <option value="September">September</option>
                <option value="Agustus">Agustus</option>
              </select>
              <span className="text-[#d4cebe]">|</span>
              <select
                value={reportYear}
                onChange={(e) => setReportYear(e.target.value)}
                aria-label="Pilih Tahun Laporan"
                className="bg-transparent text-xs font-bold text-[#2c2e2a] outline-none cursor-pointer"
              >
                <option value="2026">2026</option>
              </select>
            </div>

            <button
              type="button"
              onClick={() => handleDownloadAggregate('CSV')}
              className="inline-flex items-center gap-2 bg-[#26541a] hover:bg-[#1a3c11] text-white text-xs font-bold px-4 py-2.5 rounded-xl transition-all shadow-xs"
            >
              <Download size={15} />
              <span>Unduh CSV</span>
            </button>

            <button
              type="button"
              onClick={() => handleDownloadAggregate('PDF')}
              className="inline-flex items-center gap-2 bg-[#faf8f2] hover:bg-[#f0ebd9] text-[#2c2e2a] border border-[#d8d2c3] text-xs font-bold px-4 py-2.5 rounded-xl transition-all"
            >
              <Printer size={15} className="text-[#26541a]" />
              <span>Cetak PDF</span>
            </button>
          </div>
        </div>

        {/* Layer Bawah: Filter Bagian Pratinjau & Status Kepatuhan Zero PII */}
        <div className="px-5 sm:px-6 py-2.5 bg-[#faf8f2] border-t border-[#ede7d8] flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[#80827f] font-medium mr-1">Tampilan Lampiran:</span>
            {[
              { id: 'all', label: 'Semua Lampiran (A & B)', count: 2 },
              { id: 'pos', label: 'Lampiran A: Per Unit Pos', count: wasteBanks.length },
              {
                id: 'material',
                label: 'Lampiran B: Per Kategori Material',
                count: materialComposition.length,
              },
            ].map((tab) => {
              const isSelected = activeReportSection === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveReportSection(tab.id)}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11.5px] font-bold transition-all border ${
                    isSelected
                      ? 'bg-white text-[#2c2e2a] border-[#26541a] shadow-2xs'
                      : 'bg-transparent text-[#686b63] border-transparent hover:bg-[#ede7d8]/60 hover:text-[#2c2e2a]'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`px-1.5 py-0.2 rounded text-[10px] ${
                      isSelected ? 'bg-[#eff8eb] text-[#26541a]' : 'bg-[#e8e2d2] text-[#555850]'
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="inline-flex items-center gap-1.5 font-semibold text-[#185e33]">
            <ShieldCheck size={14} className="text-[#16a34a] shrink-0" />
            <span>Dokumen Sah Musyawarah RW 04 • Bebas NIK & Saldo Individu (FR-63)</span>
          </div>
        </div>
      </section>

      {/* 2. 4 KARTU RINGKASAN DOKUMEN REKAPITULASI (EXECUTIVE LEDGER KPI CARDS) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {/* Card 1: Total Tonase Dilaporkan */}
        <div className="bg-white border border-[#ded8c8] rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between">
          <div className="p-5 pb-4 space-y-3">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#26541a] text-white flex items-center justify-center shrink-0">
                  <Scale size={17} />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#2c2e2a]">Tonase Dilaporkan</div>
                  <div className="text-[11px] text-[#7a7d75]">
                    Periode {reportMonth} {reportYear}
                  </div>
                </div>
              </div>
              <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10.5px] font-bold bg-[#eff8eb] text-[#22531c] border border-[#c8e6bf]">
                100% Terverifikasi
              </span>
            </div>
            <div className="flex items-baseline gap-1.5 pt-0.5">
              <span className="text-3xl font-black tracking-tight text-[#26541a] tabular-nums leading-none">
                {totalWeight.toLocaleString('id-ID', { minimumFractionDigits: 1 })}
              </span>
              <span className="text-xs font-bold text-[#185e33]">kg Agregat</span>
            </div>
          </div>
          <div className="px-5 py-2.5 bg-[#faf8f2] border-t border-[#ede7d8] flex items-center justify-between text-[11px] text-[#555850]">
            <span>Akumulasi 4 Pos RW 04</span>
            <strong className="text-[#2c2e2a]">{totalTx} Sesi Timbang</strong>
          </div>
        </div>

        {/* Card 2: Partisipasi Warga Kolektif */}
        <div className="bg-white border border-[#ded8c8] rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between">
          <div className="p-5 pb-4 space-y-3">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#eff8eb] border border-[#cde8c3] text-[#26541a] flex items-center justify-center shrink-0">
                  <Users size={17} />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#2c2e2a]">Partisipasi Kolektif</div>
                  <div className="text-[11px] text-[#7a7d75]">Tanpa Daftar Nama/NIK</div>
                </div>
              </div>
              <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10.5px] font-bold bg-[#f4efe2] text-[#2c2e2a] border border-[#e0dbce]">
                RT 01 – RT 05
              </span>
            </div>
            <div className="flex items-baseline gap-1.5 pt-0.5">
              <span className="text-3xl font-black tracking-tight text-[#2c2e2a] tabular-nums leading-none">
                {totalMembers}
              </span>
              <span className="text-xs font-bold text-[#686b63]">Warga Penyetor</span>
            </div>
          </div>
          <div className="px-5 py-2.5 bg-[#faf8f2] border-t border-[#ede7d8] flex items-center justify-between text-[11px] text-[#555850]">
            <span>Rata-rata kontribusi</span>
            <strong className="text-[#26541a]">
              {(totalWeight / totalMembers).toFixed(1).replace('.', ',')} kg / warga
            </strong>
          </div>
        </div>

        {/* Card 3: Cakupan Unit Pos */}
        <div className="bg-white border border-[#ded8c8] rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between">
          <div className="p-5 pb-4 space-y-3">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#eff8eb] border border-[#cde8c3] text-[#26541a] flex items-center justify-center shrink-0">
                  <Building2 size={17} />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#2c2e2a]">Unit Pos Tercatat</div>
                  <div className="text-[11px] text-[#7a7d75]">Wilayah RW 04 Rawasari</div>
                </div>
              </div>
              <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10.5px] font-bold bg-[#eaf6ee] text-[#166534] border border-[#c4e8d0]">
                {activeBanksCount}/{wasteBanks.length} Aktif
              </span>
            </div>
            <div className="flex items-baseline gap-1.5 pt-0.5">
              <span className="text-3xl font-black tracking-tight text-[#2c2e2a] tabular-nums leading-none">
                {wasteBanks.length}
              </span>
              <span className="text-xs font-bold text-[#686b63]">Pos Bank Sampah</span>
            </div>
          </div>
          <div className="px-5 py-2.5 bg-[#faf8f2] border-t border-[#ede7d8] flex items-center justify-between text-[11px] text-[#555850]">
            <span>4 Kategori Material</span>
            <strong className="text-[#2c2e2a]">Laporan Siap Cetak</strong>
          </div>
        </div>

        {/* Card 4: Status Kepatuhan Privasi */}
        <div className="bg-white border border-[#ded8c8] rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between">
          <div className="p-5 pb-4 space-y-3">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#eff8eb] border border-[#cde8c3] text-[#16a34a] flex items-center justify-center shrink-0">
                  <ShieldCheck size={17} />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#2c2e2a]">Otorisasi Privasi</div>
                  <div className="text-[11px] text-[#7a7d75]">Standar FR-63 & NFR-05</div>
                </div>
              </div>
              <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10.5px] font-bold bg-[#eff8eb] text-[#22531c] border border-[#c8e6bf]">
                Hanya-Baca
              </span>
            </div>
            <div className="flex items-baseline gap-1.5 pt-0.5">
              <span className="text-2xl font-black tracking-tight text-[#185e33] leading-none">
                Zero PII
              </span>
              <span className="text-xs font-bold text-[#686b63]">100% Anonim</span>
            </div>
          </div>
          <div className="px-5 py-2.5 bg-[#faf8f2] border-t border-[#ede7d8] flex items-center justify-between text-[11px] text-[#555850]">
            <span>Saldo & Foto Rumah Warga</span>
            <strong className="text-[#185e33]">Dienkripsi / Dikecualikan</strong>
          </div>
        </div>
      </div>

      {/* 3. LAMPIRAN A: TABEL BUKU KAS REKAPITULASI PER UNIT POS (LEBAR PENUH 100%) */}
      {(activeReportSection === 'all' || activeReportSection === 'pos') && (
        <section className="space-y-3">
          <BankamiTable
            cardTitle={`Lampiran A — Rekapitulasi Agregat per Unit Pos (${reportMonth} ${reportYear})`}
            cardSubtitle="Format tabel pertama yang dicetak ke dalam dokumen laporan resmi musyawarah RW 04"
            cardAction={
              <button
                type="button"
                onClick={() => handleDownloadAggregate('CSV')}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#26541a] hover:underline"
              >
                <Download size={13} />
                <span>Ekspor Lampiran A (CSV)</span>
              </button>
            }
            searchPlaceholder="Cari unit pos atau cakupan RT..."
            columns={[
              {
                key: 'name',
                label: 'Unit Pos / Wilayah',
                render: (wb) => (
                  <div className="space-y-1">
                    <strong className="text-[#26541a] block text-xs sm:text-sm font-bold">
                      {wb.name}
                    </strong>
                    <BankamiMetaLine label="Kode Pos" value={wb.id} />
                    <BankamiMetaLine label="Cakupan RT" value={wb.coverage} />
                  </div>
                ),
              },
              {
                key: 'status',
                label: 'Status Operasional',
                render: (wb) => (
                  <div className="space-y-1.5">
                    <BankamiBadge variant={wb.status === 'Aktif' ? 'solid-green' : 'danger'}>
                      {wb.status === 'Aktif' ? 'Aktif Beroperasi' : 'Nonaktif'}
                    </BankamiBadge>
                    <div className="text-[11px] text-[#555850]">
                      {wb.status === 'Aktif' ? 'Terverifikasi Pengurus' : 'Evaluasi Jadwal'}
                    </div>
                  </div>
                ),
              },
              {
                key: 'totalWeightKg',
                label: 'Tonase & Partisipasi',
                align: 'right',
                render: (wb) => {
                  const pct = ((wb.totalWeightKg / totalWeight) * 100).toFixed(1);
                  return (
                    <div className="space-y-0.5 text-right">
                      <strong className="text-sm font-bold text-[#26541a] block">
                        {wb.totalWeightKg.toFixed(1)} kg
                      </strong>
                      <span className="text-[11px] text-[#555850] font-semibold block">
                        {wb.activeMembers} Warga Aktif
                      </span>
                      <span className="text-[10.5px] text-[#185e33] font-bold">
                        {pct}% dari Total RW
                      </span>
                    </div>
                  );
                },
              },
              {
                key: 'schedule',
                label: 'Jadwal & Keterangan Berkas',
                tinted: true,
                render: (wb) => (
                  <div className="space-y-1">
                    <BankamiMetaLine label="Jadwal Sesi" value={wb.schedule} />
                    <BankamiMetaLine
                      label="Rata-rata"
                      value={`${(wb.totalWeightKg / wb.activeMembers).toFixed(1)} kg / warga`}
                    />
                    <BankamiMetaLine label="Privasi" value="Agregat Kolektif (Zero PII)" />
                  </div>
                ),
              },
              {
                key: 'actions',
                label: 'Unduh / Cetak',
                sortable: false,
                align: 'center',
                render: () => (
                  <div className="flex items-center justify-center gap-2">
                    <BankamiActionBtn
                      icon={FileSpreadsheet}
                      label="CSV"
                      onClick={() => handleDownloadAggregate('CSV')}
                      title="Unduh Rekap CSV"
                    />
                    <BankamiActionBtn
                      icon={Printer}
                      label="PDF"
                      onClick={() => handleDownloadAggregate('PDF')}
                      title="Cetak Lampiran PDF"
                    />
                  </div>
                ),
              },
            ]}
            data={wasteBanks}
            keyField="id"
            footerRow={[
              { content: `TOTAL LAMPIRAN A (${wasteBanks.length} POS BANK SAMPAH)`, colSpan: 2 },
              {
                content: (
                  <strong className="text-sm font-bold text-[#26541a]">
                    {totalWeight.toFixed(1)} kg ({totalMembers} Warga)
                  </strong>
                ),
                align: 'right',
              },
              {
                content: `No. Dokumen: ${docNumber}`,
                align: 'center',
                colSpan: 2,
              },
            ]}
          />
        </section>
      )}

      {/* 4. LAMPIRAN B: TABEL BUKU KAS REKAPITULASI PER KATEGORI MATERIAL (LEBAR PENUH 100%) */}
      {(activeReportSection === 'all' || activeReportSection === 'material') && (
        <section className="space-y-3">
          <BankamiTable
            cardTitle={`Lampiran B — Rekapitulasi Agregat per Kategori Material (${reportMonth} ${reportYear})`}
            cardSubtitle="Rincian komposisi berat sampah terpilah dan volume transaksi sesi penimbangan tanpa nilai saldo rupiah individu"
            cardAction={
              <button
                type="button"
                onClick={() => handleDownloadAggregate('PDF')}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#26541a] hover:underline"
              >
                <Printer size={13} />
                <span>Cetak Lampiran B (PDF)</span>
              </button>
            }
            searchPlaceholder="Cari kategori material sampah..."
            columns={[
              {
                key: 'category',
                label: 'Kategori Material Sampah',
                render: (mc, idx) => (
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span
                        className="w-2.5 h-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: mc.color }}
                      />
                      <strong className="text-[#26541a] block text-xs sm:text-sm font-bold">
                        {mc.category}
                      </strong>
                    </div>
                    <BankamiMetaLine label="Kode Material" value={`MAT-RW04-0${idx + 1}`} />
                    <BankamiMetaLine label="Klasifikasi" value="Terpilah & Terverifikasi Timbangan" />
                  </div>
                ),
              },
              {
                key: 'pct',
                label: 'Proporsi Wilayah',
                render: (mc) => (
                  <div className="space-y-1.5">
                    <BankamiBadge variant={mc.pct >= 30 ? 'solid-green' : 'neutral'}>
                      {mc.pct}% dari Total RW
                    </BankamiBadge>
                    <div className="w-28 h-1.5 bg-[#e9e3d3] rounded-full overflow-hidden">
                      <div
                        style={{ width: `${mc.pct}%`, backgroundColor: mc.color }}
                        className="h-full rounded-full"
                      />
                    </div>
                  </div>
                ),
              },
              {
                key: 'weightKg',
                label: 'Berat & Transaksi',
                align: 'right',
                render: (mc) => (
                  <div className="space-y-0.5 text-right">
                    <strong className="text-sm font-bold text-[#26541a] block">
                      {mc.weightKg.toFixed(1)} kg
                    </strong>
                    <span className="text-[11px] text-[#555850] font-semibold block">
                      {mc.transactions} Sesi Setoran
                    </span>
                    <span className="text-[10.5px] text-[#185e33] font-bold">
                      {(mc.weightKg / mc.transactions).toFixed(1)} kg / sesi
                    </span>
                  </div>
                ),
              },
              {
                key: 'transactions',
                label: 'Keterangan Logistik',
                tinted: true,
                render: (mc) => (
                  <div className="space-y-1">
                    <BankamiMetaLine label="Sumber Data" value="4 Pos Bank Sampah RW 04" />
                    <BankamiMetaLine
                      label="Status"
                      value={mc.pct >= 30 ? 'Prioritas Angkut Mingguan' : 'Angkut Berkala Bulanan'}
                    />
                    <BankamiMetaLine label="Standar" value="Zero PII (Tanpa Nilai Saldo)" />
                  </div>
                ),
              },
              {
                key: 'actions',
                label: 'Unduh / Cetak',
                sortable: false,
                align: 'center',
                render: () => (
                  <div className="flex items-center justify-center gap-2">
                    <BankamiActionBtn
                      icon={FileSpreadsheet}
                      label="CSV"
                      onClick={() => handleDownloadAggregate('CSV')}
                      title="Unduh CSV"
                    />
                    <BankamiActionBtn
                      icon={Printer}
                      label="PDF"
                      onClick={() => handleDownloadAggregate('PDF')}
                      title="Cetak PDF"
                    />
                  </div>
                ),
              },
            ]}
            data={materialComposition}
            keyField="category"
            footerRow={[
              { content: 'TOTAL KOMPOSISI MATERIAL TERKELOLA', colSpan: 2 },
              {
                content: (
                  <strong className="text-sm font-bold text-[#26541a]">
                    {totalWeight.toFixed(1)} kg ({totalTx} Transaksi Sesi)
                  </strong>
                ),
                align: 'right',
              },
              {
                content: '100% Proporsi Wilayah RW 04',
                align: 'center',
                colSpan: 2,
              },
            ]}
          />
        </section>
      )}

      {/* 5. BARIS BAWAH: LEMBAR PENGESAHAN EKSPOR & VERIFIKASI STANDAR ZERO PII */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* KIRI (7 KOLOM): METADATA BERKAS & EKSPOR RESMI */}
        <section className="lg:col-span-7 bg-white border border-[#ded8c8] rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between">
          <div className="p-5 sm:px-6 py-4 bg-[#faf8f2] border-b border-[#ede7d8] flex items-center justify-between gap-2">
            <div>
              <h3 className="text-sm sm:text-base font-extrabold text-[#2c2e2a] flex items-center gap-2">
                <FileSpreadsheet size={17} className="text-[#26541a]" />
                <span>Rincian Pengesahan Berkas Ekspor Musyawarah</span>
              </h3>
              <p className="text-xs text-[#686b63] mt-0.5">
                Parameter dokumen resmi yang disematkan pada tajuk berkas CSV maupun PDF
              </p>
            </div>
            <BankamiBadge variant="solid-green">Siap Unduh</BankamiBadge>
          </div>

          <div className="p-5 sm:p-6 space-y-5 flex-1 flex flex-col justify-between">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs">
              <div className="p-3.5 rounded-xl bg-[#fcfbf8] border border-[#e5dfcf] space-y-1.5">
                <BankamiMetaLine label="No. Berkas" value={docNumber} />
                <BankamiMetaLine label="Wilayah" value="RW 04 Kelurahan Rawasari" />
                <BankamiMetaLine label="Cakupan RT" value="RT 01, RT 02, RT 03, RT 04, RT 05" />
              </div>
              <div className="p-3.5 rounded-xl bg-[#fcfbf8] border border-[#e5dfcf] space-y-1.5">
                <BankamiMetaLine label="Periode" value={`${reportMonth} ${reportYear}`} />
                <BankamiMetaLine label="Pejabat Unduh" value="Pak Hadi (Koordinator RW 04)" />
                <BankamiMetaLine label="Sifat Akses" value="Agregat Kolektif (Read-Only)" />
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <button
                type="button"
                onClick={() => handleDownloadAggregate('CSV')}
                className="flex-1 inline-flex items-center justify-center gap-2 bg-[#26541a] hover:bg-[#1a3c11] text-white text-xs font-bold py-3 px-4 rounded-xl transition-all shadow-xs"
              >
                <Download size={15} />
                <span>Unduh Berkas Lengkap (.CSV)</span>
              </button>
              <button
                type="button"
                onClick={() => handleDownloadAggregate('PDF')}
                className="flex-1 inline-flex items-center justify-center gap-2 bg-[#faf8f2] hover:bg-[#f0ebd9] border border-[#d8d2c3] text-[#2c2e2a] text-xs font-bold py-3 px-4 rounded-xl transition-all"
              >
                <Printer size={15} className="text-[#26541a]" />
                <span>Cetak Dokumen Musyawarah (.PDF)</span>
              </button>
            </div>
          </div>

          <div className="px-5 sm:px-6 py-2.5 bg-[#faf8f2] border-t border-[#ede7d8] flex items-center justify-between text-[11px] text-[#555850]">
            <span>Format nama berkas: Rekap_Agregat_Wilayah_RW04_{reportMonth}_{reportYear}</span>
            <span className="font-bold text-[#26541a]">Standar FR-62</span>
          </div>
        </section>

        {/* KANAN (5 KOLOM): AUDIT PRIVASI ZERO PII (FR-63 & NFR-05) */}
        <section className="lg:col-span-5 bg-white border border-[#ded8c8] rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between">
          <div className="p-5 sm:px-6 py-4 bg-[#faf8f2] border-b border-[#ede7d8] flex items-center justify-between">
            <h3 className="text-sm sm:text-base font-extrabold text-[#2c2e2a] flex items-center gap-2">
              <ShieldCheck size={17} className="text-[#16a34a]" />
              <span>Checklist Kepatuhan Privasi (FR-63)</span>
            </h3>
            <span className="text-[11px] font-bold text-[#166534] bg-[#eaf6ee] px-2.5 py-0.5 rounded-md border border-[#c4e8d0]">
              3/3 Lolos Audit
            </span>
          </div>

          <div className="p-5 sm:p-6 space-y-3 flex-1">
            {[
              {
                title: 'Bebas Identitas Personal (Nama & NIK)',
                desc: 'Kolom nama lengkap warga, NIK, nomor telepon, dan alamat rumah telah dihapus dari skema ekspor koordinator.',
              },
              {
                title: 'Bebas Rincian Saldo & Mutasi Individu',
                desc: 'Nilai tabungan rupiah perorangan disimpan di ledger pos masing-masing dan tidak disertakan dalam laporan RW.',
              },
              {
                title: 'Bebas Foto Sampah & Dokumentasi Rumah',
                desc: 'Tautan berkas foto setoran warga dari kamera ponsel tidak dapat diakses melalui dokumen rekapitulasi ini.',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="p-3 rounded-xl bg-[#fcfbf8] border border-[#e5dfcf] flex items-start gap-2.5"
              >
                <CheckCircle2 size={15} className="text-[#16a34a] shrink-0 mt-0.5" />
                <div className="text-xs space-y-0.5">
                  <div className="font-bold text-[#2c2e2a]">{item.title}</div>
                  <div className="text-[11px] text-[#5d6058] leading-relaxed">{item.desc}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="px-5 sm:px-6 py-2.5 bg-[#faf8f2] border-t border-[#ede7d8] flex items-center justify-between text-[11px] text-[#555850]">
            <span>Otorisasi Sistem: Middleware Role Koordinator</span>
            {setActiveTab && (
              <button
                type="button"
                onClick={() => setActiveTab('dashboard')}
                className="font-bold text-[#26541a] hover:underline inline-flex items-center gap-1"
              >
                <span>Kembali ke Ringkasan</span>
                <ChevronRight size={12} />
              </button>
            )}
          </div>
        </section>
      </div>
    </div>
  );
};

export default CoordinatorReportsPage;
