import React from 'react';

/**
 * AdminSidebar - Navigasi Sidebar Modern untuk Superadmin (Pengelola Kelurahan)
 * Tema: Flowora Botanical (Deep pine green, soft sage, rounded pills)
 */
export const AdminSidebar = ({ activeTab, setActiveTab, pendingCorrections = 1 }) => {
  const menuItems = [
    {
      id: 'dashboard',
      label: 'Ringkasan Sistem Global',
      icon: '🌐',
    },
    {
      id: 'corrections',
      label: 'Otorisasi Koreksi Saldo',
      icon: '✅',
      badge: pendingCorrections,
    },
    {
      id: 'audit',
      label: 'Log Audit Permanen',
      icon: '🛡️',
    },
    {
      id: 'ai-monitoring',
      label: 'Monitoring Kualitas AI',
      icon: '🤖',
      badge: '92%',
    },
    {
      id: 'waste-banks',
      label: 'Unit Bank Sampah',
      icon: '🏛️',
      badge: '8 Unit',
    },
    {
      id: 'settings',
      label: 'Konfigurasi & Retensi',
      icon: '⚙️',
    },
  ];

  return (
    <aside
      style={{
        width: 230,
        flexShrink: 0,
        backgroundColor: '#ffffff',
        borderRight: '1px solid #e7efe9',
        padding: '20px 14px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        gap: 20,
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {/* Profil Mini Superadmin */}
        <div style={{ borderBottom: '1px solid #edf4ef', paddingBottom: 14 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: '50%',
                backgroundColor: '#1b4d27',
                color: '#9be15d',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 800,
                fontSize: 14,
              }}
            >
              SA
            </div>
            <div>
              <div style={{ fontSize: 13.5, fontWeight: 800, color: '#1e241b' }}>Pengelola</div>
              <div style={{ fontSize: 11, color: '#687265' }}>Superadmin Kelurahan</div>
            </div>
          </div>

          <div
            style={{
              marginTop: 10,
              backgroundColor: '#f1f8ea',
              borderRadius: 10,
              padding: '6px 8px',
              fontSize: 10.5,
              fontWeight: 700,
              color: '#28622c',
              border: '1px solid #cbe6b8',
            }}
          >
            🛡️ Otoritas Penuh & Dual-Control
          </div>
        </div>

        {/* Menu Navigasi */}
        <nav style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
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
                  padding: '10px 14px',
                  borderRadius: 14,
                  border: 'none',
                  backgroundColor: isActive ? '#1b4d27' : 'transparent',
                  color: isActive ? '#ffffff' : '#495246',
                  fontWeight: isActive ? 700 : 500,
                  fontSize: 13,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  cursor: 'pointer',
                  transition: 'all 140ms ease',
                }}
                onMouseEnter={(e) => {
                  if (!isActive) e.currentTarget.style.backgroundColor = '#f2f6f3';
                }}
                onMouseLeave={(e) => {
                  if (!isActive) e.currentTarget.style.backgroundColor = 'transparent';
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span style={{ fontSize: 16 }}>{item.icon}</span>
                  <span>{item.label}</span>
                </div>

                {item.badge !== undefined && (
                  <span
                    style={{
                      fontSize: 10.5,
                      fontWeight: 700,
                      padding: '1px 7px',
                      borderRadius: 9999,
                      backgroundColor: isActive ? '#9be15d' : '#e6eee7',
                      color: isActive ? '#1b4d27' : '#28622c',
                    }}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Motivational Botanical Card */}
      <div style={{ backgroundColor: '#eaf4e7', borderRadius: 20, padding: 16, border: '1px solid #d2e6cd' }}>
        <div style={{ fontSize: 24, marginBottom: 6 }}>🌐</div>
        <div style={{ fontSize: 13, fontWeight: 800, color: '#1b4d27', lineHeight: 1.3, marginBottom: 4 }}>
          Tata Kelola Transparan
        </div>
        <div style={{ fontSize: 11, color: '#526b4e', lineHeight: 1.4, marginBottom: 12 }}>
          Dual-control otorisasi saldo dan jejak audit permanen kelurahan.
        </div>
        <button
          type="button"
          onClick={() => setActiveTab('corrections')}
          style={{
            width: '100%',
            padding: '7px 12px',
            borderRadius: 9999,
            border: 'none',
            backgroundColor: '#1b4d27',
            color: '#9be15d',
            fontSize: 11.5,
            fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          Periksa Tiket →
        </button>
      </div>
    </aside>
  );
};

export default AdminSidebar;
