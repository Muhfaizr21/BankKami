import React, { useState } from 'react';

/**
 * AuthInputField
 * Komponen input berbentuk kapsul (pill) dengan toggle visibilitas password (ikon mata)
 * dan pesan validasi aksesibel sesuai referensi desain Messimo.
 */
const AuthInputField = ({
  id,
  name,
  type = 'text',
  placeholder,
  value,
  onChange,
  error,
  autoComplete,
  disabled = false,
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === 'password';
  const resolvedType = isPassword ? (showPassword ? 'text' : 'password') : type;

  return (
    <div style={{ width: '100%', marginBottom: error ? 10 : 12 }}>
      <label htmlFor={id} className="sr-only">
        {placeholder}
      </label>
      <div style={{ position: 'relative', width: '100%' }}>
        <input
          id={id}
          name={name}
          type={resolvedType}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          autoComplete={autoComplete}
          disabled={disabled}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          style={{
            width: '100%',
            height: 46,
            borderRadius: 9999,
            border: error ? '1.5px solid #d9534f' : '1.5px solid #e2e5e0',
            backgroundColor: disabled ? '#f5f6f4' : '#ffffff',
            color: '#222522',
            fontSize: 13.5,
            fontFamily: 'var(--font-inter)',
            padding: isPassword ? '0 44px 0 20px' : '0 20px',
            outline: 'none',
            transition: 'border-color 160ms ease, box-shadow 160ms ease',
          }}
          onFocus={(e) => {
            if (!error) {
              e.currentTarget.style.borderColor = '#8ed462';
              e.currentTarget.style.boxShadow = '0 0 0 3px rgba(142, 212, 98, 0.2)';
            }
          }}
          onBlur={(e) => {
            if (!error) {
              e.currentTarget.style.borderColor = '#e2e5e0';
              e.currentTarget.style.boxShadow = 'none';
            }
          }}
        />

        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
            style={{
              position: 'absolute',
              right: 12,
              top: '50%',
              transform: 'translateY(-50%)',
              width: 30,
              height: 30,
              borderRadius: '50%',
              border: 'none',
              background: 'transparent',
              color: '#888d87',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: 0,
            }}
          >
            {showPassword ? (
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                <line x1="1" y1="1" x2="23" y2="23" />
              </svg>
            ) : (
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            )}
          </button>
        )}
      </div>

      {error && (
        <p
          id={`${id}-error`}
          role="alert"
          style={{
            margin: '5px 0 0 16px',
            fontSize: 11.5,
            color: '#c93b37',
            fontWeight: 500,
            textAlign: 'left',
          }}
        >
          {error}
        </p>
      )}
    </div>
  );
};

export default AuthInputField;
