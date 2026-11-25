import React, { useState, useMemo } from 'react';
import {
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  Search,
  Filter,
  ChevronLeft,
  ChevronRight,
  X,
} from 'lucide-react';

/**
 * BankamiTable - Template Tabel Global Bankami
 * Dilengkapi dengan:
 * - Sorting ASC / DESC interaktif per kolom
 * - Pencarian real-time (Searching)
 * - Filter dropdown dinamis (Filterasi)
 * - Pemilihan jumlah baris yang ditampilkan (Count Data / Page Size: 5, 10, 25, Semua)
 * - Kontrol navigasi pagination rapi & responsif
 *
 * @param {Array} columns - Konfigurasi kolom [{ key, label, align, width, sortable, render }]
 * @param {Array} data - Array data baris
 * @param {string} keyField - Field id baris (default: 'id')
 * @param {Function} onRowClick - Callback saat baris diklik
 * @param {*} selectedKey - ID baris yang sedang aktif
 * @param {Array|React.ReactNode} footerRow - Data ringkasan baris footer
 * @param {string} emptyMessage - Pesan saat data tidak ditemukan
 * @param {string} cardTitle - Judul kartu tabel
 * @param {string} cardSubtitle - Subjudul kartu tabel
 * @param {React.ReactNode} cardAction - Aksi tambahan di pojok kanan kartu
 * @param {boolean} searchable - Mengaktifkan bar pencarian (default: true)
 * @param {string} searchPlaceholder - Placeholder input pencarian
 * @param {object} filterConfig - Opsi filter kustom { key, label, options: ['Semua', ...] }
 * @param {Array} pageSizeOptions - Pilihan baris [5, 10, 25, 'Semua']
 * @param {number|string} initialPageSize - Default baris per halaman (default: 5)
 * @param {object} initialSort - Default sorting { key, direction: 'asc'|'desc' }
 * @param {boolean} paginated - Mengaktifkan pagination (default: true)
 * @param {string} className - Class CSS tambahan
 */
