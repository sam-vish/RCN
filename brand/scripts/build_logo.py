"""
Rebuild the RCN North America logo as clean vectors and export every variant.

Source: brand/source/rcn-na-logo-original.jpg (447 px JPEG supplied by the ministry).
- The mark (flame + three people) was traced per colour at 8x from that file
  (brand/source/trace/*.svg); the three heads are exact circles fitted to the original.
- The wordmark is set in Montserrat (SIL OFL, brand/fonts/) — the closest free match to the
  original lettering (likely Gotham) — fitted to the original's line positions, size and spacing,
  then converted to outlines so no font is needed to display the files.

Run:  python brand/scripts/build_logo.py      (needs: pillow numpy fonttools uharfbuzz cairosvg)
Writes brand/export/** and copies the web set into public/brand/.
"""

import io
import json
import re
import shutil
from pathlib import Path

import cairosvg
import uharfbuzz as hb
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont
from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
BRAND = ROOT / "brand"
OUT = BRAND / "export"
WEB = ROOT / "public" / "brand"
FONT_MAIN = BRAND / "fonts" / "Montserrat-400.ttf"
FONT_SUB = BRAND / "fonts" / "Montserrat-500.ttf"

# Colours sampled from the original (saturated core pixels, not JPEG edges).
C = {
    "red": "#CF2A27",  # upper flame
    "orange": "#E06524",  # lower flame (≈ the site accent #DF6526)
    "navy": "#1A143E",  # people + divider
    "ink": "#161616",  # "Remnant Christian Network"
    "sub": "#D4602A",  # "North America"
}
# Reversed set for dark backgrounds: navy/ink go white, oranges lift a touch for contrast.
C_REV = {**C, "navy": "#FFFFFF", "ink": "#FFFFFF", "sub": "#F28C4E", "orange": "#EE7432", "red": "#E0392F"}


# ---------------------------------------------------------------- mark ----------
def _potrace_group(file: Path, fill: str) -> str:
    s = file.read_text()
    g = re.search(r'<g transform="([^"]+)"', s).group(1)
    d = " ".join(re.findall(r'<path d="([^"]+)"', s, re.S)).replace("\n", " ")
    return f'<g transform="{g}" fill="{fill}"><path d="{d}"/></g>'


def mark_svg(col: dict) -> str:
    """The mark in master units (the original scaled to 1788 px). Traces are 8x of a crop at (20,90)."""
    t = BRAND / "source" / "trace"
    heads = json.loads((t / "heads.json").read_text())
    inner = (
        _potrace_group(t / "trace_red.svg", col["red"])
        + _potrace_group(t / "trace_orange.svg", col["orange"])
        + _potrace_group(t / "trace_bodies.svg", col["navy"])
        + "".join(f'<circle cx="{x:.2f}" cy="{y:.2f}" r="{r:.2f}" fill="{col["navy"]}"/>' for x, y, r in heads)
    )
    return f'<g transform="translate(80 360) scale(0.5)">{inner}</g>'


# ---------------------------------------------------------------- type ----------
_tt_cache: dict = {}


def _font(path: Path):
    if path not in _tt_cache:
        tt = TTFont(path)
        blob = hb.Blob.from_file_path(str(path))
        _tt_cache[path] = (tt, tt.getGlyphSet(), tt.getGlyphOrder(), hb.Font(hb.Face(blob)), tt["head"].unitsPerEm)
    return _tt_cache[path]


def _shape(path: Path, text: str, track_em: float):
    tt, gs, order, font, upem = _font(path)
    buf = hb.Buffer()
    buf.add_str(text)
    buf.guess_segment_properties()
    hb.shape(font, buf, {"kern": True, "liga": False})
    x, out = 0.0, []
    for info, pos in zip(buf.glyph_infos, buf.glyph_positions):
        out.append((order[info.codepoint], x + pos.x_offset))
        x += pos.x_advance + track_em * upem
    return out


def _bounds(gs, name):
    bp = BoundsPen(gs)
    gs[name].draw(bp)
    return bp.bounds


