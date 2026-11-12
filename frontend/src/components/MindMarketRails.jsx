import React from 'react';

const RAIL_1_ITEMS = [
  { name: 'Botol Plastik PET Bening', color: '#8ED462' },
  { name: 'Kertas & Kardus Terpilah', color: '#F5E211' },
  { name: 'Kaleng Aluminium Bersih', color: '#4589F7' },
  { name: 'Tutup & Botol HDPE Tebal', color: '#FF705D' },
  { name: 'Botol Kaca Bening Utuh', color: '#8ED462' },
  { name: 'Minyak Jelantah Tersaring', color: '#F5E211' },
  { name: 'Timbangan Duduk Pos RW', color: '#4589F7' },
];

const RAIL_2_ITEMS = [
  { name: 'Buku Besar Transaksi Permanen', color: '#4589F7' },
  { name: 'Basis Data Relasional Terjaga', color: '#8ED462' },
  { name: 'Catatan Mutasi Tanpa Hapus', color: '#F5E211' },
  { name: 'Klasifikasi Awal Kamera', color: '#FF705D' },
  { name: 'Deteksi Kemiripan Gambar', color: '#4589F7' },
  { name: 'Penguncian Versi Antrean', color: '#8ED462' },
  { name: 'Kunci Kiriman Anti-Ganda', color: '#F5E211' },
];

const RAIL_3_ITEMS = [
  { name: 'Konfirmasi Timbangan Fisik', color: '#F5E211' },
  { name: 'Tolak Otomatis Foto Internet', color: '#FF705D' },
  { name: 'Persetujuan Revisi Dua Akun', color: '#4589F7' },
  { name: 'Hapus Foto Otomatis 90 Hari', color: '#8ED462' },
  { name: 'Rekap Wilayah Tanpa Data Pribadi', color: '#F5E211' },
  { name: 'Label Perkiraan Awal Jelas', color: '#FF705D' },
  { name: 'Riwayat Audit Terbuka', color: '#4589F7' },
];

const PillBadgeIcon = ({ color }) => (
  <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true" style={{ flexShrink: 0 }}>
    <circle cx="14" cy="14" r="11" fill={color} />
    <path
      d="M9.5 14.3L12.5 17.3L18.5 11.3"
      stroke="#1E201D"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const SingleRail = ({ id, direction = 'left', duration = '45s', items }) => {
  const renderPattern = (suffix) => (
    <div
      key={suffix}
      className="c-rail_pattern"
      aria-hidden={suffix !== 'p1' ? 'true' : undefined}
    >
      {items.map((item, idx) => (
        <div key={`${suffix}-${item.name}-${idx}`} className="c-brands-section_item">
          <div className="c-brands-section_item_visual">
            <PillBadgeIcon color={item.color} />
          </div>
          <p className="c-brands-section_item_title">{item.name}</p>
        </div>
      ))}
    </div>
  );

  return (
    <div id={id} className="c-rail c-brands-section_rail" aria-hidden="true">
      <div
        className={`c-rail_container c-rail_container--${direction}`}
        style={{
          animationDuration: duration,
        }}
      >
        {renderPattern('p1')}
        {renderPattern('p2')}
        {renderPattern('p3')}
        {renderPattern('p4')}
      </div>
    </div>
  );
};

const MindMarketRails = () => {
  return (
    <div className="c-brands-section">
      <div className="container">
        <div className="grid grid-cols-6 gap-gutter md:grid-cols-16">
          <div className="col-span-full md:col-start-2 md:col-span-14">
            <h2 className="c-brands-section_title">
              Standar operasional &amp; aturan teknis Bankami
            </h2>
          </div>
        </div>
      </div>

      <div className="c-brands-section_rails">
        <SingleRail
          id="rail-1"
          direction="left"
          duration="44s"
          items={RAIL_1_ITEMS}
        />
        <SingleRail
          id="rail-2"
          direction="right"
          duration="48s"
          items={RAIL_2_ITEMS}
        />
        <SingleRail
          id="rail-3"
          direction="left"
          duration="40s"
          items={RAIL_3_ITEMS}
        />
      </div>
    </div>
  );
};

export default MindMarketRails;
