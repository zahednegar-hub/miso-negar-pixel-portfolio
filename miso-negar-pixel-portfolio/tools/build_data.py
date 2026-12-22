"""Build preview/data.js from the theme's data/*.json files.

Usage: python tools/build_data.py <theme_dir> <preview_dir>
"""
import json
import sys
from pathlib import Path

theme = Path(sys.argv[1])
preview = Path(sys.argv[2])

data = json.loads((theme / "data/base.json").read_text(encoding="utf-8"))
for name in ("projects", "photos"):
    part = json.loads((theme / f"data/{name}.json").read_text(encoding="utf-8"))
    data.update(part)

data["base"] = "../miso-negar-pixel-portfolio/"
out = preview / "data.js"
out.write_text("window.MISO_DATA = " + json.dumps(data, ensure_ascii=False) + ";\n", encoding="utf-8")
print("wrote", out, len(out.read_text(encoding="utf-8")), "chars")