def text_path(path: Path, text: str, size: float, track_em: float, left: float, baseline: float) -> str:
    """Outlines for `text`, ink-left-aligned at `left`, sitting on `baseline` (master units)."""
    tt, gs, order, font, upem = _font(path)
    s = size / upem
    glyphs = _shape(path, text, track_em)
    xmin = min(x + b[0] for name, x in glyphs if (b := _bounds(gs, name)))
    pen = SVGPathPen(gs, ntos=lambda v: f"{v:.2f}".rstrip("0").rstrip("."))
    for name, x in glyphs:
        gs[name].draw(TransformPen(pen, (s, 0, 0, -s, left + (x - xmin) * s, baseline)))
    return pen.getCommands()


def ink_width(path: Path, text: str, size: float, track_em: float) -> float:
    tt, gs, order, font, upem = _font(path)
    xs = []
    for name, x in _shape(path, text, track_em):
        b = BoundsPen(gs)
        gs[name].draw(b)
        if b.bounds:
            xs += [x + b.bounds[0], x + b.bounds[2]]
    return (max(xs) - min(xs)) * size / upem


def fit_track(path: Path, text: str, size: float, width: float) -> float:
    lo, hi = -0.15, 0.15
    for _ in range(40):
        mid = (lo + hi) / 2
        lo, hi = (mid, hi) if ink_width(path, text, size, mid) < width else (lo, mid)
    return (lo + hi) / 2


# ------------------------------------------------------------- lockups ----------
# Measured from the original at 1788 px: ink boxes (left, top, right, baseline).
LINES = {
    "Remnant": (653, 452, 1675, 620),
    "Christian": (647, 646, 1643, 816),
    "Network": (653, 845, 1620, 1012),
}
NA = (645, 1126, 1680, 1241)
DIVIDER = (545, 379, 553, 1335)
MAIN_SIZE = 230  # one size for all three lines (the original's), spacing fitted per line
NA_SIZE = 150.7


def stacked(col: dict) -> tuple[str, tuple]:
    """The original stacked lockup, redrawn."""
    parts = [mark_svg(col)]
    x0, y0, x1, y1 = DIVIDER
    parts.append(f'<rect x="{x0}" y="{y0}" width="{x1 - x0}" height="{y1 - y0}" fill="{col["navy"]}"/>')
    for text, (l, t, r, b) in LINES.items():
        tr = fit_track(FONT_MAIN, text, MAIN_SIZE, r - l)
        parts.append(f'<path fill="{col["ink"]}" d="{text_path(FONT_MAIN, text, MAIN_SIZE, tr, l, b)}"/>')
    l, t, r, b = NA
    tr = fit_track(FONT_SUB, "North America", NA_SIZE, r - l)
    parts.append(f'<path fill="{col["sub"]}" d="{text_path(FONT_SUB, "North America", NA_SIZE, tr, l, b)}"/>')
    return "".join(parts), (80, 379, 1680, 1335)


def horizontal(col: dict) -> tuple[str, tuple]:
    """Web/header lockup: same mark, type on two lines so it stays legible at ~44 px tall."""
    parts = [mark_svg(col)]
    top, bottom = 379, 1335
    h = bottom - top
    x0, _, x1, _ = DIVIDER
    parts.append(f'<rect x="{x0}" y="{top}" width="{x1 - x0}" height="{h}" fill="{col["navy"]}"/>')
    left = 653
    size1 = 0.27 * h / 0.70  # cap height = 27% of the mark (Montserrat caps are 0.70 em)
    size2 = size1 * 0.78
    tr1 = -0.012
    tr2 = -0.005  # natural spacing, like the original's "North America"
    cap1, cap2 = size1 * 0.70, size2 * 0.70
    gap = cap1 * 0.62
    block = cap1 + gap + cap2
    b1 = top + (h - block) / 2 + cap1
    b2 = b1 + gap + cap2
    parts.append(f'<path fill="{col["ink"]}" d="{text_path(FONT_MAIN, "Remnant Christian Network", size1, tr1, left, b1)}"/>')
    parts.append(f'<path fill="{col["sub"]}" d="{text_path(FONT_SUB, "North America", size2, tr2, left, b2)}"/>')
    right = left + ink_width(FONT_MAIN, "Remnant Christian Network", size1, tr1)
    return "".join(parts), (80, top, right, bottom)


