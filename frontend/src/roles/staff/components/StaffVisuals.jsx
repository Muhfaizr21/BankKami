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
              <div className="stf-meta-label">Prediksi CNN (TrashNet-FT)</div>
              <div className="stf-meta-val" style={{ color: '#86efac' }}>{item.category}</div>
            </div>
            <div className="stf-meta-box">
              <div className="stf-meta-label">Estimasi Berat AI</div>
              <div className="stf-meta-val">{item.estimatedWeightKg} kg</div>
            </div>
            <div className="stf-meta-box">
              <div className="stf-meta-label">Forensik pHash & TrashNet (FR-51)</div>
              <div
                className="stf-meta-val"
                style={{ fontSize: 11.5, color: item.isDuplicate ? '#fca5a5' : '#a7f3d0' }}
              >
                {item.pHashDistance} • Lolos Blacklist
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

/**
 * Staff5W1HAnalyticsMatrix - Studio Visualisasi Chart Analitik Kinerja Operasional Enterprise
 * Menggunakan Real SVG Coordinate Chart (Bezier Area/Line Chart, Grouped Column Chart dengan Y-Axis & Gridlines,
 * Threshold Scatter Plot, serta 6-Axis Hexagonal Radar Polygon) yang bersih, modern, dan interaktif.
 */
