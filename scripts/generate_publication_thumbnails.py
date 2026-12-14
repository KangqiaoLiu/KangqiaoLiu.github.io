#!/usr/bin/env python3
"""Generate publication thumbnails from the paper PDFs used by the site.

The crop boxes are in PDF points and select one representative figure from
all fifteen papers. The script is deterministic and runs before Jekyll builds.
"""

from __future__ import annotations

import shutil
import subprocess
import tempfile
import xml.etree.ElementTree as ET
from pathlib import Path

from PIL import Image, ImageChops

ROOT = Path(__file__).resolve().parents[1]
PDF_DIR = ROOT / "_publications"
OUTPUT_DIR = ROOT / "assets" / "images" / "publications"
DPI = 180
SCALE = DPI / 72.0

# slug: (PDF filename, one-based page number, crop box in PDF points)
FIGURES = {
    "collective-engine": ("2609.24558v1.pdf", 6, (320, 47, 567, 260)),
    "hardwall-ctqw": ("AQ12647.pdf", 8, (318, 40, 575, 190)),
    "qrac": ("qrac_counterexample.pdf", 9, (70, 45, 545, 432)),
    "gravity-blackbounce": ("2609.18143v3.pdf", 12, (118, 208, 510, 410)),
    "gravity-ads": ("2607.00432v2.pdf", 12, (78, 145, 515, 428)),
    "open-frequency": ("2605.03340v2.pdf", 12, (105, 60, 570, 225)),
    "gravity-kn": ("s10052-026-15894-8.pdf", 7, (48, 45, 547, 287)),
    "open-rkur": ("ps1b-8l1x.pdf", 3, (45, 70, 300, 210)),
    "quantum-transport": ("PRA_113_022436_2026_Published_Article.pdf", 2, (45, 65, 297, 160)),
    "stoch-response": ("s42005-025-01982-w.pdf", 2, (72, 45, 262, 179)),
    "quantum-battery": ("PhysRevA.109.062614.pdf", 2, (108, 68, 499, 438)),
    "ml-escape": ("mori22a.pdf", 8, (50, 60, 547, 189)),
    "ml-minibatch": ("4355_strength_of_minibatch_noise_in.pdf", 13, (104, 255, 508, 371)),
    "ml-finite-lr": ("liu21ad.pdf", 6, (52, 72, 545, 185)),
    "stoch-tur": ("PhysRevLett.125.140602.pdf", 3, (48, 48, 300, 196)),
}


def require(command: str) -> None:
    if shutil.which(command) is None:
        raise RuntimeError(f"Required command not found: {command}")


def render_page(pdf: Path, page: int, output_stem: Path) -> Path:
    subprocess.run(
        [
            "pdftoppm",
            "-f", str(page),
            "-l", str(page),
            "-singlefile",
            "-png",
            "-r", str(DPI),
            str(pdf),
            str(output_stem),
        ],
        check=True,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.PIPE,
    )
    return output_stem.with_suffix(".png")


def crop_box(points: tuple[int, int, int, int]) -> tuple[int, int, int, int]:
    x0, y0, x1, y1 = points
    return tuple(round(value * SCALE) for value in (x0, y0, x1, y1))


def generate_openphysics_bench(temp_dir: Path) -> None:
    # Figure 1 is at the top of page 2, immediately above its caption.
    # The PDF is optional until it is added to the publications collection.
    pdf = next((PDF_DIR / name for name in ("2612.18501v1.pdf", "2612.18501.pdf") if (PDF_DIR / name).exists()), None)
    if pdf is None:
        # Before the local PDF is added, try the public arXiv PDF in a
        # temporary directory. Do not add the paper PDF to the repository.
        if (OUTPUT_DIR / "openphysics-bench.jpg").exists():
            return
        import urllib.request
        pdf = temp_dir / "2612.18501v1.pdf"
        try:
            request = urllib.request.Request("https://arxiv.org/pdf/2612.18501v1", headers={"User-Agent": "KangqiaoLiu-publication-thumbnail/1.0"})
            with urllib.request.urlopen(request, timeout=25) as response, pdf.open("wb") as output:
                shutil.copyfileobj(response, output)
            with pdf.open("rb") as source:
                if source.read(5) != b"%PDF-":
                    raise ValueError("arXiv response is not a PDF")
        except (OSError, ValueError) as exc:
            print(f"OpenPhysics-Bench: arXiv PDF unavailable ({exc}); thumbnail not generated")
            return
    require("pdftotext")
    xml = subprocess.check_output(["pdftotext", "-f", "2", "-l", "2", "-bbox-layout", str(pdf), "-"])
    page = ET.fromstring(xml).find(".//{*}page")
    if page is None:
        print("OpenPhysics-Bench: could not locate page 2; thumbnail not generated")
        return
    caption = None
    for line in page.findall(".//{*}line"):
        words = " ".join((word.text or "") for word in line.findall("{*}word"))
        if words.startswith(("Figure 1 ", "Figure 1.", "Figure 1:")):
            caption = float(line.attrib["yMin"])
            break
    if caption is None or caption <= 0:
        print("OpenPhysics-Bench: Figure 1 caption not found; thumbnail not generated")
        return
    page_png = render_page(pdf, 2, temp_dir / "openphysics-bench")
    with Image.open(page_png) as page_image:
        # Exclude the caption and all following article text; trim paper margins.
        figure = page_image.convert("RGB").crop((0, 0, page_image.width, max(1, round((caption - 3) * SCALE))))
        diff = ImageChops.difference(figure, Image.new("RGB", figure.size, "white"))
        bounds = diff.point(lambda x: 255 if x > 18 else 0).getbbox()
        if bounds:
            x0, y0, x1, y1 = bounds
            pad = 8
            figure = figure.crop((max(0, x0-pad), max(0, y0-pad), min(figure.width, x1+pad), min(figure.height, y1+pad)))
        figure.thumbnail((900, 600), Image.Resampling.LANCZOS)
        output = OUTPUT_DIR / "openphysics-bench.jpg"
        figure.save(output, "JPEG", quality=84, optimize=True, progressive=True, subsampling="4:2:0")
        print(f"generated {output.relative_to(ROOT)} ({figure.width}x{figure.height})")


def main() -> None:
    require("pdftoppm")
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

    with tempfile.TemporaryDirectory(prefix="publication-thumbnails-") as temp:
        temp_dir = Path(temp)
        generate_openphysics_bench(temp_dir)
        for slug, (filename, page, points) in FIGURES.items():
            pdf = PDF_DIR / filename
            if not pdf.exists():
                raise FileNotFoundError(pdf)

            page_png = render_page(pdf, page, temp_dir / slug)
            with Image.open(page_png) as page_image:
                figure = page_image.convert("RGB").crop(crop_box(points))
                figure.thumbnail((900, 600), Image.Resampling.LANCZOS)
                output = OUTPUT_DIR / f"{slug}.jpg"
                figure.save(
                    output,
                    "JPEG",
                    quality=84,
                    optimize=True,
                    progressive=True,
                    subsampling="4:2:0",
                )
                print(f"generated {output.relative_to(ROOT)} ({figure.width}x{figure.height})")


if __name__ == "__main__":
    main()
