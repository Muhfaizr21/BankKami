import React from 'react';

/**
 * MemberGuidePage - Halaman 5: Panduan Pilah & Foto (/member/guide)
 * 100% Sesuai FITUR.md Bab 2.2.5 (Mitigasi Risiko PRD Bab 11)
 */
export const MemberGuidePage = ({ materialCatalog, setCategory, setActiveTab }) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      {/* Section 1: 4 Kartu Panduan Memotret Sampah Agar Akurasi AI Tinggi (PRD Bab 11) */}
      <section className="flw-card">
        <div className="flw-card-header">
          <div>
            <h2 className="flw-card-title">
              Panduan Memotret Sampah Agar Akurasi Kamera AI Tinggi (Mitigasi Risiko PRD Bab 11)
            </h2>
            <div style={{ fontSize: 11.5, color: '#68776d', marginTop: 2 }}>
              Ikuti 4 langkah berikut sebelum mengunggah foto agar setoran Anda langsung lolos threshold kepercayaan AI (&gt;= 0.70).
            </div>
          </div>
          <button type="button" className="flw-promo-btn" onClick={() => setActiveTab('new-deposit')}>
            + Praktikkan Setoran Baru
          </button>
        </div>

        <div className="flw-guide-grid-4">
          {[
            {
              step: '01',
              title: 'Cahaya Cukup & Terang',
              desc: 'Ambil foto di teras atau ruangan terang. Hindari memotret di sudut gelap atau malam hari tanpa lampu agar kamera AI dapat mengenali tekstur material.',
              bg: '#eef9f2',
              border: '#cce8d6',
              color: '#194d2e',
            },
            {
              step: '02',
              title: 'Keluarkan dari Kantong Gelap',
              desc: 'Jangan memotret sampah yang masih terbungkus di dalam kantong kresek hitam atau karung tertutup karena AI tidak dapat menembus kantong buram.',
              bg: '#eef6ff',
              border: '#bfdbfe',
              color: '#1e40af',
            },
            {
              step: '03',
              title: 'Bilas, Keringkan, & Pipihkan',
              desc: 'Pastikan botol plastik sudah dibilas dari sisa minuman, kardus dalam keadaan kering (tidak lembap/basah), dan ditekan pipih agar hemat ruang pos.',
              bg: '#f4f1fe',
              border: '#ddd6fe',
              color: '#5b21b6',
            },
            {
              step: '04',
              title: 'Gunakan Foto Kamera Asli (FR-51)',
              desc: 'Potret langsung menggunakan HP Anda. Sistem menolak otomatis foto dari internet atau dataset publik (TrashNet) serta foto berulang (pHash).',
              bg: '#fff8eb',
              border: '#fde68a',
              color: '#92400e',
            },
          ].map((g) => (
            <div
              key={g.step}
              style={{
                backgroundColor: g.bg,
                border: `1px solid ${g.border}`,
                borderRadius: 15,
                padding: 15,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: 8,
              }}
            >
              <div>
                <span
                  style={{
                    fontSize: 10.5,
                    fontWeight: 800,
                    padding: '2px 8px',
                    borderRadius: 9999,
                    backgroundColor: '#ffffff',
                    color: g.color,
                    display: 'inline-block',
                    marginBottom: 8,
                  }}
                >
                  Langkah {g.step}
                </span>
                <div style={{ fontSize: 13.5, fontWeight: 800, color: '#16221a', marginBottom: 5 }}>
                  {g.title}
                </div>
                <p style={{ fontSize: 11.5, color: '#3f4d44', margin: 0, lineHeight: 1.5 }}>{g.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Section 2: Daftar Kategori Material yang Diterima Pos Bank Sampah */}
      <section className="flw-card">
        <div className="flw-card-header">
          <div>
            <h2 className="flw-card-title">Daftar Kategori Material yang Diterima Pos Bank Sampah RW 04</h2>
            <div style={{ fontSize: 11.5, color: '#68776d', marginTop: 2 }}>
              Pilih salah satu kategori di bawah untuk langsung membuat setoran baru dengan kategori tersebut.
            </div>
          </div>
        </div>

        <div className="flw-guide-grid-4">
          {materialCatalog.map((mc) => (
            <div
              key={mc.code}
              style={{
                backgroundColor: '#f7faf8',
                border: '1px solid #e3ece6',
                borderRadius: 16,
                padding: 16,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: 12,
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                  <span
                    style={{
                      fontSize: 10.5,
                      fontWeight: 800,
                      padding: '3px 8px',
                      borderRadius: 7,
                      backgroundColor: mc.color,
                      color: '#ffffff',
                    }}
                  >
                    {mc.code}
                  </span>
                  <code style={{ fontSize: 10.5, color: '#68776d' }}>AI: {mc.aiClass}</code>
                </div>

                <div style={{ fontSize: 14.5, fontWeight: 800, color: '#16221a', marginBottom: 8 }}>
                  {mc.name}
                </div>

                <div style={{ display: 'grid', gap: 7, fontSize: 11.5, lineHeight: 1.45 }}>
                  <div style={{ padding: '7px 9px', borderRadius: 9, backgroundColor: '#eef9f2', color: '#194d2e' }}>
                    <strong>Diterima:</strong> {mc.accepted}
                  </div>
                  <div style={{ padding: '7px 9px', borderRadius: 9, backgroundColor: '#ffffff', border: '1px solid #e5eee8', color: '#334238' }}>
                    <strong>Cara Pilah:</strong> {mc.preparation}
                  </div>
                  <div style={{ padding: '7px 9px', borderRadius: 9, backgroundColor: '#fef2f2', color: '#991b1b' }}>
                    <strong>Ditolak:</strong> {mc.rejected}
                  </div>
                </div>
              </div>

              <button
                type="button"
                className="flw-promo-btn"
                onClick={() => {
                  setCategory(mc.name);
                  setActiveTab('new-deposit');
                }}
                style={{ width: '100%', justifyContent: 'center', padding: '8px 12px' }}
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
