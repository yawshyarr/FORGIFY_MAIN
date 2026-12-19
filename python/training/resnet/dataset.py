"""ResNet-18 forensic forgery classification dataset interface."""
from __future__ import annotations

import json
from pathlib import Path
from typing import Any, Callable

import numpy as np
import torch
from PIL import Image
from torch.utils.data import Dataset
import torchvision.transforms.v2 as transforms_v2
import torchvision.transforms as transforms


class DocumentForgeryDataset(Dataset):
    """
    PyTorch dataset for forensic document forgery detection.
    Maps samples to:
      image: Tensor [3, H, W]
      label: int (0 = genuine, 1 = manipulated)
    """

    def __init__(
        self,
        samples: list[dict[str, Any]],
        dataset_root: Path | str,
        transform: Callable | None = None,
    ) -> None:
        self.samples = samples
        self.dataset_root = Path(dataset_root)
        self.transform = transform

    def __len__(self) -> int:
        return len(self.samples)

    def __getitem__(self, idx: int) -> dict[str, Any]:
        item = self.samples[idx]
        is_forged = 1 if item.get("manipulation", "none") != "none" else 0
        rel_path = item.get("forged_path") if is_forged else item.get("original_path")
        if not rel_path:
            raise ValueError(f"Sample {item.get('id')} has no valid image path")

        img_path = self.dataset_root / rel_path
        if not img_path.is_file():
            raise FileNotFoundError(f"Image not found at {img_path}")

        image = Image.open(img_path).convert("RGB")

        if self.transform is not None:
            image_tensor = self.transform(image)
        else:
            image_tensor = transforms.ToTensor()(image)

        return {
            "image": image_tensor,
            "label": torch.tensor(is_forged, dtype=torch.long),
            "id": item.get("id", ""),
            "doc_type": item.get("doc_type", ""),
            "manipulation": item.get("manipulation", "none"),
        }


def get_forensic_transforms(
    is_training: bool = True,
    image_size: int = 256,
) -> transforms.Compose:
    """
    Conservative augmentations tailored for forensic image analysis.
    
    FORENSIC RATIONALE:
    - We AVOID heavy blur, aggressive lossy re-compression, extreme scaling/rotation
      that would eradicate subtle resampling, copy-move boundaries, or edge splicing cues.
    - We USE subtle horizontal flips (only where permissible or modest), mild random crops,
      and small brightness/contrast variations that reflect natural scanner/camera differences.
    """
    imagenet_mean = [0.485, 0.456, 0.406]
    imagenet_std = [0.229, 0.224, 0.225]

    if is_training:
        return transforms.Compose([
            transforms.Resize((image_size, image_size)),
            transforms.RandomHorizontalFlip(p=0.5),
            transforms.ColorJitter(brightness=0.1, contrast=0.1),
            transforms.ToTensor(),
            transforms.Normalize(mean=imagenet_mean, std=imagenet_std),
        ])
    else:
        return transforms.Compose([
            transforms.Resize((image_size, image_size)),
            transforms.ToTensor(),
            transforms.Normalize(mean=imagenet_mean, std=imagenet_std),
        ])


def split_dataset_by_source(
    manifest_path: Path | str,
    train_ratio: float = 0.70,
    val_ratio: float = 0.15,
    test_ratio: float = 0.15,
    random_seed: int = 42,
) -> tuple[list[dict[str, Any]], list[dict[str, Any]], list[dict[str, Any]]]:
    """
    Splits samples strictly by original source document to prevent data leakage.
    All manipulations derived from the same source document stay in the same split.
    """
    manifest_path = Path(manifest_path)
    data = json.loads(manifest_path.read_text())
    samples = data.get("samples", [])

    # Group samples by (doc_type, source_id)
    # E.g. original/certificate/CERTIFICATE-000.png -> source_id 'CERTIFICATE-000'
    source_groups: dict[str, list[dict[str, Any]]] = {}
    for sample in samples:
        orig = Path(sample["original_path"]).stem
        group_key = f"{sample['doc_type']}:{orig}"
        source_groups.setdefault(group_key, []).append(sample)

    unique_keys = sorted(source_groups.keys())
    rng = np.random.RandomState(random_seed)
    rng.shuffle(unique_keys)

    n_total = len(unique_keys)
    n_train = int(round(n_total * train_ratio))
    n_val = int(round(n_total * val_ratio))

    train_keys = set(unique_keys[:n_train])
    val_keys = set(unique_keys[n_train : n_train + n_val])
    test_keys = set(unique_keys[n_train + n_val :])

    train_samples = [s for k in train_keys for s in source_groups[k]]
    val_samples = [s for k in val_keys for s in source_groups[k]]
    test_samples = [s for k in test_keys for s in source_groups[k]]

    return train_samples, val_samples, test_samples
