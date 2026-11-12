import React from 'react';

const ARTICLES = [
  {
    id: 'simulasi-verifikasi',
    tab: 'verifikasi',
    tags: ['Verifikasi Lapangan', 'Pos Timbang'],
    img: '/timeline/article-1.jpg',
    aspect: '1456 / 816',
    pos: '52% 45%',
    title:
      'Dari foto kamera warga ke timbangan duduk pengurus: cara kami menjaga ketepatan setiap setoran di pos RW',
  },
  {
    id: 'simulasi-koreksi',
    tab: 'koreksi',
    tags: ['Buku Besar Digital', 'Audit Silang'],
    img: '/timeline/article-2.jpg',
    aspect: '1456 / 816',
    pos: '50% 42%',
    title:
      'Mengapa kami mengganti buku tulis dengan catatan permanen yang memerlukan persetujuan dua akun berbeda saat revisi saldo',
  },
  {
    id: 'simulasi-peran',
    tab: 'peran',
    tags: ['Hak Akses', 'Privasi Warga'],
    img: '/timeline/article-3.jpg',
    aspect: '1456 / 816',
    pos: '50% 50%',
    title:
      'Pembagian akses antara warga, pengurus pos, koordinator RT/RW, dan pengelola tanpa membuka data pribadi',
  },
  {
    id: 'simulasi-lingkup',
    tab: 'setoran',
    tags: ['Operasional Pos', 'Retensi 90 Hari'],
    img: '/timeline/article-4.jpg',
    aspect: '1456 / 816',
    pos: '50% 50%',
    title:
      'Standar kerja satu kelurahan aktif dengan penghapusan berkas foto otomatis setelah sembilan puluh hari',
  },
];

const MindMarketScopeCards = ({ onOpenWorkbench }) => {
  return (
    <div id="lingkup-pilot" className="c-featured-articles">
      <h2 className="sr-only">Panduan kerja dan simulasi pos bank sampah Bankami</h2>
      <ul className="c-featured-articles_list">
        {ARTICLES.map((art) => (
          <li key={art.id} className="c-featured-articles_item">
            <div className="c-article-card -animated-inview is-inview" data-scroll>
              <div className="c-article-card_image-container">
                <div className="c-article-card_tags-container">
                  {art.tags.map((t) => (
                    <div
                      key={t}
                      className="body-sm rounded-3xl bg-white px-2.5 py-1.5 text-charcoal"
                    >
                      {t}
                    </div>
                  ))}
                </div>
                <picture className="c-article-card_picture block w-full h-full c-image block">
                  <img
                    src={art.img}
                    alt={art.title}
                    className="object-cover w-full h-full c-image_img"
                    loading="lazy"
                    style={{ aspectRatio: art.aspect, objectPosition: art.pos }}
                  />
                </picture>
              </div>
              <div className="c-article-card_content">
                <h3 className="c-article-card_title">{art.title}</h3>
              </div>
              <button
                type="button"
                className="c-article-card_link"
                style={{ background: 'transparent', border: 'none', padding: 0, cursor: 'pointer' }}
                onClick={() => {
                  if (onOpenWorkbench) onOpenWorkbench(art.tab);
                }}
              >
                <span className="sr-only">Buka simulasi {art.title}</span>
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default MindMarketScopeCards;