def mark_only(col: dict) -> tuple[str, tuple]:
    return mark_svg(col), MARK_BOX


def _bbox_of(inner: str) -> tuple:
    svg = f'<svg xmlns="http://www.w3.org/2000/svg" width="1788" height="1788" viewBox="0 0 1788 1788">{inner}</svg>'
    im = Image.open(io.BytesIO(cairosvg.svg2png(bytestring=svg.encode())))
    return im.getchannel("A").getbbox()


MARK_BOX = _bbox_of(mark_svg(C))


def doc(inner: str, box: tuple, pad: float, bg: str | None = None, title: str = "RCN North America") -> str:
    x0, y0, x1, y1 = box
    p = pad * (y1 - y0)
    vx, vy, vw, vh = x0 - p, y0 - p, (x1 - x0) + 2 * p, (y1 - y0) + 2 * p
    rect = f'<rect x="{vx:.1f}" y="{vy:.1f}" width="{vw:.1f}" height="{vh:.1f}" fill="{bg}"/>' if bg else ""
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vx:.1f} {vy:.1f} {vw:.1f} {vh:.1f}" role="img" aria-label="{title}">'
        f"<title>{title}</title>{rect}{inner}</svg>"
    )


def square(inner: str, box: tuple, size_frac: float, bg: str | None, radius: float = 0, extra: str = "") -> str:
    """Centre artwork in a square canvas; artwork height = size_frac of the side."""
    x0, y0, x1, y1 = box
    side = (y1 - y0) / size_frac
    cx, cy = (x0 + x1) / 2, (y0 + y1) / 2
    vx, vy = cx - side / 2, cy - side / 2
    rect = f'<rect x="{vx:.1f}" y="{vy:.1f}" width="{side:.1f}" height="{side:.1f}" rx="{radius * side:.1f}" fill="{bg}"/>' if bg else ""
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vx:.1f} {vy:.1f} {side:.1f} {side:.1f}">{extra}{rect}{inner}</svg>'


