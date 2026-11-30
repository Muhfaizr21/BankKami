import React from 'react';
import {
  Clock,
  CheckCircle2,
  AlertTriangle,
  Camera,
  Lock,
  RefreshCw,
  Layers,
  ChevronRight,
} from 'lucide-react';

/**
 * MemberDepositsQueuePage - Halaman 3: Status & Antrean Setoran Warga (/member/deposits)
 * Diselaraskan penuh dengan gaya meja kerja Pengurus (2-Layer Ledger Header,
 * 4 Kartu Filter Eksekutif, dan Split 7:5 Master-Detail Pelacak Setoran).
 */
export const MemberDepositsQueuePage = ({
  deposits = [],
  filteredDeposits = [],
  statusFilter = 'ALL',
  setStatusFilter,
  selectedDepositId,
  setSelectedDepositId,
  activeDepositDetail,
  handleRetryClassification,
  setActiveTab,
}) => {
  const countWaiting = deposits.filter(
    (d) => d.status === 'MENUNGGU_VERIFIKASI' || d.status === 'PERLU_PERHATIAN'
  ).length;
  const countDone = deposits.filter(
    (d) => d.status === 'DIKONFIRMASI' || d.status === 'DIKOREKSI'
  ).length;
  const countAttention = deposits.filter(
    (d) => d.status === 'GAGAL_KLASIFIKASI' || d.status === 'DITOLAK' || d.status === 'DUPLIKAT'
  ).length;

  const getStatusBadgeStyle = (status) => {
    if (status === 'DIKONFIRMASI') {
      return 'bg-[#eaf6ee] text-[#166534] border-[#c4e8d0]';
    }
    if (status === 'DIKOREKSI') {
      return 'bg-[#faf6eb] text-[#8a6116] border-[#e9d8a6]';
    }
    if (status === 'GAGAL_KLASIFIKASI' || status === 'DITOLAK' || status === 'DUPLIKAT') {
      return 'bg-[#fee2e2] text-[#991b1b] border-[#fecaca]';
    }
    return 'bg-[#fef3c7] text-[#92400e] border-[#fde68a]';
  };

  return (
    <div className="space-y-6">
      {/* 1. HEADER STATUS & ANTREAN SETORAN (2-LAYER STRUCTURED LEDGER HEADER) */}
      <section className="bg-white border border-[#ded8c8] rounded-2xl overflow-hidden shadow-sm">
        <div className="p-5 sm:px-6 sm:py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3.5 min-w-0">
            <div className="w-11 h-11 rounded-xl bg-[#26541a] text-white flex items-center justify-center shrink-0 shadow-xs">
              <Clock size={20} aria-hidden="true" />
            </div>
            <div className="min-w-0 space-y-1">
              <div className="flex flex-wrap items-center gap-2.5">
                <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#2c2e2a] leading-tight">
                  Status & Antrean Setoran Warga
                </h2>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-[11px] font-bold bg-[#eff8eb] text-[#22531c] border border-[#c8e6bf]">
                  {deposits.length} Pengiriman
                </span>
              </div>
              <p className="text-xs sm:text-[13px] text-[#5d6058] leading-snug">
                Pantau tahapan klasifikasi kamera AI, antrean meja timbang Pos RW, serta rincian hasil verifikasi pengurus.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setActiveTab('new-deposit')}
              className="inline-flex items-center gap-2 bg-[#26541a] hover:bg-[#1a3c11] text-white text-xs font-bold px-4 py-2.5 min-h-[40px] rounded-xl transition-all shadow-xs"
            >
              <Camera size={15} aria-hidden="true" />
              <span>+ Setoran Baru</span>
            </button>
          </div>
        </div>

        <div className="px-5 sm:px-6 py-2.5 bg-[#faf8f2] border-t border-[#ede7d8] flex flex-wrap items-center justify-between gap-y-2 gap-x-4 text-xs text-[#555850]">
          <div className="inline-flex items-center gap-2">
            <Lock size={13} className="text-[#686b63] shrink-0" aria-hidden="true" />
            <span>
              <strong className="text-[#2c2e2a]">Kunci Data:</strong> Setoran yang sudah dikirim tidak memiliki fitur ubah atau hapus demi keutuhan audit pos.
            </span>
          </div>
          <span className="font-semibold text-[#185e33]">
            Tombol Kirim Ulang aktif khusus status Gagal Klasifikasi
          </span>
        </div>
      </section>

      {/* 2. 4 KARTU FILTER STATUS SETORAN */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {[
          {
            id: 'ALL',
            title: 'Semua Pengiriman',
            sub: 'Riwayat & antrean aktif',
            count: deposits.length,
            badge: 'Total',
            icon: <Layers size={17} aria-hidden="true" />,
            iconWrap: 'bg-[#eff8eb] border-[#cde8c3] text-[#26541a]',
          },
          {
            id: 'ACTIVE',
            title: 'Menunggu Verifikasi',
            sub: 'Siap ditimbang di pos RW',
            count: countWaiting,
            badge: 'Antrean',
            icon: <Clock size={17} aria-hidden="true" />,
            iconWrap: 'bg-[#faf6eb] border-[#e9d8a6] text-[#8a6116]',
          },
          {
            id: 'DONE',
            title: 'Selesai Diverifikasi',
            sub: 'Dikonfirmasi & dikoreksi',
            count: countDone,
            badge: 'Selesai',
            icon: <CheckCircle2 size={17} aria-hidden="true" />,
            iconWrap: 'bg-[#eaf6ee] border-[#c4e8d0] text-[#166534]',
          },
          {
            id: 'ATTENTION',
            title: 'Gagal AI / Ditolak',
            sub: 'Perlu perhatian warga',
            count: countAttention,
            badge: 'Perhatian',
            icon: <AlertTriangle size={17} aria-hidden="true" />,
            iconWrap: 'bg-[#fee2e2] border-[#fecaca] text-[#991b1b]',
          },
        ].map((card) => {
          const isPicked = statusFilter === card.id;
          return (
            <button
              key={card.id}
              type="button"
              onClick={() => setStatusFilter(card.id)}
              className={`text-left bg-white rounded-2xl overflow-hidden transition-all flex flex-col justify-between border ${
                isPicked
                  ? 'border-[#26541a] ring-1 ring-[#26541a] shadow-md'
                  : 'border-[#ded8c8] hover:border-[#26541a] shadow-sm'
              }`}
            >
              <div className="p-5 pb-4 w-full space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 ${card.iconWrap}`}>
                      {card.icon}
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-[#2c2e2a] truncate">{card.title}</div>
                      <div className="text-[11px] text-[#686b63] truncate">{card.sub}</div>
                    </div>
                  </div>
                  <span className="px-2 py-0.5 rounded-md text-[10.5px] font-bold bg-[#faf8f2] text-[#4d5147] border border-[#e0dbce]">
                    {card.badge}
                  </span>
                </div>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-2xl font-black text-[#2c2e2a] tabular-nums">{card.count}</span>
                  <span className="text-xs font-bold text-[#686b63]">Setoran</span>
                </div>
              </div>
              <div className="w-full px-5 py-2 bg-[#faf8f2] border-t border-[#ede7d8] flex items-center justify-between text-[11px] font-semibold text-[#555850]">
                <span>{isPicked ? 'Filter sedang aktif' : 'Tampilkan kategori ini'}</span>
                <ChevronRight size={12} aria-hidden="true" />
              </div>
            </button>
          );
        })}
      </div>

      {/* 3. SPLIT 7:5: DAFTAR SETORAN (KIRI) & PANEL PELACAK TAHAPAN (KANAN) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Kiri (7 Kolom): Daftar Setoran */}
        <section className="lg:col-span-7 bg-white border border-[#ded8c8] rounded-2xl p-5 sm:p-6 shadow-sm space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#f0ebd9]">
            <div>
              <h3 className="text-sm font-extrabold text-[#2c2e2a]">
                Daftar Setoran Aktif & Riwayat Pengiriman
              </h3>
              <p className="text-[11px] text-[#686b63]">
                Pilih salah satu baris setoran untuk melihat rincian tahapan dan catatan pengurus
              </p>
            </div>
            <span className="text-xs font-bold text-[#555850]">
              Menampilkan {filteredDeposits.length} data
            </span>
          </div>

          {filteredDeposits.length === 0 ? (
            <div className="p-8 rounded-xl bg-[#faf8f2] border border-dashed border-[#d8d2c3] text-center space-y-2">
              <div className="text-xs font-bold text-[#2c2e2a]">Belum Ada Setoran pada Filter Ini</div>
              <p className="text-[11px] text-[#555850]">
                Klik tombol <strong>+ Setoran Baru</strong> di kanan atas untuk mendaftarkan sampah terpilah.
              </p>
            </div>
          ) : (
            <div className="space-y-2.5">
              {filteredDeposits.map((dep) => {
                const isSel = dep.id === (activeDepositDetail?.id || selectedDepositId);
                return (
                  <div
                    key={dep.id}
                    onClick={() => setSelectedDepositId(dep.id)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedDepositId(dep.id);
                      }
                    }}
                    className={`p-4 rounded-xl border transition-all text-left ${
                      isSel
                        ? 'bg-[#f4efe2] border-[#26541a] ring-1 ring-[#26541a]'
                        : 'bg-[#faf8f2] border-[#ede7d8] hover:border-[#2c2e2a]'
                    }`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <strong className="text-sm font-extrabold text-[#2c2e2a]">{dep.id}</strong>
                          <span className="text-xs font-bold text-[#26541a]">{dep.category}</span>
                        </div>
                        <div className="text-[11px] text-[#686b63] mt-0.5">
                          {dep.submittedAt} • {dep.posUnit}
                        </div>
                      </div>

                      <span
                        className={`text-[10.5px] font-bold px-2.5 py-0.5 rounded-md border ${getStatusBadgeStyle(
                          dep.status
                        )}`}
                      >
                        {dep.status.replace(/_/g, ' ')}
                      </span>
                    </div>

                    <div className="mt-3 pt-2.5 border-t border-[#e5dfcf] flex flex-wrap items-center justify-between gap-2 text-xs text-[#2c2e2a]">
                      <div className="tabular-nums">
                        Estimasi AI: <strong>{dep.estimatedWeightKg} kg</strong>
                        {dep.confirmedWeightKg !== null && (
                          <span>
                            {' '}• Timbangan Fisik:{' '}
                            <strong
                              className={
                                dep.confirmedWeightKg > 0 ? 'text-[#166534]' : 'text-[#991b1b]'
                              }
                            >
                              {dep.confirmedWeightKg} kg
                            </strong>
                          </span>
                        )}
                      </div>

                      {dep.status === 'GAGAL_KLASIFIKASI' && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleRetryClassification(dep.id);
                          }}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#991b1b] hover:bg-[#7f1d1d] text-white text-[11px] font-bold"
                        >
                          <RefreshCw size={12} aria-hidden="true" />
                          <span>Kirim Ulang Foto</span>
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* Kanan (5 Kolom): Panel Pelacak Tahapan & Catatan Pengurus */}
        <section className="lg:col-span-5 bg-white border border-[#ded8c8] rounded-2xl p-5 sm:p-6 shadow-sm space-y-4">
          {activeDepositDetail ? (
            <>
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#f0ebd9]">
                <div>
                  <h3 className="text-sm font-extrabold text-[#2c2e2a]">
                    Rincian Setoran: {activeDepositDetail.id}
                  </h3>
                  <p className="text-[11px] text-[#686b63]">Bukti tahapan verifikasi pos RW</p>
                </div>
                <span
                  className={`text-[10.5px] font-bold px-2.5 py-0.5 rounded-md border ${getStatusBadgeStyle(
                    activeDepositDetail.status
                  )}`}
                >
                  {activeDepositDetail.status.replace(/_/g, ' ')}
                </span>
              </div>

              <div className="space-y-2.5">
                {[
                  {
                    s: 1,
                    label: '1. Berkas Diunggah',
                    detail: `Berkas ${activeDepositDetail.photoFile} tersimpan di antrean`,
                  },
                  {
                    s: 2,
                    label: '2. Klasifikasi Kamera AI',
                    detail:
                      activeDepositDetail.status === 'GAGAL_KLASIFIKASI'
                        ? 'Gagal Klasifikasi (Timeout > 30 detik, silakan kirim ulang)'
                        : `Terdeteksi ${activeDepositDetail.category} (Kepercayaan ${(activeDepositDetail.confidence * 100).toFixed(0)}%)`,
                  },
                  {
                    s: 3,
                    label: '3. Verifikasi Timbangan Fisik Pos',
                    detail: `Estimasi ${activeDepositDetail.estimatedWeightKg} kg menunggu timbangan duduk pengurus`,
                  },
                  {
                    s: 4,
                    label: '4. Keputusan Akhir Pengurus',
                    detail:
                      activeDepositDetail.confirmedWeightKg !== null
                        ? `${activeDepositDetail.status} (${activeDepositDetail.confirmedWeightKg} kg) oleh ${activeDepositDetail.verifiedBy || 'Pengurus Pos'}`
                        : 'Menunggu giliran penimbangan di meja pos',
                  },
                ].map((st) => {
                  const isPassed = activeDepositDetail.step >= st.s;
                  const isFail = activeDepositDetail.status === 'GAGAL_KLASIFIKASI' && st.s === 2;
                  return (
                    <div
                      key={st.s}
                      className={`p-3 rounded-xl border flex items-start gap-3 ${
                        isFail
                          ? 'bg-[#fee2e2]/60 border-[#fecaca]'
                          : isPassed
                            ? 'bg-[#eff8eb] border-[#cde8c3]'
                            : 'bg-[#faf8f2] border-[#ede7d8]'
                      }`}
                    >
                      <span
                        className={`w-5 h-5 rounded-full text-[10px] font-extrabold flex items-center justify-center shrink-0 mt-0.5 ${
                          isFail
                            ? 'bg-[#dc2626] text-white'
                            : isPassed
                              ? 'bg-[#26541a] text-white'
                              : 'bg-[#d8d2c3] text-[#4e5149]'
                        }`}
                      >
                        {isFail ? '!' : isPassed ? '✓' : st.s}
                      </span>
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-[#2c2e2a]">{st.label}</div>
                        <div className="text-[11px] text-[#555850] mt-0.5 leading-snug">{st.detail}</div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="p-3.5 rounded-xl bg-[#faf8f2] border border-[#ede7d8] space-y-1.5 text-xs text-[#2c2e2a]">
                <div className="font-extrabold">Catatan & Keterangan Verifikasi:</div>
                <p className="text-[#555850] leading-relaxed">{activeDepositDetail.note}</p>
                <div className="pt-1.5 text-[10.5px] text-[#686b63] font-mono break-all">
                  Idempotency-Key: {activeDepositDetail.idempotencyKey}
                </div>
              </div>
            </>
          ) : (
            <div className="p-8 rounded-xl bg-[#faf8f2] border border-dashed border-[#d8d2c3] text-center space-y-1">
              <div className="text-xs font-bold text-[#2c2e2a]">Rincian Pelacak Setoran</div>
              <p className="text-[11px] text-[#555850]">
                Pilih salah satu pengiriman di sebelah kiri untuk menampilkan detail tahapan verifikasinya.
              </p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default MemberDepositsQueuePage;
