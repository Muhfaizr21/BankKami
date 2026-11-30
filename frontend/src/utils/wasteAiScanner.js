import * as ort from 'onnxruntime-web/wasm';

// Gunakan build murni WebAssembly (`onnxruntime-web/wasm`) dengan JS glue terbundel internal
// sehingga bebas dari error dynamic import `/public/*.mjs` pada Vite dev maupun production.
ort.env.wasm.numThreads = 1;

const MODEL_URL = '/models/bankami_mobilenetv2.onnx?v=3.0';
const METADATA_URL = '/models/model_metadata.json?v=3.0';

const DEFAULT_META = {
  input_size: 224,
  imagenet_mean: [0.485, 0.456, 0.406],
  imagenet_std: [0.229, 0.224, 0.225],
  temperature: 0.6,
  ood_thresholds: {
    min_group_confidence: 0.62,
    live_camera_min_confidence: 0.62,
    max_non_waste_prob: 0.38,
    min_top2_margin: 0.14,
    max_normalized_entropy: 0.62,
    ema_alpha: 0.52,
    min_consecutive_frames: 2,
  },
  class_names: ['plastic', 'cardboard', 'paper', 'metal', 'glass', 'trash', 'non_waste'],
};

const CATALOG_UI_STYLE = {
  'PET-01': {
    name: 'Plastik PET (Bening)',
    icon: '🧴',
    color: '#249758',
    bg: '#eef9f2',
    weightHint: '1.8',
  },
  'PAP-02': {
    name: 'Kertas & Kardus Lipat',
    icon: '📦',
    color: '#2563eb',
    bg: '#eef6ff',
    weightHint: '2.5',
  },
  'MET-03': {
    name: 'Kaleng Logam / Aluminium',
    icon: '🥫',
    color: '#7c5dfa',
    bg: '#f4f1fe',
    weightHint: '1.4',
  },
  'GLS-04': {
    name: 'Kaca / Botol Beling',
    icon: '🍾',
    color: '#059669',
    bg: '#ecfdf5',
    weightHint: '2.1',
  },
};

const SUB_LABELS = {
  plastic: 'Plastik PET (Botol / Kemasan)',
  cardboard: 'Kardus Karton Cokelat',
  paper: 'Kertas / Buku / Koran',
  metal: 'Kaleng Logam / Aluminium',
  glass: 'Kaca / Gelas / Beling',
};

let sessionPromise = null;
let loadedMeta = DEFAULT_META;
let wasmBrokenFallbackToApi = false;

export async function loadWasteAiSession() {
  if (wasmBrokenFallbackToApi) {
    throw new Error('Using API fallback');
  }
  if (!sessionPromise) {
    sessionPromise = (async () => {
      try {
        const metaRes = await fetch(METADATA_URL, { cache: 'no-cache' });
        if (metaRes.ok) {
          const remoteMeta = await metaRes.json();
          loadedMeta = {
            ...DEFAULT_META,
            ...remoteMeta,
            ood_thresholds: {
              ...DEFAULT_META.ood_thresholds,
              ...(remoteMeta.ood_thresholds || {}),
              // Kalibrasi responsivitas webcam nyata (botol transparan dipegang tangan)
              live_camera_min_confidence: 0.62,
              max_non_waste_prob: 0.38,
              max_normalized_entropy: 0.62,
              ema_alpha: 0.52,
              min_consecutive_frames: 2,
            },
          };
        }
      } catch {
        loadedMeta = DEFAULT_META;
      }

      const session = await ort.InferenceSession.create(MODEL_URL, {
        executionProviders: ['wasm'],
        graphOptimizationLevel: 'all',
      });
      return { session, meta: loadedMeta };
    })().catch((err) => {
      console.warn('[Bankami-CV] Gagal inisialisasi WASM lokal, beralih ke API backend:', err);
      sessionPromise = null;
      wasmBrokenFallbackToApi = true;
      throw err;
    });
  }
  return sessionPromise;
}

/**
 * Mengekstrak tensor (1, 3, 224, 224) terstandarisasi ImageNet dari rasio tengah `cropScale` video.
 */
function extractNormalizedTensorFromVideo(videoEl, workCanvas, meta, cropScale = 0.62) {
  const vW = videoEl.videoWidth;
  const vH = videoEl.videoHeight;
  if (!vW || !vH) return null;

  const size = meta.input_size || 224;
  workCanvas.width = size;
  workCanvas.height = size;
  const ctx = workCanvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) return null;

  const cropSide = Math.min(vW, vH) * cropScale;
  const sx = (vW - cropSide) / 2;
  const sy = (vH - cropSide) / 2;

  ctx.drawImage(videoEl, sx, sy, cropSide, cropSide, 0, 0, size, size);
  const { data } = ctx.getImageData(0, 0, size, size);

  const area = size * size;
  const floatData = new Float32Array(3 * area);
  const [meanR, meanG, meanB] = meta.imagenet_mean || [0.485, 0.456, 0.406];
  const [stdR, stdG, stdB] = meta.imagenet_std || [0.229, 0.224, 0.225];

  let totalLum = 0;
  for (let i = 0; i < area; i++) {
    const p = i * 4;
    const r = data[p] / 255.0;
    const g = data[p + 1] / 255.0;
    const b = data[p + 2] / 255.0;

    floatData[i] = (r - meanR) / stdR;
    floatData[area + i] = (g - meanG) / stdG;
    floatData[2 * area + i] = (b - meanB) / stdB;
    totalLum += 0.299 * data[p] + 0.587 * data[p + 1] + 0.114 * data[p + 2];
  }

  return {
    tensor: new ort.Tensor('float32', floatData, [1, 3, size, size]),
    meanLuminance: totalLum / area,
  };
}

