"""Builds the self-hosted web font files in src/assets/fonts/ from the @fontsource-variable packages.

The site only ever renders Latin text at a handful of weights, so each family keeps its Fontsource Latin subset and
only the weights the CSS asks for. Bricolage Grotesque is used at 700 alone. EB Garamond Italic and JetBrains Mono
are used at 400 (the home hero, the mono labels) and 700 (inside the page-title statements), so each becomes two
static instances and a page downloads only the weight it renders. Hanken Grotesk renders at 400, 500 and 600, where
one variable file limited to 400-700 is smaller than three statics. Glyphs, OpenType features (kerning, ligatures,
tabular figures) and hinting are kept as they are, so the text renders exactly as before at fewer bytes.

Run after bumping a @fontsource-variable package:
    python3 -m venv .venv-fonts && .venv-fonts/bin/pip install fonttools brotli
    .venv-fonts/bin/python scripts/build-fonts.py
"""
import os

from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "node_modules", "@fontsource-variable")
OUT = os.path.join(ROOT, "src", "assets", "fonts")

BRICOLAGE = "bricolage-grotesque/files/bricolage-grotesque-latin-wght-normal.woff2"
HANKEN = "hanken-grotesk/files/hanken-grotesk-latin-wght-normal.woff2"
GARAMOND_ITALIC = "eb-garamond/files/eb-garamond-latin-wght-italic.woff2"
JETBRAINS = "jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2"

# (output name, fontsource file, axis limits)
FONTS = [
    ("bricolage-grotesque-700", BRICOLAGE, {"wght": 700}),
    ("hanken-grotesk", HANKEN, {"wght": (400, 700)}),
    ("eb-garamond-italic-400", GARAMOND_ITALIC, {"wght": 400}),
    ("eb-garamond-italic-700", GARAMOND_ITALIC, {"wght": 700}),
    ("jetbrains-mono-400", JETBRAINS, {"wght": 400}),
    ("jetbrains-mono-700", JETBRAINS, {"wght": 700}),
]


def main():
    os.makedirs(OUT, exist_ok=True)
    for name, src, limits in FONTS:
        path = os.path.join(SRC, src)
        font = TTFont(path)
        # Clamp each limit to the font's own axis range, so a narrower master never raises.
        axes = {a.axisTag: (a.minValue, a.maxValue) for a in font["fvar"].axes}
        clamped = {}
        for tag, value in limits.items():
            lo, hi = axes[tag]
            if isinstance(value, tuple):
                clamped[tag] = (max(lo, value[0]), min(hi, value[1]))
            else:
                clamped[tag] = min(max(lo, value), hi)
        out = instancer.instantiateVariableFont(font, clamped, updateFontNames=False)
        out.flavor = "woff2"
        dest = os.path.join(OUT, f"{name}.woff2")
        out.save(dest)
        print(f"{name:26s} {os.path.getsize(path) // 1024:4d} KB -> {os.path.getsize(dest) // 1024:4d} KB  {clamped}")


if __name__ == "__main__":
    main()
