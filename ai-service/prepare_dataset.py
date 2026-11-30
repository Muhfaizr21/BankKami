"""
prepare_dataset.py (v3.0 - Wild Background & Glass/Plastic Precision)
Menyiapkan ~5.500+ citra pelatihan 7-kelas Bankami dengan proporsi citra dunia nyata (wild/handheld/indoor)
yang tinggi di SELURUH kelas (khususnya `glass`, `plastic`, `cardboard`, `paper`, `metal`, dan `non_waste`):
  0: plastic    -> PET-01 (Plastik PET Bening - Botol/Gelas Plastik)
  1: cardboard  -> PAP-02 (Kertas & Kardus Lipat - Kardus Karton)
  2: paper      -> PAP-02 (Kertas & Kardus Lipat - Kertas/Buku/Koran)
  3: metal      -> MET-03 (Kaleng Logam / Aluminium)
  4: glass      -> GLS-04 (Kaca / Gelas / Botol Beling)
  5: trash      -> RESIDU (Residu / Campuran)
  6: non_waste  -> NONE   (Wajah Manusia, Kulit/Tangan, Pakaian, Ruangan, Elektronik, Perabot, Tembok)
"""

import json
import os
import random
import shutil
import urllib.parse
import urllib.request
from concurrent.futures import ThreadPoolExecutor, as_completed
from pathlib import Path
import numpy as np
from PIL import Image, ImageFilter

BASE_DIR = Path(__file__).parent
DATA_DIR = BASE_DIR / "data"
NON_WASTE_DIR = DATA_DIR / "non_waste"
GARBAGE12_DIR = DATA_DIR / "garbage-12class"
RANDOM_SEED = 42


def save_rgb_jpeg(img: Image.Image, dest: Path, max_side: int = 384):
    dest.parent.mkdir(parents=True, exist_ok=True)
    rgb = img.convert("RGB")
    w, h = rgb.size
    if max(w, h) > max_side:
        scale = max_side / float(max(w, h))
        rgb = rgb.resize((max(32, int(w * scale)), max(32, int(h * scale))), Image.Resampling.BILINEAR)
    rgb.save(dest, format="JPEG", quality=90)


def download_url_bytes(url: str, timeout: int = 10):
    req = urllib.request.Request(url, headers={"User-Agent": "Bankami-CV-Trainer/3.0"})
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        return resp.read()


def expand_wild_garbage_dataset():
    """
    Mengunduh ratusan citra dunia nyata (dipegang tangan, di atas meja, lantai, indoor/outdoor)
    dari `khoaliamle/Garbage_Classification_YOLO` termasuk folder `glass` (gelas kaca, stoples kaca,
    pecahan kaca, botol beling bening/hijau/cokelat) agar model mampu membedakan Kaca vs Plastik PET!
    """
    print("[1/4] Mengunduh ratusan citra latar nyata per kelas (termasuk GLASS wild) dari HuggingFace...")
    splits = ["train", "val", "test"]
    quotas = {
        "glass": 380,       # Krusial: gelas kaca, stoples kaca, botol beling di latar nyata!
        "plastic": 360,     # Botol PET, kemasan plastik bening di tangan/meja
        "cardboard": 340,   # Kardus paket, karton lipat di ruangan
        "paper": 320,       # Kertas HVS, koran, buku, kertas kusut
        "metal": 340,       # Kaleng minuman, kaleng makanan di tangan/meja
        "trash": 120,
        "biological": 90,
        "battery": 70,
        "clothes": 180,     # Masuk ke non_waste (baju/kain di depan webcam)
        "shoes": 140,       # Masuk ke non_waste
    }

    tasks = []
    rng = random.Random(RANDOM_SEED)

    for cls, target_limit in quotas.items():
        cls_dir = GARBAGE12_DIR / cls
        cls_dir.mkdir(parents=True, exist_ok=True)
        existing_names = {p.name for p in cls_dir.glob("*.jpg")}
        if len(existing_names) >= target_limit:
            print(f"  -> {cls:12s}: sudah ada {len(existing_names)} berkas.")
            continue

        needed = target_limit - len(existing_names)
        candidates = []
        for sp in splits:
            api_url = f"https://huggingface.co/api/datasets/khoaliamle/Garbage_Classification_YOLO/tree/main/classify/{sp}/{cls}"
            try:
                raw = download_url_bytes(api_url, timeout=12)
                items = json.loads(raw.decode("utf-8"))
                jpgs = [it["path"] for it in items if it.get("path", "").lower().endswith(".jpg")]
                rng.shuffle(jpgs)
                for rel_path in jpgs:
                    fname = f"{sp}_{os.path.basename(rel_path)}"
                    if fname not in existing_names:
                        candidates.append((rel_path, cls_dir / fname))
                        existing_names.add(fname)
                    if len(candidates) >= needed:
                        break
            except Exception as e:
                print(f"  [WARN] Listing {sp}/{cls}: {e}")
            if len(candidates) >= needed:
                break

        for rel_path, dest in candidates:
            raw_url = f"https://huggingface.co/datasets/khoaliamle/Garbage_Classification_YOLO/resolve/main/{rel_path}"
            tasks.append((raw_url, dest))

    print(f"  -> Mengunduh paralel {len(tasks)} citra latar nyata (20 worker)...")
    downloaded = 0
    if tasks:
        with ThreadPoolExecutor(max_workers=20) as ex:
            futs = {ex.submit(download_url_bytes, url, 10): dest for url, dest in tasks}
            for fut in as_completed(futs):
                dest = futs[fut]
                try:
                    b = fut.result()
                    if b and len(b) > 600:
                        with open(dest, "wb") as f:
                            f.write(b)
                        downloaded += 1
                except Exception:
                    pass
    print(f"  -> Berhasil mengunduh {downloaded} citra latar nyata baru!")


