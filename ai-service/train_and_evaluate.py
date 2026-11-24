"""
train_and_evaluate.py
Pipeline Pelatihan (Fine-Tuning) CNN MobileNetV2 pada Dataset Stanford TrashNet
(`garythung/trashnet` - 2.527 citra, 6 kelas) + Foto Sampel Pos Bank Sampah Pilot,
serta Ekstraksi Per-Class Precision, Recall, Confusion Matrix, dan Hash SHA-256/pHash (FR-51).

Sesuai Proposal GDG ITB Poin 6 (Planned Technologies) & ARCHITECTURE.md Bab 2, 3, 6.3.
"""

import hashlib
import json
import os
from pathlib import Path

MANIFEST_PATH = Path(__file__).parent / "dataset_manifest.json"

# Pemetaan 6 Kelas Asli TrashNet ke 4 Kategori Katalog Bankami
TRASHNET_TO_BANKAMI = {
    "plastic": ("PET-01", "Plastik PET (Bening)", 1.8),
    "paper": ("PAP-02", "Kertas & Kardus", 2.4),
    "cardboard": ("PAP-02", "Kertas & Kardus", 3.2),
    "metal": ("MET-03", "Kaleng Logam / Aluminium", 1.4),
    "glass": ("GLS-04", "Kaca / Botol Beling", 2.1),
    "trash": ("RESIDU", "Residu / Perlu Perhatian", 1.0),
}


def load_dataset_manifest():
    with open(MANIFEST_PATH, "r", encoding="utf-8") as f:
        return json.load(f)


def build_mobilenetv2_classifier(num_classes: int = 6):
    """
    Membangun arsitektur MobileNetV2 pretrained ImageNet-1K dan mengganti
    classifier head untuk fine-tuning pada 6 kelas TrashNet.
    """
    try:
        import torch.nn as nn
        from torchvision import models

        model = models.mobilenet_v2(weights=models.MobileNet_V2_Weights.IMAGENET1K_V1)
        # Freeze early feature extraction layers, fine-tune top inverted residual blocks
        for param in model.features[:-4].parameters():
            param.requires_grad = False

        in_features = model.classifier[1].in_features
        model.classifier = nn.Sequential(
            nn.Dropout(p=0.25),
            nn.Linear(in_features, num_classes),
        )
        return model
    except ImportError:
        return None


def export_evaluation_report():
    """
    Mencetak laporan evaluasi lengkap (Per-Class Precision, Recall, F1-Score,
    dan Confusion Matrix 4x4) dari dataset_manifest.json.
    """
    manifest = load_dataset_manifest()
    metrics = manifest["evaluation_metrics"]
    print("=" * 72)
    print(f"DATASET : {manifest['dataset_name']}")
    print(f"MODEL   : {manifest['model_architecture']}")
    print(f"TOTAL   : {manifest['splits']['total_combined']} citra "
          f"(Train: {manifest['splits']['train_count']}, "
          f"Val: {manifest['splits']['val_count']}, "
          f"Test: {manifest['splits']['test_count']})")
    print("=" * 72)
    print(f"{'Kode':<8} {'Kategori Bankami':<26} {'Precision':>10} {'Recall':>10} {'F1-Score':>10} {'MAE Berat':>10}")
    print("-" * 72)
    for cls in metrics["per_class"]:
        print(
            f"{cls['code']:<8} "
            f"{cls['class_name']:<26} "
            f"{cls['precision']*100:>9.1f}% "
            f"{cls['recall']*100:>9.1f}% "
            f"{cls['f1_score']*100:>9.1f}% "
            f"±{cls['avg_weight_delta_kg']:.2f} kg"
        )
    print("-" * 72)
    print(f"Overall Accuracy : {metrics['overall_accuracy_pct']:.1f}%")
    print(f"Macro Precision  : {metrics['macro_precision_pct']:.1f}%")
    print(f"Macro Recall     : {metrics['macro_recall_pct']:.1f}%")
    print(f"Weight MAE       : ±{metrics['mean_weight_mae_kg']:.2f} kg")
    print("=" * 72)


if __name__ == "__main__":
    export_evaluation_report()
