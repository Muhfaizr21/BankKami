"""
inference_server.py (v3.0 - Auto Hot-Reload + PyTorch/OpenCV Dual Engine)
Layanan Inferensi Computer Vision Bankami (Flask HTTP Worker di 127.0.0.1:5001).
Otomatis me-reload bobot terbaru saat `bankami_mobilenetv2.onnx` / `.pt` diperbarui di disk,
mendukung MobileNetV3-Large SE-Attention maupun MobileNetV2 secara mulus.
"""

import base64
import io
import json
import math
import os
import time
from pathlib import Path

import cv2
import numpy as np
import torch
import torch.nn as nn
from flask import Flask, jsonify, request
from PIL import Image
from torchvision import models

BASE_DIR = Path(__file__).parent
MODELS_DIR = BASE_DIR / "models"
ONNX_PATH = MODELS_DIR / "bankami_mobilenetv2.onnx"
PT_PATH = MODELS_DIR / "bankami_mobilenetv2.pt"
META_PATH = MODELS_DIR / "model_metadata.json"

app = Flask(__name__)

_torch_model = None
_cv_net = None
_meta = None
_loaded_mtime = 0.0

_face_frontal = cv2.CascadeClassifier(cv2.data.haarcascades + "haarcascade_frontalface_default.xml")
_face_alt = cv2.CascadeClassifier(cv2.data.haarcascades + "haarcascade_frontalface_alt2.xml")
_face_profile = cv2.CascadeClassifier(cv2.data.haarcascades + "haarcascade_profileface.xml")


def _build_torch_arch(arch_name: str, num_classes: int):
    if arch_name == "mobilenet_v3_large":
        m = models.mobilenet_v3_large(weights=None)
        in_f = m.classifier[0].in_features
        m.classifier = nn.Sequential(
            nn.Linear(in_f, 1280),
            nn.Hardswish(inplace=True),
            nn.Dropout(p=0.30),
            nn.Linear(1280, num_classes),
        )
        return m
    m = models.mobilenet_v2(weights=None)
    in_f = m.classifier[1].in_features
    m.classifier = nn.Sequential(nn.Dropout(p=0.30), nn.Linear(in_f, num_classes))
    return m


def ensure_loaded():
    global _torch_model, _cv_net, _meta, _loaded_mtime
    target_file = PT_PATH if PT_PATH.exists() else ONNX_PATH
    if not target_file.exists():
        return
    cur_mtime = target_file.stat().st_mtime
    if (_torch_model is not None or _cv_net is not None) and _meta is not None and cur_mtime == _loaded_mtime:
        return

    if META_PATH.exists():
        with open(META_PATH, "r", encoding="utf-8") as f:
            _meta = json.load(f)

    _torch_model = None
    _cv_net = None

    if PT_PATH.exists():
        try:
            ckpt = torch.load(str(PT_PATH), map_location="cpu", weights_only=False)
            arch = ckpt.get("architecture", "mobilenet_v2")
            cls_names = ckpt.get("class_names", _meta["class_names"] if _meta else [])
            tm = _build_torch_arch(arch, len(cls_names))
            tm.load_state_dict(ckpt["state_dict"])
            tm.eval()
            _torch_model = tm
            _loaded_mtime = cur_mtime
            return
        except Exception as e:
            print(f"[WARN] PyTorch load fallback ke ONNX: {e}")

    if ONNX_PATH.exists():
        _cv_net = cv2.dnn.readNetFromONNX(str(ONNX_PATH))
        _loaded_mtime = cur_mtime


def detect_dominant_human_face(rgb_arr: np.ndarray) -> float:
    h, w = rgb_arr.shape[:2]
    scale = 320.0 / max(h, w)
    small = cv2.resize(rgb_arr, (max(40, int(w * scale)), max(40, int(h * scale)))) if scale < 1.0 else rgb_arr
    gray = cv2.equalizeHist(cv2.cvtColor(small, cv2.COLOR_RGB2GRAY))
    sh, sw = gray.shape[:2]
    total_area = float(sh * sw)

    max_ratio = 0.0
    for detector in (_face_frontal, _face_alt, _face_profile):
        if detector.empty():
            continue
        faces = detector.detectMultiScale(gray, scaleFactor=1.12, minNeighbors=5, minSize=(int(sw * 0.16), int(sh * 0.16)))
        for (_, _, fw, fh) in faces:
            ratio = float(fw * fh) / total_area
            if ratio > max_ratio:
                max_ratio = ratio
    return max_ratio


