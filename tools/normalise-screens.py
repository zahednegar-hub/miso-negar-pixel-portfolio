from pathlib import Path
from PIL import Image

SRC = Path(r"D:/فری باف/reports/screens")
OUT = SRC / "final"
OUT.mkdir(exist_ok=True)

DESKTOP = [
    ("home-1440.png", "home-1440.png"),
    ("preview-1440b.png", "preview-1440.png"),
    ("works-1440b.png", "works-1440.png"),
    ("project-1440b.png", "project-1440.png"),
    ("info-1440.png", "info-1440.png"),
    ("contact-1440.png", "contact-1440.png"),
    ("book-1440.png", "book-1440.png"),
    ("admin-1440.png", "admin-1440.png"),
]
MOBILE = [("home-390b.png", "home-390.png")]

SCALE = 1.25

for src, dst in DESKTOP:
    im = Image.open(SRC / src).convert("RGB")
    if im.size != (1440, 900):
        im = im.resize((1440, 900), Image.LANCZOS)
    im.save(OUT / dst, "PNG", optimize=True)
    print("desktop", dst, Image.open(OUT / dst).size)

for src, dst in MOBILE:
    im = Image.open(SRC / src).convert("RGB")
    box = (0, 0, int(round(390 * SCALE)), int(round(844 * SCALE)))
    im = im.crop(box).resize((390, 844), Image.LANCZOS)
    im.save(OUT / dst, "PNG", optimize=True)
    print("mobile", dst, Image.open(OUT / dst).size)
