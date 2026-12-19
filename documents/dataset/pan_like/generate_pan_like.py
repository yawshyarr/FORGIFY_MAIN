"""Generate a deterministic, synthetic PAN-like reference-comparison pilot."""
from __future__ import annotations

import json
from pathlib import Path

from PIL import Image, ImageDraw, ImageEnhance, ImageFont

ROOT = Path(__file__).parent
W, H = 1200, 760
FIELDS = {
    "name": (390, 310, 1040, 350),
    "parent_name": (390, 390, 1040, 430),
    "date_of_birth": (390, 470, 660, 510),
    "pan_number": (390, 190, 700, 235),
}


def font(size: int, bold: bool = False):
    path = "/System/Library/Fonts/Supplemental/Arial Bold.ttf" if bold else "/System/Library/Fonts/Supplemental/Arial.ttf"
    return ImageFont.truetype(path, size)


def card(seed: int, values: dict[str, str]) -> Image.Image:
    image = Image.new("RGB", (W, H), (246, 249, 252)); draw = ImageDraw.Draw(image)
    draw.rounded_rectangle((25, 25, W - 25, H - 25), 18, fill=(255, 255, 255), outline=(30, 92, 130), width=5)
    draw.rectangle((28, 28, W - 28, 135), fill=(19, 91, 132))
    draw.text((60, 48), "SYNTHETIC DOCUMENT", font=font(34, True), fill="white")
    draw.text((62, 91), "PAN-LIKE TEST CARD · NOT AN OFFICIAL IDENTITY DOCUMENT", font=font(19), fill=(210, 235, 245))
    draw.rectangle((70, 175, 300, 465), fill=(220, 232, 239), outline=(45, 105, 135), width=3)
    draw.ellipse((130, 215, 240, 325), fill=(140, 170, 185)); draw.rectangle((108, 330, 262, 440), fill=(140, 170, 185))
    labels = [("PAN", (390, 160)), ("Name", (390, 280)), ("Father's Name", (390, 360)), ("Date of Birth", (390, 440))]
    for label, pos in labels: draw.text(pos, label, font=font(22, True), fill=(28, 55, 72))
    draw.text((390, 195), values["pan_number"], font=font(34, True), fill=(15, 15, 15))
    draw.text((390, 315), values["name"], font=font(30, True), fill=(15, 15, 15))
    draw.text((390, 395), values["parent_name"], font=font(30, True), fill=(15, 15, 15))
    draw.text((390, 475), values["date_of_birth"], font=font(30, True), fill=(15, 15, 15))
    draw.rectangle((860, 165, 1080, 385), outline=(30, 92, 130), width=4)
    for y in range(180, 370, 24):
        for x in range(875, 1065, 24):
            if (x * 7 + y * 11 + seed) % 5 in (0, 1): draw.rectangle((x, y, x + 14, y + 14), fill=(10, 25, 35))
    draw.line((850, 590, 1060, 590), fill=(30, 30, 30), width=3)
    draw.text((865, 605), "synthetic signature", font=font(17), fill=(70, 70, 70))
    return image


def main() -> None:
    refs, evidence, masks, samples = ROOT / "references", ROOT / "evidence", ROOT / "masks", []
    for p in (refs, evidence, masks): p.mkdir(parents=True, exist_ok=True)
    base = {"name": "APPLICANT NAME", "parent_name": "APPLICANT FATHER", "pan_number": "ABCDE1234F", "date_of_birth": "01/06/1995"}
    for i in range(5):
        ref_name = f"PANP-{i:03d}.png"; card(i, base).save(refs / ref_name)
        cases = [("genuine", {}, "genuine"), ("brightness", {}, "genuine")]
        cases += [("name_replacement", {"name": "DIFFERENT APPLICANT"}, "manipulated"), ("pan_replacement", {"pan_number": "ZXCVB5678Q"}, "manipulated"), ("dob_replacement", {"date_of_birth": "15/08/2001"}, "manipulated"), ("parent_name_replacement", {"parent_name": "DIFFERENT GUARDIAN"}, "manipulated")]
        for manipulation, changes, status in cases:
            values = dict(base); values.update(changes); image = card(i, values)
            if manipulation == "brightness": image = ImageEnhance.Brightness(image).enhance(1.08)
            case_id = f"PANP-{i:03d}_{manipulation}"; evidence_name = case_id + ".png"; image.save(evidence / evidence_name)
            mask = Image.new("L", (W, H), 0); draw = ImageDraw.Draw(mask)
            field = next(iter(changes), None)
            if field: x0, y0, x1, y1 = FIELDS[field]; draw.rectangle((x0, y0, x1, y1), fill=255)
            mask_name = case_id + ".png"; mask.save(masks / mask_name)
            samples.append({"caseId": case_id, "referenceImage": f"references/{ref_name}", "evidenceImage": f"evidence/{evidence_name}", "documentType": "pan_like", "manipulation": manipulation, "fieldsChanged": [field] if field else [], "expectedDocumentStatus": status, "mask_path": f"masks/{mask_name}", "region": {"x": FIELDS[field][0]/W, "y": FIELDS[field][1]/H, "width": (FIELDS[field][2]-FIELDS[field][0])/W, "height": (FIELDS[field][3]-FIELDS[field][1]) / H} if field else None})
    (ROOT / "manifest.json").write_text(json.dumps({"dataset": "synthetic_pan_like_pilot", "samples": samples}, indent=2) + "\n")
    print(f"generated {len(samples)} cases")


if __name__ == "__main__": main()
