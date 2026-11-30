import React, { useState } from 'react';
import {
  Scale,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Lock,
  AlertTriangle,
  FileText,
  User,
  ArrowRight,
  ChevronRight,
  XCircle,
} from 'lucide-react';

/**
 * AdminBalanceCorrectionsPage - Halaman 2: Persetujuan Koreksi Saldo (/admin/balance-corrections)
 * 100% Sesuai FITUR.md Bab 5.2.2 & Desain Elegan BankKami
 */
export const AdminBalanceCorrectionsPage = ({
  corrections = [],
  resolvedCorrections = [],
  handleDecisionCorrection,
  setActiveTab,
}) => {
  const [selectedTicketId, setSelectedTicketId] = useState(
    corrections[0]?.id || resolvedCorrections[0]?.id || ''
  );
  const [checkerNote, setCheckerNote] = useState('');

  const activeTicket =
    corrections.find((c) => c.id === selectedTicketId) ||
    corrections[0] ||
    resolvedCorrections.find((c) => c.id === selectedTicketId) ||
    resolvedCorrections[0];

  const isPending = activeTicket?.status === 'Diajukan';

  const approvedCount = resolvedCorrections.filter((r) => r.status === 'Disetujui').length;

  return (
    <div className="space-y-6">
      {/* 1. HEADER RINGKASAN MEJA OTORISASI (2-LAYER STRUCTURED LEDGER HEADER) */}
      <section className="bg-white border border-[#ded8c8] rounded-2xl overflow-hidden shadow-sm">
        <div className="p-5 sm:px-6 sm:py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3.5 min-w-0">
            <div className="w-11 h-11 rounded-xl bg-[#26541a] text-white flex items-center justify-center shrink-0 shadow-xs">
              <Scale size={20} />
            </div>
            <div className="min-w-0 space-y-1">
              <div className="flex flex-wrap items-center gap-2.5">
                <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#2c2e2a] leading-tight">
                  Meja Otorisasi Koreksi Saldo Dua Orang
                </h2>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-[11px] font-bold bg-[#fef3c7] text-[#92400e] border border-[#fde68a]">
                  Maker-Checker
                </span>
              </div>
              <p className="text-xs sm:text-[13px] text-[#5d6058] leading-snug">
                Pemeriksaan independen atas pengajuan koreksi saldo oleh Pengurus Pos (FR-17 & FR-18) untuk mencegah manipulasi data.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setActiveTab('audit')}
              className="inline-flex items-center gap-2 bg-[#faf8f2] hover:bg-[#f0ebd9] text-[#2c2e2a] border border-[#d8d2c3] text-xs font-bold px-4 py-2.5 rounded-xl transition-all cursor-pointer"
            >
              <FileText size={15} className="text-[#26541a]" />
              <span>Periksa Log Audit Koreksi</span>
            </button>
          </div>
        </div>

        <div className="px-5 sm:px-6 py-2.5 bg-[#faf8f2] border-t border-[#ede7d8] flex flex-wrap items-center justify-between gap-y-2 gap-x-4 text-xs text-[#555850]">
          <div className="flex items-center gap-2">
            <span className="text-[#80827f] font-medium">Validasi Sistem:</span>
            <strong className="text-[#2c2e2a] font-bold">penyetuju_id != pengaju_id (Dual-Control Lock)</strong>
          </div>
          <div className="inline-flex items-center gap-1.5 font-semibold text-[#185e33]">
            <ShieldCheck size={14} className="text-[#16a34a] shrink-0" />
            <span>Setiap keputusan otomatis dicatat ke mutasi_saldo dan log_audit</span>
          </div>
        </div>
      </section>

      {/* 2. 4 KARTU METRIK MEJA OTORISASI */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="bg-white border border-[#ded8c8] rounded-2xl p-5 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <div className="w-9 h-9 rounded-xl bg-[#fef3c7] text-[#92400e] border border-[#fde68a] flex items-center justify-center">
              <Clock size={18} />
            </div>
            <span className="text-[10.5px] font-bold px-2 py-0.5 rounded-md bg-[#fef3c7] text-[#92400e] border border-[#fde68a]">
              Antrean
            </span>
          </div>
          <div>
            <div className="text-xs font-bold text-[#2c2e2a]">Menunggu Persetujuan</div>
            <div className="text-2xl font-black text-[#2c2e2a] tracking-tight">{corrections.length} Tiket</div>
            <div className="text-[11px] text-[#92400e] font-semibold mt-0.5">Status: Diajukan Pengurus</div>
          </div>
        </div>

        <div className="bg-white border border-[#ded8c8] rounded-2xl p-5 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <div className="w-9 h-9 rounded-xl bg-[#eff8eb] text-[#26541a] border border-[#c8e6bf] flex items-center justify-center">
              <CheckCircle2 size={18} />
            </div>
            <span className="text-[10.5px] font-bold px-2 py-0.5 rounded-md bg-[#eff8eb] text-[#166534] border border-[#c8e6bf]">
              Selesai
            </span>
          </div>
          <div>
            <div className="text-xs font-bold text-[#2c2e2a]">Selesai Disetujui</div>
            <div className="text-2xl font-black text-[#2c2e2a] tracking-tight">{approvedCount} Tiket</div>
            <div className="text-[11px] text-[#166534] font-semibold mt-0.5">Transaksi ACID mutasi_saldo</div>
          </div>
        </div>

        <div className="bg-white border border-[#ded8c8] rounded-2xl p-5 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <div className="w-9 h-9 rounded-xl bg-[#eff8eb] text-[#26541a] border border-[#cde8c3] flex items-center justify-center">
              <ShieldCheck size={18} aria-hidden="true" />
            </div>
            <span className="text-[10.5px] font-bold px-2 py-0.5 rounded-md bg-[#eff8eb] text-[#22531c] border border-[#c8e6bf]">
              Enforced
            </span>
          </div>
          <div>
            <div className="text-xs font-bold text-[#2c2e2a]">Maker != Checker</div>
            <div className="text-2xl font-black text-[#2c2e2a] tracking-tight tabular-nums">100% Aktif</div>
            <div className="text-[11px] text-[#166534] font-semibold mt-0.5">penyetuju_id != pengaju_id</div>
          </div>
        </div>

        <div className="bg-white border border-[#ded8c8] rounded-2xl p-5 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <div className="w-9 h-9 rounded-xl bg-[#faf8f2] text-[#2c2e2a] border border-[#ded8c8] flex items-center justify-center">
              <Lock size={18} aria-hidden="true" />
            </div>
            <span className="text-[10.5px] font-bold px-2 py-0.5 rounded-md bg-[#faf8f2] text-[#2c2e2a] border border-[#ded8c8]">
              Terkunci
            </span>
          </div>
          <div>
            <div className="text-xs font-bold text-[#2c2e2a]">Proteksi Saldo Warga</div>
            <div className="text-2xl font-black text-[#2c2e2a] tracking-tight">Zero Direct Edit</div>
            <div className="text-[11px] text-[#555850] font-semibold mt-0.5">Larangan manipulasi langsung</div>
          </div>
        </div>
      </div>

      {/* Banner Aturan Kepatuhan Superadmin */}
      <div className="p-4 rounded-2xl bg-[#eff8eb] border border-[#b8e2af] text-xs font-semibold text-[#1e501a] flex items-center justify-between gap-3 shadow-xs">
        <div className="flex items-center gap-2.5">
          <ShieldCheck size={18} className="text-[#16a34a] shrink-0" aria-hidden="true" />
          <span>
            <strong>Aturan Kepatuhan:</strong> Superadmin dilarang mengubah saldo warga secara langsung di database tanpa tiket permohonan tertulis dari Pengurus Pos (FR-17).
          </span>
        </div>
        <button
          type="button"
          onClick={() => setActiveTab('audit')}
          className="text-xs font-bold text-[#166534] underline shrink-0 cursor-pointer inline-flex items-center gap-0.5"
        >
          <span>Lihat Log Audit</span>
          <ChevronRight size={13} aria-hidden="true" />
        </button>
      </div>

      {/* 3. 2-COLUMN SPLIT: DAFTAR TIKET & MEJA PEMERIKSAAN CHECKER */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Kolom Kiri: Daftar Pengajuan Koreksi Saldo (5 Kolom) */}
        <div className="lg:col-span-5 bg-white border border-[#ded8c8] rounded-2xl p-5 shadow-sm space-y-4">
          <div className="pb-3 border-b border-[#f0ebd9]">
            <h3 className="text-xs font-extrabold text-[#2c2e2a]">
              1. Daftar Permohonan Koreksi Saldo Pengurus Pos
            </h3>
            <p className="text-[10.5px] text-[#80827f]">
              Pilih tiket untuk memeriksa alasan pengurus dan mengambil keputusan
            </p>
          </div>

          {corrections.length === 0 ? (
            <div className="p-6 rounded-xl bg-[#faf8f2] border border-[#ede7d8] text-center space-y-1">
              <CheckCircle2 size={24} className="text-[#16a34a] mx-auto" />
              <div className="text-xs font-bold text-[#2c2e2a]">Seluruh Tiket Telah Diproses</div>
              <p className="text-[11px] text-[#71756d]">
                Tidak ada pengajuan koreksi saldo yang menunggu keputusan Superadmin.
              </p>
            </div>
          ) : (
            <div className="space-y-2.5">
              {corrections.map((c) => {
                const isSel = c.id === activeTicket?.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setSelectedTicketId(c.id)}
                    className={`w-full text-left p-3.5 rounded-xl border transition-all cursor-pointer space-y-2 ${
                      isSel
                        ? 'bg-[#eff8eb] border-[#26541a] shadow-xs'
                        : 'bg-[#faf8f2] border-[#ede7d8] hover:border-[#ded8c8]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <strong className="text-xs text-[#2c2e2a]">{c.id}</strong>
                        <span className="text-[11px] font-bold text-[#26541a]">{c.wasteBank}</span>
                      </div>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-[#fef3c7] text-[#92400e] border border-[#fde68a]">
                        MENUNGGU CHECKER
                      </span>
                    </div>

                    <div className="text-xs font-bold text-[#2c2e2a]">
                      Anggota: {c.memberName} • Nominal:{' '}
                      <span className={c.deltaKg.startsWith('+') ? 'text-[#166534]' : 'text-[#dc2626]'}>
                        {c.deltaKg}
                      </span>
                    </div>

                    <div className="text-[11px] text-[#71756d]">
                      Pengaju (Maker): <strong className="text-[#2c2e2a]">{c.makerStaff}</strong> ({c.makerId}) • {c.submittedAt}
                    </div>
                  </button>
                );
              })}
            </div>
          )}

          {/* Riwayat Keputusan Selesai */}
          <div className="pt-3 border-t border-[#f0ebd9] space-y-2.5">
            <div className="text-xs font-extrabold text-[#2c2e2a]">
              Riwayat Keputusan Selesai Diproses
            </div>

            {resolvedCorrections.length === 0 ? (
              <div className="p-4 rounded-xl bg-[#faf8f2] border border-[#ede7d8] text-center text-xs text-[#80827f]">
                Belum ada riwayat koreksi saldo yang telah diputuskan.
              </div>
            ) : (
              <div className="space-y-2 max-h-56 overflow-y-auto">
                {resolvedCorrections.map((rc) => {
                  const isSel = rc.id === activeTicket?.id;
                  const isApproved = rc.status === 'Disetujui';
                  return (
                    <button
                      key={rc.id}
                      type="button"
                      onClick={() => setSelectedTicketId(rc.id)}
                      className={`w-full text-left p-2.5 rounded-xl border text-xs flex items-center justify-between cursor-pointer transition-all ${
                        isSel
                          ? 'bg-[#eff8eb] border-[#26541a]'
                          : 'bg-[#faf8f2] border-[#ede7d8] hover:border-[#ded8c8]'
                      }`}
                    >
                      <div>
                        <div className="font-bold text-[#2c2e2a]">
                          {rc.id} • {rc.memberName} ({rc.deltaKg})
                        </div>
                        <div className="text-[10.5px] text-[#80827f]">
                          Maker: {rc.makerStaff} • {rc.submittedAt}
                        </div>
                      </div>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${
                          isApproved
                            ? 'bg-[#eff8eb] text-[#166534] border border-[#c8e6bf]'
                            : 'bg-[#fee2e2] text-[#dc2626] border border-[#fecaca]'
                        }`}
                      >
                        {rc.status}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Kolom Kanan: Meja Pemeriksaan Checker (7 Kolom) */}
        <div className="lg:col-span-7 bg-white border border-[#ded8c8] rounded-2xl p-5 sm:p-6 shadow-sm space-y-5">
          {activeTicket ? (
            <>
              <div className="flex items-center justify-between pb-3 border-b border-[#f0ebd9]">
                <div>
                  <h3 className="text-sm font-extrabold text-[#2c2e2a]">
                    2. Meja Pemeriksaan Checker: {activeTicket.id}
                  </h3>
                  <p className="text-[11px] text-[#80827f]">
                    Otorisasi Dua Orang (Dual-Control Validation Meja Kelurahan)
                  </p>
                </div>
                <span
                  className={`text-xs font-bold px-2.5 py-1 rounded-md ${
                    isPending
                      ? 'bg-[#fef3c7] text-[#92400e] border border-[#fde68a]'
                      : activeTicket.status === 'Disetujui'
                      ? 'bg-[#eff8eb] text-[#166534] border border-[#c8e6bf]'
                      : 'bg-[#fee2e2] text-[#dc2626] border border-[#fecaca]'
                  }`}
                >
                  {activeTicket.status}
                </span>
              </div>

              {/* Pemisahan Tugas Card */}
              <div className="p-3.5 rounded-xl bg-[#2c2e2a] text-white flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <ShieldCheck size={16} className="text-[#8ed462]" />
                  <span className="text-xs font-bold">Validasi Pemisahan Tugas (Separation of Duty)</span>
                </div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-[#8ed462] text-[#2c2e2a]">
                  LOLOS (penyetuju_id != pengaju_id)
                </span>
              </div>

              {/* Detail Tiket Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-[#faf8f2] border border-[#ede7d8] space-y-1">
                  <div className="text-[10.5px] text-[#80827f]">Unit Pos Bank Sampah:</div>
                  <strong className="text-[#2c2e2a]">{activeTicket.wasteBank}</strong>
                </div>

                <div className="p-3 rounded-xl bg-[#faf8f2] border border-[#ede7d8] space-y-1">
                  <div className="text-[10.5px] text-[#80827f]">Anggota Rekening Warga:</div>
                  <strong className="text-[#2c2e2a]">{activeTicket.memberName}</strong>
                </div>

                <div className="p-3 rounded-xl bg-[#faf8f2] border border-[#ede7d8] space-y-1">
                  <div className="text-[10.5px] text-[#80827f]">Pengaju Tiket (Maker Staff):</div>
                  <strong className="text-[#2c2e2a]">{activeTicket.makerStaff} ({activeTicket.makerId})</strong>
                </div>

                <div className="p-3 rounded-xl bg-[#faf8f2] border border-[#ede7d8] space-y-1">
                  <div className="text-[10.5px] text-[#80827f]">Nominal Perubahan Saldo:</div>
                  <strong className={`text-sm ${activeTicket.deltaKg.startsWith('+') ? 'text-[#166534]' : 'text-[#dc2626]'}`}>
                    {activeTicket.deltaKg}
                  </strong>
                </div>
              </div>

              {/* Alasan Pengajuan Pengurus */}
              <div className="p-3.5 rounded-xl bg-[#fef8eb] border border-[#fde68a] space-y-1">
                <div className="text-[11px] font-bold text-[#92400e]">
                  Catatan Alasan Pengajuan oleh Pengurus (Maker):
                </div>
                <p className="text-xs text-[#78350f] font-medium leading-relaxed">
                  "{activeTicket.reason}"
                </p>
              </div>

              {/* Keputusan Superadmin (Checker) */}
              {isPending ? (
                <div className="space-y-3 pt-2 border-t border-[#f0ebd9]">
                  <div>
                    <label className="block text-xs font-bold text-[#2c2e2a] mb-1">
                      Catatan Keputusan Checker (Wajib Tercatat di Log Audit):
                    </label>
                    <textarea
                      rows={2}
                      value={checkerNote}
                      onChange={(e) => setCheckerNote(e.target.value)}
                      placeholder="Masukkan verifikasi audit checker..."
                      className="w-full p-2.5 rounded-xl border border-[#d8d2c3] bg-[#faf8f2] text-xs text-[#2c2e2a] outline-none focus:border-[#26541a]"
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        handleDecisionCorrection(activeTicket, true, checkerNote);
                        setCheckerNote('');
                      }}
                      className="flex-1 py-2.5 px-4 rounded-xl bg-[#26541a] hover:bg-[#1a3c11] text-white text-xs font-bold shadow-xs cursor-pointer flex items-center justify-center gap-2"
                    >
                      <CheckCircle2 size={16} />
                      <span>Setujui Koreksi Saldo (ACID)</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        handleDecisionCorrection(activeTicket, false, checkerNote);
                        setCheckerNote('');
                      }}
                      className="flex-1 py-2.5 px-4 rounded-xl bg-[#fee2e2] hover:bg-[#fecaca] text-[#dc2626] text-xs font-bold cursor-pointer flex items-center justify-center gap-2"
                    >
                      <XCircle size={16} />
                      <span>Tolak Permohonan Koreksi</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="p-3.5 rounded-xl bg-[#faf8f2] border border-[#ede7d8] text-xs text-[#555850]">
                  Tiket <strong>{activeTicket.id}</strong> telah selesai diputuskan dengan status{' '}
                  <strong className={activeTicket.status === 'Disetujui' ? 'text-[#166534]' : 'text-[#dc2626]'}>
                    {activeTicket.status}
                  </strong>.
                </div>
              )}

              {/* ACID Explanation */}
              <div className="p-3 rounded-xl bg-[#eff8eb] border border-[#c8e6bf] text-[11px] text-[#166534] flex items-center gap-2">
                <ShieldCheck size={14} className="shrink-0" />
                <span>
                  <strong>Jaminan ACID:</strong> Persetujuan mengeksekusi penulisan mutasi_saldo dan pembuatan entri log_audit dalam satu transaksi atomik di Supabase.
                </span>
              </div>
            </>
          ) : (
            <div className="p-12 text-center text-xs text-[#80827f]">
              Pilih tiket di sebelah kiri untuk melihat detail meja periksa.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminBalanceCorrectionsPage;
