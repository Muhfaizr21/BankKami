import React, { useState, useRef, useEffect } from 'react';
import {
  Camera,
  Upload,
  RefreshCw,
  Square,
  Play,
  Lock,
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  BookOpen,
  Clock,
  Scale,
  ScanLine,
  Send,
  X,
} from 'lucide-react';
import { LiveWasteScannerState, loadWasteAiSession } from '../../../utils/wasteAiScanner';
import { MaterialCategoryIcon } from '../../staff/components/StaffVisuals';

/**
 * MemberNewDepositPage - Halaman 2: Setoran Baru (/member/deposits/new)
 * Diselaraskan penuh dengan standar visual Pengurus (Executive Ledger & Buku Kas Hijau)
 * tanpa mengubah logika bisnis atau pemindai ONNX Computer Vision.
 */
export const MemberNewDepositPage = ({
  errorMsg,
  setErrorMsg,
  selectedPos,
  setSelectedPos,
  selectedSession,
  setSelectedSession,
  category,
  setCategory,
  weightEstimate,
  setWeightEstimate,
  checkClean,
  setCheckClean,
  checkBright,
  setCheckBright,
  fileInfo,
  setFileInfo,
  materialCatalog,
  handleFileUpload,
  handleCameraCapture,
  handleApplyPreset,
  handleSubmitDeposit,
  setActiveTab,
}) => {
  const [inputMode, setInputMode] = useState('upload');
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [facingMode, setFacingMode] = useState('environment');
  const [cameraError, setCameraError] = useState('');
  const [liveDetection, setLiveDetection] = useState(null);
  const [scannerStatus, setScannerStatus] = useState('IDLE');
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const streamRef = useRef(null);
  const scannerRef = useRef(new LiveWasteScannerState());

  const stopCameraStream = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    scannerRef.current.reset();
    setIsCameraActive(false);
    setLiveDetection(null);
    setScannerStatus('IDLE');
  };

  const startCameraStream = async (facing = facingMode) => {
    stopCameraStream();
    setCameraError('');
    setScannerStatus('LOADING_MODEL');
    loadWasteAiSession().catch(() => {});
    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        setCameraError(
          'Peramban Anda belum mendukung akses kamera langsung (getUserMedia). Silakan gunakan opsi unggah berkas.'
        );
        setScannerStatus('IDLE');
        return;
      }
      let stream;
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: facing,
            width: { ideal: 1280 },
            height: { ideal: 720 },
          },
          audio: false,
        });
      } catch {
        stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
      }
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play().catch(() => {});
      }
      setIsCameraActive(true);
    } catch {
      setCameraError(
        'Tidak dapat membuka kamera. Pastikan izin kamera telah disetujui di peramban Anda.'
      );
      setIsCameraActive(false);
      setScannerStatus('IDLE');
    }
  };

  const toggleFacingMode = () => {
    const nextFacing = facingMode === 'environment' ? 'user' : 'environment';
    setFacingMode(nextFacing);
    startCameraStream(nextFacing);
  };

  const takePhoto = () => {
    if (!videoRef.current) return;
    if (!liveDetection) {
      setCameraError(
        'Objek sampah belum terdeteksi (wajah/latar belakang ditolak otomatis). Arahkan kamera ke kardus, kertas, botol plastik PET, kaleng, atau botol kaca.'
      );
      return;
    }
    setCameraError('');
    const video = videoRef.current;
    const snapCanvas = document.createElement('canvas');
    snapCanvas.width = video.videoWidth || 1280;
    snapCanvas.height = video.videoHeight || 720;
    const ctx = snapCanvas.getContext('2d');
    ctx.drawImage(video, 0, 0, snapCanvas.width, snapCanvas.height);

    const detectedSnapshot = liveDetection;
    snapCanvas.toBlob(
      (blob) => {
        if (!blob) return;
        if (handleCameraCapture) {
          handleCameraCapture(blob, `kamera_warga_${Date.now()}.jpg`, detectedSnapshot.name);
        }
        stopCameraStream();
      },
      'image/jpeg',
      0.92
    );
  };

  useEffect(() => {
    if (!isCameraActive) {
      setLiveDetection(null);
      return;
    }

    let cancelled = false;
    let busy = false;
    const workCanvas = canvasRef.current || document.createElement('canvas');
    scannerRef.current.reset();

    const scanInterval = setInterval(async () => {
      if (cancelled || busy || !videoRef.current || videoRef.current.readyState < 2) return;
      busy = true;
      try {
        const res = await scannerRef.current.scanVideoFrame(videoRef.current, workCanvas);
        if (cancelled) return;
        setScannerStatus(res.status || 'IDLE');
        setLiveDetection(res.detected || null);
        if (res.detected && res.detected.name) {
          setCameraError('');
          setCategory(res.detected.name);
        }
      } catch {
        if (!cancelled) {
          setScannerStatus('IDLE');
          setLiveDetection(null);
        }
      } finally {
        busy = false;
      }
    }, 260);

    return () => {
      cancelled = true;
      clearInterval(scanInterval);
    };
  }, [isCameraActive, setCategory]);

  useEffect(() => {
    return () => {
      stopCameraStream();
    };
  }, []);

  const confPct = Math.round((fileInfo.aiConfidence || 0) * 100);
  const isLowConfidence = (fileInfo.aiConfidence || 0) < 0.7;

  return (
    <div className="space-y-6">
      {/* 1. HEADER FORMULIR SETORAN BARU (2-LAYER STRUCTURED LEDGER HEADER) */}
      <section className="bg-white border border-[#ded8c8] rounded-2xl overflow-hidden shadow-sm">
        <div className="p-5 sm:px-6 sm:py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3.5 min-w-0">
            <div className="w-11 h-11 rounded-xl bg-[#26541a] text-white flex items-center justify-center shrink-0 shadow-xs">
              <Camera size={20} aria-hidden="true" />
            </div>
            <div className="min-w-0 space-y-1">
              <div className="flex flex-wrap items-center gap-2.5">
                <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#2c2e2a] leading-tight">
                  Formulir Setoran Sampah Terpilah Warga
                </h2>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-[11px] font-bold bg-[#faf6eb] text-[#8a6116] border border-[#e9d8a6]">
                  Estimasi Awal Kamera AI
                </span>
              </div>
              <p className="text-xs sm:text-[13px] text-[#5d6058] leading-snug">
                Unggah foto berkas atau gunakan kamera langsung dengan validasi format JPG, PNG, dan HEIC (maks. 5 MB) serta proteksi anti-duplikat.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setActiveTab('guide')}
              className="inline-flex items-center gap-2 bg-[#faf8f2] hover:bg-[#f0ebd9] text-[#2c2e2a] border border-[#d8d2c3] text-xs font-bold px-4 py-2.5 rounded-xl transition-all cursor-pointer"
            >
              <BookOpen size={15} className="text-[#26541a]" aria-hidden="true" />
              <span>Baca Panduan Foto</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('deposits')}
              className="inline-flex items-center gap-2 bg-white hover:bg-[#faf8f2] text-[#2c2e2a] border border-[#d8d2c3] text-xs font-bold px-4 py-2.5 rounded-xl transition-all cursor-pointer"
            >
              <Clock size={15} className="text-[#686b63]" aria-hidden="true" />
              <span>Antrean Setoran Saya</span>
            </button>
          </div>
        </div>

        <div className="px-5 sm:px-6 py-2.5 bg-[#faf8f2] border-t border-[#ede7d8] flex flex-wrap items-center justify-between gap-y-2 gap-x-4 text-xs text-[#555850]">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="inline-flex items-center gap-1.5">
              <span className="text-[#80827f] font-medium">Batas Berkas:</span>
              <strong className="text-[#2c2e2a] font-bold">JPG, PNG, HEIC (Maks. 5 MB)</strong>
            </span>
            <span className="text-[#d4cebe] hidden sm:inline">|</span>
            <span className="inline-flex items-center gap-1.5">
              <span className="text-[#80827f] font-medium">Proteksi Kirim:</span>
              <strong className="text-[#2c2e2a] font-bold">Idempotency-Key Otomatis</strong>
            </span>
          </div>

          <div className="inline-flex items-center gap-1.5 font-semibold text-[#185e33]">
            <ShieldCheck size={14} className="text-[#16a34a] shrink-0" aria-hidden="true" />
            <span>Filter Anti-Dataset Publik & Penolak Objek Non-Sampah Aktif</span>
          </div>
        </div>
      </section>

      {/* 2. BANNER PERINGATAN VALIDASI */}
      {errorMsg && (
        <div
          role="alert"
          className="bg-[#fee2e2] border border-[#fca5a5] text-[#991b1b] px-4 py-3 rounded-2xl text-xs font-semibold flex items-center justify-between gap-3 shadow-sm"
        >
          <div className="flex items-center gap-2.5">
            <AlertTriangle size={16} className="text-[#dc2626] shrink-0" aria-hidden="true" />
            <span>{errorMsg}</span>
          </div>
          <button
            type="button"
            onClick={() => setErrorMsg('')}
            className="p-1 rounded-lg hover:bg-[#fecaca] text-[#991b1b] font-bold cursor-pointer"
            aria-label="Tutup pesan kesalahan"
          >
            <X size={15} aria-hidden="true" />
          </button>
        </div>
      )}

      {/* 3. DUAL-COLUMN WORKSPACE (7:5 SPLIT) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* KOLOM KIRI (7 KOLOM): FORMULIR INPUT SETORAN WARGA */}
        <section className="lg:col-span-7 bg-white border border-[#ded8c8] rounded-2xl overflow-hidden shadow-sm">
          <div className="p-5 sm:px-6 sm:py-4 bg-[#faf8f2] border-b border-[#ede7d8] flex items-center justify-between gap-3">
            <div>
              <h3 className="text-base font-extrabold text-[#2c2e2a]">
                1. Rincian Pos Tujuan, Bukti Foto, & Kategori Material
              </h3>
              <p className="text-xs text-[#686b63] mt-0.5">
                Pilih pos penimbangan, ambil atau unggah foto sampah terpilah, dan konfirmasi perkiraan berat
              </p>
            </div>
            <span className="hidden sm:inline-flex items-center px-2.5 py-1 rounded-md text-[10.5px] font-bold bg-[#eff8eb] text-[#22531c] border border-[#c8e6bf] shrink-0">
              4 Kategori Aktif
            </span>
          </div>

          <form onSubmit={handleSubmitDeposit} className="p-5 sm:p-6 space-y-5">
            {/* Pilihan Unit Pos & Jadwal Sesi */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="member-pos-select"
                  className="block text-xs font-bold text-[#2c2e2a] mb-1.5"
                >
                  Unit Bank Sampah Tujuan
                </label>
                <select
                  id="member-pos-select"
                  value={selectedPos}
                  onChange={(e) => setSelectedPos(e.target.value)}
                  className="w-full min-h-[42px] px-3.5 py-2.5 rounded-xl border border-[#d8d2c3] bg-[#faf8f2] text-xs font-bold text-[#2c2e2a] outline-none focus:border-[#26541a]"
                >
                  <option value="Pos Bank Sampah RW 04 Melati">Pos Bank Sampah RW 04 Melati (Terdaftar)</option>
                  <option value="Pos Bank Sampah RT 02 Asri">Pos Bank Sampah RT 02 Asri</option>
                  <option value="Pos Bank Sampah RT 04 Bersih">Pos Bank Sampah RT 04 Bersih</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="member-session-select"
                  className="block text-xs font-bold text-[#2c2e2a] mb-1.5"
                >
                  Jadwal Sesi Penimbangan
                </label>
                <select
                  id="member-session-select"
                  value={selectedSession}
                  onChange={(e) => setSelectedSession(e.target.value)}
                  className="w-full min-h-[42px] px-3.5 py-2.5 rounded-xl border border-[#d8d2c3] bg-[#faf8f2] text-xs font-bold text-[#2c2e2a] outline-none focus:border-[#26541a]"
                >
                  <option value="Sabtu Pagi (08:00 - 11:30 WIB)">Sabtu Pagi (08:00 - 11:30 WIB)</option>
                  <option value="Minggu Pagi (08:30 - 11:00 WIB)">Minggu Pagi (08:30 - 11:00 WIB)</option>
                </select>
              </div>
            </div>

            {/* Pilihan Kategori Material Interaktif */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#2c2e2a]">
                  Pilih Kategori Awal Material Sampah
                </span>
                <span className="text-[11px] text-[#686b63]">
                  Dapat diperbarui otomatis oleh kamera AI
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {materialCatalog.map((mc) => {
                  const isPicked = category === mc.name;
                  return (
                    <button
                      key={mc.code}
                      type="button"
                      onClick={() => {
                        setCategory(mc.name);
                        setFileInfo((prev) => ({ ...prev, aiCategory: mc.name }));
                      }}
                      className={`p-3 rounded-xl border text-left transition-all flex items-start gap-3 cursor-pointer ${
                        isPicked
                          ? 'bg-[#f4f9f0] border-[#26541a] ring-1 ring-[#26541a]'
                          : 'bg-[#faf8f2] border-[#ded8c8] hover:border-[#26541a] hover:bg-white'
                      }`}
                    >
                      <div
                        className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 border"
                        style={{
                          backgroundColor: mc.bg || '#eff8eb',
                          borderColor: isPicked ? mc.color : '#ded8c8',
                        }}
                      >
                        <MaterialCategoryIcon code={mc.code} color={mc.color} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className="px-1.5 py-0.5 rounded text-[10px] font-mono font-extrabold text-white"
                            style={{ backgroundColor: mc.color }}
                          >
                            {mc.code}
                          </span>
                          {isPicked && (
                            <CheckCircle2 size={14} className="text-[#26541a] shrink-0" aria-hidden="true" />
                          )}
                        </div>
                        <div className="text-xs font-extrabold text-[#2c2e2a] mt-1 leading-snug">
                          {mc.name}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Metode Foto Sampah: Opsi 1 vs Opsi 2 */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold text-[#2c2e2a]">
                  Metode Bukti Foto Sampah (2 Pilihan Warga)
                </span>
                <span className="text-[11px] font-semibold text-[#686b63]">
                  Wajib di luar kantong plastik hitam
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setInputMode('upload');
                    stopCameraStream();
                  }}
                  className={`min-h-[44px] px-4 py-2.5 rounded-xl border text-xs font-extrabold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                    inputMode === 'upload'
                      ? 'bg-[#2c2e2a] text-white border-[#2c2e2a] shadow-xs'
                      : 'bg-[#faf8f2] text-[#4e5149] border-[#d8d2c3] hover:bg-[#f0ebd9] hover:text-[#2c2e2a]'
                  }`}
                >
                  <Upload
                    size={15}
                    className={inputMode === 'upload' ? 'text-[#8ed462]' : 'text-[#686b63]'}
                    aria-hidden="true"
                  />
                  <span>Pilihan 1: Unggah Berkas / Galeri</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setInputMode('camera');
                    startCameraStream();
                  }}
                  className={`min-h-[44px] px-4 py-2.5 rounded-xl border text-xs font-extrabold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                    inputMode === 'camera'
                      ? 'bg-[#2c2e2a] text-white border-[#2c2e2a] shadow-xs'
                      : 'bg-[#faf8f2] text-[#4e5149] border-[#d8d2c3] hover:bg-[#f0ebd9] hover:text-[#2c2e2a]'
                  }`}
                >
                  <Camera
                    size={15}
                    className={inputMode === 'camera' ? 'text-[#8ed462]' : 'text-[#686b63]'}
                    aria-hidden="true"
                  />
                  <span>Pilihan 2: Kamera Langsung (Live AI)</span>
                </button>
              </div>

              {/* Mode 1: Unggah Berkas / Galeri */}
              {inputMode === 'upload' && (
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold text-[#686b63]">
                      Skenario sampel uji cepat:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleApplyPreset('PET')}
                        className="px-2.5 py-1 rounded-md text-[10.5px] font-bold bg-[#eff8eb] text-[#22531c] border border-[#c8e6bf] hover:bg-[#e1f3da] cursor-pointer"
                      >
                        Sampel Botol PET
                      </button>
                      <button
                        type="button"
                        onClick={() => handleApplyPreset('KARDUS')}
                        className="px-2.5 py-1 rounded-md text-[10.5px] font-bold bg-[#f4f9f0] text-[#26541a] border border-[#cde8c3] hover:bg-[#e6f3de] cursor-pointer"
                      >
                        Sampel Kardus
                      </button>
                      <button
                        type="button"
                        onClick={() => handleApplyPreset('LOWLIGHT')}
                        className="px-2.5 py-1 rounded-md text-[10.5px] font-bold bg-[#faf6eb] text-[#8a6116] border border-[#e9d8a6] hover:bg-[#f3ebd3] cursor-pointer"
                      >
                        Uji Cahaya Redup (&lt; 0.70)
                      </button>
                      <button
                        type="button"
                        onClick={() => handleApplyPreset('TRASHNET')}
                        className="px-2.5 py-1 rounded-md text-[10.5px] font-bold bg-[#fef2f2] text-[#991b1b] border border-[#fecaca] hover:bg-[#fee2e2] cursor-pointer"
                      >
                        Uji Tolak TrashNet
                      </button>
                      <button
                        type="button"
                        onClick={() => handleApplyPreset('GARBAGE12')}
                        className="px-2.5 py-1 rounded-md text-[10.5px] font-bold bg-[#fef2f2] text-[#991b1b] border border-[#fecaca] hover:bg-[#fee2e2] cursor-pointer"
                      >
                        Uji Tolak 12-Class
                      </button>
                      <button
                        type="button"
                        onClick={() => handleApplyPreset('TACO')}
                        className="px-2.5 py-1 rounded-md text-[10.5px] font-bold bg-[#fef2f2] text-[#991b1b] border border-[#fecaca] hover:bg-[#fee2e2] cursor-pointer"
                      >
                        Uji Tolak TACO
                      </button>
                    </div>
                  </div>

                  <div className="border-2 border-dashed border-[#c8c1b0] hover:border-[#26541a] rounded-2xl bg-[#faf8f2] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors">
                    <div className="flex items-center gap-3 min-w-0">
                      {fileInfo.previewUrl ? (
                        <img
                          src={fileInfo.previewUrl}
                          alt={`Pratinjau foto sampah ${fileInfo.name}`}
                          width={64}
                          height={48}
                          className="w-16 h-12 object-cover rounded-xl border border-[#26541a] shrink-0"
                        />
                      ) : (
                        <div className="w-11 h-11 rounded-xl bg-[#26541a] text-white flex items-center justify-center shrink-0">
                          <Camera size={20} aria-hidden="true" />
                        </div>
                      )}
                      <div className="min-w-0">
                        <div className="text-xs sm:text-[13px] font-extrabold text-[#2c2e2a] truncate">
                          {fileInfo.name}
                        </div>
                        <div className="text-[11px] text-[#686b63] mt-0.5 tabular-nums">
                          Ukuran: <strong className="text-[#2c2e2a]">{fileInfo.sizeMb}</strong> • Resolusi:{' '}
                          <strong className="text-[#2c2e2a]">{fileInfo.resolution}</strong> • Luminansi:{' '}
                          <strong className="text-[#2c2e2a]">{fileInfo.meanLuminance || 145}/255</strong>
                        </div>
                      </div>
                    </div>

                    <label className="min-h-[40px] px-4 py-2 rounded-xl bg-white hover:bg-[#f0ebd9] border border-[#26541a] text-[#26541a] text-xs font-bold cursor-pointer inline-flex items-center justify-center gap-2 shrink-0 transition-colors">
                      <Upload size={14} aria-hidden="true" />
                      <span>Pilih dari File / Galeri</span>
                      <input
                        type="file"
                        accept=".jpg,.jpeg,.png,.heic,image/jpeg,image/png,image/heic"
                        onChange={handleFileUpload}
                        className="sr-only"
                      />
                    </label>
                  </div>
                </div>
              )}

              {/* Mode 2: Kamera Langsung (Live Camera ONNX) */}
              {inputMode === 'camera' && (
                <div className="border border-[#26541a] rounded-2xl bg-[#182219] p-4 text-white space-y-3">
                  {/* Top Bar Kamera */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`w-2.5 h-2.5 rounded-full inline-block ${
                          isCameraActive ? 'bg-[#8ed462]' : 'bg-[#ef4444]'
                        }`}
                      />
                      <span className="text-xs font-bold text-[#f5f1e4]">
                        {isCameraActive ? 'Kamera Aktif (Siap Memindai)' : 'Kamera Nonaktif'}
                      </span>
                      <span className="text-[11px] text-[#b7bdaf]">
                        • Mode: {facingMode === 'environment' ? 'Kamera Belakang' : 'Kamera Depan'}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      {isCameraActive ? (
                        <>
                          <button
                            type="button"
                            onClick={toggleFacingMode}
                            className="min-h-[34px] px-3 py-1.5 rounded-lg border border-white/20 bg-white/10 hover:bg-white/20 text-white text-[11px] font-bold inline-flex items-center gap-1.5 cursor-pointer"
                          >
                            <RefreshCw size={12} aria-hidden="true" />
                            <span>Balik Kamera</span>
                          </button>
                          <button
                            type="button"
                            onClick={stopCameraStream}
                            className="min-h-[34px] px-3 py-1.5 rounded-lg border border-[#f87171]/40 bg-[#dc2626]/25 hover:bg-[#dc2626]/40 text-[#fecaca] text-[11px] font-bold inline-flex items-center gap-1.5 cursor-pointer"
                          >
                            <Square size={11} aria-hidden="true" />
                            <span>Matikan</span>
                          </button>
                        </>
                      ) : (
                        <button
                          type="button"
                          onClick={() => startCameraStream()}
                          className="min-h-[36px] px-3.5 py-1.5 rounded-lg bg-[#26541a] hover:bg-[#1f4615] border border-[#8ed462]/40 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                        >
                          <Play size={12} fill="currentColor" aria-hidden="true" />
                          <span>Aktifkan Kamera</span>
                        </button>
                      )}
                    </div>
                  </div>

                  {cameraError && (
                    <div
                      role="alert"
                      className="px-3.5 py-2.5 rounded-xl bg-[#7f1d1d]/60 border border-[#f87171] text-[#fecaca] text-xs font-medium flex items-start gap-2"
                    >
                      <AlertTriangle size={14} className="shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{cameraError}</span>
                    </div>
                  )}

                  {/* Viewfinder Window */}
                  <div className="relative w-full aspect-video min-h-[240px] max-h-[380px] bg-black rounded-xl overflow-hidden flex items-center justify-center">
                    <video
                      ref={videoRef}
                      width={1280}
                      height={720}
                      autoPlay
                      playsInline
                      muted
                      className={`w-full h-full max-h-[380px] object-contain ${
                        isCameraActive ? 'block' : 'hidden'
                      }`}
                    />
                    <canvas ref={canvasRef} width={224} height={224} className="hidden" />

                    {isCameraActive && (
                      <>
                        {/* Status Bar Atas Viewfinder */}
                        <div className="absolute top-2.5 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none z-10">
                          <span className="text-[10.5px] text-[#8ed462] bg-[#141d15]/90 border border-white/15 px-2.5 py-1 rounded-full font-bold inline-flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#8ed462]" />
                            <span>CNN MobileNetV3 + OOD Filter Aktif</span>
                          </span>
                          {liveDetection && (
                            <span className="text-[10.5px] text-white bg-[#26541a] border border-[#8ed462]/50 px-2.5 py-1 rounded-full font-extrabold tabular-nums">
                              {liveDetection.code} • {(liveDetection.confidence * 100).toFixed(0)}%
                            </span>
                          )}
                        </div>

                        {/* Kotak Reticle Target Bidik */}
                        <div
                          className={`absolute top-[12%] left-[12%] right-[12%] bottom-[20%] rounded-2xl pointer-events-none flex flex-col items-center justify-start p-2.5 transition-colors ${
                            liveDetection
                              ? 'border-2 border-[#8ed462]'
                              : 'border-2 border-dashed border-white/45'
                          }`}
                        >
                          <span className="text-[10px] text-white bg-black/75 px-2.5 py-0.5 rounded-full font-semibold">
                            Area Pindai Sampah Terpilah
                          </span>
                        </div>

                        {/* Panel Deteksi Bawah (Tanpa nama objek jika non-sampah/wajah) */}
                        <div
                          className={`absolute bottom-3 left-1/2 -translate-x-1/2 bg-[#141d15]/95 rounded-xl px-3.5 py-2 flex items-center gap-2.5 z-10 w-[92%] max-w-md pointer-events-none border ${
                            liveDetection ? 'border-[#8ed462]' : 'border-white/20'
                          }`}
                        >
                          <div
                            className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                              liveDetection
                                ? 'bg-[#26541a] text-[#8ed462]'
                                : 'bg-white/10 text-[#d6d3c9]'
                            }`}
                          >
                            {liveDetection ? (
                              <CheckCircle2 size={16} aria-hidden="true" />
                            ) : (
                              <ScanLine size={16} aria-hidden="true" />
                            )}
                          </div>
                          <div className="min-w-0">
                            <div
                              className={`text-xs font-extrabold leading-tight truncate ${
                                liveDetection ? 'text-[#8ed462]' : 'text-[#e5e7eb]'
                              }`}
                            >
                              {liveDetection
                                ? `[${liveDetection.code}] ${liveDetection.label}`
                                : scannerStatus === 'LOADING_MODEL'
                                  ? 'Memuat Model Computer Vision...'
                                  : scannerStatus === 'TOO_DARK'
                                    ? 'Pencahayaan Terlalu Gelap'
                                    : scannerStatus === 'LOCKING_TARGET'
                                      ? 'Memverifikasi Fokus Objek...'
                                      : 'Tidak Ada Objek Sampah Terdeteksi'}
                            </div>
                            <div className="text-[10.5px] text-[#b7bdaf] mt-0.5 leading-snug line-clamp-2">
                              {liveDetection
                                ? `Kategori otomatis: ${liveDetection.name} (${(
                                    liveDetection.confidence * 100
                                  ).toFixed(0)}%). Siap dijepret.`
                                : 'Objek non-sampah (wajah/ruangan) diabaikan. Arahkan ke kardus, kertas, botol PET, kaleng, atau kaca.'}
                            </div>
                          </div>
                        </div>
                      </>
                    )}

                    {!isCameraActive && (
                      <div className="text-center p-6 space-y-2.5 max-w-xs">
                        <div className="w-11 h-11 rounded-xl bg-white/10 text-[#8ed462] flex items-center justify-center mx-auto">
                          <Camera size={20} aria-hidden="true" />
                        </div>
                        <div className="text-xs font-extrabold text-[#f5f1e4]">
                          Kamera Belum Aktif
                        </div>
                        <p className="text-[11px] text-[#b7bdaf] leading-relaxed">
                          Nyalakan kamera peramban untuk memindai material sampah secara langsung.
                        </p>
                        <button
                          type="button"
                          onClick={() => startCameraStream()}
                          className="min-h-[38px] px-4 py-2 rounded-xl bg-[#26541a] hover:bg-[#1f4615] border border-[#8ed462]/40 text-white text-xs font-bold inline-flex items-center gap-2 cursor-pointer"
                        >
                          <Camera size={14} aria-hidden="true" />
                          <span>Buka Kamera Sekarang</span>
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Tombol Jepret Foto */}
                  {isCameraActive && (
                    <div className="flex justify-center pt-1">
                      <button
                        type="button"
                        onClick={takePhoto}
                        className={`min-h-[44px] px-6 py-2.5 rounded-xl text-xs font-extrabold inline-flex items-center gap-2 transition-all ${
                          liveDetection
                            ? 'bg-[#8ed462] hover:bg-[#7bc450] text-[#182219] cursor-pointer shadow-xs'
                            : 'bg-white/10 text-[#cbd5e1] border border-white/20 cursor-not-allowed'
                        }`}
                      >
                        {liveDetection ? (
                          <Camera size={15} aria-hidden="true" />
                        ) : (
                          <Lock size={14} aria-hidden="true" />
                        )}
                        <span>
                          {liveDetection
                            ? `Jepret Foto: ${liveDetection.label}`
                            : 'Arahkan ke Sampah untuk Menjepret'}
                        </span>
                      </button>
                    </div>
                  )}

                  {/* Pratinjau Hasil Jepretan Terbaru */}
                  {fileInfo.previewUrl && (
                    <div className="p-3 rounded-xl bg-white/10 border border-white/15 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <img
                          src={fileInfo.previewUrl}
                          alt="Hasil jepretan kamera warga"
                          width={52}
                          height={40}
                          className="w-13 h-10 object-cover rounded-lg border border-[#8ed462] shrink-0"
                        />
                        <div className="min-w-0">
                          <div className="text-xs font-bold text-white truncate">
                            Foto Terpilih: {fileInfo.name}
                          </div>
                          <div className="text-[10.5px] text-[#b7bdaf] tabular-nums">
                            {fileInfo.sizeMb} • {fileInfo.resolution}
                          </div>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => startCameraStream()}
                        className="min-h-[34px] px-3 py-1.5 rounded-lg border border-white/25 bg-white/10 hover:bg-white/20 text-white text-[11px] font-bold shrink-0 cursor-pointer"
                      >
                        Foto Ulang
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Perkiraan Berat & Daftar Periksa Kesiapan */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 pt-1 items-start">
              <div className="sm:col-span-5">
                <label
                  htmlFor="member-weight-input"
                  className="block text-xs font-bold text-[#2c2e2a] mb-1.5"
                >
                  Perkiraan Berat Sampah (kg)
                </label>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setWeightEstimate((w) =>
                        Math.max(0.5, parseFloat((parseFloat(w || 1) - 0.5).toFixed(1))).toString()
                      )
                    }
                    aria-label="Kurangi berat 0.5 kilogram"
                    className="min-w-[42px] min-h-[42px] rounded-xl border border-[#d8d2c3] bg-[#faf8f2] hover:bg-[#f0ebd9] text-sm font-extrabold text-[#2c2e2a] cursor-pointer"
                  >
                    -
                  </button>
                  <input
                    id="member-weight-input"
                    type="number"
                    step="0.1"
                    min="0.1"
                    value={weightEstimate}
                    onChange={(e) => setWeightEstimate(e.target.value)}
                    className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-[#26541a] bg-white text-base font-black text-center text-[#2c2e2a] tabular-nums outline-none"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setWeightEstimate((w) =>
                        parseFloat((parseFloat(w || 1) + 0.5).toFixed(1)).toString()
                      )
                    }
                    aria-label="Tambah berat 0.5 kilogram"
                    className="min-w-[42px] min-h-[42px] rounded-xl border border-[#d8d2c3] bg-[#faf8f2] hover:bg-[#f0ebd9] text-sm font-extrabold text-[#2c2e2a] cursor-pointer"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="sm:col-span-7 space-y-2 bg-[#faf8f2] border border-[#ede7d8] rounded-xl p-3">
                <label className="flex items-start gap-2.5 text-xs text-[#2c2e2a] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={checkClean}
                    onChange={(e) => setCheckClean(e.target.checked)}
                    className="mt-0.5 w-4 h-4 accent-[#26541a] cursor-pointer"
                  />
                  <span className="leading-snug font-medium">
                    Sampah sudah dibilas bersih dan kering (bebas sisa makanan atau cairan).
                  </span>
                </label>
                <label className="flex items-start gap-2.5 text-xs text-[#2c2e2a] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={checkBright}
                    onChange={(e) => setCheckBright(e.target.checked)}
                    className="mt-0.5 w-4 h-4 accent-[#26541a] cursor-pointer"
                  />
                  <span className="leading-snug font-medium">
                    Foto diambil di luar kantong gelap dengan pencahayaan yang jelas.
                  </span>
                </label>
              </div>
            </div>

            <button
              type="submit"
              disabled={!checkClean || !checkBright}
              className="w-full min-h-[46px] px-5 py-3 rounded-xl bg-[#26541a] hover:bg-[#1a3c11] disabled:opacity-50 disabled:cursor-not-allowed text-white text-xs sm:text-[13px] font-extrabold transition-all shadow-xs inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <Send size={15} aria-hidden="true" />
              <span>Kirim Setoran ke Antrean Verifikasi Pengurus</span>
            </button>
          </form>
        </section>

        {/* KOLOM KANAN (5 KOLOM): SLIP ESTIMASI KAMERA AI & ATURAN KEPATUHAN */}
        <div className="lg:col-span-5 space-y-5">
          <section className="bg-white border border-[#ded8c8] rounded-2xl overflow-hidden shadow-sm">
            <div className="p-5 sm:px-6 sm:py-4 bg-[#faf8f2] border-b border-[#ede7d8] flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Scale size={16} className="text-[#26541a]" aria-hidden="true" />
                <h3 className="text-sm font-extrabold text-[#2c2e2a]">
                  2. Slip Estimasi Awal Kamera AI
                </h3>
              </div>
              <span className="text-[10.5px] font-bold text-[#8a6116] bg-[#faf6eb] px-2 py-0.5 rounded-md border border-[#e9d8a6]">
                Prapemeriksaan
              </span>
            </div>

            <div className="p-5 space-y-4">
              {/* Label Wajib Estimasi */}
              <div className="bg-[#faf6eb] border border-[#e9d8a6] text-[#8a6116] px-3.5 py-2.5 rounded-xl text-xs font-bold flex items-start gap-2.5">
                <AlertTriangle size={15} className="shrink-0 mt-0.5" aria-hidden="true" />
                <span>Label Wajib: Estimasi (Menunggu Timbangan Fisik Pengurus)</span>
              </div>

              {/* Kartu Ringkasan Bacaan AI */}
              <div className="bg-[#1f3a22] border border-[#26541a] rounded-xl p-4 text-white space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-bold text-[#b8e2af] inline-flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#8ed462]" />
                    <span>Hasil Bacaan Kamera AI</span>
                  </span>
                  <span
                    className={`px-2.5 py-0.5 rounded-md text-[10.5px] font-extrabold tabular-nums ${
                      isLowConfidence
                        ? 'bg-[#fef3c7] text-[#92400e]'
                        : 'bg-[#26541a] text-[#8ed462] border border-[#8ed462]/40'
                    }`}
                  >
                    Confidence: {confPct}% ({isLowConfidence ? '< 70%' : '>= 70%'})
                  </span>
                </div>

                <div>
                  <div className="text-lg font-extrabold text-white leading-tight">{category}</div>
                  <div className="text-xs text-[#d3e5d0] mt-1 tabular-nums">
                    Perkiraan Berat: <strong className="text-white">{weightEstimate} kg</strong> (Belum menambah saldo resmi)
                  </div>
                </div>

                <div className="w-full h-2 bg-white/15 rounded-full overflow-hidden">
                  <div
                    style={{ width: `${Math.min(100, Math.max(5, confPct))}%` }}
                    className={`h-full rounded-full ${
                      isLowConfidence ? 'bg-[#f59e0b]' : 'bg-[#8ed462]'
                    }`}
                  />
                </div>
              </div>

              {/* Baris Forensik & Keamanan Pengiriman */}
              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-[#faf8f2] border border-[#ede7d8]">
                  <span className="text-[#686b63] font-medium">Pemetaan Kelas AI</span>
                  <code className="font-mono font-extrabold text-[#26541a]">
                    {fileInfo.trashnetClass || 'plastic'} ({fileInfo.bankamiCode || 'PET-01'})
                  </code>
                </div>

                <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-[#faf8f2] border border-[#ede7d8]">
                  <span className="text-[#686b63] font-medium">Idempotency-Key</span>
                  <code className="font-mono font-bold text-[#2c2e2a] truncate max-w-[190px]">
                    {fileInfo.idempotencyKey}
                  </code>
                </div>

                <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-[#faf8f2] border border-[#ede7d8]">
                  <span className="text-[#686b63] font-medium">Sidik SHA-256 & pHash</span>
                  <code className="font-mono font-bold text-[#2c2e2a] tabular-nums">
                    {fileInfo.sha256.slice(0, 12)}... / {fileInfo.phash || 'a4c9e120'}
                  </code>
                </div>

                <div
                  className={`flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl border ${
                    fileInfo.isTrashNetBlocked
                      ? 'bg-[#fee2e2] border-[#fecaca] text-[#991b1b]'
                      : 'bg-[#eff8eb] border-[#c8e6bf] text-[#22531c]'
                  }`}
                >
                  <span className="font-semibold">Blacklist Dataset Publik</span>
                  <strong className="font-extrabold">
                    {fileInfo.isTrashNetBlocked
                      ? 'TERBLOKIR (Dataset Publik)'
                      : 'Lolos (Foto Asli Warga)'}
                  </strong>
                </div>
              </div>
            </div>
          </section>

          <section className="bg-white border border-[#ded8c8] rounded-2xl p-5 shadow-sm space-y-3">
            <div className="flex items-center gap-2 pb-2.5 border-b border-[#ede7d8]">
              <ShieldCheck size={16} className="text-[#26541a]" aria-hidden="true" />
              <h3 className="text-xs font-extrabold text-[#2c2e2a]">
                Aturan Kepatuhan Setoran Warga
              </h3>
            </div>

            <div className="space-y-2.5 text-xs text-[#555850] leading-relaxed">
              <div className="p-3 rounded-xl bg-[#faf8f2] border border-[#ede7d8]">
                <strong className="text-[#2c2e2a]">1. Bukan Penentu Saldo Akhir:</strong> Angka estimasi kamera AI hanya membantu prapemeriksaan antrean di meja pos.
              </div>
              <div className="p-3 rounded-xl bg-[#faf8f2] border border-[#ede7d8]">
                <strong className="text-[#2c2e2a]">2. Verifikasi Timbangan Duduk:</strong> Saldo baru masuk ke buku tabungan setelah ditimbang fisik dan dikonfirmasi oleh Pengurus Pos RW.
              </div>
              <div className="p-3 rounded-xl bg-[#faf8f2] border border-[#ede7d8]">
                <strong className="text-[#2c2e2a]">3. Kunci Integritas Data:</strong> Setoran yang telah dikirim dikunci agar tidak dapat dimanipulasi dan tercatat utuh di jejak audit.
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default MemberNewDepositPage;
