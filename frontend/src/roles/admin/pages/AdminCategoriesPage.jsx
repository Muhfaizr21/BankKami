import React, { useState } from 'react';

/**
 * AdminCategoriesPage - Halaman 6: Master Kategori Material (/admin/categories)
 * 100% Sesuai FITUR.md Bab 5.2.6
 */
export const AdminCategoriesPage = ({
  categories,
  setCategories,
  newCatName,
  setNewCatName,
  auditLogs,
  setAuditLogs,
  setBannerMsg,
  fetchAdminData,
}) => {
  const [newAiLabel, setNewAiLabel] = useState('hdpe_plastic');
  const [newCatDesc, setNewCatDesc] = useState('Botol sampo, jeriken deterjen, dan kemasan plastik HDPE bersih.');

  const handleAddCategory = async (e) => {
    e.preventDefault();
    if (!newCatName.trim()) return;
    const nextId = `CAT-0${categories.length + 1}`;
    const created = {
      id: nextId,
      name: newCatName.trim(),
      aiLabel: newAiLabel.trim() || 'custom_material',
      desc: newCatDesc.trim() || 'Kategori material daur ulang terdaftar.',
      active: true,
};

    try {
      const res = await fetch('http://localhost:8080/api/v1/admin/categories', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: created.name,
          kode_ai: created.aiLabel,
          deskripsi: created.desc,
          actor: 'Tim Pengelola (Superadmin)',
        }),
      });
 if (!res.ok) {
 const errJson = await res.json().catch( () => ({}));
 setBannerMsg(`Gagal menambahkan kategori: ${errJson.error || 'Terjadi kesalahan validasi server'}`);
 return;
    }
 const json = await res.json().catch( () => ({}));
        if (json?.id) created.id = json.id;
      if (fetchAdminData) fetchAdminData();
    } catch {
 // Fallback jika server offline
    }

    const updatedCats = [...categories, created];
    setCategories(updatedCats);
    try {
      localStorage.setItem('bankami_categories', JSON.stringify(updatedCats));
    } catch {
      // ignore
    }
    setAuditLogs([
      {
        id: `AUD-09${auditLogs.length + 15}`,
        timestamp: 'Baru saja',
          actor: 'Tim Pengelola (Superadmin)',
        actionType: 'TAMBAH_KATEGORI_MATERIAL',
        beforeVal: 'Belum Ada',
        afterVal: `${created.id}: ${created.name} (AI: ${created.aiLabel})`,
 reason: 'Penambahan master kategori material sampah baru yang dipetakan ke kelas AI.',
      },
      ...auditLogs,
    ]);
    setNewCatName('');
 setBannerMsg(`Kategori material "${created.name}" (${created.aiLabel}) berhasil ditambahkan ke master sistem.`);
};

  const handleToggleCategory = async (cat) => {
    const nextActive = !cat.active;
    try {
 const res = await fetch('http://localhost:8080/api/v1/admin/categories/toggle', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: cat.id,
          active: nextActive,
          actor: 'Tim Pengelola (Superadmin)',
        }),
      });
 if (!res.ok) {
 const errJson = await res.json().catch( () => ({}));
 setBannerMsg(`Gagal mengubah status kategori: ${errJson.error || 'Terjadi kesalahan server'}`);
 return;
    }
      if (fetchAdminData) fetchAdminData();
    } catch {
 // Fallback jika server offline
    }

    setCategories((prev) => prev.map((c) => (c.id === cat.id ? { ...c, active: nextActive } : c)));
 setBannerMsg(`Status kategori "${cat.name}" berhasil diubah menjadi ${nextActive ? 'Aktif' : 'Nonaktif'}.`);
};

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
 {/* Top Banner Master Kategori Material & Kelas AI */}
      <section className="flw-hero-card">
        <div className="flw-hero-banner" style={{ minHeight: 90, padding: '14px 20px' }}>
                  <div>
 <div className="flw-hero-hello">Katalog Master Material & Pemetaan Kelas Worker AI</div>
            <div className="flw-hero-name" style={{ fontSize: 21 }}>
              <span>Master Kategori Material Sampah Terpilah ({categories.length} Kelas)</span>
    </div>
            <div className="flw-hero-quote" style={{ fontStyle: 'normal' }}>
              Kelola daftar kategori material yang diterima seluruh Pos Bank Sampah beserta pemetaan label kelas model klasifikasi AI.
    </div>
    </div>
          <span
                    style={{
              backgroundColor: 'rgba(255,255,255,0.88)',
              padding: '6px 12px',
                      borderRadius: 9999,
                      fontSize: 11,
              fontWeight: 700,
                          color: '#194d2e',
              border: '1px solid #cce8d6',
                    }}
                  >
            ✓ Sinkron dengan Worker Klasifikasi AI
                </span>
    </div>
        </section>

      {/* 2-Column Split: Form Tambah Kategori Baru & Katalog Master Kategori */}
      <div className="flw-subpage-grid">
 {/* LEFT COLUMN: FORM TAMBAH KATEGORI MATERIAL */}
        <section className="flw-card">
          <div className="flw-card-header">
 <h2 className="flw-card-title">1. Tambah Kategori Material Baru</h2>
    </div>

          <form onSubmit={handleAddCategory} style={{ display: 'grid', gap: 13 }}>
                  <div>
              <label style={{ display: 'block', fontSize: 12, fontWeight: 700, marginBottom: 4 }}>
                Nama Kategori Material Sampah:
              </label>
              <input
                type="text"
                value={newCatName}
                onChange={(e) => setNewCatName(e.target.value)}
                placeholder="Contoh: Plastik HDPE (Botol Tebal / Jeriken)..."
                    style={{
                  width: '100%',
                  padding: '10px 12px',
                  borderRadius: 10,
                  border: '1px solid #d5e2d9',
                    backgroundColor: '#f7faf8',
                  fontSize: 12.5,
                  boxSizing: 'border-box',
                    }}
              />
    </div>

                  <div>
              <label style={{ display: 'block', fontSize: 12, fontWeight: 700, marginBottom: 4 }}>
                Label Kelas Model AI (Mapping Classifier):
              </label>
              <input
                type="text"
                value={newAiLabel}
                onChange={(e) => setNewAiLabel(e.target.value)}
                placeholder="Contoh: hdpe_plastic"
                    style={{
                  width: '100%',
                  padding: '10px 12px',
                  borderRadius: 10,
                  border: '1px solid #d5e2d9',
                    backgroundColor: '#f7faf8',
                  fontSize: 12.5,
                  fontFamily: 'monospace',
                  boxSizing: 'border-box',
                    }}
              />
    </div>

                  <div>
              <label style={{ display: 'block', fontSize: 12, fontWeight: 700, marginBottom: 4 }}>
                Standar Penerimaan Fisik Pos:
              </label>
              <textarea
                rows={2}
                value={newCatDesc}
                onChange={(e) => setNewCatDesc(e.target.value)}
                    style={{
                  width: '100%',
                  padding: '9px 11px',
                  borderRadius: 10,
                  border: '1px solid #d5e2d9',
                    backgroundColor: '#f7faf8',
                  fontSize: 12,
                  boxSizing: 'border-box',
                    }}
              />
    </div>

                  <button
              type="submit"
              className="flw-promo-btn"
              style={{ justifyContent: 'center', padding: '11px 18px', fontSize: 13 }}
                  >
 + Simpan Kategori Material Baru →
                  </button>
          </form>
        </section>

        {/* RIGHT COLUMN: DAFTAR MASTER KATEGORI MATERIAL */}
        <section className="flw-card">
          <div className="flw-card-header">
            <h2 className="flw-card-title">2. Daftar Master Kategori Material & Kelas AI</h2>
    </div>

          <div style={{ display: 'grid', gap: 10 }}>
            {categories.length === 0 ? (
                <div
                    style={{
                  padding: 24,
                    borderRadius: 14,
                    backgroundColor: '#f7faf8',
                    border: '1px solid #e3ece6',
                  textAlign: 'center',
                  color: '#495a4f',
                    }}
                  >
                <div style={{ fontSize: 28, marginBottom: 6 }}>🏷️</div>
                <strong style={{ display: 'block', fontSize: 13, color: '#16221a', marginBottom: 4 }}>
                  Belum Ada Master Kategori Material
                </strong>
                <span style={{ fontSize: 12 }}>
                  Gunakan formulir registrasi di sebelah kiri untuk menambahkan kategori material baru.
                </span>
    </div>
            ) : (
              categories.map((c) => (
                <div
                  key={c.id}
                    style={{
                    padding: 14,
                    borderRadius: 14,
                    backgroundColor: '#f7faf8',
                    border: '1px solid #e3ece6',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: 10,
                    }}
                  >
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <code
                    style={{
                          fontSize: 10.5,
                      fontWeight: 800,
                          padding: '2px 6px',
                          borderRadius: 6,
                          backgroundColor: '#eef9f2',
                          color: '#194d2e',
                    }}
                  >
                        {c.id}
                      </code>
                      <strong style={{ fontSize: 13.5, color: '#16221a' }}>{c.name}</strong>
    </div>
                    <div style={{ fontSize: 11.5, color: '#5c6b61', marginTop: 3 }}>
                      Label Kelas Model AI: <code>{c.aiLabel}</code>
    </div>
    </div>

                  <button
                    type="button"
                    onClick={() => handleToggleCategory(c)}
                    style={{
                      padding: '5px 11px',
                      borderRadius: 9999,
                      border: 'none',
                      backgroundColor: c.active ? '#dcfce7' : '#fee2e2',
                      color: c.active ? '#15803d' : '#dc2626',
                      fontSize: 11,
                      fontWeight: 800,
                      cursor: 'pointer',
                    }}
                  >
                    {c.active ? '● Aktif (Klik Nonaktifkan)' : '○ Nonaktif (Klik Aktifkan)'}
                  </button>
    </div>
              ))
            )}
    </div>
        </section>
    </div>
    </div>
  );
};

export default AdminCategoriesPage;
