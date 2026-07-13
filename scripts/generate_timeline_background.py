from pathlib import Path
import math
import random

from PIL import Image, ImageDraw, ImageFilter


ROOT = Path(__file__).resolve().parents[1]
ASSETS = ROOT / "src" / "assets"
OUT = ASSETS / "timeline-background.png"

W, H = 450, 650
S = 3
random.seed(42)


def sc(v):
    return int(round(v * S))


def rgba(hex_color, alpha=255):
    hex_color = hex_color.lstrip("#")
    return tuple(int(hex_color[i : i + 2], 16) for i in (0, 2, 4)) + (alpha,)


canvas = Image.new("RGBA", (W * S, H * S), rgba("#fffef4"))
draw = ImageDraw.Draw(canvas)

# Soft paper grain.
grain = Image.new("L", canvas.size, 0)
gp = grain.load()
for y in range(canvas.size[1]):
    for x in range(canvas.size[0]):
        gp[x, y] = random.randint(0, 24)
canvas.alpha_composite(Image.merge("RGBA", [grain, grain, grain, Image.eval(grain, lambda p: p // 4)]))

# Watercolor-like vertical stripes.
stripe_layer = Image.new("RGBA", canvas.size, (0, 0, 0, 0))
sd = ImageDraw.Draw(stripe_layer)
for x in range(-8, W + 24, 23):
    base = sc(x + random.uniform(-2, 2))
    width = sc(random.uniform(4.2, 7.5))
    points = []
    for y in range(-20, H + 28, 18):
        wobble = math.sin(y * 0.035 + x) * 2.4 + random.uniform(-1.8, 1.8)
        points.append((base + sc(wobble), sc(y)))
    for offset, alpha in [(0, 145), (sc(1.6), 64), (sc(-1.4), 52)]:
        shifted = [(px + offset, py) for px, py in points]
        sd.line(shifted, fill=rgba("#28609f", alpha), width=width, joint="curve")
stripe_layer = stripe_layer.filter(ImageFilter.GaussianBlur(sc(0.25)))
canvas.alpha_composite(stripe_layer)

# Central hand-drawn panel.
panel = [sc(80), sc(120), sc(370), sc(535)]
panel_layer = Image.new("RGBA", canvas.size, (0, 0, 0, 0))
pd = ImageDraw.Draw(panel_layer)
for grow, color, width in [
    (0, "#fffef4", 0),
    (-2, "#ffe122", 6),
    (8, "#28609f", 3),
    (15, "#28609f", 1),
]:
    box = [panel[0] - sc(grow), panel[1] - sc(grow), panel[2] + sc(grow), panel[3] + sc(grow)]
    if width == 0:
        pd.rounded_rectangle(box, radius=sc(34), fill=rgba(color, 244))
    else:
        jitter = random.uniform(-1.5, 1.5)
        box = [box[0] + sc(jitter), box[1], box[2] - sc(jitter), box[3]]
        pd.rounded_rectangle(box, radius=sc(34), outline=rgba(color, 225), width=sc(width))
canvas.alpha_composite(panel_layer.filter(ImageFilter.GaussianBlur(sc(0.12))))

# Garland inside the panel.
gd = ImageDraw.Draw(canvas)
arc = [sc(166), sc(150), sc(284), sc(190)]
gd.arc(arc, start=200, end=340, fill=rgba("#28609f", 230), width=sc(2))
for i, x in enumerate([184, 204, 224, 244, 264]):
    y = 166 + abs(i - 2) * 1.6
    tri = [(sc(x), sc(y + 16)), (sc(x - 6), sc(y + 3)), (sc(x + 6), sc(y + 3))]
    gd.polygon(tri, fill=rgba("#ffe122", 235), outline=rgba("#28609f", 230))


def paste_asset(name, width, xy, rotation=0):
    img = Image.open(ASSETS / name).convert("RGBA")
    ratio = width / img.width
    resized = img.resize((sc(width), int(img.height * ratio * S)), Image.LANCZOS)
    if rotation:
        resized = resized.rotate(rotation, expand=True, resample=Image.BICUBIC)
    canvas.alpha_composite(resized, (sc(xy[0]), sc(xy[1])))


paste_asset("place-lemon.png", 124, (18, 430), rotation=-9)
paste_asset("finally-lemon-wedge.png", 82, (344, 124), rotation=13)
paste_asset("dessert-glass-left.png", 58, (197, 510), rotation=0)

canvas = canvas.resize((W, H), Image.LANCZOS)
canvas.save(OUT)
print(OUT)
