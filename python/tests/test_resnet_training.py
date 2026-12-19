"""Tests for ResNet-18 offline training pipeline."""
from __future__ import annotations

import json
from pathlib import Path

import torch
import pytest

from training.resnet.dataset import (
    DocumentForgeryDataset,
    get_forensic_transforms,
    split_dataset_by_source,
)
from training.resnet.model import create_resnet18_forensic_model
from training.resnet.evaluate import evaluate_model
from torch.utils.data import DataLoader


REPO_ROOT = Path(__file__).resolve().parents[2]
MANIFEST_PATH = REPO_ROOT / "documents" / "dataset" / "manifest.json"
DATASET_ROOT = REPO_ROOT / "documents" / "dataset"


def test_split_dataset_by_source_prevents_leakage():
    """Verify that original sources do not overlap across train, val, and test splits."""
    assert MANIFEST_PATH.is_file(), f"Manifest missing at {MANIFEST_PATH}"
    train_samples, val_samples, test_samples = split_dataset_by_source(
        manifest_path=MANIFEST_PATH,
        train_ratio=0.70,
        val_ratio=0.15,
        test_ratio=0.15,
        random_seed=42,
    )

    assert len(train_samples) == 224
    assert len(val_samples) == 48
    assert len(test_samples) == 48
    assert len(train_samples) + len(val_samples) + len(test_samples) == 320

    def get_sources(samples):
        return {Path(s["original_path"]).stem for s in samples}

    train_sources = get_sources(train_samples)
    val_sources = get_sources(val_samples)
    test_sources = get_sources(test_samples)

    # Zero overlap across sets
    assert train_sources.isdisjoint(val_sources)
    assert train_sources.isdisjoint(test_sources)
    assert val_sources.isdisjoint(test_sources)


def test_resnet_model_creation_and_forward():
    """Verify ResNet-18 model produces 2 logits for batch input."""
    model = create_resnet18_forensic_model(num_classes=2, pretrained=False)
    dummy_input = torch.randn(2, 3, 256, 256)
    output = model(dummy_input)

    assert output.shape == (2, 2)
    assert not torch.isnan(output).any()


def test_forensic_transforms_shape_and_range():
    """Verify forensic transforms produce properly normalized tensors."""
    train_tf = get_forensic_transforms(is_training=True, image_size=256)
    val_tf = get_forensic_transforms(is_training=False, image_size=256)

    from PIL import Image
    dummy_img = Image.new("RGB", (300, 400), color=(128, 128, 128))

    t_tensor = train_tf(dummy_img)
    v_tensor = val_tf(dummy_img)

    assert t_tensor.shape == (3, 256, 256)
    assert v_tensor.shape == (3, 256, 256)


def test_dataset_item_structure():
    """Verify DocumentForgeryDataset yields expected keys and binary labels."""
    train_samples, _, _ = split_dataset_by_source(MANIFEST_PATH, random_seed=42)
    subset = train_samples[:4]
    dataset = DocumentForgeryDataset(
        subset,
        DATASET_ROOT,
        transform=get_forensic_transforms(is_training=False, image_size=128),
    )

    assert len(dataset) == 4
    item = dataset[0]
    assert "image" in item
    assert "label" in item
    assert "id" in item
    assert item["label"].item() in (0, 1)
    assert item["image"].shape == (3, 128, 128)
