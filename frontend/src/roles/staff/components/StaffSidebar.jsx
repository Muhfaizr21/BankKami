import React from 'react';

/**
 * StaffSidebar - Navigasi Sidebar Modern untuk Pengurus (Petugas Pos RW)
 * Tema: MindMarket / Bankami (Cream paper, forest green, high contrast, anti-slop)
 */
export const StaffSidebar = ({
  activeTab,
  setActiveTab,
  queueLength = 0,
  attentionCount = 1,
  pendingCorrections = 1,
}) => {
  const menuSections = [
    {
      heading: 'Operasional Meja Timbang',
      items: [
        {
          id: 'dashboard',
          label: 'Ringkasan Pos Hari Ini',
          icon: (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect width="18" height="18" x="3" y="3" rx="2" />
              <path d="M3 9h18" />
              <path d="M9 21V9" />
            </svg>
          ),
        },
        {
          id: 'queue',
          label: 'Antrean Verifikasi Timbang',
          icon: (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" />
              <path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" />
              <path d="M7 21h10" />
              <path d="M12 3v18" />
              <path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2" />
            </svg>
          ),
          badge: queueLength,
          badgeColor: '#1e241b',
          badgeBg: '#9be15d',
        },
        {
          id: 'manual',
          label: 'Input Setoran Manual',
          icon: (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
            </svg>
          ),
          badge: 'Lansia',
          badgeColor: '#28622c',
          badgeBg: '#f1f8ea',
        },
        {
          id: 'history',
          label: 'Riwayat Setoran Selesai',
          icon: (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
          ),
        },
      ],
    },
    {
      heading: 'Pembukuan & Pengawasan',
      items: [
        {
          id: 'correction',
          label: 'Pengajuan Koreksi Saldo',
          icon: (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
              <path d="M3 3v5h5" />
              <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
              <path d="M16 21h5v-5" />
            </svg>
          ),
          badge: pendingCorrections,
          badgeColor: '#b45309',
          badgeBg: '#fef3c7',
        },
        {
          id: 'members',
          label: 'Daftar Anggota Pos RW',
          icon: (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
          ),
        },
        {
          id: 'report',
          label: 'Laporan Bulanan (CSV/PDF)',
          icon: (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" x2="12" y1="15" y2="3" />
            </svg>
          ),
        },
      ],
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
        gap: 18,
        height: 'fit-content',
        position: 'sticky',
        top: 24,
      }}
    >
      {/* Profil Mini Pak Dedi */}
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
              backgroundColor: '#1e241b',
              color: '#9be15d',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 800,
              fontSize: 16,
              boxShadow: '0 4px 12px rgba(30, 36, 27, 0.25)',
              flexShrink: 0,
            }}
          >
            PD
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
              Pak Dedi
            </div>
            <div
              style={{
                fontSize: 12,
                color: '#5e6459',
                marginTop: 2,
              }}
            >
              Petugas Meja Timbang
            </div>
            <div
              style={{
                display: 'inline-block',
                marginTop: 4,
                backgroundColor: '#fef3c7',
                color: '#b45309',
                fontSize: 11,
                fontWeight: 700,
                padding: '2px 8px',
                borderRadius: 9999,
                border: '1px solid #fde68a',
              }}
            >
              Pos RW 04 Melati
            </div>
          </div>
        </div>

        {/* Live Operational Status Pill */}
        <div
          style={{
            marginTop: 12,
            backgroundColor: '#f1f8ea',
            borderRadius: 12,
            padding: '7px 10px',
            border: '1px solid #cbe6b8',
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            fontSize: 11.5,
            fontWeight: 700,
            color: '#215424',
          }}
        >
          <span
            style={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              backgroundColor: '#4bb543',
              boxShadow: '0 0 6px rgba(75, 181, 67, 0.6)',
            }}
          />
          <span>Sesi Timbang Aktif (Sabtu Pagi)</span>
        </div>
      </div>

      {/* Navigasi Menu Berkelompok */}
      <nav
        aria-label="Navigasi Menu Pengurus"
        style={{ display: 'flex', flexDirection: 'column', gap: 14 }}
      >
        {menuSections.map((section) => (
          <div key={section.heading}>
            <div
              style={{
                fontSize: 10.5,
                fontWeight: 700,
                color: '#7b8377',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                marginBottom: 6,
                paddingLeft: 6,
              }}
            >
              {section.heading}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              {section.items.map((item) => {
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveTab(item.id)}
                    style={{
                      width: '100%',
                      textAlign: 'left',
                      padding: '10px 12px',
                      borderRadius: 14,
                      border: 'none',
                      backgroundColor: isActive ? '#1e241b' : 'transparent',
                      color: isActive ? '#ffffff' : '#2b3028',
                      fontWeight: isActive ? 700 : 500,
                      fontSize: 13,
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
                    <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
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
            </div>
          </div>
        ))}
      </nav>

      {/* Info Kapasitas Karung Pos */}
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
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: 11,
            fontWeight: 700,
            color: '#656c60',
            textTransform: 'uppercase',
            letterSpacing: '0.04em',
            marginBottom: 6,
          }}
        >
          <span>Kapasitas Karung Pos</span>
          <span style={{ color: '#1e241b' }}>148 / 250 kg</span>
        </div>

        {/* Progress Bar */}
        <div
          style={{
            width: '100%',
            height: 6,
            backgroundColor: '#e6ded0',
            borderRadius: 9999,
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              width: `${(148 / 250) * 100}%`,
              height: '100%',
              backgroundColor: '#9be15d',
              borderRadius: 9999,
            }}
          />
        </div>

        <div style={{ fontSize: 11.5, color: '#777f72', marginTop: 6 }}>
          Sisa 102 kg sebelum penjemputan truk pengepul kelurahan.
        </div>
      </div>
    </aside>
  );
};

export default StaffSidebar;
