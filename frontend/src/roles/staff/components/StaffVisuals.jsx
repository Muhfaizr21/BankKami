import React, { useState, useRef, useEffect } from 'react';

/**
 * StaffVisuals.jsx - Komponen Visual Operasional, Enterprise Dropdown, Digital Scale Terminal,
 * & AI Vision Studio untuk Pengurus Pos RW (Role 2).
 */

export const QuickActionSvgIcon = ({ type }) => {
  switch (type) {
    case 'queue':
      return (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3v18" />
          <path d="M5 8h14" />
          <path d="M3 14l2-6 2 6a2 2 0 0 1-4 0Z" />
          <path d="M17 14l2-6 2 6a2 2 0 0 1-4 0Z" />
        </svg>
      );
    case 'manual':
      return (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 20h9" />
          <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
        </svg>
      );
    case 'history':
      return (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="16" y1="13" x2="8" y2="13" />
          <line x1="16" y1="17" x2="8" y2="17" />
        </svg>
      );
    case 'correction':
      return (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      );
    case 'members':
      return (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      );
    case 'report':
    default:
      return (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <polyline points="7 10 12 15 17 10" />
          <line x1="12" y1="15" x2="12" y2="3" />
        </svg>
      );
  }
};

/**
 * MaterialCategoryIcon - Ikon Vektor Spesifik untuk 4 Kategori Material Sampah Terpilah
 */
export const MaterialCategoryIcon = ({ code, color = '#1f8a4c' }) => {
  const c = (code || '').toUpperCase();
  if (c.includes('PAP') || c.includes('KERTAS')) {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
        <path d="m3.3 7 8.7 5 8.7-5" />
        <path d="M12 22V12" />
      </svg>
    );
  }
  if (c.includes('MET') || c.includes('KALENG')) {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="12" cy="5" rx="7" ry="3" />
        <path d="M5 5v14c0 1.66 3.13 3 7 3s7-1.34 7-3V5" />
        <path d="M5 12c0 1.66 3.13 3 7 3s7-1.34 7-3" />
      </svg>
    );
  }
  if (c.includes('GLS') || c.includes('KACA')) {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10 2h4" />
        <path d="M10 2v4.5L7 10.5V20a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-9.5l-3-4V2" />
        <path d="M7 15h10" />
      </svg>
    );
  }
  // Default: PET-01 Plastik PET
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 2h6v3H9z" />
      <path d="M8 8.5 9.5 5h5L16 8.5V20a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2Z" />
      <path d="M8 13h8" />
      <path d="M8 17h8" />
    </svg>
  );
};

/**
 * EnterpriseDropdown - Komponen Custom Select Dropdown Profesional pengganti native <select>
 * Dilengkapi pencarian instan, avatar/badge warna, sublabel metadata, & keyboard/click-outside handler.
 */
