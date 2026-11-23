import React from 'react';

/**
 * AdminAiMonitoringPage - Halaman 7: Monitoring Kualitas AI (/admin/ai-monitoring)
 * 100% Sesuai FITUR.md Bab 5.2.7 (FR-73, PRD Bab 3 & 9)
 */
export const AdminAiMonitoringPage = ({ setActiveTab }) => {
  const classMetrics = [
    { name: 'Plastik PET Bening', aiClass: 'plastic_pet', precision: '94.2%', recall: '91.5%', f1: '92.8%', avgDeltaKg: '±0.14 kg', samples: 134 },
    { name: 'Kardus & Kertas Lipat', aiClass: 'cardboard_paper', precision: '91.0%', recall: '88.4%', f1: '89.7%', avgDeltaKg: '±0.22 kg', samples: 102 },
    { name: 'Logam / Kaleng Aluminium', aiClass: 'metal_can', precision: '89.5%', recall: '87.2%', f1: '88.3%', avgDeltaKg: '±0.15 kg', samples: 51 },
    { name: 'Kaca / Botol Beling', aiClass: 'glass_bottle', precision: '92.1%', recall: '90.0%', f1: '91.0%', avgDeltaKg: '±0.19 kg', samples: 31 },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      {/* 4 Kartu Metrik Evaluasi Jujur Performa Model AI (FR-73) */}
      <div className="flw-stat-row" style={{ padding: 0, backgroundColor: 'transparent' }}>
        <div className="flw-stat-pill is-green" style={{ backgroundColor: '#ffffff', borderColor: '#d8f0e1' }}>
          <div className="flw-stat-icon" style={{ backgroundColor: '#2ea866' }}>
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
          <div>
            <div className="flw-stat-label">Rata-rata Precision / Recall</div>
            <div className="flw-stat-val">91.7% / 89.3%</div>
            <div className="flw-stat-sub" style={{ color: '#21834b' }}>
              318 Sampel Terverifikasi (FR-73)
            </div>
          </div>
        </div>

        <div className="flw-stat-pill is-emerald" style={{ backgroundColor: '#ffffff', borderColor: '#d6ede2' }}>
          <div className="flw-stat-icon" style={{ backgroundColor: '#2e9e6b' }}>
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
          </div>
          <div>
            <div className="flw-stat-label">Selisih Berat AI vs Fisik</div>
            <div className="flw-stat-val">±0.18 kg</div>
            <div className="flw-stat-sub" style={{ color: '#1f7a4c' }}>
              Mean Absolute Error Timbangan
            </div>
          </div>
        </div>

        <div className="flw-stat-pill is-purple" style={{ backgroundColor: '#ffffff', borderColor: '#e4dffc' }}>
          <div className="flw-stat-icon" style={{ backgroundColor: '#7c5dfa' }}>
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M12 20h9" />
              <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
            </svg>
          </div>
          <div>
            <div className="flw-stat-label">Tingkat Koreksi Pengurus</div>
            <div className="flw-stat-val">6.2% Setoran</div>
            <div className="flw-stat-sub" style={{ color: '#6d4ce6' }}>
              Correction Rate Pos RW 04
            </div>
          </div>
        </div>

        <div className="flw-stat-pill is-pink" style={{ backgroundColor: '#ffffff', borderColor: '#fadce4' }}>
          <div className="flw-stat-icon" style={{ backgroundColor: '#f06a99' }}>
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
          </div>
          <div>
            <div className="flw-stat-label">Duplikat & TrashNet</div>
            <div className="flw-stat-val">3 Tertangkap</div>
            <div className="flw-stat-sub" style={{ color: '#d9487b' }}>
              pHash & SHA-256 (FR-35 & FR-51)
            </div>
          </div>
        </div>
      </div>

      {/* 2-Column Split: Confusion Matrix 4x4 & Analisis Akurasi per Kelas + Selisih Berat */}
      <div className="flw-subpage-grid">
        {/* LEFT COLUMN: CONFUSION MATRIX PREDIKSI AI VS VERIFIKASI FISIK PENGURUS */}
        <section className="flw-card">
          <div className="flw-card-header">
            <div>
              <h2 className="flw-card-title">1. Confusion Matrix: Prediksi Kamera AI vs Verifikasi Aktual Pengurus (FR-73)</h2>
              <div style={{ fontSize: 11.5, color: '#68776d', marginTop: 2 }}>
                Perbandingan jujur antara label awal hasil klasifikasi AI dengan kategori akhir hasil pemeriksaan fisik di meja pos.
              </div>
            </div>
          </div>

          <div style={{ overflowX: 'auto', marginBottom: 14 }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12, textAlign: 'left' }}>
              <thead>
                <tr style={{ backgroundColor: '#f3f7f4', borderBottom: '2px solid #e1ebe4' }}>
                  <th style={{ padding: 10 }}>Prediksi AI \ Aktual Pos</th>
                  <th style={{ padding: 10, textAlign: 'center' }}>Plastik PET</th>
                  <th style={{ padding: 10, textAlign: 'center' }}>Kardus/Kertas</th>
                  <th style={{ padding: 10, textAlign: 'center' }}>Logam/Kaleng</th>
                  <th style={{ padding: 10, textAlign: 'center' }}>Kaca/Beling</th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderBottom: '1px solid #edf3ef' }}>
                  <td style={{ padding: 10, fontWeight: 700 }}>Plastik PET Bening</td>
                  <td style={{ padding: 10, textAlign: 'center', fontWeight: 800, backgroundColor: '#dcfce7', color: '#14532d' }}>126</td>
                  <td style={{ padding: 10, textAlign: 'center' }}>3</td>
                  <td style={{ padding: 10, textAlign: 'center' }}>2</td>
                  <td style={{ padding: 10, textAlign: 'center' }}>3</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #edf3ef' }}>
                  <td style={{ padding: 10, fontWeight: 700 }}>Kardus & Kertas Lipat</td>
                  <td style={{ padding: 10, textAlign: 'center' }}>4</td>
                  <td style={{ padding: 10, textAlign: 'center', fontWeight: 800, backgroundColor: '#dcfce7', color: '#14532d' }}>93</td>
                  <td style={{ padding: 10, textAlign: 'center' }}>3</td>
                  <td style={{ padding: 10, textAlign: 'center' }}>2</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #edf3ef' }}>
                  <td style={{ padding: 10, fontWeight: 700 }}>Logam / Kaleng Aluminium</td>
                  <td style={{ padding: 10, textAlign: 'center' }}>2</td>
                  <td style={{ padding: 10, textAlign: 'center' }}>3</td>
                  <td style={{ padding: 10, textAlign: 'center', fontWeight: 800, backgroundColor: '#dcfce7', color: '#14532d' }}>45</td>
                  <td style={{ padding: 10, textAlign: 'center' }}>1</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #edf3ef' }}>
                  <td style={{ padding: 10, fontWeight: 700 }}>Kaca / Botol Beling</td>
                  <td style={{ padding: 10, textAlign: 'center' }}>2</td>
                  <td style={{ padding: 10, textAlign: 'center' }}>0</td>
                  <td style={{ padding: 10, textAlign: 'center' }}>1</td>
                  <td style={{ padding: 10, textAlign: 'center', fontWeight: 800, backgroundColor: '#dcfce7', color: '#14532d' }}>28</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div
            style={{
              padding: 12,
              borderRadius: 12,
              backgroundColor: '#f7faf8',
              border: '1px solid #e3ece6',
              fontSize: 11.5,
              color: '#3b4a40',
              lineHeight: 1.5,
            }}
          >
            <strong>Catatan Evaluasi Confusion Matrix:</strong> Sel-sel diagonal hijau menunjukkan prediksi kamera AI yang tepat sama dengan hasil pemeriksaan fisik pengurus pos (292 dari 318 sampel = <strong>91.8% akurasi keseluruhan</strong>).
          </div>
        </section>

        {/* RIGHT COLUMN: METRIK PRECISION, RECALL, & ANALISIS SELISIH BERAT PER KELAS */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <section className="flw-card">
            <div className="flw-card-header">
              <h2 className="flw-card-title">2. Precision, Recall, & Selisih Berat per Kelas</h2>
              <button type="button" className="flw-view-all" onClick={() => setActiveTab('settings')}>
                Atur Threshold →
              </button>
            </div>

            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12, textAlign: 'left' }}>
                <thead>
                  <tr style={{ backgroundColor: '#f3f7f4', borderBottom: '2px solid #e1ebe4' }}>
                    <th style={{ padding: '8px 10px' }}>Kategori Material</th>
                    <th style={{ padding: '8px 10px', textAlign: 'right' }}>Precision</th>
                    <th style={{ padding: '8px 10px', textAlign: 'right' }}>Recall</th>
                    <th style={{ padding: '8px 10px', textAlign: 'right' }}>Selisih Berat</th>
                  </tr>
                </thead>
                <tbody>
                  {classMetrics.map((cm) => (
                    <tr key={cm.aiClass} style={{ borderBottom: '1px solid #edf3ef' }}>
                      <td style={{ padding: '9px 10px' }}>
                        <strong>{cm.name}</strong>
                        <div style={{ fontSize: 10.5, color: '#68776d' }}>
                          <code>{cm.aiClass}</code> ({cm.samples} setoran)
                        </div>
                      </td>
                      <td style={{ padding: '9px 10px', textAlign: 'right', fontWeight: 800, color: '#1f7a4c' }}>
                        {cm.precision}
                      </td>
                      <td style={{ padding: '9px 10px', textAlign: 'right', fontWeight: 800, color: '#2563eb' }}>
                        {cm.recall}
                      </td>
                      <td style={{ padding: '9px 10px', textAlign: 'right', fontWeight: 700 }}>{cm.avgDeltaKg}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="flw-card">
            <div className="flw-card-header" style={{ marginBottom: 6 }}>
              <h2 className="flw-card-title">Ringkasan Penangkapan Anomali & Anti-Kecurangan</h2>
            </div>
            <div style={{ display: 'grid', gap: 7, fontSize: 11.5 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 10px', borderRadius: 9, backgroundColor: '#fef3c7', color: '#92400e' }}>
                <span>Setoran Skor Kepercayaan Rendah (&lt; 0.70 - FR-22):</span>
                <strong>14 Setoran (Dialihkan ke Prioritas 1)</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 10px', borderRadius: 9, backgroundColor: '#fee2e2', color: '#991b1b' }}>
                <span>Indikasi Foto Duplikat pHash (FR-35):</span>
                <strong>2 Setoran (Konfirmasi Dikunci)</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 10px', borderRadius: 9, backgroundColor: '#fee2e2', color: '#991b1b' }}>
                <span>Penolakan Otomatis Dataset TrashNet (FR-51):</span>
                <strong>1 Unggahan Ditolak Langsung</strong>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default AdminAiMonitoringPage;
