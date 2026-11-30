from pathlib import Path
from PIL import Image
import hashlib
import json
import os

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "assets-src" / "original-images"
OUTPUT = ROOT / "public" / "images"
OUTPUT.mkdir(parents=True, exist_ok=True)

CUSTOM = {
    "logo-full": {"widths": [368, 552], "quality": 90},
    "hwc-white": {"widths": [288, 512], "quality": 88},
    "holywings-white": {"widths": [66, 96], "quality": 90},
    "favicon": {"widths": [32, 180, 192], "quality": 90},
    "hero-poster": {"widths": [768, 1600], "quality": 74},
    "membership": {"widths": [768, 1280], "quality": 76},
    "josh-berlari": {"widths": [320, 671], "quality": 78},
    "spa": {"widths": [480, 1005], "quality": 75},
}

video_files = sorted((ROOT / "public" / "video").glob("hero-*.webm"))
manifest = {"images": {}, "video": f"/video/{video_files[-1].name}" if video_files else "/video/hero.webm"}

for source in sorted(SOURCE.glob("*.webp")):
    if source.stem == "hwc-blue":
        continue
    options = CUSTOM.get(source.stem, {"widths": [480, 1000], "quality": 75})
    with Image.open(source) as original:
        original = original.convert("RGBA" if "logo" in source.stem or "hwc" in source.stem or "holywings" in source.stem or "favicon" in source.stem else "RGB")
        variants = []
        for width in options["widths"]:
            if width > original.width:
                continue
            height = round(original.height * width / original.width)
            resized = original.resize((width, height), Image.Resampling.LANCZOS) if width != original.width else original.copy()
            temporary = OUTPUT / f"{source.stem}-{width}-tmp.webp"
            resized.save(temporary, "WEBP", quality=options["quality"], method=6)
            digest = hashlib.sha256(temporary.read_bytes()).hexdigest()[:8]
            destination = OUTPUT / f"{source.stem}-{width}-{digest}.webp"
            temporary.replace(destination)
            variants.append({"src": f"/images/{destination.name}", "width": width})
        if not variants:
            continue
        largest = variants[-1]
        manifest["images"][source.stem] = {
            "width": largest["width"],
            "height": round(original.height * largest["width"] / original.width),
            "fallback": largest["src"],
            "variants": variants,
        }

manifest_path = ROOT / "lib" / "media-manifest.json"
manifest_path.parent.mkdir(parents=True, exist_ok=True)
manifest_path.write_text(json.dumps(manifest, indent=2) + "\n", encoding="utf-8")
print(f"Generated {sum(len(image['variants']) for image in manifest['images'].values())} image variants")
print(f"Optimized image bytes: {sum(path.stat().st_size for path in OUTPUT.glob('*.webp'))}")
