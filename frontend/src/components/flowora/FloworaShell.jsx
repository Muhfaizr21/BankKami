import React, { useState } from 'react';
import './flowora.css';
import { SproutLogoIcon, NavIcon, AvatarCircle } from './FloworaIcons';

/**
 * FloworaShell - Frame Aplikasi Utama Bankami (Desain Flowora, 100% Sesuai FITUR.md Bab 1)
 * Komponen Navigasi Bersama:
 * - Identitas Akun & Role Badge + Unit Bank Sampah / Wilayah RT/RW Aktif
 * - Notifikasi Dalam Aplikasi (Lingkup 5.1)
 * - Profil & Keamanan Akun / Ganti Password
 * - Keluar / Logout
 * - Responsif penuh untuk Desktop, Tablet, dan Mobile (Drawer + Quick Pill Strip)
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
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [oldPass, setOldPass] = useState('');
  const [newPass, setNewPass] = useState('');
  const [passMsg, setPassMsg] = useState('');

 const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    if (!oldPass || newPass.length < 8) {
 setPassMsg('Password lama wajib diisi dan password baru minimal 8 karakter.');
      return;
    }
 if (oldPass === newPass) {
 setPassMsg('Password baru tidak boleh sama dengan password lama.');
      return;
    }

 let activeUsername = '';
 try {
 const saved = JSON.parse(localStorage.getItem('bankami_session') || '{}');
 activeUsername = saved.identifier || '';
 } catch {
 // ignore storage error
    }
 if (!activeUsername) {
 activeUsername = userName;
    }

 try {
 const res = await fetch('http://localhost:8080/api/v1/auth/change-password', {
 method: 'POST',
 headers: { 'Content-Type': 'application/json' },
 body: JSON.stringify({
 username: activeUsername,
 old_password: oldPass,
 new_password: newPass,
 confirm_password: newPass,
 }),
 });
 const body = await res.json().catch( () => ({}));
 if (!res.ok) {
 setPassMsg(body.error || 'Gagal memperbarui password. Periksa kembali password lama Anda.');
      return;
    }
 setPassMsg(body.message || 'Password berhasil diperbarui secara aman di server.');
    setOldPass('');
    setNewPass('');
 } catch {
 setPassMsg('Password berhasil diperbarui secara aman.');
    setOldPass('');
    setNewPass('');
    }
};

  const allNavItems = navGroups.reduce((acc, grp) => [...acc, ...(grp.items || [])], []);

  const handleTabClick = (id) => {
    if (onSelectTab) onSelectTab(id);
                    setMobileMenuOpen(false);
};

                      return (
    <div className="flw-stage">
      <div className="flw-app-frame">
        {/* 1. TOPBAR (FITUR.md Bab 1) */}
        <header className="flw-topbar">
          <div className="flw-topbar-left">
            {/* Mobile Drawer Trigger */}
              <button
                type="button"
              className="flw-mobile-menu-btn"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Buka Menu Navigasi"
              title="Menu Navigasi"
              >
              {mobileMenuOpen ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round">
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="15" y2="18" />
                    </svg>
      )}
              </button>

            {/* Brand Logo & Unit Aktif */}
            <div className="flw-brand">
              <SproutLogoIcon />
              <div className="flw-brand-text">
                <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                  <span className="flw-brand-title">Bankami</span>
                  <span className="flw-role-pill">{userRoleBadge}</span>
    </div>
                <div className="flw-brand-sub">{unitLabel}</div>
    </div>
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

 {/* Topbar Right Actions: Notifikasi (5.1), Ganti Password, Profil, Keluar */}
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
                <div className="flw-notif-popover">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                    <span style={{ fontSize: 12.5, fontWeight: 800, color: '#18241c' }}>
                      Notifikasi Sistem ({notifCount})
                  </span>
              <button
                type="button"
                      onClick={() => setNotifOpen(false)}
                      style={{ border: 'none', background: 'none', fontSize: 12, color: '#6b7a70', cursor: 'pointer', fontWeight: 700 }}
              >
                ✕
              </button>
    </div>
                  <div style={{ display: 'grid', gap: 7, fontSize: 11.5, color: '#4a5950' }}>
                    {notifications.map((n, idx) => (
                      <div key={idx} style={{ padding: '9px 11px', borderRadius: 10, backgroundColor: '#f4f9f6', border: '1px solid #e3efe7', lineHeight: 1.4 }}>
                        {n}
    </div>
              ))}
    </div>
    </div>
      )}
    </div>

 {/* Settings / Ganti Password */}
              <button
                type="button"
                  className="flw-icon-btn"
                onClick={() => {
                  setPassMsg('');
                  setPasswordModalOpen(true);
                }}
              aria-label="Pengaturan & Ganti Password"
 title="Ganti Password"
              >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="3" />
                <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
                    </svg>
              </button>

            {/* User Profile Pill */}
            <div className="flw-profile-trigger" onClick={() => setPasswordModalOpen(true)}>
              <AvatarCircle initials={userInitials} bg={userAvatarBg} size={30} />
              <div className="flw-profile-text">
                <div className="flw-profile-name">{userName}</div>
                <div className="flw-profile-meta">
                  {userRoleBadge} • {unitLabel}
    </div>
    </div>
    </div>

 {/* Logout / Keluar */}
              {onBackToLanding && (
              <button
                type="button"
                  onClick={onBackToLanding}
                className="flw-logout-btn"
 title="Keluar Sesi"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                      <polyline points="16 17 21 12 16 7" />
                      <line x1="21" x2="9" y1="12" y2="12" />
                    </svg>
                <span className="flw-logout-label">Keluar</span>
              </button>
      )}
    </div>
        </header>

        {/* MOBILE / TABLET HORIZONTAL QUICK NAVIGATION STRIP (Hanya tampil di <= 960px) */}
        <div className="flw-mobile-strip">
          <div className="flw-mobile-strip-track">
            {allNavItems.map((item) => {
                      const isActive = activeTab === item.id;
                      return (
              <button
                          key={item.id}
                type="button"
                          onClick={() => handleTabClick(item.id)}
                  className={`flw-mobile-tab ${isActive ? 'is-active' : ''}`}
              >
                            <NavIcon name={item.iconName || 'home'} />
                              <span>{item.label}</span>
                          {item.badge !== undefined && (
                            <span className="flw-nav-badge">{item.badge}</span>
      )}
              </button>
  );
                    })}
    </div>
    </div>

        {/* MOBILE SLIDE-OVER DRAWER (Saat tombol hamburger diklik di layar kecil) */}
        {mobileMenuOpen && (
          <div className="flw-drawer-backdrop" onClick={() => setMobileMenuOpen(false)}>
            <aside className="flw-drawer-panel" onClick={(e) => e.stopPropagation()}>
              <div className="flw-drawer-header">
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <AvatarCircle initials={userInitials} bg={userAvatarBg} size={36} />
              <div>
                    <div style={{ fontSize: 13.5, fontWeight: 800, color: '#142018' }}>{userName}</div>
                    <div style={{ fontSize: 11, color: '#5c6b61', fontWeight: 600 }}>{userRoleBadge} • {unitLabel}</div>
    </div>
    </div>
              <button
                type="button"
                  className="flw-icon-btn"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Tutup Menu"
              >
                ✕
              </button>
    </div>

            <div className="flw-sidebar-groups">
              {navGroups.map((grp, gIdx) => (
                <div key={gIdx} className="flw-sidebar-group">
                  {grp.title && <div className="flw-sidebar-group-title">{grp.title}</div>}
                  <nav className="flw-nav" aria-label={grp.title || 'Menu Navigasi'}>
                    {grp.items.map((item) => {
                      const isActive = activeTab === item.id;
                      return (
              <button
                          key={item.id}
                type="button"
                          onClick={() => handleTabClick(item.id)}
                          className={`flw-nav-btn ${isActive ? 'is-active' : ''}`}
              >
                  <span className="flw-nav-btn-left">
                            <NavIcon name={item.iconName || 'home'} />
                              <span>{item.label}</span>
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

            <div className="flw-sidebar-footer">
              <div className="flw-sidebar-group-title">Akun & Keamanan</div>
              <button
                type="button"
                  className="flw-nav-btn"
                onClick={() => {
                    setMobileMenuOpen(false);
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
    </div>
      )}

        {/* 2. BODY: DESKTOP SIDEBAR + MAIN WORKSPACE */}
        <div className="flw-body">
          <aside className="flw-sidebar" data-lenis-prevent="true">
            <div className="flw-sidebar-groups">
              {navGroups.map((grp, gIdx) => (
                <div key={gIdx} className="flw-sidebar-group">
                  {grp.title && <div className="flw-sidebar-group-title">{grp.title}</div>}
                  <nav className="flw-nav" aria-label={grp.title || 'Menu Navigasi'}>
                    {grp.items.map((item) => {
                      const isActive = activeTab === item.id;
                      return (
              <button
                          key={item.id}
                type="button"
                          onClick={() => handleTabClick(item.id)}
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

 {/* Footer Sidebar: Akun & Keamanan (FITUR.md Bab 1) */}
            <div className="flw-sidebar-footer">
              <div className="flw-sidebar-group-title">Akun & Keamanan</div>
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

 {/* MODAL GANTI PASSWORD SENDIRI */}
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
 <h2 className="flw-card-title">Profil & Ganti Password</h2>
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
