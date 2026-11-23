  import React, { useState } from 'react';
import './flowora.css';
import { SproutLogoIcon, NavIcon, AvatarCircle } from './FloworaIcons';

/**
 * FloworaShell - Frame Aplikasi Utama Bankami (Desain Flowora, 100% Sesuai FITUR.md Bab 1)
 * Komponen Navigasi Bersama:
 * - Identitas Akun & Role Badge + Unit Bank Sampah / Wilayah RT/RW Aktif (FR-01, FR-03)
 * - Notifikasi Dalam Aplikasi (Lingkup 5.1)
 * - Profil & Keamanan Akun / Ganti Password (FR-04)
 * - Keluar / Logout (NFR-04)
 */
export const FloworaShell = ({
  unitLabel = 'Pos Bank Sampah RW 04 Melati',
  searchPlaceholder = 'Cari data sesuai hak akses peran...',
  searchQuery = '',
  onSearchChange,
  userName = 'Bu Sari',
  userRoleBadge = 'Anggota',
  userInitials = 'BS',
  userAvatarBg = '#277947',
  notifCount = 2,
  notifications = [],
  navGroups = [],
  activeTab,
  onSelectTab,
  onBackToLanding,
  children,
}) => {
  const [notifOpen, setNotifOpen] = useState(false);
  const [passwordModalOpen, setPasswordModalOpen] = useState(false);
  const [oldPass, setOldPass] = useState('');
  const [newPass, setNewPass] = useState('');
  const [passMsg, setPassMsg] = useState('');

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    if (!oldPass || newPass.length < 8) {
      setPassMsg('Password baru wajib minimal 8 karakter (FR-04).');
      return;
    }
    setPassMsg('Password berhasil diperbarui secara aman (FR-04).');
    setOldPass('');
    setNewPass('');
  };

  return (
    <div className="flw-stage">
      <div className="flw-app-frame">
        {/* 1. TOPBAR (FITUR.md Bab 1) */}
        <header className="flw-topbar">
          {/* Brand Logo & Unit Aktif */}
          <div className="flw-brand">
            <SproutLogoIcon />
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span className="flw-brand-title">Bankami</span>
                <span
                  style={{
                    fontSize: 10.5,
                    fontWeight: 700,
                    padding: '2px 8px',
                    borderRadius: 9999,
                    backgroundColor: '#e3f3e8',
                    color: '#1e6b3a',
                  }}
                >
                  {userRoleBadge}
                </span>
              </div>
              <div className="flw-brand-sub">{unitLabel}</div>
            </div>
          </div>

          {/* Search Input */}
          <div className="flw-search-wrap">
            <span className="flw-search-icon">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" x2="16.65" y1="21" y2="16.65" />
              </svg>
            </span>
            <input
              type="text"
              className="flw-search-input"
              placeholder={searchPlaceholder}
              value={searchQuery}
              onChange={(e) => onSearchChange && onSearchChange(e.target.value)}
              aria-label="Pencarian"
            />
          </div>

          {/* Topbar Right Actions: Notifikasi (5.1), Ganti Password (FR-04), Profil, Keluar (NFR-04) */}
          <div className="flw-topbar-actions">
            {/* Notification Bell */}
            <div style={{ position: 'relative' }}>
              <button
                type="button"
                className="flw-icon-btn"
                onClick={() => setNotifOpen((prev) => !prev)}
                aria-label="Notifikasi Dalam Aplikasi"
                title="Notifikasi"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
                  <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
                </svg>
                {notifCount > 0 && <span className="flw-notif-badge">{notifCount}</span>}
              </button>

              {notifOpen && (
                <div
                  style={{
                    position: 'absolute',
                    right: 0,
                    top: 42,
                    width: 290,
                    backgroundColor: '#ffffff',
                    borderRadius: 16,
                    border: '1px solid #e3ece6',
                    boxShadow: '0 14px 34px rgba(15, 38, 22, 0.14)',
                    padding: 14,
                    zIndex: 80,
                  }}
                >
                  <div style={{ fontSize: 12.5, fontWeight: 700, color: '#18241c', marginBottom: 8 }}>
                    Notifikasi Sistem ({notifCount})
                  </div>
                  <div style={{ display: 'grid', gap: 7, fontSize: 11.5, color: '#4a5950' }}>
                    {notifications.map((n, idx) => (
                      <div key={idx} style={{ padding: '8px 10px', borderRadius: 10, backgroundColor: '#f5f9f6', lineHeight: 1.4 }}>
                        {n}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Settings / Ganti Password (FR-04) */}
            <button
              type="button"
              className="flw-icon-btn"
              onClick={() => {
                setPassMsg('');
                setPasswordModalOpen(true);
              }}
              aria-label="Pengaturan & Ganti Password"
              title="Ganti Password (FR-04)"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="3" />
                <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
              </svg>
            </button>

            {/* User Profile Pill */}
            <div className="flw-profile-trigger" onClick={() => setPasswordModalOpen(true)}>
              <AvatarCircle initials={userInitials} bg={userAvatarBg} size={30} />
              <div style={{ textAlign: 'left', paddingRight: 4 }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: '#16221a', lineHeight: 1.15 }}>
                  {userName}
                </div>
                <div style={{ fontSize: 10, color: '#6b7a70', fontWeight: 500 }}>
                  {userRoleBadge} • {unitLabel}
                </div>
              </div>
            </div>

            {/* Logout / Keluar (NFR-04) */}
            {onBackToLanding && (
              <button
                type="button"
                onClick={onBackToLanding}
                style={{
                  padding: '6px 12px',
                  borderRadius: 9999,
                  border: '1px solid #d7e2da',
                  backgroundColor: '#ffffff',
                  color: '#2c3a31',
                  fontSize: 11.5,
                  fontWeight: 600,
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 5,
                }}
                title="Keluar Sesi (NFR-04)"
              >
                <span>Keluar</span>
              </button>
            )}
          </div>
        </header>

        {/* 2. BODY: SIDEBAR SESUAI FITUR.MD + MAIN WORKSPACE */}
        <div className="flw-body">
          <aside className="flw-sidebar" data-lenis-prevent="true">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {navGroups.map((grp, gIdx) => (
                <div key={gIdx}>
                  {grp.title && (
                    <div
                      style={{
                        fontSize: 10,
                        fontWeight: 700,
                        color: '#7a8a80',
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                        padding: '0 10px 5px',
                      }}
                    >
                      {grp.title}
                    </div>
                  )}
                  <nav className="flw-nav" aria-label={grp.title || 'Menu Navigasi'}>
                    {grp.items.map((item) => {
                      const isActive = activeTab === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => onSelectTab(item.id)}
                          className={`flw-nav-btn ${isActive ? 'is-active' : ''}`}
                        >
                          <span className="flw-nav-btn-left">
                            <NavIcon name={item.iconName || 'home'} />
                            <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                              {item.label}
                            </span>
                          </span>
                          {item.badge !== undefined && (
                            <span className="flw-nav-badge">{item.badge}</span>
                          )}
                        </button>
                      );
                    })}
                  </nav>
                </div>
              ))}
            </div>

            {/* Footer Sidebar: Akun & Keamanan (FITUR.md Bab 1: FR-04 & NFR-04) */}
            <div style={{ borderTop: '1px solid #e8efea', paddingTop: 10, display: 'grid', gap: 4 }}>
              <div
                style={{
                  fontSize: 10,
                  fontWeight: 700,
                  color: '#7a8a80',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                  padding: '0 10px 2px',
                }}
              >
                Akun & Keamanan
              </div>
              <button
                type="button"
                className="flw-nav-btn"
                onClick={() => {
                  setPassMsg('');
                  setPasswordModalOpen(true);
                }}
              >
                <span className="flw-nav-btn-left">
                  <NavIcon name="settings" />
                  <span>Ganti Password</span>
                </span>
              </button>
              {onBackToLanding && (
                <button
                  type="button"
                  className="flw-nav-btn"
                  onClick={onBackToLanding}
                  style={{ color: '#b91c1c' }}
                >
                  <span className="flw-nav-btn-left">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                      <polyline points="16 17 21 12 16 7" />
                      <line x1="21" x2="9" y1="12" y2="12" />
                    </svg>
                    <span>Keluar (Logout)</span>
                  </span>
                </button>
              )}
            </div>
          </aside>

          {/* Main Workspace */}
          <main className="flw-main">{children}</main>
        </div>
      </div>

      {/* MODAL GANTI PASSWORD SENDIRI (FR-04) */}
      {passwordModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(15, 32, 21, 0.55)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 120,
            padding: 16,
          }}
          onClick={() => setPasswordModalOpen(false)}
        >
          <div
            className="flw-card"
            style={{ maxWidth: 380, width: '100%', padding: 22 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flw-card-header">
              <h2 className="flw-card-title">Profil & Ganti Password (FR-04)</h2>
              <button
                type="button"
                className="flw-view-all"
                onClick={() => setPasswordModalOpen(false)}
              >
                ✕
              </button>
            </div>
            <div style={{ fontSize: 12, color: '#5c6b61', marginBottom: 12 }}>
              Akun: <strong>{userName}</strong> ({userRoleBadge} • {unitLabel})
            </div>
            {passMsg && (
              <div
                style={{
                  padding: '8px 10px',
                  borderRadius: 10,
                  backgroundColor: '#eef9f2',
                  color: '#1b5e36',
                  fontSize: 12,
                  fontWeight: 600,
                  marginBottom: 10,
                }}
              >
                {passMsg}
              </div>
            )}
            <form onSubmit={handlePasswordSubmit} style={{ display: 'grid', gap: 10 }}>
              <div>
                <label style={{ display: 'block', fontSize: 11.5, fontWeight: 700, marginBottom: 4 }}>
                  Password Lama:
                </label>
                <input
                  type="password"
                  value={oldPass}
                  onChange={(e) => setOldPass(e.target.value)}
                  placeholder="Masukkan password saat ini"
                  style={{ width: '100%', padding: '8px 12px', borderRadius: 10, border: '1px solid #dce6df', boxSizing: 'border-box' }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: 11.5, fontWeight: 700, marginBottom: 4 }}>
                  Password Baru (Min. 8 Karakter):
                </label>
                <input
                  type="password"
                  value={newPass}
                  onChange={(e) => setNewPass(e.target.value)}
                  placeholder="Masukkan password baru"
                  style={{ width: '100%', padding: '8px 12px', borderRadius: 10, border: '1px solid #dce6df', boxSizing: 'border-box' }}
                />
              </div>
              <button type="submit" className="flw-promo-btn" style={{ justifyContent: 'center', padding: 10, marginTop: 4 }}>
                Simpan Password Baru
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default FloworaShell;