function softmaxWithTemperature(logits, temperature = 0.6) {
  const t = Math.max(temperature, 0.1);
  let maxLogit = -Infinity;
  for (let i = 0; i < logits.length; i++) {
    const v = logits[i] / t;
    if (v > maxLogit) maxLogit = v;
  }
  const exps = new Float64Array(logits.length);
  let sum = 0;
  for (let i = 0; i < logits.length; i++) {
    const e = Math.exp(logits[i] / t - maxLogit);
    exps[i] = e;
    sum += e;
  }
  const probs = new Float64Array(logits.length);
  for (let i = 0; i < logits.length; i++) {
    probs[i] = exps[i] / sum;
  }
  return probs;
}

function evaluateProbVector(p, classNames, thresholds) {
  const idxMap = {};
  classNames.forEach((c, idx) => {
    idxMap[c] = idx;
  });

  const pNonWaste = p[idxMap.non_waste] || 0;
  let topRawIdx = 0;
  for (let i = 1; i < p.length; i++) {
    if (p[i] > p[topRawIdx]) topRawIdx = i;
  }

  if (classNames[topRawIdx] === 'non_waste' || pNonWaste >= (thresholds.max_non_waste_prob || 0.38)) {
    return { valid: false, reason: 'NON_WASTE', pNonWaste, topProb: 0 };
  }

  const groupScores = [
    { code: 'PET-01', prob: p[idxMap.plastic] || 0 },
    { code: 'PAP-02', prob: (p[idxMap.cardboard] || 0) + (p[idxMap.paper] || 0) },
    { code: 'MET-03', prob: p[idxMap.metal] || 0 },
    { code: 'GLS-04', prob: p[idxMap.glass] || 0 },
    { code: 'RESIDU', prob: p[idxMap.trash] || 0 },
  ].sort((a, b) => b.prob - a.prob);

  const topGroup = groupScores[0];
  const secondGroup = groupScores[1];
  const margin = topGroup.prob - secondGroup.prob;

  let entropy = 0;
  for (let i = 0; i < p.length; i++) {
    const v = Math.max(p[i], 1e-9);
    entropy -= v * Math.log(v);
  }
  const normEntropy = entropy / Math.log(p.length);

  if (
    topGroup.code === 'RESIDU' ||
    topGroup.prob < (thresholds.live_camera_min_confidence || 0.62) ||
    margin < (thresholds.min_top2_margin || 0.14) ||
    normEntropy > (thresholds.max_normalized_entropy || 0.62)
  ) {
    return { valid: false, reason: 'UNCERTAIN_OOD', pNonWaste, topProb: topGroup.prob };
  }

  let subClass = 'plastic';
  if (topGroup.code === 'PAP-02') {
    subClass = (p[idxMap.cardboard] || 0) >= (p[idxMap.paper] || 0) ? 'cardboard' : 'paper';
  } else if (topGroup.code === 'MET-03') {
    subClass = 'metal';
  } else if (topGroup.code === 'GLS-04') {
    subClass = 'glass';
  }

  return {
    valid: true,
    code: topGroup.code,
    prob: topGroup.prob,
    subClass,
    pNonWaste,
  };
}

/**
 * Pemindai Multi-Scale (64% Box Crop + 42% Center Focus untuk objek ramping seperti botol/kaleng)
 * lengkap dengan EMA Temporal Smoothing, OOD/Face Rejection, dan Fallback ke Backend API.
 */
export class LiveWasteScannerState {
  constructor() {
    this.emaProbs = null;
    this.streakCode = null;
    this.streakCount = 0;
    this.lastApiCallAt = 0;
  }

  reset() {
    this.emaProbs = null;
    this.streakCode = null;
    this.streakCount = 0;
  }