export const BankamiTable = ({
  columns = [],
  data = [],
  keyField = 'id',
  onRowClick,
  selectedKey,
  footerRow,
  emptyMessage = 'Belum ada data tersedia.',
  cardTitle,
  cardSubtitle,
  cardAction,
  searchable = true,
  searchPlaceholder = 'Cari dalam tabel...',
  filterConfig,
  pageSizeOptions = [5, 10, 25, 'Semua'],
  initialPageSize = 5,
  initialSort = { key: null, direction: null },
  paginated = true,
  className = '',
}) => {
  // 1. STATE MANAGEMENT
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('ALL');
  const [sortConfig, setSortConfig] = useState(initialSort);
  const [pageSize, setPageSize] = useState(initialPageSize);
  const [currentPage, setCurrentPage] = useState(1);

  // Auto-detect filter status if no filterConfig provided but a column has 'status'
  const computedFilterConfig = useMemo(() => {
    if (filterConfig) return filterConfig;
    const statusCol = columns.find(
      (c) => c.key === 'status' || c.label?.toLowerCase() === 'status'
    );
    if (statusCol) {
      const uniqueStatuses = Array.from(
        new Set(data.map((d) => d[statusCol.key]).filter(Boolean))
      );
      if (uniqueStatuses.length > 1) {
        return {
          key: statusCol.key,
          label: 'Status',
          options: uniqueStatuses,
        };
      }
    }
    return null;
  }, [filterConfig, columns, data]);

  // 2. SEARCH & FILTERING PIPELINE
  const filteredData = useMemo(() => {
    let result = [...data];

    // Filter Dropdown
    if (computedFilterConfig && activeFilter !== 'ALL') {
      result = result.filter((row) => {
        const val = row[computedFilterConfig.key];
        return String(val).toLowerCase() === String(activeFilter).toLowerCase();
      });
    }

    // Search Query (across all fields)
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter((row) => {
        return Object.values(row).some((val) => {
          if (val === null || val === undefined) return false;
          if (typeof val === 'object') return false;
          return String(val).toLowerCase().includes(q);
        });
      });
    }

    // 3. SORTING PIPELINE (ASC / DESC)
    if (sortConfig.key && sortConfig.direction) {
      result.sort((a, b) => {
        let valA = a[sortConfig.key];
        let valB = b[sortConfig.key];

        if (valA === undefined || valA === null) valA = '';
        if (valB === undefined || valB === null) valB = '';

        // Number comparison
        if (typeof valA === 'number' && typeof valB === 'number') {
          return sortConfig.direction === 'asc' ? valA - valB : valB - valA;
        }

        // Float / Numeric String comparison (e.g. "612.4" or "409.0")
        const numA = parseFloat(valA);
        const numB = parseFloat(valB);
        if (!isNaN(numA) && !isNaN(numB) && String(numA) === String(valA).trim()) {
          return sortConfig.direction === 'asc' ? numA - numB : numB - numA;
        }

        // String comparison
        const comp = String(valA).localeCompare(String(valB), undefined, {
          numeric: true,
          sensitivity: 'base',
        });
        return sortConfig.direction === 'asc' ? comp : -comp;
      });
    }

    return result;
  }, [data, computedFilterConfig, activeFilter, searchQuery, sortConfig]);

  // Handle Header Click for Sorting
  const handleSort = (colKey) => {
    setSortConfig((prev) => {
      if (prev.key !== colKey) {
        return { key: colKey, direction: 'asc' };
      }
      if (prev.direction === 'asc') {
        return { key: colKey, direction: 'desc' };
      }
      return { key: null, direction: null };
    });
  };

  // 4. PAGINATION PIPELINE
  const effectivePageSize =
    pageSize === 'Semua' || !paginated ? filteredData.length || 1 : Number(pageSize);
  const totalPages = Math.max(1, Math.ceil(filteredData.length / effectivePageSize));

  // Reset to page 1 if filtered data changes or page exceeds totalPages
  const activePage = Math.min(currentPage, totalPages);

  const paginatedData = useMemo(() => {
    if (pageSize === 'Semua' || !paginated) return filteredData;
    const start = (activePage - 1) * effectivePageSize;
    return filteredData.slice(start, start + effectivePageSize);
  }, [filteredData, activePage, effectivePageSize, pageSize, paginated]);

  const startRecord = filteredData.length === 0 ? 0 : (activePage - 1) * effectivePageSize + 1;
  const endRecord = Math.min(activePage * effectivePageSize, filteredData.length);

  const hasCardHeader = Boolean(cardTitle || cardSubtitle || cardAction);
  const showToolbar = searchable || computedFilterConfig || pageSizeOptions.length > 0;

  return (
    <div className={`bkm-table-card ${className}`}>
      {/* 1. Header Kartu Tabel */}
      {hasCardHeader && (
        <div className="bkm-table-card-header">
          <div>
            {cardTitle && <h3 className="bkm-table-card-title">{cardTitle}</h3>}
            {cardSubtitle && <p className="bkm-table-card-subtitle">{cardSubtitle}</p>}
          </div>
          {cardAction && <div className="shrink-0">{cardAction}</div>}
        </div>
      )}

      {/* 2. Toolbar: Search, Filter, & Count Selector (Gaya Buku Kas / Koperasi) */}
      {showToolbar && (
        <div className="bkm-table-toolbar">
          {/* Sisi Kiri: Tampilkan [ 10 v ] data per halaman */}
          <div className="flex items-center gap-2 text-xs text-[#555850]">
            <span className="font-medium text-[#686b63]">Tampilkan</span>
            <div className="relative inline-block">
              <select
                value={pageSize}
                onChange={(e) => {
                  const val = e.target.value === 'Semua' ? 'Semua' : Number(e.target.value);
                  setPageSize(val);
                  setCurrentPage(1);
                }}
                className="bg-white border border-[#ded7c7] rounded-md px-2.5 py-1 text-xs font-bold text-[#2c2e2a] shadow-xs cursor-pointer outline-none focus:border-[#26541a]"
                aria-label="Pilih jumlah baris"
              >
                {pageSizeOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
            <span className="font-medium text-[#686b63]">data per halaman</span>
          </div>

          {/* Sisi Kanan: Filter Dropdown & Search Input + Tombol Cari */}
          <div className="flex flex-wrap items-center gap-2.5">
            {/* Filter Dropdown */}
            {computedFilterConfig && (
              <div className="inline-flex items-center gap-1.5 bg-white border border-[#ded7c7] rounded-md px-2.5 py-1 text-xs shadow-2xs">
                <Filter size={12} className="text-[#686b63]" />
                <span className="text-[#686b63] font-medium text-[11px] hidden sm:inline">
                  {computedFilterConfig.label}:
                </span>
                <select
                  value={activeFilter}
                  onChange={(e) => {
                    setActiveFilter(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="bg-transparent text-xs font-bold text-[#2c2e2a] outline-none cursor-pointer"
                >
                  <option value="ALL">Semua</option>
                  {computedFilterConfig.options.map((opt) => {
                    const val = typeof opt === 'object' ? opt.value : opt;
                    const lbl = typeof opt === 'object' ? opt.label : opt;
                    return (
                      <option key={val} value={val}>
                        {lbl}
                      </option>
                    );
                  })}
                </select>
              </div>
            )}

            {/* Search Input + Tombol Cari */}
            {searchable && (
              <div className="flex items-center rounded-md border border-[#ded7c7] overflow-hidden bg-white shadow-2xs focus-within:border-[#26541a] transition-all">
                <div className="relative flex-1 min-w-[130px] sm:min-w-[180px]">
                  <Search
                    size={13}
                    className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[#80827f] pointer-events-none"
                  />
                  <input
                    type="text"
                    placeholder={searchPlaceholder}
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setCurrentPage(1);
                    }}
                    className="w-full bg-white pl-8 pr-7 py-1 text-xs text-[#2c2e2a] outline-none placeholder:text-[#8a8e84]"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => {
                        setSearchQuery('');
                        setCurrentPage(1);
                      }}
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-[#80827f] hover:text-[#2c2e2a] text-xs p-0.5"
                      aria-label="Hapus pencarian"
                    >
                      <X size={12} />
                    </button>
                  )}
                </div>
                <button
                  type="button"
                  className="bkm-table-search-btn"
                  onClick={() => setCurrentPage(1)}
                >
                  Cari
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 3. Table Container */}
      <div className="bkm-table-wrap">
        <table className="bkm-table">
          <thead>
            <tr>
              {columns.map((col, idx) => {
                const alignClass =
                  col.align === 'right'
                    ? 'bkm-num'
                    : col.align === 'center'
                    ? 'bkm-center'
                    : '';
                const isSortable = col.sortable !== false && Boolean(col.key);
                const isSorted = sortConfig.key === col.key;
                const sortDir = isSorted ? sortConfig.direction : null;

                return (
                  <th
                    key={col.key || idx}
                    className={`${alignClass} ${isSortable ? 'cursor-pointer select-none group' : ''}`}
                    style={col.width ? { width: col.width } : undefined}
                    onClick={isSortable ? () => handleSort(col.key) : undefined}
                  >
                    <div
                      className={`inline-flex items-center gap-1.5 ${
                        col.align === 'right' ? 'justify-end w-full' : ''
                      }`}
                    >
                      <span className="font-bold text-white tracking-wide">{col.label}</span>
                      {isSortable && (
                        <span className="transition-opacity">
                          {sortDir === 'asc' ? (
                            <ArrowUp size={13} className="text-[#a8e885]" />
                          ) : sortDir === 'desc' ? (
                            <ArrowDown size={13} className="text-[#a8e885]" />
                          ) : (
                            <ArrowUpDown
                              size={13}
                              className="text-white/60 group-hover:text-white"
                            />
                          )}
                        </span>
                      )}
                    </div>
                  </th>
                );
              })}
            </tr>
          </thead>

          <tbody>
            {paginatedData.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length || 1}
                  className="py-10 text-center text-[#7d8078] text-xs font-medium space-y-2"
                >
                  <div>{searchQuery ? 'Tidak ada data yang sesuai dengan pencarian.' : emptyMessage}</div>
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => {
                        setSearchQuery('');
                        setActiveFilter('ALL');
                      }}
                      className="text-[11px] font-bold text-[#185e33] hover:underline"
                    >
                      Reset filter & pencarian
                    </button>
                  )}
                </td>
              </tr>
            ) : (
              paginatedData.map((row, rowIdx) => {
                const rowKey = row[keyField] ?? rowIdx;
                const isSelected = selectedKey !== undefined && selectedKey === rowKey;
                const isClickable = typeof onRowClick === 'function';

                return (
                  <tr
                    key={rowKey}
                    onClick={isClickable ? () => onRowClick(row) : undefined}
                    className={`${isSelected ? 'is-selected' : ''} ${
                      isClickable ? 'cursor-pointer' : ''
                    }`}
                  >
                    {columns.map((col, colIdx) => {
                      const alignClass =
                        col.align === 'right'
                          ? 'bkm-num'
                          : col.align === 'center'
                          ? 'bkm-center'
                          : '';

                      const cellContent = col.render
                        ? col.render(row, rowIdx)
                        : row[col.key] ?? '—';

                      const isTinted = Boolean(col.tinted);

                      return (
                        <td
                          key={col.key || colIdx}
                          className={`${alignClass} ${isTinted ? 'bkm-td-tinted' : ''} ${
                            col.cellClassName || ''
                          }`}
                        >
                          {cellContent}
                        </td>
                      );
                    })}
                  </tr>
                );
              })
            )}
          </tbody>

          {/* Optional Footer Summary Row */}
          {footerRow && (
            <tfoot>
              {Array.isArray(footerRow) ? (
                <tr>
                  {footerRow.map((cell, idx) => (
                    <td
                      key={idx}
                      colSpan={cell.colSpan || 1}
                      className={
                        cell.align === 'right'
                          ? 'bkm-num'
                          : cell.align === 'center'
                          ? 'bkm-center'
                          : ''
                      }
                    >
                      {cell.content ?? cell}
                    </td>
                  ))}
                </tr>
              ) : (
                footerRow
              )}
            </tfoot>
          )}
        </table>
      </div>

      {/* 4. Footer Pagination & Status Info */}
      {paginated && filteredData.length > 0 && (
        <div className="bkm-table-pagination">
          <div className="text-[11.5px] text-[#686b63] font-medium">
            Menampilkan <span className="font-bold text-[#2c2e2a]">{startRecord}</span>-
            <span className="font-bold text-[#2c2e2a]">{endRecord}</span> dari{' '}
            <span className="font-bold text-[#2c2e2a]">{filteredData.length}</span> data
            {data.length !== filteredData.length && (
              <span className="text-[10.5px] text-[#8a8e84] ml-1">
                (difilter dari {data.length} total)
              </span>
            )}
          </div>

          {pageSize !== 'Semua' && totalPages > 1 && (
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={activePage === 1}
                className="bkm-table-page-btn"
                aria-label="Halaman sebelumnya"
              >
                <ChevronLeft size={14} />
              </button>

              <div className="flex items-center gap-1 px-1">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((pg) => {
                  const isActive = pg === activePage;
                  return (
                    <button
                      key={pg}
                      type="button"
                      onClick={() => setCurrentPage(pg)}
                      className={`bkm-table-page-num ${isActive ? 'is-active' : ''}`}
                    >
                      {pg}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                disabled={activePage === totalPages}
                className="bkm-table-page-btn"
                aria-label="Halaman berikutnya"
              >
                <ChevronRight size={14} />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

/**
 * BankamiBadge - Badge status global Bankami
 * Mendukung varian: 'success' | 'danger' | 'warning' | 'neutral' | 'solid-green' | 'solid'
 */
export const BankamiBadge = ({
  children,
  variant = 'neutral',
  showDot,
  className = '',
}) => {
  const isSolid = variant === 'solid' || variant === 'solid-green';
  const defaultShowDot = showDot !== undefined ? showDot : !isSolid;
  const variantClass = `bkm-badge-${variant}`;
  return (
    <span className={`bkm-badge ${variantClass} ${className}`}>
      {defaultShowDot && <span className="bkm-badge-dot" />}
      <span>{children}</span>
    </span>
  );
};

/**
 * BankamiActionBtn - Tombol aksi kartu rounded hijau lembut
 * Persis seperti tombol "Pengajuan" & "Kwitansi" pada referensi buku kas/koperasi
 */
export const BankamiActionBtn = ({
  icon: Icon,
  label,
  onClick,
  title,
  variant = 'success', // 'success' | 'neutral' | 'danger'
  disabled = false,
  className = '',
}) => {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      title={title || label}
      className={`inline-flex flex-col items-center justify-center gap-1 px-3 py-2 rounded-xl border transition-all text-center min-w-[70px] cursor-pointer active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed ${
        variant === 'success'
          ? 'bg-[#eff8eb] hover:bg-[#d8eed0] border-[#c6e5be] text-[#22531c]'
          : variant === 'danger'
          ? 'bg-[#fef2f2] hover:bg-[#fee2e2] border-[#fecaca] text-[#991b1b]'
          : 'bg-[#faf8f2] hover:bg-[#f0ebd9] border-[#ded7c7] text-[#2c2e2a]'
      } ${className}`}
    >
      {Icon && <Icon size={16} className="shrink-0" />}
      <span className="text-[10px] font-bold leading-tight">{label}</span>
    </button>
  );
};

/**
 * BankamiMetaLine - Baris key-value terstruktur untuk sel tabel
 * Contoh: No. Induk : 001, Unit : KOPERASI...
 */
export const BankamiMetaLine = ({ label, value, className = '' }) => {
  if (value === undefined || value === null) return null;
  return (
    <div className={`text-[11px] text-[#5d6058] flex items-center gap-1.5 leading-relaxed ${className}`}>
      <span className="text-[#80827f] font-medium shrink-0">{label}</span>
      <span className="text-[#a09d94]">:</span>
      <span className="font-semibold text-[#2c2e2a] truncate">{value}</span>
    </div>
  );
};

export default BankamiTable;
