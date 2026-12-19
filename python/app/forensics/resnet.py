"""
Forgify · ResNet-18 Deep-Learning Forensic Detector Layer
=========================================================
Runs a pretrained/fine-tuned ResNet-18 transfer-learning classifier for
visual document manipulation detection.

Operates as an additional ML evidence source:
- Category: intelligence
- Family in fusion: pixel/residual
- Score: calibrated experimental score in [0.0, 0.50]
- Never crashes the worker if torch or checkpoint is missing; returns status='skipped'
"""

from __future__ import annotations

import logging
import time
from pathlib import Path
from typing import Any

import numpy as np
from PIL import Image

from .modules import Module, finding

logger = logging.getLogger("resnet_detector")

# Optional PyTorch / TorchVision dependencies
try:
    import torch
    import torch.nn as nn
    from torchvision import models, transforms
except Exception:  # pragma: no cover
    torch = None
    nn = None
    models = None
    transforms = None

MODEL_DIR = Path(__file__).resolve().parent / "models"
RESNET_MODEL_PATH = MODEL_DIR / "resnet18_forensic.pt"

# Domains explicitly validated for ML classifier inference in Forgify
RESNET_VALIDATED_DOMAINS = frozenset({"invoice", "marksheet"})


def _build_architecture() -> Any | None:
    if torch is None or models is None or nn is None:
        return None
    try:
        model = models.resnet18(weights=None)
        in_features = model.fc.in_features
        model.fc = nn.Sequential(
            nn.Dropout(p=0.2),
            nn.Linear(in_features, 2),
        )
        model.eval()
        return model
    except Exception as exc:  # pragma: no cover
        logger.warning(f"Could not build ResNet-18 architecture: {exc}")
        return None


def _load_resnet_weights(path: Path) -> tuple[Any | None, str | None]:
    if torch is None:
        return None, "PyTorch is unavailable; ResNet inference cannot run."
    if not path.is_file():
        return None, f"ResNet checkpoint missing: {path.name}"
    try:
        model = _build_architecture()
        if model is None:
            return None, "Failed to instantiate ResNet-18 architecture."
        state_dict = torch.load(path, map_location="cpu")
        model.load_state_dict(state_dict)
        model.eval()
        return model, None
    except Exception as exc:  # pragma: no cover
        return None, f"Failed to load ResNet checkpoint {path.name}: {exc}"


RESNET_MODEL, RESNET_MODEL_ERROR = _load_resnet_weights(RESNET_MODEL_PATH)