  async scanViaBackendFallback(videoEl, workCanvas) {
    const now = Date.now();
    if (now - this.lastApiCallAt < 650) {
      return null;
    }
    this.lastApiCallAt = now;

    const vW = videoEl.videoWidth;
    const vH = videoEl.videoHeight;
    if (!vW || !vH) return { detected: null, status: 'IDLE' };

    workCanvas.width = 320;
    workCanvas.height = 320;
    const ctx = workCanvas.getContext('2d');
    const cropSide = Math.min(vW, vH) * 0.58;
    ctx.drawImage(videoEl, (vW - cropSide) / 2, (vH - cropSide) / 2, cropSide, cropSide, 0, 0, 320, 320);
    const b64 = workCanvas.toDataURL('image/jpeg', 0.85);

    const res = await fetch('http://localhost:8080/api/v1/ai/classify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        file_name: 'live_frame_probe.jpg',
        image_base64: b64,
        category_hint: '',
        actor_role: 'anggota',
      }),
    });
    if (!res.ok) return { detected: null, status: 'IDLE' };
    const data = await res.json();
    if (!data.allowed || !CATALOG_UI_STYLE[data.bankami_code]) {
      this.reset();
      return { detected: null, status: 'NON_WASTE' };
    }
    const ui = CATALOG_UI_STYLE[data.bankami_code];
    return {
      status: 'DETECTED',
      detected: {
        code: data.bankami_code,
        name: ui.name,
        trashnetClass: data.trashnet_source_class || 'plastic',
        confidence: data.confidence || 0.88,
        icon: ui.icon,
        label: SUB_LABELS[data.trashnet_source_class] || ui.name,
        color: ui.color,
        bg: ui.bg,
        weightHint: ui.weightHint,
      },
    };
  }

  async scanVideoFrame(videoEl, workCanvas) {
    if (wasmBrokenFallbackToApi) {
      const fb = await this.scanViaBackendFallback(videoEl, workCanvas);
      return fb || { detected: null, status: 'IDLE' };
    }

    const { session, meta } = await loadWasteAiSession();
    const inputName = session.inputNames[0] || 'input';
    const outputName = session.outputNames[0] || 'logits';
    const thresholds = meta.ood_thresholds || DEFAULT_META.ood_thresholds;
    const classNames = meta.class_names || DEFAULT_META.class_names;
    const temp = meta.temperature || 0.6;

    // 1. Pindai Crop Utama (62% Area Tengah)
    const extWide = extractNormalizedTensorFromVideo(videoEl, workCanvas, meta, 0.62);
    if (!extWide) return { detected: null, status: 'IDLE' };

    if (extWide.meanLuminance < 20) {
      this.streakCode = null;
      this.streakCount = 0;
      return { detected: null, status: 'TOO_DARK', meanLuminance: extWide.meanLuminance };
    }

    const outWide = await session.run({ [inputName]: extWide.tensor });
    let chosenProbs = softmaxWithTemperature(outWide[outputName].data, temp);
    const wideCheck = evaluateProbVector(chosenProbs, classNames, thresholds);

    // 2. Bila Crop 62% masih terganggu latar badan/ruangan saat warga menyodorkan objek ramping (botol/kaleng),
    //    uji Crop Fokus Tengah (42% Center Zoom) tepat di tengah kotak bidik!
    if (!wideCheck.valid) {
      const extTight = extractNormalizedTensorFromVideo(videoEl, workCanvas, meta, 0.42);
      if (extTight) {
        const outTight = await session.run({ [inputName]: extTight.tensor });
        const tightProbs = softmaxWithTemperature(outTight[outputName].data, temp);
        const tightCheck = evaluateProbVector(tightProbs, classNames, thresholds);
        // Gunakan hasil tight zoom hanya jika benar-benar meyakinkan (mencegah zoom ke hidung/pipi lolos)
        if (tightCheck.valid && tightCheck.prob >= 0.68 && tightCheck.pNonWaste < 0.26) {
          chosenProbs = tightProbs;
        }
      }
    }

    const alpha = thresholds.ema_alpha || 0.52;
    if (!this.emaProbs || this.emaProbs.length !== chosenProbs.length) {
      this.emaProbs = Float64Array.from(chosenProbs);
    } else {
      for (let i = 0; i < chosenProbs.length; i++) {
        this.emaProbs[i] = alpha * chosenProbs[i] + (1 - alpha) * this.emaProbs[i];
      }
    }

    const finalEval = evaluateProbVector(this.emaProbs, classNames, thresholds);
    if (!finalEval.valid) {
      this.streakCode = null;
      this.streakCount = 0;
      return {
        detected: null,
        status: finalEval.reason,
        meanLuminance: extWide.meanLuminance,
      };
    }

    if (this.streakCode === finalEval.code) {
      this.streakCount += 1;
    } else {
      this.streakCode = finalEval.code;
      this.streakCount = 1;
    }

    const requiredFrames = thresholds.min_consecutive_frames || 2;
    if (this.streakCount < requiredFrames) {
      return {
        detected: null,
        status: 'LOCKING_TARGET',
        candidateCode: finalEval.code,
        meanLuminance: extWide.meanLuminance,
      };
    }

    const ui = CATALOG_UI_STYLE[finalEval.code];
    return {
      status: 'DETECTED',
      meanLuminance: extWide.meanLuminance,
      detected: {
        code: finalEval.code,
        name: ui.name,
        trashnetClass: finalEval.subClass,
        confidence: finalEval.prob,
        icon: ui.icon,
        label: SUB_LABELS[finalEval.subClass] || ui.name,
        color: ui.color,
        bg: ui.bg,
        weightHint: ui.weightHint,
      },
    };
  }
}
