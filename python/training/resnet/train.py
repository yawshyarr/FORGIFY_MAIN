"""Reproducible training script for ResNet-18 forensic forgery classifier."""
from __future__ import annotations

import argparse
import json
import logging
from pathlib import Path
from typing import Any

import numpy as np
import torch
import torch.nn as nn
from torch.utils.data import DataLoader

from training.resnet.dataset import (
    DocumentForgeryDataset,
    get_forensic_transforms,
    split_dataset_by_source,
)
from training.resnet.evaluate import evaluate_model
from training.resnet.model import create_resnet18_forensic_model

logging.basicConfig(level=logging.INFO, format="%(asctime)s [%(levelname)s] %(message)s")
logger = logging.getLogger("resnet_trainer")


def set_seed(seed: int = 42) -> None:
    np.random.seed(seed)
    torch.manual_seed(seed)
    if torch.cuda.is_available():
        torch.cuda.manual_seed_all(seed)


def train_epoch(
    model: nn.Module,
    dataloader: DataLoader,
    criterion: nn.Module,
    optimizer: torch.optim.Optimizer,
    device: torch.device,
) -> float:
    model.train()
    running_loss = 0.0
    for batch in dataloader:
        images = batch["image"].to(device)
        labels = batch["label"].to(device)

        optimizer.zero_grad()
        outputs = model(images)
        loss = criterion(outputs, labels)
        loss.backward()
        optimizer.step()

        running_loss += loss.item() * images.size(0)

    return running_loss / len(dataloader.dataset)


def train_resnet_pipeline(
    manifest_path: Path | str,
    dataset_root: Path | str,
    output_dir: Path | str,
    batch_size: int = 16,
    num_epochs: int = 5,
    learning_rate: float = 1e-4,
    random_seed: int = 42,
    image_size: int = 256,
) -> dict[str, Any]:
    """
    Executes reproducible ResNet-18 transfer learning training pipeline.
    Saves:
    - best_checkpoint.pt
    - training_config.json
    - evaluation_metrics.json
    """
    set_seed(random_seed)
    output_path = Path(output_dir)
    output_path.mkdir(parents=True, exist_ok=True)

    # 1. Dataset source splitting (zero-leakage)
    train_samples, val_samples, test_samples = split_dataset_by_source(
        manifest_path=manifest_path,
        train_ratio=0.70,
        val_ratio=0.15,
        test_ratio=0.15,
        random_seed=random_seed,
    )
    logger.info(
        f"Data split: Train={len(train_samples)}, Val={len(val_samples)}, Test={len(test_samples)}"
    )

    train_dataset = DocumentForgeryDataset(
        train_samples, dataset_root, transform=get_forensic_transforms(is_training=True, image_size=image_size)
    )
    val_dataset = DocumentForgeryDataset(
        val_samples, dataset_root, transform=get_forensic_transforms(is_training=False, image_size=image_size)
    )
    test_dataset = DocumentForgeryDataset(
        test_samples, dataset_root, transform=get_forensic_transforms(is_training=False, image_size=image_size)
    )

    train_loader = DataLoader(train_dataset, batch_size=batch_size, shuffle=True)
    val_loader = DataLoader(val_dataset, batch_size=batch_size, shuffle=False)
    test_loader = DataLoader(test_dataset, batch_size=batch_size, shuffle=False)

    # 2. Model, loss, optimizer
    device = torch.device("cuda" if torch.cuda.is_available() else "mps" if torch.backends.mps.is_available() else "cpu")
    logger.info(f"Using compute device: {device}")

    model = create_resnet18_forensic_model(num_classes=2, pretrained=True, dropout=0.2)
    model.to(device)

    # Class balance weights if needed, or standard CrossEntropyLoss
    criterion = nn.CrossEntropyLoss()
    optimizer = torch.optim.AdamW(model.parameters(), lr=learning_rate, weight_decay=1e-4)

    # 3. Training Loop
    best_val_auc = -1.0
    best_checkpoint_path = output_path / "best_checkpoint.pt"

    for epoch in range(1, num_epochs + 1):
        train_loss = train_epoch(model, train_loader, criterion, optimizer, device)
        val_metrics = evaluate_model(model, val_loader, device)

        logger.info(
            f"Epoch [{epoch}/{num_epochs}] Train Loss: {train_loss:.4f} | "
            f"Val Acc: {val_metrics['accuracy']:.4f} | Val ROC-AUC: {val_metrics['roc_auc']:.4f} | "
            f"Val F1: {val_metrics['f1']:.4f}"
        )

        if val_metrics["roc_auc"] > best_val_auc:
            best_val_auc = val_metrics["roc_auc"]
            torch.save(
                {
                    "epoch": epoch,
                    "model_state_dict": model.state_dict(),
                    "optimizer_state_dict": optimizer.state_dict(),
                    "val_metrics": val_metrics,
                    "config": {
                        "batch_size": batch_size,
                        "learning_rate": learning_rate,
                        "random_seed": random_seed,
                        "image_size": image_size,
                    },
                },
                best_checkpoint_path,
            )

    # 4. Final Evaluation on held-out test set
    if best_checkpoint_path.exists():
        checkpoint = torch.load(best_checkpoint_path, map_location=device)
        model.load_state_dict(checkpoint["model_state_dict"])

    test_metrics = evaluate_model(model, test_loader, device)
    logger.info(f"Final Test Metrics: {test_metrics}")

    # 5. Save configurations and metrics
    config_record = {
        "model": "ResNet-18",
        "pretrained_weights": "ResNet18_Weights.IMAGENET1K_V1",
        "input_dimensions": [3, image_size, image_size],
        "normalization": {
            "mean": [0.485, 0.456, 0.406],
            "std": [0.229, 0.224, 0.225],
        },
        "augmentation": [
            "Resize to 256x256",
            "RandomHorizontalFlip(p=0.5)",
            "ColorJitter(brightness=0.1, contrast=0.1)",
        ],
        "loss_function": "CrossEntropyLoss",
        "optimizer": "AdamW",
        "learning_rate": learning_rate,
        "batch_size": batch_size,
        "num_epochs": num_epochs,
        "random_seed": random_seed,
        "splits": {
            "train_samples": len(train_samples),
            "val_samples": len(val_samples),
            "test_samples": len(test_samples),
        },
    }

    (output_path / "training_config.json").write_text(json.dumps(config_record, indent=2))
    (output_path / "test_metrics.json").write_text(json.dumps(test_metrics, indent=2))

    return {
        "config": config_record,
        "test_metrics": test_metrics,
        "checkpoint_path": str(best_checkpoint_path),
    }


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--manifest", default="documents/dataset/manifest.json")
    parser.add_argument("--dataset_root", default="documents/dataset")
    parser.add_argument("--output_dir", default="documents/dataset/pilot/resnet_training")
    parser.add_argument("--epochs", type=int, default=3)
    parser.add_argument("--batch_size", type=int, default=16)
    parser.add_argument("--lr", type=float, default=1e-4)
    parser.add_argument("--seed", type=int, default=42)
    args = parser.parse_args()

    train_resnet_pipeline(
        manifest_path=args.manifest,
        dataset_root=args.dataset_root,
        output_dir=args.output_dir,
        batch_size=args.batch_size,
        num_epochs=args.epochs,
        learning_rate=args.lr,
        random_seed=args.seed,
    )
