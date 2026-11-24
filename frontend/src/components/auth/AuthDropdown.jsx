import React, { useEffect, useRef, useState } from 'react';

/**
 * AuthDropdown
 * Komponen dropdown custom modern & elegan untuk form Autentikasi Bankami.
 * Menggantikan elemen <select> native browser dengan popup card bersih,
 * micro-interactions, badge status, dan dukungan keyboard/accessibility.
 */
const AuthDropdown = ({
 id,
 label,
 value,
 onChange,
 options = [],
 placeholder = 'Pilih salah satu...',
 iconType = 'bank',
 disabled = false,
 error,
}) => {
 const [isOpen, setIsOpen] = useState(false);
 const dropdownRef = useRef(null);

 const selectedOption = options.find((opt) => opt.id === value || opt.value === value) || options[0];

 useEffect(() => {
 const handleClickOutside = (event) => {
 if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
 setIsOpen(false);
 }
 };

 const handleKeyDown = (event) => {
 if (event.key === 'Escape') {
 setIsOpen(false);
 }
 };

 if (isOpen) {
 document.addEventListener('mousedown', handleClickOutside);
 document.addEventListener('keydown', handleKeyDown);
 }
 return () => {
 document.removeEventListener('mousedown', handleClickOutside);
 document.removeEventListener('keydown', handleKeyDown);
 };
 }, [isOpen]);

 const handleSelect = (item) => {
 if (disabled) return;
 const itemVal = item.id !== undefined ? item.id : item.value;
 onChange(itemVal, item);
 setIsOpen(false);
 };

 const renderIcon = () => {
 if (iconType === 'role') {
 return (
 <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
 <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
 <circle cx="12" cy="7" r="4" />
 </svg>
 );
 }
 // Default: 'bank' / location icon
 return (
 <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
 <path d="M3 21h18" />
 <path d="M19 21v-8" />
 <path d="M5 21v-8" />
 <path d="M9 21v-8" />
 <path d="M15 21v-8" />
 <path d="M3 13l9-7 9 7" />
 <path d="M12 3v3" />
 </svg>
 );
 };

 return (
 <div
 ref={dropdownRef}
 style={{
 position: 'relative',
 width: '100%',
 marginBottom: error ? 10 : 12,
 fontFamily: 'var(--font-inter, sans-serif)',
 }}
 >
 {label && (
 <label
 htmlFor={id}
 style={{
 display: 'block',
 fontSize: 11.5,
 fontWeight: 600,
 color: '#4e544c',
 marginBottom: 4,
 paddingLeft: 4,
 textTransform: 'uppercase',
 letterSpacing: '0.03em',
 }}
 >
 {label}
 </label>
 )}

 {/* Main Dropdown Pill Trigger Button */}
 <button
 id={id}
 type="button"
 disabled={disabled}
 onClick={() => !disabled && setIsOpen((prev) => !prev)}
 aria-haspopup="listbox"
 aria-expanded={isOpen}
 style={{
 width: '100%',
 height: 46,
 borderRadius: 9999,
 border: error
 ? '1.5px solid #d9534f'
 : isOpen
 ? '1.5px solid #8ed462'
 : '1.5px solid #e2e5e0',
 backgroundColor: disabled ? '#f5f6f4' : '#ffffff',
 color: selectedOption ? '#1c221b' : '#737871',
 fontSize: 13,
 padding: '0 16px',
 outline: 'none',
 display: 'flex',
 alignItems: 'center',
 justifyContent: 'space-between',
 cursor: disabled ? 'not-allowed' : 'pointer',
 boxShadow: isOpen ? '0 0 0 3px rgba(142, 212, 98, 0.22)' : 'none',
 transition: 'all 160ms cubic-bezier(0.2, 0, 0, 1)',
 }}
 onMouseEnter={(e) => {
 if (!disabled && !isOpen && !error) {
 e.currentTarget.style.borderColor = '#b9cfb0';
 e.currentTarget.style.backgroundColor = '#fafdf8';
 }
 }}
 onMouseLeave={(e) => {
 if (!disabled && !isOpen && !error) {
 e.currentTarget.style.borderColor = '#e2e5e0';
 e.currentTarget.style.backgroundColor = '#ffffff';
 }
 }}
 >
 <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0, flex: 1 }}>
 <span
 style={{
 color: isOpen ? '#468b1a' : '#6f786d',
 display: 'inline-flex',
 alignItems: 'center',
 justifyContent: 'center',
 flexShrink: 0,
 }}
 >
 {renderIcon()}
 </span>

 <span
 style={{
 overflow: 'hidden',
 textOverflow: 'ellipsis',
 whiteSpace: 'nowrap',
 fontWeight: 500,
 textAlign: 'left',
 color: '#1e241c',
 }}
 >
 {selectedOption ? (selectedOption.name || selectedOption.label) : placeholder}
 </span>
 </div>

 {/* Animated Chevron Arrow */}
 <span
 style={{
 display: 'inline-flex',
 alignItems: 'center',
 color: '#7a8277',
 transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
 transition: 'transform 200ms cubic-bezier(0.4, 0, 0.2, 1)',
 marginLeft: 8,
 flexShrink: 0,
 }}
 >
 <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
 <polyline points="6 9 12 15 18 9" />
 </svg>
 </span>
 </button>

 {/* Floating Modern Popover List */}
 {isOpen && (
 <div
 role="listbox"
 tabIndex={-1}
 style={{
 position: 'absolute',
 top: 'calc(100% + 6px)',
 left: 0,
 right: 0,
 backgroundColor: '#ffffff',
 borderRadius: 18,
 border: '1.5px solid #dce4d9',
 boxShadow: '0 16px 36px -6px rgba(22, 38, 25, 0.16), 0 4px 12px rgba(0, 0, 0, 0.04)',
 padding: 6,
 zIndex: 9999,
 maxHeight: 250,
 overflowY: 'auto',
 animation: 'authDropdownFade 150ms ease-out',
 }}
 >
 <style>{`
 @keyframes authDropdownFade {
 from { opacity: 0; transform: translateY(-4px) scale(0.99); }
 to { opacity: 1; transform: translateY(0) scale(1); }
 }
 `}</style>

 {options.map((opt) => {
 const optVal = opt.id !== undefined ? opt.id : opt.value;
 const currentVal = selectedOption ? (selectedOption.id !== undefined ? selectedOption.id : selectedOption.value) : null;
 const isSelected = optVal === currentVal;

 return (
 <button
 key={optVal}
 type="button"
 role="option"
 aria-selected={isSelected}
 onClick={() => handleSelect(opt)}
 style={{
 width: '100%',
 padding: '9px 12px',
 borderRadius: 12,
 border: isSelected ? '1px solid #c9e4b7' : '1px solid transparent',
 backgroundColor: isSelected ? '#f2faed' : 'transparent',
 display: 'flex',
 alignItems: 'center',
 justifyContent: 'space-between',
 gap: 10,
 cursor: 'pointer',
 textAlign: 'left',
 transition: 'background-color 120ms ease, border-color 120ms ease',
 marginBottom: 2,
 }}
 onMouseEnter={(e) => {
 if (!isSelected) {
 e.currentTarget.style.backgroundColor = '#f7faf5';
 }
 }}
 onMouseLeave={(e) => {
 if (!isSelected) {
 e.currentTarget.style.backgroundColor = 'transparent';
 }
 }}
 >
 <div style={{ minWidth: 0, flex: 1 }}>
 <div
 style={{
 fontSize: 13,
 fontWeight: isSelected ? 700 : 500,
 color: isSelected ? '#193310' : '#222820',
 lineHeight: 1.3,
 display: 'flex',
 alignItems: 'center',
 gap: 6,
 }}
 >
 <span>{opt.name || opt.label}</span>
 {opt.badge && (
 <span
 style={{
 fontSize: 10,
 fontWeight: 700,
 padding: '1.5px 6px',
 borderRadius: 6,
 backgroundColor: '#e7f5df',
 color: '#2e6b18',
 }}
 >
 {opt.badge}
 </span>
 )}
 </div>
 {(opt.schedule || opt.description || opt.kelurahan) && (
 <div
 style={{
 fontSize: 11,
 color: isSelected ? '#3f5d34' : '#6f786d',
 marginTop: 2,
 lineHeight: 1.2,
 }}
 >
 {opt.schedule || opt.description || opt.kelurahan}
 </div>
 )}
 </div>

 {/* Green Checkmark for selected item */}
 {isSelected ? (
 <span
 style={{
 width: 20,
 height: 20,
 borderRadius: '50%',
 backgroundColor: '#8ed462',
 color: '#ffffff',
 display: 'inline-flex',
 alignItems: 'center',
 justifyContent: 'center',
 flexShrink: 0,
 }}
 >
 <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
 <polyline points="20 6 9 17 4 12" />
 </svg>
 </span>
 ) : (
 <span
 style={{
 width: 18,
 height: 18,
 borderRadius: '50%',
 border: '1.5px solid #d5ded2',
 flexShrink: 0,
 }}
 />
 )}
 </button>
 );
 })}
 </div>
 )}

 {error && (
 <span
 style={{
 display: 'block',
 fontSize: 11.5,
 color: '#d9534f',
 marginTop: 4,
 paddingLeft: 12,
 }}
 >
 {error}
 </span>
 )}
 </div>
 );
};

export default AuthDropdown;