def preprocess_crop_scale(pil_img: Image.Image, crop_ratio: float = 0.88):
    rgb = pil_img.convert("RGB")
    w, h = rgb.size
    side = max(32, int(min(w, h) * crop_ratio))
    left = (w - side) // 2
    top = (h - side) // 2
    cropped = rgb.crop((left, top, left + side, top + side)).resize((224, 224), Image.Resampling.BILINEAR)

    arr = np.asarray(cropped, dtype=np.float32) / 255.0
    mean = np.array([0.485, 0.456, 0.406], dtype=np.float32)
    std = np.array([0.229, 0.224, 0.225], dtype=np.float32)
    norm = (arr - mean) / std
    chw = np.transpose(norm, (2, 0, 1))[None, :, :, :]
    return np.ascontiguousarray(chw, dtype=np.float32), np.asarray(cropped, dtype=np.uint8)


def forward_probs(blob: np.ndarray, temp: float) -> np.ndarray:
    if _torch_model is not None:
        with torch.inference_mode():
            logits = _torch_model(torch.from_numpy(blob))[0].numpy().astype(np.float64)
    else:
        _cv_net.setInput(blob)
        logits = _cv_net.forward()[0].astype(np.float64)

    scaled = logits / max(temp, 0.1)
    scaled -= np.max(scaled)
    exp_s = np.exp(scaled)
    return exp_s / np.sum(exp_s)


