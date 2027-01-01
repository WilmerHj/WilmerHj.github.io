"""Figure for Appendix G: contact increments in the preload step (English, and Swedish as name_sv.png).

solver_check.py REFERENS OUTDIR      run from the project folder with AutoMeshing's Python

Reads only published JSON files that are in Git. Nothing is solved again.
"""
import json
import pathlib
import sys

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

sys.path.insert(0, str(pathlib.Path(__file__).parents[1] / "skript"))
from sprak import Figurtext

T = Figurtext("en")
POINTS = [("kälradie", "Radien under skallen", "Head fillet"), ("brickans ytterkant", "Brickans ytterkant", "Washer outer edge"),
          ("skarv", "Skarven", "Plate interface"), ("hålkant mot mutter", "Hålkanten mot muttern", "Hole edge at the nut"),
          ("mutterns ytterkant", "Mutterns ytterkant", "Nut outer edge"), ("brickans innerkant", "Brickans innerkant", "Washer inner edge")]


def main(ref, out):
    load = lambda n: json.loads((pathlib.Path(ref) / n).read_text(encoding="utf-8"))
    jump = load("ccx_orsak.json")["forsok"]
    one, ten = (load("ccx_r1_inkrement.json")[f"224_{n}_inkrement"] for n in (1, 10))
    plt.rcParams.update({"font.size": 11, "axes.spines.top": False, "axes.spines.right": False})
    fig, (a, b) = plt.subplots(1, 2, figsize=(12.5, 4.4), gridspec_kw=dict(width_ratios=[1, 1.5]))
    y = [jump[k]["spanning"][0]["max"] for k in ("original_224", "ink5_224", "ink10_224")]
    a.bar(range(3), y, color="#0072b2", width=.55)
    a.set_xticks(range(3), ["1", "5", "10"])
    for i, v in enumerate(y):
        a.text(i, v + .15, T(f"{v:.1f}".replace(".", ","), f"{v:.1f}"), ha="center")
    a.set_title(T("(a) Hopp i ett laststeg utan ändrad last", "(a) Jump in a step where no load changes"), loc="left", fontsize=11)
    a.set_xlabel(T("Inkrement i åtdragningen", "Increments in the preload step"))
    a.set_ylabel(T("Största spänningsändring [MPa]", "Largest stress change [MPa]"))
    change = lambda u, v: 100 * (v / u - 1)
    rows = [(T("Plåtarna, P95 inom 15 mm", "Plates, P95 within 15 mm"), change(one["platar_P95"]["r15"]["kontakt"], ten["platar_P95"]["r15"]["kontakt"]))]
    rows += [(T(sv, en), change(one["punkter"][k]["vibration_3sigma"], ten["punkter"][k]["vibration_3sigma"])) for k, sv, en in POINTS]
    v = [r[1] for r in rows]
    b.barh(range(len(rows)), v, color=["#d55e00" if abs(x) > 5 else "#0072b2" for x in v], height=.6)
    b.set_yticks(range(len(rows)), [r[0] for r in rows])
    b.invert_yaxis()
    b.axvline(0, color="#333333", lw=.8)
    b.set_xlim(-16, 5)
    for i, x in enumerate(v):
        s = f"{x:+.1f} %".replace("-0.0", "0.0").replace("+0.0", "0.0").replace("-", "−")
        b.text(x + (.25 if x > 0 else -.25), i, T(s.replace(".", ","), s), va="center", ha="left" if x > 0 else "right", fontsize=10)
    b.set_title(T("(b) Vibrationsspänning, 10 mot 1 inkrement", "(b) Vibration stress, 10 against 1 increment"), loc="left", fontsize=11)
    b.set_xlabel(T("Ändring [%]", "Change [%]"))
    fig.tight_layout()
    T.spara(fig, pathlib.Path(out) / "preload_increments.png", dpi=130)


if __name__ == "__main__":
    main(*sys.argv[1:])
