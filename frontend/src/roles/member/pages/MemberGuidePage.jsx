import React from 'react';
import { BookOpen, Camera, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { MaterialCategoryIcon } from '../../staff/components/StaffVisuals';

/**
 * MemberGuidePage - Halaman 5: Panduan Pilah & Foto Warga (/member/guide)
 * Diselaraskan penuh dengan gaya kartu editorial Cream-Paper & Sandstone Pengurus.
 */
export const MemberGuidePage = ({ materialCatalog = [], setCategory, setActiveTab }) => {
  const steps = [
    {
      step: '01',
      title: 'Cahaya Cukup & Jelas',
      desc: 'Ambil foto di teras atau ruangan terang. Hindari sudut gelap atau malam tanpa lampu agar kamera AI mengenali permukaan material dengan presisi.',
    },
    {
      step: '02',
      title: 'Keluarkan dari Kantong Buram',
      desc: 'Jangan memotret sampah yang masih tertutup kresek hitam atau karung rapat. Bentangkan material di lantai atau meja sebelum dipindai.',
    },
    {
      step: '03',
      title: 'Bilas, Keringkan, & Lipat Rapi',
      desc: 'Pastikan botol plastik bebas sisa cairan, kardus kering tidak terkena hujan, serta ditekan pipih atau dilipat agar mudah ditimbang di pos.',
    },
    {
      step: '04',
      title: 'Gunakan Kamera Asli Warga',
      desc: 'Potret langsung memakai kamera perangkat Anda. Sistem menolak foto unduhan internet maupun dataset publik (SHA-256 & 64-bit dHash).',
    },
  ];

  return (
    <div className="space-y-6">
      {/* 1. HEADER PANDUAN PILAH & FOTO (2-LAYER STRUCTURED LEDGER HEADER) */}
      <section className="bg-white border border-[#ded8c8] rounded-2xl overflow-hidden shadow-sm">
        <div className="p-5 sm:px-6 sm:py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3.5 min-w-0">
            <div className="w-11 h-11 rounded-xl bg-[#26541a] text-white flex items-center justify-center shrink-0 shadow-xs">
              <BookOpen size={20} aria-hidden="true" />
            </div>
            <div className="min-w-0 space-y-1">
              <div className="flex flex-wrap items-center gap-2.5">
                <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#2c2e2a] leading-tight">
                  Panduan Pilah Material & Standar Foto AI
                </h2>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-[11px] font-bold bg-[#eff8eb] text-[#22531c] border border-[#c8e6bf]">
                  4 Katalog Pos RW
                </span>
              </div>
              <p className="text-xs sm:text-[13px] text-[#5d6058] leading-snug">
                Ikuti ketentuan pemilahan rumah tangga berikut agar setoran langsung lolos ambang batas kepercayaan AI (&gt;= 0.70) dan siap ditimbang di pos.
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
              <span>+ Praktikkan Setoran Baru</span>
            </button>
          </div>
        </div>

        <div className="px-5 sm:px-6 py-2.5 bg-[#faf8f2] border-t border-[#ede7d8] flex flex-wrap items-center justify-between gap-y-2 gap-x-4 text-xs text-[#555850]">
          <span>Standar kualitas pilahan rumah tangga Kelurahan Sukamaju</span>
          <div className="inline-flex items-center gap-1.5 font-semibold text-[#185e33]">
            <ShieldCheck size={14} className="text-[#16a34a] shrink-0" aria-hidden="true" />
            <span>Mempercepat antrean penimbangan fisik di Pos RW</span>
          </div>
        </div>
      </section>

      {/* 2. 4 LANGKAH MEMOTRET SAMPAH AGAR AKURASI AI TINGGI */}
      <section className="bg-white border border-[#ded8c8] rounded-2xl p-5 sm:p-6 shadow-sm space-y-4">
        <div className="pb-3 border-b border-[#f0ebd9]">
          <h3 className="text-sm font-extrabold text-[#2c2e2a]">
            1. Empat Standar Pemotretan Sampah dari Rumah
          </h3>
          <p className="text-[11px] text-[#686b63]">
            Mencegah foto masuk ke antrean Perlu Perhatian akibat gelap atau tertutup kantong
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {steps.map((g) => (
            <div
              key={g.step}
              className="p-4 rounded-xl bg-[#faf8f2] border border-[#ede7d8] flex flex-col justify-between space-y-2.5"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-0.5 rounded-md text-[11px] font-extrabold bg-[#26541a] text-white">
                    Langkah {g.step}
                  </span>
                  <CheckCircle2 size={15} className="text-[#26541a]" aria-hidden="true" />
                </div>
                <h4 className="text-xs font-extrabold text-[#2c2e2a] pt-0.5">{g.title}</h4>
                <p className="text-[11.5px] text-[#555850] leading-relaxed">{g.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. KATALOG 4 KATEGORI MATERIAL YANG DITERIMA POS BANK SAMPAH */}
      <section className="bg-white border border-[#ded8c8] rounded-2xl p-5 sm:p-6 shadow-sm space-y-4">
        <div className="pb-3 border-b border-[#f0ebd9]">
          <h3 className="text-sm font-extrabold text-[#2c2e2a]">
            2. Daftar Kategori Material Resmi Pos Bank Sampah
          </h3>
          <p className="text-[11px] text-[#686b63]">
            Pilih salah satu kategori untuk langsung membuka formulir setoran dengan material terkait
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {materialCatalog.map((mc) => (
            <div
              key={mc.code}
              className="p-5 rounded-2xl bg-[#faf8f2] border border-[#ded8c8] flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-white border border-[#ded8c8] flex items-center justify-center shrink-0">
                      <MaterialCategoryIcon code={mc.code} size={22} />
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-extrabold text-[#2c2e2a] truncate">{mc.name}</div>
                      <div className="text-[11px] text-[#686b63] font-mono">Kode AI: {mc.aiClass}</div>
                    </div>
                  </div>
                  <span
                    style={{ backgroundColor: mc.color }}
                    className="px-2.5 py-1 rounded-md text-[10.5px] font-extrabold text-white shrink-0"
                  >
                    {mc.code}
                  </span>
                </div>

                <div className="space-y-2 text-xs leading-relaxed">
                  <div className="p-2.5 rounded-xl bg-[#eff8eb] border border-[#cde8c3] text-[#14532d]">
                    <strong>Diterima:</strong> {mc.accepted}
                  </div>
                  <div className="p-2.5 rounded-xl bg-white border border-[#e5dfcf] text-[#2c2e2a]">
                    <strong>Cara Pilah:</strong> {mc.preparation}
                  </div>
                  <div className="p-2.5 rounded-xl bg-[#fee2e2]/70 border border-[#fecaca] text-[#991b1b]">
                    <strong>Ditolak:</strong> {mc.rejected}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setCategory(mc.name);
                  setActiveTab('new-deposit');
                }}
                className="w-full py-2.5 min-h-[42px] rounded-xl bg-[#26541a] hover:bg-[#1a3c11] text-white text-xs font-bold transition-all shadow-xs"
              >
                + Setor {mc.name}
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default MemberGuidePage;