export const EnterpriseDropdown = ({
  value,
  onChange,
  options = [],
  placeholder = 'Pilih opsi...',
  searchable = false,
  searchPlaceholder = 'Ketik untuk mencari...',
  headerLabel = '',
  compact = false,
  alignRight = false,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const containerRef = useRef(null);

  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const selectedOption =
    options.find((opt) => opt.value === value) ||
    options.find((opt) => String(opt.value).includes(String(value))) ||
    options[0];

  const filteredOptions = query.trim()
    ? options.filter((opt) => {
        const hay = `${opt.label || ''} ${opt.sublabel || ''} ${opt.badge || ''} ${opt.code || ''}`.toLowerCase();
        return hay.includes(query.trim().toLowerCase());
      })
    : options;

  const showSearch = searchable || options.length > 5;

  return (
    <div
      ref={containerRef}
      className={`stf-dd-wrap ${compact ? 'is-compact' : ''} ${isOpen ? 'is-open' : ''}`}
    >
      <button
        type="button"
        className={`stf-dd-trigger ${isOpen ? 'is-open' : ''} ${compact ? 'is-compact' : ''}`}
        onClick={() => {
          setIsOpen((prev) => !prev);
          if (!isOpen) setQuery('');
        }}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        <div className="stf-dd-trigger-left">
          {selectedOption?.avatarText && (
            <span
              className="stf-dd-avatar"
              style={{ backgroundColor: selectedOption.avatarBg || '#1f7a46' }}
            >
              {selectedOption.avatarText}
            </span>
          )}
          {selectedOption?.dotColor && !selectedOption?.avatarText && (
            <span
              className="stf-dd-dot"
              style={{ backgroundColor: selectedOption.dotColor }}
            />
          )}
          {selectedOption?.code && !selectedOption?.avatarText && (
            <span
              className="stf-dd-code"
              style={{
                backgroundColor: selectedOption.codeBg || '#eef8f1',
                color: selectedOption.codeColor || '#1e5e36',
              }}
            >
              {selectedOption.code}
            </span>
          )}
          <div className="stf-dd-trigger-text">
            <div className="stf-dd-trigger-label">
              {selectedOption ? selectedOption.label : placeholder}
            </div>
            {selectedOption?.sublabel && !compact && (
              <div className="stf-dd-trigger-sub">{selectedOption.sublabel}</div>
            )}
          </div>
        </div>

        <div className="stf-dd-trigger-right">
          {selectedOption?.badge && (
            <span
              className="stf-dd-badge"
              style={{
                backgroundColor: selectedOption.badgeBg || '#eef8f1',
                color: selectedOption.badgeColor || '#186337',
              }}
            >
              {selectedOption.badge}
            </span>
          )}
          <span className={`stf-dd-chevron ${isOpen ? 'is-open' : ''}`}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </span>
        </div>
      </button>

      {isOpen && (
        <div
          className={`stf-dd-menu ${alignRight ? 'is-right' : ''}`}
          role="listbox"
        >
          {headerLabel && <div className="stf-dd-header">{headerLabel}</div>}

          {showSearch && (
            <div className="stf-dd-search-box">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#6d7e73" strokeWidth="2.3">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" x2="16.65" y1="21" y2="16.65" />
              </svg>
              <input
                type="text"
                className="stf-dd-search-input"
                placeholder={searchPlaceholder}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                autoFocus
              />
              {query && (
                <button
                  type="button"
                  className="stf-dd-search-clear"
                  onClick={() => setQuery('')}
                >
                  ✕
                </button>
              )}
            </div>
          )}

          <div className="stf-dd-list">
            {filteredOptions.length === 0 ? (
              <div className="stf-dd-empty">Tidak ada data yang cocok dengan "{query}"</div>
            ) : (
              filteredOptions.map((opt) => {
                const isSelected = selectedOption?.value === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    className={`stf-dd-option ${isSelected ? 'is-selected' : ''}`}
                    onClick={() => {
                      onChange(opt.value);
                      setIsOpen(false);
                    }}
                  >
                    <div className="stf-dd-option-left">
                      {opt.avatarText && (
                        <span
                          className="stf-dd-avatar"
                          style={{ backgroundColor: opt.avatarBg || '#1f7a46' }}
                        >
                          {opt.avatarText}
                        </span>
                      )}
                      {opt.dotColor && !opt.avatarText && (
                        <span
                          className="stf-dd-dot"
                          style={{ backgroundColor: opt.dotColor }}
                        />
                      )}
                      {opt.code && !opt.avatarText && (
                        <span
                          className="stf-dd-code"
                          style={{
                            backgroundColor: opt.codeBg || '#eef8f1',
                            color: opt.codeColor || '#1e5e36',
                          }}
                        >
                          {opt.code}
                        </span>
                      )}
                      <div className="stf-dd-option-text">
                        <div className="stf-dd-option-label">{opt.label}</div>
                        {opt.sublabel && (
                          <div className="stf-dd-option-sub">{opt.sublabel}</div>
                        )}
                      </div>
                    </div>

                    <div className="stf-dd-option-right">
                      {opt.badge && (
                        <span
                          className="stf-dd-badge"
                          style={{
                            backgroundColor: opt.badgeBg || '#eef8f1',
                            color: opt.badgeColor || '#186337',
                          }}
                        >
                          {opt.badge}
                        </span>
                      )}
                      {isSelected && (
                        <span className="stf-dd-check">
                          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="20 6 9 17 4 12" />
                          </svg>
                        </span>
                      )}
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
};

/**
 * EnterpriseToggleSwitch - Kartu Switch Interaktif Pengganti Checkbox Standar
 */
export const EnterpriseToggleSwitch = ({
  checked,
  onChange,
  title,
  subtitle,
  badgeText,
  variant = 'green', // 'green' | 'danger'
}) => {
  const isDanger = variant === 'danger';
  return (
    <div
      role="switch"
      aria-checked={Boolean(checked)}
      tabIndex={0}
      onClick={() => onChange(!checked)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onChange(!checked);
        }
      }}
      className={`stf-switch-card ${checked ? 'is-checked' : ''} ${isDanger ? 'is-danger' : ''}`}
    >
      <div className="stf-switch-left">
        <div className={`stf-switch-track ${checked ? 'is-on' : ''} ${isDanger ? 'is-danger' : ''}`}>
          <div className="stf-switch-thumb" />
        </div>
        <div>
          <div className="stf-switch-title">{title}</div>
          {subtitle && <div className="stf-switch-sub">{subtitle}</div>}
        </div>
      </div>
      {badgeText && (
        <span className={`stf-switch-badge ${checked ? 'is-on' : ''} ${isDanger ? 'is-danger' : ''}`}>
          {badgeText}
        </span>
      )}
    </div>
  );
};

export const WasteIllustrationSvg = ({ category, isManual }) => {
  if (isManual) {
    return (
      <svg width="110" height="90" viewBox="0 0 120 96" fill="none">
        <rect x="18" y="64" width="84" height="16" rx="4" fill="#1e4631" stroke="#4ade80" strokeWidth="1.5" />
        <rect x="34" y="24" width="52" height="40" rx="6" fill="#143322" stroke="#86efac" strokeWidth="1.5" />
        <circle cx="60" cy="44" r="13" fill="#0b1f14" stroke="#4ade80" strokeWidth="1.5" />
        <line x1="60" y1="44" x2="68" y2="36" stroke="#fbbf24" strokeWidth="2" strokeLinecap="round" />
        <text x="60" y="75" textAnchor="middle" fill="#a7f3d0" fontSize="8" fontWeight="700">MEJA TIMBANG POS</text>
      </svg>
    );
  }

  const catLower = (category || '').toLowerCase();
  if (catLower.includes('kertas') || catLower.includes('kardus')) {
    return (
      <svg width="120" height="95" viewBox="0 0 120 96" fill="none">
        <path d="M24 58L60 74L96 58L60 42L24 58Z" fill="#b45309" fillOpacity="0.45" stroke="#fbbf24" strokeWidth="1.5" />
        <path d="M24 44L60 60L96 44L60 28L24 44Z" fill="#d97706" fillOpacity="0.6" stroke="#fde68a" strokeWidth="1.5" />
        <path d="M28 32L60 46L92 32L60 18L28 32Z" fill="#f59e0b" fillOpacity="0.75" stroke="#fef3c7" strokeWidth="1.5" />
        <line x1="42" y1="24" x2="78" y2="54" stroke="#78350f" strokeWidth="1.5" strokeDasharray="3 2" />
      </svg>
    );
  }
  if (catLower.includes('kaleng') || catLower.includes('logam') || catLower.includes('aluminium')) {
    return (
      <svg width="115" height="95" viewBox="0 0 120 96" fill="none">
        <rect x="28" y="26" width="28" height="46" rx="6" fill="#475569" stroke="#cbd5e1" strokeWidth="1.6" />
        <ellipse cx="42" cy="28" rx="13" ry="4" fill="#94a3b8" />
        <rect x="62" y="32" width="28" height="42" rx="6" fill="#334155" stroke="#e2e8f0" strokeWidth="1.6" />
        <ellipse cx="76" cy="34" rx="13" ry="4" fill="#cbd5e1" />
      </svg>
    );
  }
  if (catLower.includes('kaca') || catLower.includes('beling')) {
    return (
      <svg width="115" height="95" viewBox="0 0 120 96" fill="none">
        <path d="M42 20H50V32L56 42V74H36V42L42 32V20Z" fill="#065f46" fillOpacity="0.7" stroke="#6ee7b7" strokeWidth="1.6" />
        <path d="M70 24H78V36L83 45V74H65V45L70 36V24Z" fill="#047857" fillOpacity="0.7" stroke="#a7f3d0" strokeWidth="1.6" />
      </svg>
    );
  }

  // Default: Plastik PET Bening
  return (
    <svg width="115" height="95" viewBox="0 0 120 96" fill="none">
      <rect x="33" y="28" width="22" height="46" rx="7" fill="#0284c7" fillOpacity="0.38" stroke="#7dd3fc" strokeWidth="1.6" />
      <rect x="40" y="20" width="8" height="7" rx="2" fill="#38bdf8" />
      <rect x="64" y="32" width="22" height="42" rx="7" fill="#0369a1" fillOpacity="0.48" stroke="#bae6fd" strokeWidth="1.6" />
      <rect x="71" y="24" width="8" height="7" rx="2" fill="#7dd3fc" />
    </svg>
  );
};

/**
 * DepositPhotoPreview - Studio Pemeriksaan Bukti Foto Warga & Forensik pHash (FR-31, FR-35)
 */
export const DepositPhotoPreview = ({ item }) => {
  if (!item) return null;

  const confPct = Math.round((item.confidence || 0) * 100);
  const isLowConf = (item.confidence || 0) < 0.7;
  const bboxClass = item.isDuplicate
    ? 'stf-bbox-overlay is-danger'
    : isLowConf
      ? 'stf-bbox-overlay is-warn'
      : 'stf-bbox-overlay';

  return (
    <div className="stf-vision-studio">
      <div className="stf-vision-topbar">
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span
            style={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              backgroundColor: item.isDuplicate ? '#f87171' : isLowConf ? '#fbbf24' : '#4ade80',
            }}
          />
          <span style={{ fontSize: 11.5, fontWeight: 700, color: '#d5ece0' }}>
            {item.isManual ? 'Pencatatan Fisik Meja Timbang (FR-34)' : `Bukti Foto Warga: ${item.photoName || 'setoran_warga.jpg'}`}
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
          <span
            style={{
              fontSize: 10.5,
              fontWeight: 800,
              padding: '2px 9px',
              borderRadius: 9999,
              backgroundColor: item.isDuplicate
                ? 'rgba(239, 68, 68, 0.25)'
                : isLowConf
                  ? 'rgba(245, 158, 11, 0.25)'
                  : 'rgba(34, 197, 94, 0.25)',
              color: item.isDuplicate ? '#fca5a5' : isLowConf ? '#fde68a' : '#86efac',
              border: '1px solid rgba(255,255,255,0.12)',
            }}
          >
            {item.isManual ? 'Timbangan Langsung (100%)' : `AI Confidence: ${confPct}% (Ambang 70%)`}
          </span>
          <span
            style={{
              fontSize: 10,
              fontWeight: 700,
              padding: '2px 7px',
              borderRadius: 6,
              backgroundColor: 'rgba(255,255,255,0.1)',
              color: '#b8d4c5',
              fontFamily: 'monospace',
            }}
          >
            OCC v{item.version || 1}
          </span>
        </div>
      </div>

      <div className="stf-vision-canvas">
        {/* Visual Photo Frame with AI Bounding Box */}
        <div className="stf-photo-frame">
          <WasteIllustrationSvg category={item.category} isManual={item.isManual} />
          <div className={bboxClass}>
            <span className="stf-bbox-tag">
              {item.category} • {confPct}%
            </span>
          </div>
        </div>

        {/* Technical Metadata & pHash Forensics */}
        <div className="stf-vision-meta">
          <div className="stf-meta-grid">
            <div className="stf-meta-box">
              <div className="stf-meta-label">Prediksi Kategori AI</div>
              <div className="stf-meta-val" style={{ color: '#86efac' }}>{item.category}</div>
            </div>
            <div className="stf-meta-box">
              <div className="stf-meta-label">Estimasi Berat AI</div>
              <div className="stf-meta-val">{item.estimatedWeightKg} kg</div>
            </div>
            <div className="stf-meta-box">
              <div className="stf-meta-label">Forensik pHash (FR-35)</div>
              <div
                className="stf-meta-val"
                style={{ fontSize: 11.5, color: item.isDuplicate ? '#fca5a5' : '#a7f3d0' }}
              >
                {item.pHashDistance}
              </div>
            </div>
            <div className="stf-meta-box">
              <div className="stf-meta-label">Sidik SHA-256</div>
              <div className="stf-meta-val" style={{ fontSize: 11, fontFamily: 'monospace', color: '#cbd5e1' }}>
                {item.sha256 ? item.sha256.slice(0, 16) : 'e3b0c442...114a'}
              </div>
            </div>
          </div>

          {/* Side-by-Side Comparison Banner if Duplicate Detected */}
          {item.isDuplicate && (
            <div
              style={{
                backgroundColor: 'rgba(220, 38, 38, 0.22)',
                border: '1px solid rgba(248, 113, 113, 0.45)',
                borderRadius: 10,
                padding: '7px 10px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: 8,
                fontSize: 11,
                color: '#fecaca',
              }}
            >
              <span>
                <strong>Komparasi Duplikat:</strong> Identik 98% dengan arsip <code>SET-2026-004</code> (14 hari lalu).
              </span>
              <span style={{ fontWeight: 800, color: '#fca5a5', whiteSpace: 'nowrap' }}>Jarak Hamming: 2</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
