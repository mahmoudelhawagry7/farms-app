"""Build docs/og.png (1200x630 social preview) from three screen captures."""
from PIL import Image, ImageDraw, ImageFont
import os

W, H = 1200, 630
BG = (246, 248, 244)
INK = (19, 78, 45)
SUB = (90, 104, 96)
shots = [
    "docs/screenshots/01-dashboard.png",
    "docs/screenshots/07-sales.png",
    "docs/screenshots/11-sensors.png",
]

canvas = Image.new("RGB", (W, H), BG)
d = ImageDraw.Draw(canvas)

def font(size, bold=True):
    path = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if bold else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
    return ImageFont.truetype(path, size)

d.text((60, 44), "Farms", font=font(60), fill=INK)
d.text((60, 122), "Poultry farm management app", font=font(32, False), fill=SUB)
d.text((60, 168), "React Native / Expo / TypeScript", font=font(26, False), fill=SUB)

card_h = 350
gap = 24
scaled = []
for p in shots:
    im = Image.open(p).convert("RGB")
    w = int(im.width * card_h / im.height)
    scaled.append(im.resize((w, card_h), Image.LANCZOS))

total = sum(im.width for im in scaled) + gap * (len(scaled) - 1)
x = (W - total) // 2
y = H - card_h - 34
for im in scaled:
    mask = Image.new("L", im.size, 0)
    ImageDraw.Draw(mask).rounded_rectangle([0, 0, im.width - 1, im.height - 1], radius=22, fill=255)
    canvas.paste(im, (x, y), mask)
    d.rounded_rectangle([x, y, x + im.width - 1, y + card_h - 1], radius=22, outline=(226, 233, 226), width=2)
    x += im.width + gap

os.makedirs("docs", exist_ok=True)
canvas.save("docs/og.png", optimize=True)
print("wrote docs/og.png", canvas.size)