def fetch_hf_dataset_images(repo_id: str, dest_dir: Path, prefix: str, max_items: int = 160) -> int:
    dest_dir.mkdir(parents=True, exist_ok=True)
    saved = 0
    try:
        splits_url = f"https://datasets-server.huggingface.co/splits?dataset={urllib.parse.quote(repo_id, safe='')}"
        splits_info = json.loads(download_url_bytes(splits_url, timeout=8).decode("utf-8")).get("splits", [])
        if not splits_info:
            return 0
        cfg = splits_info[0]["config"]
        sp = splits_info[0]["split"]

        url_tasks = []
        for offset in range(0, max_items, 80):
            length = min(80, max_items - offset)
            rows_url = (
                f"https://datasets-server.huggingface.co/rows?dataset={urllib.parse.quote(repo_id, safe='')}"
                f"&config={urllib.parse.quote(cfg, safe='')}&split={urllib.parse.quote(sp, safe='')}"
                f"&offset={offset}&length={length}"
            )
            payload = json.loads(download_url_bytes(rows_url, timeout=10).decode("utf-8"))
            for i, item in enumerate(payload.get("rows", [])):
                r = item.get("row", {})
                src = None
                for val in r.values():
                    if isinstance(val, dict) and isinstance(val.get("src"), str):
                        src = val["src"]
                        break
                if src:
                    dest = dest_dir / f"{prefix}_{offset + i:04d}.jpg"
                    if not dest.exists():
                        url_tasks.append((src, dest))

        if url_tasks:
            with ThreadPoolExecutor(max_workers=16) as ex:
                futs = {ex.submit(download_url_bytes, u, 8): d for u, d in url_tasks}
                for fut in as_completed(futs):
                    d = futs[fut]
                    try:
                        b = fut.result()
                        if b and len(b) > 600:
                            with open(d, "wb") as f:
                                f.write(b)
                            saved += 1
                    except Exception:
                        pass
    except Exception as e:
        print(f"  [WARN] HF dataset {repo_id} dilewati: {e}")
    return saved


def collect_human_faces_and_skin_crops(max_faces: int = 280, max_skin_crops: int = 100):
    print("[2/4] Memastikan dataset wajah manusia & close-up kulit/tangan (`non_waste`)...")
    faces_dir = NON_WASTE_DIR / "faces"
    skin_dir = NON_WASTE_DIR / "skin_closeup"
    faces_dir.mkdir(parents=True, exist_ok=True)
    skin_dir.mkdir(parents=True, exist_ok=True)

    cur = len(list(faces_dir.glob("*.jpg")))
    if cur < max_faces:
        for repo, pref, quota in [
            ("HuggingFaceM4/FairFace", "fairface", 180),
            ("nielsr/CelebA-faces", "celeba", 130),
        ]:
            cur = len(list(faces_dir.glob("*.jpg")))
            if cur >= max_faces:
                break
            fetch_hf_dataset_images(repo, faces_dir, pref, max_items=min(quota, max_faces - cur + 20))

    all_faces = list(faces_dir.glob("*.jpg"))
    saved_skin = len(list(skin_dir.glob("*.jpg")))
    for i, fp in enumerate(all_faces):
        if saved_skin >= max_skin_crops:
            break
        dest = skin_dir / f"skin_roi_{i:04d}.jpg"
        if dest.exists():
            continue
        try:
            with Image.open(fp) as im:
                rgb = im.convert("RGB")
                w, h = rgb.size
                crop_box = (int(w * 0.25), int(h * 0.25), int(w * 0.75), int(h * 0.75))
                skin_crop = rgb.crop(crop_box).resize((224, 224), Image.Resampling.BILINEAR)
                save_rgb_jpeg(skin_crop, dest)
                saved_skin += 1
        except Exception:
            continue

    print(f"  -> Total wajah: {len(all_faces)} | Close-up kulit: {len(list(skin_dir.glob('*.jpg')))}")


