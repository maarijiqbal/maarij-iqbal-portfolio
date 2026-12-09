#!/usr/bin/env python3
"""Create the animated GitHub profile banner. Optimized GIF; no external assets."""
from __future__ import annotations
import argparse
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

W, H = 960, 264
BACKGROUND = (10, 19, 35)
MINT = (106, 244, 196)
VIOLET = (158, 164, 252)
WHITE = (237, 246, 252)
MUTED = (158, 181, 203)
PANEL = (21, 39, 59)
MESSAGES = (
    "KOTLIN  /  JETPACK COMPOSE",
    "PYTHON  /  SQL  /  C  /  C++",
    "REACT  /  TYPESCRIPT  /  AI",
)

def font(size, bold=False):
    candidates = [
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-" + ("Bold" if bold else "") + ".ttf",
        "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
        "/usr/share/fonts/truetype/liberation2/LiberationSans-" + ("Bold" if bold else "Regular") + ".ttf",
    ]
    for filename in candidates:
        try:
            return ImageFont.truetype(filename, size)
        except (OSError, ValueError):
            continue
    return ImageFont.load_default()

def make_frame(step):
    im = Image.new("RGB", (W, H), BACKGROUND)
    d = ImageDraw.Draw(im)
    d.rounded_rectangle((1, 1, W-2, H-2), radius=22, outline=(44, 70, 92), width=2)
    # Quiet architectural grid
    for x in range(30, W, 42):
        d.line([(x, 0), (x, H)], fill=(14, 29, 46), width=1)
    for y in range(30, H, 42):
        d.line([(0, y), (W, y)], fill=(14, 29, 46), width=1)
    d.ellipse((770, -115, 1110, 230), outline=(30, 66, 80), width=2)
    d.ellipse((818, -76, 1060, 174), outline=(38, 59, 85), width=2)
    # Brand stripe and heading
    d.rounded_rectangle((52, 43, 57, 62), radius=2, fill=MINT)
    d.text((69, 42), "COMPUTER SCIENCE  /  UCP LAHORE", font=font(15, True), fill=MINT)
    d.text((50, 82), "M. MAARIJ IQBAL", font=font(49, True), fill=WHITE)
    d.text((54, 153), "Android  /  Web  /  AI  /  Cybersecurity", font=font(20), fill=MUTED)
    d.line([(54, 193), (585, 193)], fill=(53, 75, 97), width=2)
    text = MESSAGES[(step // 8) % len(MESSAGES)]
    reveal = max(4, min(len(text), (step % 8 + 1) * 5))
    d.text((54, 207), "> " + text[:reveal] + ("|" if step % 2 == 0 else " "), font=font(17, True), fill=MINT)
    # Mini "dashboard" card on the right
    d.rounded_rectangle((685, 44, 916, 226), radius=20, fill=PANEL, outline=(53, 89, 110), width=2)
    d.ellipse((709, 64, 719, 74), fill=(246, 126, 119))
    d.ellipse((728, 64, 738, 74), fill=(240, 196, 110))
    d.ellipse((747, 64, 757, 74), fill=MINT)
    d.text((709, 90), "PORTFOLIO  /  2026", font=font(13, True), fill=(149, 177, 198))
    d.text((710, 123), "BUILD. TEST.", font=font(19, True), fill=WHITE)
    d.text((710, 151), "IMPROVE.", font=font(19, True), fill=MINT)
    # Animated signal bars, matching the palette
    for k in range(9):
        height = 12 + ((step * 7 + k * 11) % 36)
        x = 711 + k * 19
        d.rounded_rectangle((x, 208-height, x+10, 208), radius=3,
                            fill=MINT if (step+k) % 3 else VIOLET)
    # Small moving dot in a thin bottom indicator
    d.rounded_rectangle((709, 217, 894, 220), radius=2, fill=(41, 67, 89))
    d.ellipse((710 + (step * 7) % 173, 214, 718 + (step * 7) % 173, 222), fill=MINT)
    return im.convert("P", palette=Image.Palette.ADAPTIVE, colors=64)

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--output", default="docs/assets/github-profile-header.gif")
    args = parser.parse_args()
    output = Path(args.output)
    output.parent.mkdir(parents=True, exist_ok=True)
    frames = [make_frame(step) for step in range(24)]
    frames[0].save(output, format="GIF", save_all=True, append_images=frames[1:],
                   duration=180, loop=0, optimize=True, disposal=2)
    assert output.read_bytes()[:6] == b"GIF89a", "Invalid GIF format"
    print("Generated animated banner:", output, "bytes:", output.stat().st_size)
    assert output.stat().st_size < 1400000, "Banner too large"

if __name__ == "__main__":
    main()