class ResNetForgeryModule(Module):
    """Deep-learning forensic detector backed by ResNet-18."""

    def __init__(self, checkpoint_path: Path | None = None) -> None:
        super().__init__(
            id="resnet-detector",
            name="ResNet Deep-Learning Detector",
            category="intelligence",
            weight=0.04,
            runtime="PyTorch ResNet-18 (ImageNet transfer-learned)",
            techniques=[
                "Deep residual feature representation",
                "Two-class transfer learning (genuine / manipulated)",
                "Document-domain guarded inference",
            ],
        )
        if checkpoint_path is not None and torch is not None:
            self.model, self.load_error = _load_resnet_weights(checkpoint_path)
        else:
            self.model = RESNET_MODEL
            self.load_error = RESNET_MODEL_ERROR

        if transforms is not None:
            self.transform = transforms.Compose([
                transforms.Resize((256, 256)),
                transforms.ToTensor(),
                transforms.Normalize(
                    mean=[0.485, 0.456, 0.406],
                    std=[0.229, 0.224, 0.225],
                ),
            ])
        else:
            self.transform = None

    def run(self, context: dict) -> dict:
        started = time.time()
        domain = context.get("documentDomain", "unknown")

        # 1. Domain safety guard: preserve domain behavior
        if domain not in RESNET_VALIDATED_DOMAINS:
            return self.result(
                0.0,
                [],
                [],
                started,
                f"ResNet detector OUT_OF_DOMAIN for '{domain}'; quarantined from primary risk.",
                [
                    {"label": "Domain", "value": domain},
                    {"label": "Model status", "value": "OUT_OF_DOMAIN / SKIPPED"},
                    {"label": "Probability meaning", "value": "not applicable"},
                ],
                confidence=0.0,
                status="skipped",
            )

        # 2. Dependency / Model checkpoint availability check
        if self.model is None:
            return self.result(
                0.0,
                [],
                [],
                started,
                f"ResNet detection skipped: {self.load_error or 'Model unavailable.'}",
                [],
                confidence=0.0,
                status="skipped",
            )

        # 3. Image validation and preprocessing
        image = context.get("image")
        if image is None or not isinstance(image, np.ndarray) or image.size == 0 or min(image.shape[:2]) < 16:
            return self.result(
                0.0,
                [],
                [],
                started,
                "ResNet detection skipped: no valid image array decoded.",
                [],
                confidence=0.0,
                status="skipped",
            )

        try:
            # OpenCV BGR -> RGB PIL
            if image.ndim == 2:
                pil_img = Image.fromarray(image).convert("RGB")
            else:
                pil_img = Image.fromarray(image[..., ::-1])

            tensor = self.transform(pil_img).unsqueeze(0)  # [1, 3, 256, 256]

            with torch.no_grad():
                logits = self.model(tensor)
                probs = torch.softmax(logits, dim=1)[0]
                manipulated_prob = float(probs[1].item())
                genuine_prob = float(probs[0].item())
        except Exception as exc:
            return self.result(
                0.0,
                [],
                [],
                started,
                f"ResNet inference failed: {exc}",
                [],
                confidence=0.0,
                status="skipped",
            )

        predicted_label = "MANIPULATED" if manipulated_prob >= 0.5 else "GENUINE"
        confidence = manipulated_prob if predicted_label == "MANIPULATED" else genuine_prob

        # Calibrated experimental score in [0.0, 0.50] matching MLClassifierModule
        calibrated_score = float(np.clip(manipulated_prob * 0.50, 0.0, 0.50))
        calibrated_conf = round(float(np.clip(confidence, 0.0, 0.90)), 3)

        findings = []
        if manipulated_prob >= 0.50:
            findings.append(
                finding(
                    self.id,
                    "RESNET-TAMPER",
                    "Deep-learning ResNet detects tampering cues",
                    "medium",
                    round(calibrated_conf, 3),
                    f"ResNet-18 visual feature representation classifies exhibit as MANIPULATED with {manipulated_prob:.1%} probability.",
                    evidence=[
                        {"label": "Model", "value": "ResNet-18 Transfer Learning"},
                        {"label": "Manipulated probability", "value": f"{manipulated_prob:.3f}"},
                        {"label": "Confidence", "value": f"{calibrated_conf:.3f}"},
                    ],
                    recommendation="Corroborate with reference field comparison, OCR mismatch, or physical inspection.",
                )
            )

        metrics = [
            {"label": "ResNet prediction", "value": predicted_label},
            {"label": "Manipulated probability", "value": f"{manipulated_prob:.3f}"},
            {"label": "Genuine probability", "value": f"{genuine_prob:.3f}"},
            {"label": "Calibrated score", "value": f"{calibrated_score:.3f}"},
            {"label": "Confidence", "value": f"{calibrated_conf:.3f}"},
        ]

        result = self.result(
            calibrated_score,
            findings,
            [],
            started,
            f"ResNet-18 predicts {predicted_label} ({manipulated_prob:.1%} manipulated probability).",
            metrics,
            confidence=calibrated_conf,
        )
        result["resnetClassification"] = {
            "label": predicted_label,
            "manipulatedProbability": round(manipulated_prob, 4),
            "genuineProbability": round(genuine_prob, 4),
            "confidence": calibrated_conf,
            "detector": "resnet18-transfer-learning",
            "family": "pixel/residual",
            "calibrationStatus": "experimental-calibrated",
        }
        return result
