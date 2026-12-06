#!/usr/bin/env python3
"""Recorta sprites derivados usando assets/sprites/sprite-config.json."""

import json
from pathlib import Path

from PIL import Image


root = Path(__file__).resolve().parents[1]
config_path = root / "assets" / "sprites" / "sprite-config.json"
config = json.loads(config_path.read_text(encoding="utf-8"))
source = Image.open((config_path.parent / config["source"]).resolve())
output = config_path.parent / "frames"
output.mkdir(parents=True, exist_ok=True)

for character in ("human", "dog"):
    for pose, rectangle in config[character].items():
        frames = rectangle if isinstance(rectangle[0], list) else [rectangle]
        for index, (x, y, width, height) in enumerate(frames):
            suffix = f"-{index + 1}" if len(frames) > 1 else ""
            filename = f"{character}-{pose}{suffix}.png"
            source.crop((x, y, x + width, y + height)).save(output / filename, optimize=True)

print(f"Sprites actualizados en {output}")
