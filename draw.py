# draw.py — composes the 3 December 2026 news image for news-image-20261203.
# Layout (1024x1024): navy masthead, the AI-generated triptych illustration
# (Kyiv / Beijing / Washington), then three text columns, one per story,
# with a source line under each. All text is drawn with DejaVu so it stays
# crisp and legible; the illustration itself carries no text.
from PIL import Image, ImageDraw, ImageFont

W, H = 1024, 1024
ILLU = "media-generation-news-image-20261203-illustrati-0-5cc2972f-1f40-4994-b93f-66873e0e1cf9.png"

NAVY = (16, 32, 61)
PAPER = (247, 243, 235)
INK = (24, 28, 36)
MUTED = (90, 96, 108)
RULE = (196, 190, 178)
ACCENT1 = (42, 90, 140)   # Kyiv blue-grey
ACCENT2 = (178, 44, 32)   # Beijing red
ACCENT3 = (18, 110, 110)  # Washington teal

SERIF = "/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf"
SERIF_R = "/usr/share/fonts/truetype/dejavu/DejaVuSerif.ttf"
SANS = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
SANS_B = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"


def font(path, size):
    return ImageFont.truetype(path, size)


def wrap(draw, text, fnt, max_w):
    words, lines, cur = text.split(), [], ""
    for w in words:
        trial = (cur + " " + w).strip()
        if draw.textlength(trial, font=fnt) <= max_w:
            cur = trial
        else:
            if cur:
                lines.append(cur)
            cur = w
    if cur:
        lines.append(cur)
    return lines


def main():
    img = Image.new("RGB", (W, H), PAPER)
    d = ImageDraw.Draw(img)

    # --- masthead -------------------------------------------------------
    d.rectangle([0, 0, W, 132], fill=NAVY)
    d.text((48, 22), "THE WORLD IN ONE IMAGE", font=font(SERIF, 46), fill=(255, 255, 255))
    d.text((48, 84), "THURSDAY  ·  3 DECEMBER 2026", font=font(SANS_B, 26),
           fill=(255, 196, 66))
    d.rectangle([0, 132, W, 138], fill=(255, 196, 66))

    # --- illustration ---------------------------------------------------
    illu = Image.open(ILLU).convert("RGB")
    illu = illu.resize((W, 341), Image.LANCZOS)
    img.paste(illu, (0, 138))

    # --- three stories --------------------------------------------------
    stories = [
        ("01  ·  KYIV UNDER FIRE", ACCENT1,
         "Russia hits Kyiv mall",
         "A Russian strike on a Kyiv shopping mall kills four, a day after a wave of attacks killed at least 21 across Ukraine and damaged the German embassy. Germany summons Russia's envoy.",
         "Source: Reuters"),
        ("02  ·  KIM MEETS XI", ACCENT2,
         "Beijing pledges closer ties",
         "North Korea's Kim Jong Un wraps up his first state visit to China since 1982, after two days of talks with Xi Jinping on trade, security and closer party ties.",
         "Source: Associated Press"),
        ("03  ·  CHIPS ON TRIAL", ACCENT3,
         "Nvidia chief faces the Senate",
         "Nvidia CEO Jensen Huang testifies publicly to the US Senate over claims that advanced AI chips reached China, vowing to investigate and cooperate fully.",
         "Source: New York Post"),
    ]

    top, col_w, gap = 510, 296, 24
    for i, (kicker, accent, headline, body, source) in enumerate(stories):
        x = 48 + i * (col_w + gap)
        d.rectangle([x, top, x + 64, top + 8], fill=accent)
        d.text((x, top + 20), kicker, font=font(SANS_B, 19), fill=accent)
        head_lines = wrap(d, headline, font(SERIF, 30), col_w)
        y = top + 52
        for line in head_lines:
            d.text((x, y), line, font=font(SERIF, 30), fill=INK)
            y += 38
        y += 8
        for line in wrap(d, body, font(SANS, 21), col_w):
            d.text((x, y), line, font=font(SANS, 21), fill=(52, 58, 70))
            y += 29
        d.text((x, 918), source, font=font(SANS_B, 18), fill=MUTED)

    # --- footer ---------------------------------------------------------
    d.line([48, 962, W - 48, 962], fill=RULE, width=2)
    d.text((48, 976), "Three stories from Thursday 3 December 2026 — Kyiv, Beijing, Washington.",
           font=font(SERIF_R, 20), fill=MUTED)

    img.save("entry.png", optimize=True)
    print("wrote entry.png", img.size)


if __name__ == "__main__":
    main()