def classify_pil_image(pil_img: Image.Image) -> dict:
    ensure_loaded()
    t0 = time.time()
    if (_torch_model is None and _cv_net is None) or _meta is None:
        return {"error": "Model belum tersedia"}

    temp = float(_meta.get("temperature", 0.6))
    class_names = _meta["class_names"]
    class_meta = _meta["class_meta"]
    thresholds = _meta["ood_thresholds"]
    non_waste_idx = class_names.index("non_waste")

    blob_std, crop_rgb_std = preprocess_crop_scale(pil_img, 0.88)
    probs_std = forward_probs(blob_std, temp)
    face_ratio_std = detect_dominant_human_face(crop_rgb_std)

    probs = probs_std
    face_ratio = face_ratio_std

    if probs_std[non_waste_idx] >= 0.30 or np.max(probs_std[:5]) < 0.65:
        blob_tight, crop_rgb_tight = preprocess_crop_scale(pil_img, 0.48)
        probs_tight = forward_probs(blob_tight, temp)
        face_ratio_tight = detect_dominant_human_face(crop_rgb_tight)
        if probs_tight[non_waste_idx] < 0.26 and np.max(probs_tight[:5]) >= 0.65 and face_ratio_tight < 0.12:
            probs = probs_tight
            face_ratio = face_ratio_tight

    prob_map = {cls_name: round(float(probs[i]), 4) for i, cls_name in enumerate(class_names)}
    p_non_waste = float(prob_map.get("non_waste", 0.0))

    group_probs = {
        "PET-01": float(prob_map["plastic"]),
        "PAP-02": float(prob_map["cardboard"] + prob_map["paper"]),
        "MET-03": float(prob_map["metal"]),
        "GLS-04": float(prob_map["glass"]),
        "RESIDU": float(prob_map["trash"]),
    }
    sorted_groups = sorted(group_probs.items(), key=lambda kv: kv[1], reverse=True)
    top_group_code, top_group_prob = sorted_groups[0]
    second_group_prob = sorted_groups[1][1]
    margin = top_group_prob - second_group_prob

    entropy = -float(np.sum(probs * np.log(np.clip(probs, 1e-9, 1.0)))) / math.log(len(class_names))
    top_raw_class = class_names[int(np.argmax(probs))]
    latency_ms = max(8, int((time.time() - t0) * 1000))

    if face_ratio >= 0.08 and top_group_prob < 0.88:
        return {
            "is_valid_waste": False,
            "reject_reason": "HUMAN_FACE_DETECTED",
            "bankami_code": "NONE",
            "bankami_category": "",
            "sub_label": "Wajah / Manusia (Bukan Sampah)",
            "trashnet_source_class": "non_waste",
            "confidence": round(max(p_non_waste, face_ratio), 4),
            "entropy": round(entropy, 4),
            "face_ratio": round(face_ratio, 4),
            "probabilities": prob_map,
            "inference_latency_ms": latency_ms,
            "message": "Objek terdeteksi sebagai wajah/manusia, bukan kategori sampah daur ulang Bankami.",
        }

    if top_raw_class == "non_waste" or p_non_waste >= float(thresholds.get("max_non_waste_prob", 0.36)):
        return {
            "is_valid_waste": False,
            "reject_reason": "NON_WASTE_OBJECT",
            "bankami_code": "NONE",
            "bankami_category": "",
            "sub_label": "Objek Non-Sampah / Latar",
            "trashnet_source_class": "non_waste",
            "confidence": round(p_non_waste, 4),
            "entropy": round(entropy, 4),
            "face_ratio": round(face_ratio, 4),
            "probabilities": prob_map,
            "inference_latency_ms": latency_ms,
            "message": "Tidak ditemukan objek sampah daur ulang yang dikenali pada gambar ini.",
        }

    if entropy > float(thresholds.get("max_normalized_entropy", 0.62)) or (
        top_group_prob < 0.55 and margin < float(thresholds.get("min_top2_margin", 0.13))
    ):
        return {
            "is_valid_waste": False,
            "reject_reason": "OUT_OF_DISTRIBUTION_UNCERTAIN",
            "bankami_code": "NONE",
            "bankami_category": "",
            "sub_label": "Objek Tidak Dikenali",
            "trashnet_source_class": "non_waste",
            "confidence": round(top_group_prob, 4),
            "entropy": round(entropy, 4),
            "face_ratio": round(face_ratio, 4),
            "probabilities": prob_map,
            "inference_latency_ms": latency_ms,
            "message": "Objek berada di luar kategori katalog sampah Bankami.",
        }

    if top_group_code == "PAP-02":
        chosen_cls = "cardboard" if prob_map["cardboard"] >= prob_map["paper"] else "paper"
    elif top_group_code == "PET-01":
        chosen_cls = "plastic"
    elif top_group_code == "MET-03":
        chosen_cls = "metal"
    elif top_group_code == "GLS-04":
        chosen_cls = "glass"
    else:
        chosen_cls = "trash"

    meta_info = class_meta[chosen_cls]
    return {
        "is_valid_waste": chosen_cls != "trash",
        "reject_reason": "" if chosen_cls != "trash" else "RESIDU_CLASS",
        "bankami_code": meta_info["code"],
        "bankami_category": meta_info["category"],
        "sub_label": meta_info["label"],
        "trashnet_source_class": chosen_cls,
        "confidence": round(top_group_prob, 4),
        "estimated_weight_kg": meta_info["weight_kg"],
        "entropy": round(entropy, 4),
        "margin": round(margin, 4),
        "face_ratio": round(face_ratio, 4),
        "probabilities": prob_map,
        "inference_latency_ms": latency_ms,
        "message": f"Terdeteksi {meta_info['label']} ({meta_info['code']}) dengan kepercayaan {top_group_prob*100:.1f}%.",
    }


@app.route("/healthz", methods=["GET"])
def healthz():
    ensure_loaded()
    return jsonify({
        "status": "ok",
        "model_loaded": (_torch_model is not None or _cv_net is not None),
        "version": _meta.get("model_version", "unknown") if _meta else "none",
    })


@app.route("/predict", methods=["POST"])
def predict():
    payload = request.get_json(silent=True) or {}
    b64 = (payload.get("image_base64") or "").strip()
    if "," in b64:
        b64 = b64.split(",", 1)[1]
    if not b64:
        return jsonify({"error": "image_base64 kosong"}), 400

    try:
        raw = base64.b64decode(b64)
        pil_img = Image.open(io.BytesIO(raw))
        return jsonify(classify_pil_image(pil_img)), 200
    except Exception as e:
        return jsonify({"error": f"Gagal memproses citra: {e}"}), 400


if __name__ == "__main__":
    port = int(os.environ.get("AI_SERVICE_PORT", "5001"))
    ensure_loaded()
    print(f"[Bankami-AI v3.0] Inference server aktif di http://127.0.0.1:{port}")
    app.run(host="127.0.0.1", port=port, debug=False, threaded=True)
