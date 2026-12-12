#!/usr/bin/env python3
"""Regenerates public/og-image.png, the social share card.

One-off tooling, not part of the site build. Run it from the repo root, after
`npm install` (it reads the site's own fonts from node_modules/@fontsource),
only when the wording or branding on the card changes:

    python3 -m pip install Pillow
    python3 scripts/og-image.py

Replace public/og-image.png with a properly designed asset any time — nothing
else needs to change, the layout references it by path.
"""
from PIL import Image, ImageDraw, ImageFont

W, H, S = 1200, 630, 2           # final size, and supersampling factor
PAD = 80

# Tokens from src/styles/global.css
INK    = "#16181B"
PAPER  = "#F3F1EC"
STEEL  = "#8A939C"
SAFETY = "#F47B20"
GRID   = (138, 147, 156, 18)  # 7%


def display(px):
    """Archivo, heavy and semi-expanded, as the site's headings (weight 800, width 112)."""
    f = ImageFont.truetype("node_modules/@fontsource-variable/archivo/files/archivo-latin-standard-normal.woff2", px * S)
    f.set_variation_by_axes([800, 112])
    return f


mono = lambda px: ImageFont.truetype("node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-500-normal.woff", px * S)

img = Image.new("RGB", (W * S, H * S), INK)
d = ImageDraw.Draw(img, "RGBA")

# Drafting grid, as on the site's heroes: one faint 32px grid.
for x in range(0, W * S, 32 * S):
    d.line([(x, 0), (x, H * S)], fill=GRID, width=S)
for y in range(0, H * S, 32 * S):
    d.line([(0, y), (W * S, y)], fill=GRID, width=S)


def tracked(xy, text, font, fill, em=0.0):
    """Draws text with letter-spacing, which PIL has no native support for."""
    x, y = xy
    extra = em * font.size
    for ch in text:
        d.text((x, y), ch, font=font, fill=fill)
        x += d.textlength(ch, font=font) + extra
    return x


def diamond(cx, cy, r, fill):
    d.polygon([(cx, cy - r), (cx + r, cy), (cx, cy + r), (cx - r, cy)], fill=fill)


# --- Logo lockup -----------------------------------------------------------
diamond(PAD * S + 8 * S, 86 * S, 8 * S, SAFETY)
x = tracked((PAD * S + 26 * S, 70 * S), "FRONTIER", display(30), PAPER, 0.02)
tracked((x + 8 * S, 70 * S), "MFG", display(30), SAFETY, 0.02)

# --- Label and headline --------------------------------------------------
tracked((PAD * S, 168 * S), "MACHINE DESIGN · FIXTURES · PNEUMATICS · AUTOMATION", mono(16), SAFETY, 0.12)
headline = ["Machines, fixtures", "and fixes for BC", "manufacturers."]
size = 92
while max(d.textlength(l, font=display(size)) for l in headline) > (W - 2 * PAD) * S:
    size -= 2
for i, line in enumerate(headline):
    d.text((PAD * S, (204 + i * size * 1.02) * S), line, font=display(size), fill=PAPER)

# --- Location line ----------------------------------------------------------
x = tracked((PAD * S, 530 * S), "BASED IN SURREY, BC", mono(16), SAFETY, 0.12)
tracked((x + 24 * S, 530 * S), "SERVING METRO VANCOUVER & THE FRASER VALLEY", mono(16), STEEL, 0.12)

# --- Hazard stripe along the bottom edge -----------------------------------
top, h, band = (H - 12) * S, 12 * S, 14 * S
d.rectangle([0, top, W * S, H * S], fill=INK)
for x0 in range(-h, W * S + h, band * 2):
    d.polygon([(x0, H * S), (x0 + band, H * S), (x0 + band + h, top), (x0 + h, top)], fill=SAFETY)

img.resize((W, H), Image.LANCZOS).save("public/og-image.png", optimize=True)
print(f"wrote public/og-image.png ({W}x{H})")
