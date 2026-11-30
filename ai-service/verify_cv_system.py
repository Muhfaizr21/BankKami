"""
verify_cv_system.py (v3.0 - Pengujian Kaca Wild vs Plastik PET, Anti-Wajah, & 4 Katalog)
"""

import random
from pathlib import Path
import onnx
from PIL import Image

from inference_server import classify_pil_image

BASE_DIR = Path(__file__).parent
DATA_DIR = BASE_DIR / "data"
FRONTEND_ONNX = BASE_DIR.parent / "frontend" / "public" / "models" / "bankami_mobilenetv2.onnx"
BACKEND_ONNX = BASE_DIR / "models" / "bankami_mobilenetv2.onnx"


def run_verification():
    random.seed(2026)
    print("=== [1/5] Validasi Model ONNX Backend & Frontend ===")
    assert BACKEND_ONNX.exists() and FRONTEND_ONNX.exists()
    m = onnx.load(str(FRONTEND_ONNX))
    onnx.checker.check_model(m)
    print(f"  OK! Ukuran ONNX tunggal: {FRONTEND_ONNX.stat().st_size / (1024*1024):.2f} MB (Valid ONNX Graph)")

    print("\n=== [2/5] Uji Ketat Anti-Wajah & Kulit Manusia (Wajib Tanpa Label Sampah) ===")
    face_files = sorted((DATA_DIR / "non_waste" / "faces").glob("*.jpg"))
    skin_files = sorted((DATA_DIR / "non_waste" / "skin_closeup").glob("*.jpg"))
    sample_faces = random.sample(face_files, min(25, len(face_files))) + random.sample(skin_files, min(15, len(skin_files)))

    face_rejected = sum(1 for fp in sample_faces if not classify_pil_image(Image.open(fp))["is_valid_waste"])
    print(f"  Hasil Uji Wajah & Kulit: {face_rejected}/{len(sample_faces)} berhasil diabaikan (Tanpa Nama Sampah)!")

    print("\n=== [3/5] Uji Latar Ruangan, Pakaian, & Objek Rumah Tangga ===")
    indoor_files = sorted((DATA_DIR / "non_waste" / "indoor_objects").glob("*.jpg"))
    surf_files = sorted((DATA_DIR / "non_waste" / "surfaces_walls").glob("*.jpg"))
    sample_bg = random.sample(indoor_files, min(15, len(indoor_files))) + random.sample(surf_files, min(10, len(surf_files)))
    bg_rejected = sum(1 for bp in sample_bg if not classify_pil_image(Image.open(bp))["is_valid_waste"])
    print(f"  Hasil Uji Ruangan & Perabot: {bg_rejected}/{len(sample_bg)} berhasil diabaikan!")

    print("\n=== [4/5] Uji Khusus KACA DUNIA NYATA (Wild Glass: Gelas/Stoples/Beling di Ruangan) vs Plastik ===")
    wild_glass_files = sorted((DATA_DIR / "garbage-12class" / "glass").glob("*.jpg"))
    picks_wg = random.sample(wild_glass_files, min(30, len(wild_glass_files)))
    wg_correct = 0
    wg_confused_plastic = 0
    for p in picks_wg:
        res = classify_pil_image(Image.open(p))
        if res["bankami_code"] == "GLS-04":
            wg_correct += 1
        elif res["bankami_code"] == "PET-01":
            wg_confused_plastic += 1
    print(f"  Wild Glass -> Tepat GLS-04 (Kaca): {wg_correct}/{len(picks_wg)} ({(wg_correct/max(1,len(picks_wg)))*100:.1f}%) | Salah jadi Plastik PET: {wg_confused_plastic}/{len(picks_wg)}")

    print("\n=== [5/5] Uji Seluruh Kelas Dunia Nyata (Wild Handheld/Indoor) ===")
    for folder, exp_code in [("cardboard", "PAP-02"), ("paper", "PAP-02"), ("plastic", "PET-01"), ("metal", "MET-03"), ("glass", "GLS-04")]:
        files = sorted((DATA_DIR / "garbage-12class" / folder).glob("*.jpg"))
        picks = random.sample(files, min(25, len(files)))
        correct = sum(1 for p in picks if classify_pil_image(Image.open(p))["bankami_code"] == exp_code)
        print(f"  Wild {folder:10s} -> Target {exp_code}: {correct}/{len(picks)} tepat ({(correct/max(1,len(picks)))*100:.1f}%)")


if __name__ == "__main__":
    run_verification()
