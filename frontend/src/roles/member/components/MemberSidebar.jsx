import React from 'react';

/**
 * MemberSidebar - Navigasi Sidebar Modern untuk Portal Warga (Anggota)
 * Selaras dengan tema MindMarket / Bankami (Tanpa AI-slop, kontras tinggi, ramah interaksi)
 */
export const MemberSidebar = ({
  activeTab,
  setActiveTab,
  depositCount = 0,
  balance = 14.8,
  onOpenQRCard,
}) => {
  const menuItems = [
    {
      id: 'dashboard',
      label: 'Beranda & Ringkasan',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          <polyline points="9 22 9 12 15 12 15 22" />
        </svg>
      ),
    },
    {
      id: 'new-deposit',
      label: 'Setor Mandiri (Kamera AI)',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
          <circle cx="12" cy="13" r="4" />
        </svg>
      ),
      badge: 'Baru',
      badgeColor: '#1e4b2b',
      badgeBg: '#c6f08e',
    },
    {
      id: 'deposits',
      label: 'Status & Antrean',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </svg>
      ),
      badge: depositCount,
      badgeColor: '#1e241b',
      badgeBg: '#e5decb',
    },
    {
      id: 'ledger',
      label: 'Buku Tabungan & Saldo',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
          <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
        </svg>
      ),
    },
    {
      id: 'rewards',
      label: 'Tukar Poin Sembako',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="20 12 20 22 4 22 4 12" />
          <rect width="20" height="5" x="2" y="7" />
          <line x1="12" x2="12" y1="22" y2="7" />
          <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z" />
          <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z" />
        </svg>
      ),
      badge: 'Promo',
      badgeColor: '#8a4b08',
      badgeBg: '#fed7aa',
    },
    {
      id: 'guide',
      label: 'Panduan Pilah 3R',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <line x1="12" x2="12" y1="16" y2="12" />
          <line x1="12" x2="12.01" y1="8" y2="8" />
        </svg>
      ),
    },
  ];

  return (
    <aside
      style={{
        backgroundColor: '#ffffff',
        borderRadius: 24,
        padding: 20,
        boxShadow: '0 8px 30px rgba(27, 40, 20, 0.05)',
        border: '1px solid #e7e2d4',
        display: 'flex',
        flexDirection: 'column',
        gap: 20,
        height: 'fit-content',
        position: 'sticky',
        top: 24,
      }}
    >
      {/* Profil Mini Warga */}
      <div
        style={{
          borderBottom: '1px solid #eee8db',
          paddingBottom: 16,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div
            style={{
              width: 46,
              height: 46,
              borderRadius: '50%',
              backgroundColor: '#9be15d',
              color: '#1e241b',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 700,
              fontSize: 16,
              boxShadow: '0 4px 12px rgba(155, 225, 93, 0.35)',
              flexShrink: 0,
            }}
          >
            BS
          </div>
          <div style={{ minWidth: 0 }}>
            <div
              style={{
                fontWeight: 700,
                fontSize: 15,
                color: '#1e241b',
                lineHeight: 1.2,
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              Bu Sari
            </div>
            <div
              style={{
                fontSize: 12,
                color: '#5e6459',
                marginTop: 2,
              }}
            >
              Warga RT 02 / RW 04
            </div>
            <div
              style={{
                display: 'inline-block',
                marginTop: 4,
                backgroundColor: '#f1f8ea',
                color: '#28622c',
                fontSize: 11,
                fontWeight: 700,
                padding: '2px 8px',
                borderRadius: 9999,
                border: '1px solid #cce8b8',
              }}
            >
              ANG-041 (Aktif)
            </div>
          </div>
        </div>

        {/* Tombol QR Digital Pass */}
        <button
          type="button"
          onClick={onOpenQRCard}
          style={{
            marginTop: 14,
            width: '100%',
            padding: '8px 12px',
            borderRadius: 14,
            border: '1px solid #dcd4be',
            backgroundColor: '#faf7ee',
            color: '#1e241b',
            fontSize: 12,
            fontWeight: 600,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
            cursor: 'pointer',
            transition: 'background-color 150ms ease, transform 150ms ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = '#f2ecd9';
            e.currentTarget.style.transform = 'translateY(-1px)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = '#faf7ee';
            e.currentTarget.style.transform = 'translateY(0)';
          }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <rect width="8" height="8" x="3" y="3" rx="1" />
            <rect width="8" height="8" x="13" y="3" rx="1" />
            <rect width="8" height="8" x="3" y="13" rx="1" />
            <path d="M14 14h3" />
            <path d="M17 17h3" />
            <path d="M14 20h7" />
          </svg>
          <span>Tampilkan Kartu QR Warga</span>
        </button>
      </div>

      {/* Menu Navigasi Utama */}
      <nav
        aria-label="Navigasi Menu Warga"
        style={{ display: 'flex', flexDirection: 'column', gap: 6 }}
      >
        {menuItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveTab(item.id)}
              style={{
                width: '100%',
                textAlign: 'left',
                padding: '11px 14px',
                borderRadius: 14,
                border: 'none',
                backgroundColor: isActive ? '#1e241b' : 'transparent',
                color: isActive ? '#ffffff' : '#2b3028',
                fontWeight: isActive ? 700 : 500,
                fontSize: 13.5,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                cursor: 'pointer',
                transition: 'background-color 140ms ease, color 140ms ease',
              }}
              onMouseEnter={(e) => {
                if (!isActive) {
                  e.currentTarget.style.backgroundColor = '#f5f0e3';
                }
              }}
              onMouseLeave={(e) => {
                if (!isActive) {
                  e.currentTarget.style.backgroundColor = 'transparent';
                }
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span
                  style={{
                    color: isActive ? '#9be15d' : '#61675c',
                    display: 'flex',
                    alignItems: 'center',
                  }}
                >
                  {item.icon}
                </span>
                <span>{item.label}</span>
              </div>

              {item.badge !== undefined && (
                <span
                  style={{
                    fontSize: 11,
                    fontWeight: 700,
                    padding: '2px 7px',
                    borderRadius: 9999,
                    backgroundColor: isActive ? '#9be15d' : item.badgeBg,
                    color: isActive ? '#1e241b' : item.badgeColor,
                  }}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Info Jadwal Operasional Pos RW 04 */}
      <div
        style={{
          marginTop: 'auto',
          backgroundColor: '#faf7ee',
          borderRadius: 16,
          padding: 14,
          border: '1px solid #eae3d2',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            fontSize: 11,
            fontWeight: 700,
            color: '#28622c',
            textTransform: 'uppercase',
            letterSpacing: '0.04em',
            marginBottom: 6,
          }}
        >
          <span
            style={{
              width: 7,
              height: 7,
              borderRadius: '50%',
              backgroundColor: '#4bb543',
              boxShadow: '0 0 6px rgba(75, 181, 67, 0.6)',
            }}
          />
          Jadwal Pos RW 04
        </div>
        <div style={{ fontSize: 12.5, fontWeight: 700, color: '#1e241b' }}>
          Sabtu, 08:00 - 11:30 WIB
        </div>
        <div style={{ fontSize: 11.5, color: '#686f64', marginTop: 2 }}>
          Balai Warga RW 04, Jl. Kenanga No. 12
        </div>
      </div>
    </aside>
  );
};

export default MemberSidebar;