def collect_indoor_rooms_and_everyday_objects():
    print("[3/4] Menyiapkan citra ruangan, elektronik, perabot, & pakaian untuk `non_waste`...")
    indoor_dir = NON_WASTE_DIR / "indoor_objects"
    indoor_dir.mkdir(parents=True, exist_ok=True)

    # Salin pakaian & sepatu dari garbage-12class ke non_waste
    for neg_cls in ["clothes", "shoes"]:
        src_dir = GARBAGE12_DIR / neg_cls
        if src_dir.exists():
            for p in list(src_dir.glob("*.jpg"))[:150]:
                dest = indoor_dir / f"g12_{neg_cls}_{p.name}"
                if not dest.exists():
                    shutil.copyfile(p, dest)

    # Ambil objek sehari-hari & ruangan publik tanpa autentikasi (COCO / TinyImageNet / CIFAR / Food)
    for repo, pref, quota in [
        ("detection-datasets/coco", "coco_scene", 160),
        ("Maysee/tiny-imagenet", "tiny_obj", 140),
        ("zh-plus/tiny-imagenet", "zh_obj", 120),
    ]:
        if len(list(indoor_dir.glob("*.jpg"))) >= 520:
            break
        fetch_hf_dataset_images(repo, indoor_dir, pref, max_items=quota)

    print(f"  -> Total pakaian/ruangan/objek sehari-hari di non_waste: {len(list(indoor_dir.glob('*.jpg')))}")


def ensure_surfaces_and_textures(count: int = 120):
    surf_dir = NON_WASTE_DIR / "surfaces_walls"
    if surf_dir.exists() and len(list(surf_dir.glob("*.jpg"))) >= count:
        print(f"[4/4] Permukaan tembok & meja sudah lengkap ({len(list(surf_dir.glob('*.jpg')))} berkas).")
        return
    surf_dir.mkdir(parents=True, exist_ok=True)
    rng = np.random.default_rng(RANDOM_SEED)
    palettes = [
        (235, 235, 232), (210, 208, 200), (185, 180, 172), (145, 148, 152),
        (25, 28, 32), (48, 45, 42), (72, 68, 65),
        (195, 152, 122), (168, 120, 88), (142, 95, 62), (212, 172, 140),
        (60, 95, 145), (55, 115, 85), (135, 65, 65),
    ]
    for idx in range(count):
        base_r, base_g, base_b = palettes[idx % len(palettes)]
        h, w = 256, 256
        yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
        angle = rng.uniform(0, np.pi * 2)
        grad = (np.cos(angle) * (xx / w - 0.5) + np.sin(angle) * (yy / h - 0.5)) * rng.uniform(18, 55)
        noise = rng.normal(0, rng.uniform(3.0, 11.0), size=(h, w, 3))
        img_arr = np.zeros((h, w, 3), dtype=np.float32)
        img_arr[:, :, 0] = base_r + grad + rng.uniform(-12, 12)
        img_arr[:, :, 1] = base_g + grad + rng.uniform(-12, 12)
        img_arr[:, :, 2] = base_b + grad + rng.uniform(-12, 12)
        if idx % 3 == 1:
            freq = rng.uniform(0.06, 0.18)
            grain = np.sin(yy * freq + np.sin(xx * 0.03) * 2.5) * rng.uniform(6, 16)
            img_arr[:, :, 0] += grain
            img_arr[:, :, 1] += grain * 0.8
            img_arr[:, :, 2] += grain * 0.5
        img_arr = (img_arr + noise).clip(0, 255).astype(np.uint8)
        im = Image.fromarray(img_arr, mode="RGB")
        if idx % 4 == 0:
            im = im.filter(ImageFilter.GaussianBlur(radius=float(rng.uniform(0.6, 2.0))))
        save_rgb_jpeg(im, surf_dir / f"surface_{idx:03d}.jpg", max_side=256)


if __name__ == "__main__":
    random.seed(RANDOM_SEED)
    expand_wild_garbage_dataset()
    collect_human_faces_and_skin_crops(max_faces=280, max_skin_crops=100)
    collect_indoor_rooms_and_everyday_objects()
    ensure_surfaces_and_textures(count=120)
    total_nw = sum(1 for _ in NON_WASTE_DIR.rglob("*.jpg"))
    total_g12 = sum(1 for _ in GARBAGE12_DIR.rglob("*.jpg"))
    print(f"[SUMMARY] Wild Garbage-12: {total_g12} berkas | Total Non-Waste: {total_nw} berkas.")
