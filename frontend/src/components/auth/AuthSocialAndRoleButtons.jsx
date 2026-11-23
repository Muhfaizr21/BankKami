import React from 'react';
import { DEMO_ROLE_ACCOUNTS } from '../../constants/authConstants';

/**
 * AuthSocialAndRoleButtons
 * Menampilkan 3 tombol ikon kotak bulat hijau muda (seperti referensi Messimo: Google, SSO Kelurahan, GitHub)
 * ditambah pemilih cepat 4 Role Bankami (Anggota, Pengurus, Koordinator RT/RW, Superadmin)
 * agar tim dan penguji dapat langsung mencoba login per role dalam 1 klik.
 */
const AuthSocialAndRoleButtons = ({
  activeMode,
  selectedRole,
  onSelectQuickRole,
  onQuickProviderClick,
}) => {
  const squareBtnStyle = {
    width: 44,
    height: 44,
    borderRadius: 13,
    backgroundColor: '#ebf7df',
    border: '1px solid transparent',
    color: '#1e241b',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'transform 140ms ease, background-color 140ms ease',
  };

  return (
    <div style={{ width: '100%', marginTop: 16 }}>
      {/* Divider Label matching reference "or sign up with" */}
      <p
        style={{
          fontSize: 12,
          color: '#4e524d',
          fontWeight: 500,
          textAlign: 'center',
          margin: '0 0 12px',
        }}
      >
        {activeMode === 'register' ? 'atau daftar cepat dengan' : 'atau masuk cepat dengan'}
      </p>

      {/* 3 Soft-Green Rounded-Square Buttons from Reference */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 12,
          marginBottom: 14,
        }}
      >
        {/* 1. Google */}
        <button
          type="button"
          style={squareBtnStyle}
          title="Lanjutkan dengan Google Warga"
          aria-label="Lanjutkan dengan Google"
          onClick={() => onQuickProviderClick('Google')}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = '#ddf2c7';
            e.currentTarget.style.transform = 'translateY(-1px)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = '#ebf7df';
            e.currentTarget.style.transform = 'translateY(0)';
          }}
        >
          <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
            <path d="M21.35 11.1h-9.17v2.73h6.51c-.33 3.81-3.5 5.44-6.5 5.44C8.36 19.27 5 16.25 5 12c0-4.1 3.2-7.27 7.2-7.27 3.09 0 4.9 1.97 4.9 1.97L19 4.72S16.56 2 12.1 2C6.42 2 2.03 6.8 2.03 12c0 5.05 4.13 10 10.22 10 5.35 0 9.25-3.67 9.25-9.09 0-1.15-.15-1.81-.15-1.81Z" />
          </svg>
        </button>

        {/* 2. Portal Pos RW / Kelurahan (4-Grid Icon matching reference) */}
        <button
          type="button"
          style={squareBtnStyle}
          title="SSO Pos Bank Sampah Kelurahan"
          aria-label="SSO Pos Bank Sampah Kelurahan"
          onClick={() => onQuickProviderClick('SSO Pos Kelurahan')}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = '#ddf2c7';
            e.currentTarget.style.transform = 'translateY(-1px)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = '#ebf7df';
            e.currentTarget.style.transform = 'translateY(0)';
          }}
        >
          <svg width="16" height="16" viewBox="0 0 20 20" fill="currentColor">
            <rect x="2" y="2" width="7" height="7" rx="1.5" />
            <rect x="11" y="2" width="7" height="7" rx="1.5" />
            <rect x="2" y="11" width="7" height="7" rx="1.5" />
            <rect x="11" y="11" width="7" height="7" rx="1.5" />
          </svg>
        </button>

        {/* 3. GitHub Rokettower */}
        <button
          type="button"
          style={squareBtnStyle}
          title="GitHub Tim Rokettower"
          aria-label="Lanjutkan dengan GitHub"
          onClick={() => onQuickProviderClick('GitHub')}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = '#ddf2c7';
            e.currentTarget.style.transform = 'translateY(-1px)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = '#ebf7df';
            e.currentTarget.style.transform = 'translateY(0)';
          }}
        >
          <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
          </svg>
        </button>
      </div>

      {/* 4 Role Quick-Fill Pills (1-Click Demo per Role sesuai PRD) */}
      <div
        style={{
          backgroundColor: '#f7faf4',
          border: '1px solid #e4eedb',
          borderRadius: 16,
          padding: '8px 10px',
          marginBottom: 14,
        }}
      >
        <div
          style={{
            fontSize: 10.5,
            color: '#626860',
            fontWeight: 600,
            textTransform: 'uppercase',
            letterSpacing: '0.04em',
            textAlign: 'center',
            marginBottom: 6,
          }}
        >
          Simulasi 1-Klik Akun 4 Role Pilot
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 5,
          }}
        >
          {DEMO_ROLE_ACCOUNTS.map((acct) => {
            const isSelected = selectedRole === acct.role;
            return (
              <button
                key={acct.role}
                type="button"
                onClick={() => onSelectQuickRole(acct)}
                style={{
                  padding: '5px 4px',
                  borderRadius: 9999,
                  fontSize: 11,
                  fontWeight: isSelected ? 700 : 500,
                  border: isSelected ? '1.5px solid #5ea832' : '1px solid #dce6d3',
                  backgroundColor: isSelected ? '#9be15d' : '#ffffff',
                  color: '#1e241b',
                  transition: 'all 120ms ease',
                }}
              >
                {acct.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default AuthSocialAndRoleButtons;