def png(svg: str, path: Path, width: int | None = None, height: int | None = None):
    path.parent.mkdir(parents=True, exist_ok=True)
    cairosvg.svg2png(bytestring=svg.encode(), write_to=str(path), output_width=width, output_height=height)


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    WEB.mkdir(parents=True, exist_ok=True)
    variants = {
        "color": C,
        "reversed": C_REV,  # for dark backgrounds
        "mono-black": {k: "#161616" for k in C},
        "mono-white": {k: "#FFFFFF" for k in C},
    }
    written = []
    for kind, build in [("stacked", stacked), ("horizontal", horizontal), ("mark", mark_only)]:
        for vname, col in variants.items():
            inner, box = build(col)
            pad = 0.10 if kind != "mark" else 0.06
            svg = doc(inner, box, pad)
            base = f"rcn-na-{kind}-{vname}"
            (OUT / "svg").mkdir(exist_ok=True)
            (OUT / "svg" / f"{base}.svg").write_text(svg)
            png(svg, OUT / "png" / f"{base}-2400.png", width=2400 if kind != "mark" else None, height=2400 if kind == "mark" else None)
            png(svg, OUT / "png" / f"{base}-1200.png", width=1200 if kind != "mark" else None, height=1200 if kind == "mark" else None)
            written.append(base)
        # On-background versions, as asked: colour on white, reversed on black.
        for vname, col, bg in [("on-white", C, "#FFFFFF"), ("on-black", C_REV, "#000000")]:
            inner, box = build(col)
            svg = doc(inner, box, 0.18, bg)
            base = f"rcn-na-{kind}-{vname}"
            (OUT / "svg" / f"{base}.svg").write_text(svg)
            png(svg, OUT / "png" / f"{base}-2400.png", width=2400)
            written.append(base)

    # Square social avatar like the original file (white) + a black one.
    for vname, col, bg in [("white", C, "#FFFFFF"), ("black", C_REV, "#000000")]:
        inner, box = stacked(col)
        x0, y0, x1, y1 = box
        side = (x1 - x0) * 1.32
        cx, cy = (x0 + x1) / 2, (y0 + y1) / 2
        sq = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{cx - side / 2:.1f} {cy - side / 2:.1f} {side:.1f} {side:.1f}"><rect x="{cx - side / 2:.1f}" y="{cy - side / 2:.1f}" width="{side:.1f}" height="{side:.1f}" fill="{bg}"/>{inner}</svg>'
        png(sq, OUT / "social" / f"rcn-na-avatar-{vname}-1080.png", 1080, 1080)
        (OUT / "social" / f"rcn-na-avatar-{vname}.svg").write_text(sq)

    # ------------------------------------------------------------- icons -------
    mark_c, mbox = mark_only(C)
    mark_w, _ = mark_only(C_REV)
    icons = OUT / "favicon"
    # SVG favicon: transparent, people turn white in dark browser chrome.
    dark_css = "<style>@media (prefers-color-scheme: dark){.p{fill:#FFFFFF}}</style>"
    fav_svg = square(mark_c.replace(f'fill="{C["navy"]}"', 'class="p" fill="' + C["navy"] + '"'), mbox, 0.94, None, extra=dark_css)
    (icons).mkdir(parents=True, exist_ok=True)
    (icons / "icon.svg").write_text(fav_svg)
    # Raster favicons on a white rounded tile so the navy people stay visible on dark tabs.
    for s in (16, 32, 48, 64, 96):
        # The mark is tall and narrow: let it fill more of the tile at tiny sizes.
        tile = square(mark_c, mbox, 0.92 if s <= 32 else 0.82, "#FFFFFF", radius=0.22)
        png(tile, icons / f"favicon-{s}.png", s, s)
    imgs = [Image.open(icons / f"favicon-{s}.png").convert("RGBA") for s in (16, 32, 48)]
    imgs[2].save(icons / "favicon.ico", sizes=[(16, 16), (32, 32), (48, 48)], append_images=imgs[:2])
    png(square(mark_c, mbox, 0.70, "#FFFFFF"), icons / "apple-touch-icon.png", 180, 180)
    for s in (192, 512):
        png(square(mark_c, mbox, 0.72, "#FFFFFF"), icons / f"icon-{s}.png", s, s)
    png(square(mark_c, mbox, 0.56, "#FFFFFF"), icons / "icon-maskable-512.png", 512, 512)
    png(square(mark_w, mbox, 0.72, "#14110F"), icons / "icon-dark-512.png", 512, 512)

    # ----------------------------------------------------------- web copies ----
    # Web copies are cropped tight (2% padding) so they fill the header/footer slot; the export
    # set above keeps generous clear space for print and social use.
    for kind, build in [("stacked", stacked), ("horizontal", horizontal), ("mark", mark_only)]:
        for tone, col in [("color", C), ("reversed", C_REV)]:
            inner, box = build(col)
            (WEB / f"rcn-na-{kind}-{tone}.svg").write_text(doc(inner, box, 0.02))
    shutil.copy(OUT / "png" / "rcn-na-stacked-reversed-1200.png", WEB / "rcn-na-stacked-reversed-1200.png")
    shutil.copy(OUT / "png" / "rcn-na-horizontal-reversed-1200.png", WEB / "rcn-na-horizontal-reversed-1200.png")
    for name in ["icon.svg", "favicon.ico", "apple-touch-icon.png", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "favicon-32.png", "favicon-16.png"]:
        shutil.copy(icons / name, WEB / name)
    print("wrote", len(written), "logo files + icons →", OUT)


if __name__ == "__main__":
    main()
