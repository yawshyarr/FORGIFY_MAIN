"""ResNet-18 forensic transfer learning model architecture."""
from __future__ import annotations

import torch
import torch.nn as nn
from torchvision import models


def create_resnet18_forensic_model(
    num_classes: int = 2,
    pretrained: bool = True,
    freeze_backbone: bool = False,
    dropout: float = 0.2,
) -> nn.Module:
    """
    Constructs a ResNet-18 transfer learning model for forensic classification.
    
    Architecture:
    - Backbone: Pretrained ResNet-18 (ImageNet weights)
    - Replaces final fc layer with [Dropout -> Linear(512, num_classes)]
    """
    if pretrained:
        weights = models.ResNet18_Weights.IMAGENET1K_V1
        model = models.resnet18(weights=weights)
    else:
        model = models.resnet18(weights=None)

    if freeze_backbone:
        for param in model.parameters():
            param.requires_grad = False

    in_features = model.fc.in_features
    if dropout > 0.0:
        model.fc = nn.Sequential(
            nn.Dropout(p=dropout),
            nn.Linear(in_features, num_classes),
        )
    else:
        model.fc = nn.Linear(in_features, num_classes)

    return model