export const Staff5W1HAnalyticsMatrix = ({
  queue = [],
  historyList = [],
  corrections = [],
  membersList = [],
  totalWeightToday = 48.2,
  setActiveTab,
  openPriorityQueue,
}) => {
  const [activeTab5W, setActiveTab5W] = useState('WHEN');
  const [hoveredIdx, setHoveredIdx] = useState(2);

  const countPerluPerhatian = queue.filter((q) => q.priorityGroup === 'PERLU_PERHATIAN').length;
  const countDuplikat = queue.filter((q) => q.priorityGroup === 'INDIKASI_DUPLIKAT').length;
  const pendingCorrections = corrections.filter((c) => c.status === 'Diajukan').length;

  // 6 Dimensi Kinerja Operasional untuk Strip & Radar Polygon
  const dimensions = [
    {
      id: 'WHAT',
      tag: 'Material',
      title: 'Kategori Material',
      metric: `${totalWeightToday.toFixed(1)} kg`,
      sub: 'Kertas 46% • PET 38%',
      score: 92,
      color: '#16a34a',
      actionLabel: 'Buka Rekap Laporan →',
      onAction: () => setActiveTab && setActiveTab('report'),
    },
    {
      id: 'WHO',
      tag: 'Warga',
      title: 'Partisipasi Warga',
      metric: `${membersList.length || 6} Warga`,
      sub: '67% AI • 33% Lansia',
      score: 88,
      color: '#2563eb',
      actionLabel: 'Buka Buku Anggota →',
      onAction: () => setActiveTab && setActiveTab('members'),
    },
    {
      id: 'WHEN',
      tag: 'Waktu',
      title: 'Waktu Sesi',
      metric: '09:00 WIB',
      sub: 'Puncak 16.4 kg / sesi',
      score: 95,
      color: '#0d9488',
      actionLabel: 'Lihat Riwayat Sesi →',
      onAction: () => setActiveTab && setActiveTab('history'),
    },
    {
      id: 'WHERE',
      tag: 'Wilayah',
      title: 'Sebaran Wilayah RT',
      metric: '5 Wilayah RT',
      sub: 'RT 02 & RT 03 (67%)',
      score: 85,
      color: '#d97706',
      actionLabel: 'Filter Wilayah RT →',
      onAction: () => setActiveTab && setActiveTab('members'),
    },
    {
      id: 'WHY',
      tag: 'Akurasi',
      title: 'Akurasi Model AI',
      metric: '93.8% Akurat',
      sub: `${countPerluPerhatian} Low-Light • ${countDuplikat} pHash`,
      score: 91,
      color: '#e11d48',
      actionLabel: 'Periksa Antrean →',
      onAction: () => (openPriorityQueue ? openPriorityQueue('ALL') : setActiveTab && setActiveTab('queue')),
    },
    {
      id: 'HOW',
      tag: 'Layanan',
      title: 'Efisiensi Layanan',
      metric: '1.4 Menit',
      sub: `OCC v1 • ${pendingCorrections} Tiket Koreksi`,
      score: 96,
      color: '#7c3aed',
      actionLabel: 'Tiket Maker-Checker →',
      onAction: () => setActiveTab && setActiveTab('correction'),
    },
  ];

  const currentDim = dimensions.find((d) => d.id === activeTab5W) || dimensions[2];

  // Dataset untuk Chart SVG Koordinat (X, Y)
  const chartDatasets = {
    WHEN: {
      headline: 'Kurva Kronologis Tonase Fisik vs Estimasi AI (Sesi Pagi)',
      subtitle: 'Perbandingan real-time kurva berat timbangan duduk fisik (garis hijau solid) dengan prediksi awal AI (garis putus-putus) per 30 menit.',
      yLabels: ['20 kg', '15 kg', '10 kg', '5 kg', '0 kg'],
      yMax: 20,
      unit: 'kg',
      seriesAName: 'Timbangan Duduk Fisik (kg)',
      seriesBName: 'Estimasi Kamera AI (kg)',
      points: [
        { label: '08:00', valA: 6.2, valB: 5.9, meta: '3 Setoran • Sesi Buka' },
        { label: '08:30', valA: 11.4, valB: 11.8, meta: '4 Setoran • Gelombang 1' },
        { label: '09:00', valA: 16.4, valB: 15.7, meta: '6 Setoran • Puncak Kedatangan' },
        { label: '09:30', valA: 8.1, valB: 8.4, meta: '4 Setoran • Stabil' },
        { label: '10:00', valA: 3.9, valB: 4.1, meta: '2 Setoran • Menjelang Tutup' },
        { label: '10:30', valA: 2.2, valB: 2.2, meta: '1 Setoran • Penutupan Buku' },
      ],
    },
    WHAT: {
      headline: 'Komparasi Tonase Fisik vs Estimasi AI per Kategori Material',
      subtitle: 'Evaluasi berat aktual timbangan duduk terhadap estimasi citra AI pada 4 jenis material anorganik terpilah.',
      yLabels: ['25 kg', '20 kg', '15 kg', '10 kg', '0 kg'],
      yMax: 25,
      unit: 'kg',
      seriesAName: 'Berat Timbangan Fisik (kg)',
      seriesBName: 'Prediksi Awal AI (kg)',
      points: [
        { label: 'Kertas & Kardus', valA: 22.1, valB: 22.8, meta: '46% Porsi • Potongan tara lembap 0.7 kg' },
        { label: 'Plastik PET', valA: 18.4, valB: 18.1, meta: '38% Porsi • Botol bersih terpilah' },
        { label: 'Kaleng Logam', valA: 5.2, valB: 5.4, meta: '11% Porsi • Aluminium padat' },
        { label: 'Kaca / Beling', valA: 2.5, valB: 2.5, meta: '5% Porsi • Botol utuh' },
      ],
    },
    WHO: {
      headline: 'Distribusi Saldo Tabungan & Aktivitas Penyetor Utama Pos RW 04',
      subtitle: 'Perbandingan akumulasi saldo terverifikasi (kg) dan total frekuensi setoran per anggota aktif (Kamera AI & Lansia Manual).',
      yLabels: ['25 kg', '20 kg', '15 kg', '10 kg', '0 kg'],
      yMax: 25,
      unit: 'kg',
      seriesAName: 'Saldo Terverifikasi (kg)',
      seriesBName: 'Jumlah Transaksi Setoran',
      points: [
        { label: 'Pak Rahmat', valA: 22.4, valB: 15, meta: 'ANG-019 • RT 03 • Kamera AI' },
        { label: 'Mbah Joyo', valA: 18.0, valB: 11, meta: 'ANG-099 • RT 01 • Lansia Manual (FR-34)' },
        { label: 'Bu Sari', valA: 14.8, valB: 12, meta: 'ANG-041 • RT 02 • Kamera AI' },
        { label: 'Ibu Dewi', valA: 11.2, valB: 8, meta: 'ANG-052 • RT 04 • Kamera AI' },
        { label: 'Pak Hendra', valA: 7.4, valB: 5, meta: 'ANG-064 • RT 02 • Lansia Manual (FR-34)' },
        { label: 'Budi Santoso', valA: 5.2, valB: 4, meta: 'ANG-088 • RT 05 • Kamera AI' },
      ],
    },
    WHERE: {
      headline: 'Sebaran Spasial Tonase & Tingkat Partisipasi Wilayah (RT 01 – RT 05)',
      subtitle: 'Pemetaan kontribusi berat sampah (kg) dan persentase keaktifan warga per Rukun Tetangga di Pos RW 04 Melati.',
      yLabels: ['20 kg', '15 kg', '10 kg', '5 kg', '0 kg'],
      yMax: 20,
      unit: 'kg',
      seriesAName: 'Tonase Terkumpul (kg)',
      seriesBName: 'Skor Partisipasi RT (skala 20)',
      points: [
        { label: 'RT 01 (Balai)', valA: 7.4, valB: 11.0, meta: '15% Tonase • Prioritas Warga Lansia' },
        { label: 'RT 02 (Melati)', valA: 18.5, valB: 17.6, meta: '38% Tonase • Kontributor Tertinggi' },
        { label: 'RT 03 (Timur)', valA: 14.2, valB: 15.2, meta: '29% Tonase • Pertumbuhan +14%' },
        { label: 'RT 04 (Masjid)', valA: 5.1, valB: 9.4, meta: '11% Tonase • Sesi Pagi' },
        { label: 'RT 05 (Lapangan)', valA: 3.0, valB: 6.8, meta: '7% Tonase • Sosialisasi Baru' },
      ],
    },
    WHY: {
      headline: 'Evaluasi Skor Kepercayaan AI (Confidence) vs Ambang Batas 70% (FR-22)',
      subtitle: 'Distribusi tingkat kepercayaan kamera AI per kode setoran terhadap ambang batas verifikasi otomatis 70%.',
      yLabels: ['100%', '75%', '50%', '25%', '0%'],
      yMax: 100,
      unit: '%',
      seriesAName: 'Skor Kepercayaan AI (%)',
      seriesBName: 'Ambang Batas Minimum (70%)',
      points: [
        { label: 'SET-012', valA: 95, valB: 70, meta: 'Bu Sari • Lolos Konfirmasi Fisik (1.8 kg)' },
        { label: 'SET-014', valA: 62, valB: 70, meta: 'Bu Sari • < 70% Pencahayaan Redup (FR-22)' },
        { label: 'SET-015', valA: 94, valB: 70, meta: 'Pak Rahmat • Lolos Verifikasi Citra (2.4 kg)' },
        { label: 'SET-016', valA: 92, valB: 70, meta: 'Budi Santoso • Indikasi Duplikat pHash Jarak 2' },
        { label: 'SET-017', valA: 89, valB: 70, meta: 'Ibu Dewi • Lolos Verifikasi Citra (2.0 kg)' },
        { label: 'MAN-010', valA: 100, valB: 70, meta: 'Mbah Joyo • Timbangan Manual Meja Pos (FR-34)' },
      ],
    },
    HOW: {
      headline: 'Efisiensi Konversi Pipeline Operasional & Kepatuhan SLA Meja Pos',
      subtitle: 'Tingkat keberhasilan pemrosesan di setiap gerbang kontrol dari akuisisi citra hingga pembukuan mutasi ACID.',
      yLabels: ['100%', '75%', '50%', '25%', '0%'],
      yMax: 100,
      unit: '%',
      seriesAName: 'Tingkat Konversi Tahapan (%)',
      seriesBName: 'Target SLA Standar (90%)',
      points: [
        { label: '1. Akuisisi', valA: 100, valB: 90, meta: '20 Setoran Masuk (Kamera AI & Manual)' },
        { label: '2. Cek SHA/pHash', valA: 95, valB: 90, meta: '19 Lolos Unik • 1 Indikasi Duplikat' },
        { label: '3. AI Threshold', valA: 88, valB: 90, meta: '17 Skor >= 0.70 • 1 Perlu Perhatian' },
        { label: '4. Timbang OCC', valA: 82, valB: 90, meta: '16 Selesai Ditimbang • 4 Antrean Aktif' },
        { label: '5. Mutasi ACID', valA: 100, valB: 90, meta: '100% Terkunci Append-Only & Dual-Control' },
      ],
    },
  };

  const activeData = chartDatasets[activeTab5W] || chartDatasets.WHEN;
  const pts = activeData.points;
  const safeHoverIdx = hoveredIdx < pts.length ? hoveredIdx : 0;
  const activePoint = pts[safeHoverIdx] || pts[0];

  // Kalkulasi Koordinat SVG Canvas (ViewBox 620 x 220)
  const chartLeft = 48;
  const chartRight = 592;
  const chartTop = 24;
  const chartBottom = 180;
  const chartWidth = chartRight - chartLeft;
  const chartHeight = chartBottom - chartTop;

  const coordsA = pts.map((p, i) => {
    const x = chartLeft + (i * chartWidth) / Math.max(1, pts.length - 1);
    const y = chartBottom - (Math.min(activeData.yMax, p.valA) / activeData.yMax) * chartHeight;
    return { x, y, ...p };
  });

  const coordsB = pts.map((p, i) => {
    const x = chartLeft + (i * chartWidth) / Math.max(1, pts.length - 1);
    const y = chartBottom - (Math.min(activeData.yMax, p.valB) / activeData.yMax) * chartHeight;
    return { x, y, ...p };
  });

  // Buat Smooth Cubic Bezier Path untuk Kurva
  const buildSmoothPath = (coords) => {
    if (coords.length === 0) return '';
    if (coords.length === 1) return `M ${coords[0].x} ${coords[0].y}`;
    let d = `M ${coords[0].x} ${coords[0].y}`;
    for (let i = 0; i < coords.length - 1; i += 1) {
      const curr = coords[i];
      const next = coords[i + 1];
      const cpx1 = curr.x + (next.x - curr.x) * 0.42;
      const cpy1 = curr.y;
      const cpx2 = curr.x + (next.x - curr.x) * 0.58;
      const cpy2 = next.y;
      d += ` C ${cpx1} ${cpy1}, ${cpx2} ${cpy2}, ${next.x} ${next.y}`;
    }
    return d;
  };

  const linePathA = buildSmoothPath(coordsA);
  const linePathB = buildSmoothPath(coordsB);
  const areaPathA = `${linePathA} L ${coordsA[coordsA.length - 1].x} ${chartBottom} L ${coordsA[0].x} ${chartBottom} Z`;

  // Kalkulasi 6 Titik Polygon Radar 5W+1H (Center 130, 115, Radius 76)
  const radarCx = 130;
  const radarCy = 115;
  const radarR = 74;
  const radarVertices = dimensions.map((d, i) => {
    const angle = (Math.PI * 2 * i) / 6 - Math.PI / 2;
    const ratio = d.score / 100;
    const x = radarCx + Math.cos(angle) * radarR * ratio;
    const y = radarCy + Math.sin(angle) * radarR * ratio;
    const outerX = radarCx + Math.cos(angle) * radarR;
    const outerY = radarCy + Math.sin(angle) * radarR;
    const labelX = radarCx + Math.cos(angle) * (radarR + 25);
    const labelY = radarCy + Math.sin(angle) * (radarR + 18);
    return { ...d, x, y, outerX, outerY, labelX, labelY };
  });

  const radarPolygonPoints = radarVertices.map((v) => `${v.x.toFixed(1)},${v.y.toFixed(1)}`).join(' ');
  const buildHexRing = (scale) =>
    dimensions
      .map((_, i) => {
        const angle = (Math.PI * 2 * i) / 6 - Math.PI / 2;
        const x = radarCx + Math.cos(angle) * radarR * scale;
        const y = radarCy + Math.sin(angle) * radarR * scale;
        return `${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(' ');

  return (
    <section className="stf-5w1h-studio">
      {/* Top Bar: Title + 6 Interactive Dimension Switcher Pills */}
      <div className="stf-5w1h-topbar">
        <div>
          <div className="stf-5w1h-kicker">
            <span className="stf-5w1h-live-dot" />
            <span>METRIK & DISTRIBUSI OPERASIONAL • POS RW 04 MELATI</span>
          </div>
          <h2 className="stf-5w1h-main-title">{activeData.headline}</h2>
          <p className="stf-5w1h-main-sub">{activeData.subtitle}</p>
        </div>

        <div className="stf-5w1h-pill-nav" role="tablist">
          {dimensions.map((d) => {
            const isSelected = activeTab5W === d.id;
            return (
              <button
                key={d.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  setActiveTab5W(d.id);
                  setHoveredIdx(0);
                }}
                className={`stf-5w1h-nav-btn ${isSelected ? 'is-active' : ''}`}
                style={
                  isSelected
                    ? { backgroundColor: d.color, borderColor: d.color, color: '#ffffff' }
                    : undefined
                }
              >
                <span
                  style={{
                    width: 7,
                    height: 7,
                    borderRadius: '50%',
                    backgroundColor: isSelected ? '#ffffff' : d.color,
                    display: 'inline-block',
                    flexShrink: 0,
                  }}
                />
                <span>{d.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Studio Body: Left Interactive Coordinate SVG Chart + Right 6-Axis Radar Polygon */}
      <div className="stf-5w1h-workbench">
        {/* KIRI: Real Coordinate SVG Area/Line & Column Chart */}
        <div className="stf-5w1h-canvas-card">
          <div className="stf-5w1h-canvas-toolbar">
            <div className="stf-5w1h-legend">
              <span className="stf-5w1h-legend-item">
                <span className="stf-5w1h-legend-swatch" style={{ backgroundColor: currentDim.color }} />
                {activeData.seriesAName}
              </span>
              <span className="stf-5w1h-legend-item">
                <span
                  className="stf-5w1h-legend-swatch is-dashed"
                  style={{ borderColor: '#64748b' }}
                />
                {activeData.seriesBName}
              </span>
            </div>

            {/* Active Point Inspection Pill */}
            <div className="stf-5w1h-tooltip-pill">
              <strong>{activePoint.label}:</strong>
              <span style={{ color: currentDim.color, fontWeight: 800 }}>
                {activePoint.valA} {activeData.unit}
              </span>
              <span className="stf-5w1h-tooltip-meta">({activePoint.meta})</span>
            </div>
          </div>

          {/* Interactive SVG Coordinate Chart */}
          <div className="stf-5w1h-svg-container">
            <svg
              viewBox="0 0 620 215"
              className="stf-5w1h-svg"
              role="img"
              aria-label={activeData.headline}
            >
              <defs>
                <linearGradient id="stfAreaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={currentDim.color} stopOpacity="0.28" />
                  <stop offset="85%" stopColor={currentDim.color} stopOpacity="0.03" />
                  <stop offset="100%" stopColor={currentDim.color} stopOpacity="0.0" />
                </linearGradient>
                <linearGradient id="stfColGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={currentDim.color} stopOpacity="0.9" />
                  <stop offset="100%" stopColor={currentDim.color} stopOpacity="0.55" />
                </linearGradient>
              </defs>

              {/* Horizontal Gridlines & Y-Axis Labels */}
              {activeData.yLabels.map((lbl, idx) => {
                const y = chartTop + (idx * chartHeight) / (activeData.yLabels.length - 1);
                return (
                  <g key={lbl}>
                    <line
                      x1={chartLeft}
                      y1={y}
                      x2={chartRight}
                      y2={y}
                      stroke={idx === activeData.yLabels.length - 1 ? '#cbd5e1' : '#e2e8f0'}
                      strokeDasharray={idx === activeData.yLabels.length - 1 ? undefined : '4 4'}
                      strokeWidth="1"
                    />
                    <text
                      x={chartLeft - 8}
                      y={y + 4}
                      textAnchor="end"
                      fontSize="10"
                      fontWeight="600"
                      fill="#64748b"
                    >
                      {lbl}
                    </text>
                  </g>
                );
              })}

              {/* Subtle Vertical Guide Columns & Bars */}
              {coordsA.map((pt, idx) => {
                const isHover = idx === safeHoverIdx;
                const barW = 28;
                const barH = Math.max(4, chartBottom - pt.y);
                return (
                  <g
                    key={pt.label}
                    style={{ cursor: 'pointer' }}
                    onMouseEnter={() => setHoveredIdx(idx)}
                    onClick={() => setHoveredIdx(idx)}
                  >
                    {/* Hover Highlight Band */}
                    {isHover && (
                      <rect
                        x={pt.x - 24}
                        y={chartTop}
                        width="48"
                        height={chartHeight}
                        rx="8"
                        fill={currentDim.color}
                        fillOpacity="0.06"
                      />
                    )}

                    {/* Translucent Column Bar Behind Curve */}
                    <rect
                      x={pt.x - barW / 2}
                      y={pt.y}
                      width={barW}
                      height={barH}
                      rx="6"
                      fill="url(#stfColGrad)"
                      fillOpacity={isHover ? 0.38 : 0.16}
                    />

                    {/* X-Axis Category/Time Label */}
                    <text
                      x={pt.x}
                      y={chartBottom + 20}
                      textAnchor="middle"
                      fontSize="10.5"
                      fontWeight={isHover ? '800' : '600'}
                      fill={isHover ? '#0f172a' : '#475569'}
                    >
                      {pt.label}
                    </text>
                  </g>
                );
              })}

              {/* Smooth Area Fill Under Primary Curve */}
              <path d={areaPathA} fill="url(#stfAreaGrad)" />

              {/* Secondary Comparison Curve (Dashed) */}
              <path
                d={linePathB}
                fill="none"
                stroke="#64748b"
                strokeWidth="2"
                strokeDasharray="5 4"
              />

              {/* Primary Smooth Bezier Curve */}
              <path
                d={linePathA}
                fill="none"
                stroke={currentDim.color}
                strokeWidth="3"
                strokeLinecap="round"
              />

              {/* Data Nodes & Floating Value Badges */}
              {coordsA.map((pt, idx) => {
                const isHover = idx === safeHoverIdx;
                const ptB = coordsB[idx];
                return (
                  <g
                    key={`node-${pt.label}`}
                    style={{ cursor: 'pointer' }}
                    onMouseEnter={() => setHoveredIdx(idx)}
                    onClick={() => setHoveredIdx(idx)}
                  >
                    {/* Secondary Node */}
                    <circle
                      cx={ptB.x}
                      cy={ptB.y}
                      r="3.2"
                      fill="#ffffff"
                      stroke="#64748b"
                      strokeWidth="1.8"
                    />

                    {/* Primary Outer Halo on Hover */}
                    {isHover && (
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r="9"
                        fill={currentDim.color}
                        fillOpacity="0.2"
                      />
                    )}

                    {/* Primary Node */}
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={isHover ? '5.5' : '4.2'}
                      fill="#ffffff"
                      stroke={currentDim.color}
                      strokeWidth={isHover ? '3' : '2.4'}
                    />

                    {/* Value Pill Above Node */}
                    <g transform={`translate(${pt.x}, ${Math.max(15, pt.y - 12)})`}>
                      <rect
                        x="-22"
                        y="-11"
                        width="44"
                        height="16"
                        rx="5"
                        fill={isHover ? currentDim.color : '#ffffff'}
                        stroke={currentDim.color}
                        strokeWidth="1"
                        opacity={isHover ? 1 : 0.9}
                      />
                      <text
                        x="0"
                        y="0"
                        textAnchor="middle"
                        fontSize="9.5"
                        fontWeight="800"
                        fill={isHover ? '#ffffff' : '#1e293b'}
                      >
                        {pt.valA}
                        {activeData.unit}
                      </text>
                    </g>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* KANAN: 6-Axis Hexagonal Radar Polygon & Skor Indeks */}
        <div className="stf-5w1h-radar-card">
          <div className="stf-5w1h-radar-head">
            <div>
              <div className="stf-5w1h-radar-title">Radar Keseimbangan Operasional</div>
              <div className="stf-5w1h-radar-sub">Klik titik sudut untuk beralih dimensi</div>
            </div>
            <span className="stf-5w1h-radar-score">Indeks 91.2%</span>
          </div>

          <div className="stf-5w1h-radar-svg-wrap">
            <svg viewBox="0 0 260 228" className="stf-5w1h-radar-svg">
              {/* Concentric Hexagonal Web Rings */}
              {[1, 0.75, 0.5, 0.25].map((scale) => (
                <polygon
                  key={scale}
                  points={buildHexRing(scale)}
                  fill={scale === 1 ? '#f8fafc' : 'none'}
                  stroke="#dbe5df"
                  strokeWidth="1"
                  strokeDasharray={scale < 1 ? '3 3' : undefined}
                />
              ))}

              {/* Axis Spokes from Center */}
              {radarVertices.map((v) => (
                <line
                  key={`spoke-${v.id}`}
                  x1={radarCx}
                  y1={radarCy}
                  x2={v.outerX}
                  y2={v.outerY}
                  stroke="#dbe5df"
                  strokeWidth="1"
                />
              ))}

              {/* Data Polygon 5W+1H */}
              <polygon
                points={radarPolygonPoints}
                fill={currentDim.color}
                fillOpacity="0.20"
                stroke={currentDim.color}
                strokeWidth="2.4"
              />

              {/* Interactive Vertex Dots & Labels */}
              {radarVertices.map((v) => {
                const isSelected = activeTab5W === v.id;
                return (
                  <g
                    key={`vertex-${v.id}`}
                    style={{ cursor: 'pointer' }}
                    onClick={() => {
                      setActiveTab5W(v.id);
                      setHoveredIdx(0);
                    }}
                  >
                    <circle
                      cx={v.x}
                      cy={v.y}
                      r={isSelected ? '6' : '4.2'}
                      fill={isSelected ? v.color : '#ffffff'}
                      stroke={v.color}
                      strokeWidth="2.4"
                    />
                    <text
                      x={v.labelX}
                      y={v.labelY}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      fontSize="10"
                      fontWeight="800"
                      fill={isSelected ? v.color : '#334155'}
                    >
                      {v.tag}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="stf-5w1h-radar-foot">
            <div className="stf-5w1h-radar-active-info">
              <span className="stf-5w1h-dot" style={{ backgroundColor: currentDim.color }} />
              <span>
                <strong>{currentDim.tag}:</strong> {currentDim.sub}
              </span>
            </div>
            <button
              type="button"
              className="stf-5w1h-link"
              style={{ color: currentDim.color }}
              onClick={currentDim.onAction}
            >
              {currentDim.actionLabel}
            </button>
          </div>
        </div>
      </div>

      {/* Bottom 6-Column Interactive 5W+1H Summary Strip */}
      <div className="stf-5w1h-strip">
        {dimensions.map((d) => {
          const isSelected = activeTab5W === d.id;
          return (
            <button
              key={d.id}
              type="button"
              onClick={() => {
                setActiveTab5W(d.id);
                setHoveredIdx(0);
              }}
              className={`stf-5w1h-strip-item ${isSelected ? 'is-active' : ''}`}
              style={
                isSelected
                  ? { borderColor: d.color, backgroundColor: `${d.color}0d` }
                  : undefined
              }
            >
              <div className="stf-5w1h-strip-top">
                <span
                  className="stf-5w1h-strip-tag"
                  style={{ backgroundColor: `${d.color}1a`, color: d.color }}
                >
                  {d.tag}
                </span>
                <span className="stf-5w1h-strip-score">{d.score}%</span>
              </div>
              <div className="stf-5w1h-strip-metric">{d.metric}</div>
              <div className="stf-5w1h-strip-sub">{d.sub}</div>
            </button>
          );
        })}
      </div>
    </section>
  );
};
