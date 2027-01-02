"""Redrawn diagrams for the revised report: joint drawing, thread geometry, method and decision flowcharts.

diagrams.py OUTDIR      (AutoMeshing's Python; needs only matplotlib and numpy)

Name.png is in English and name_sv.png in Swedish. Texts are written T(swedish, english), see skript/sprak.py.
"""
import pathlib
import sys

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np
from matplotlib.patches import FancyBboxPatch, Rectangle

sys.path.insert(0, str(pathlib.Path(__file__).parents[1] / "skript"))
from sprak import Figurtext

T = Figurtext("en")

OUT = pathlib.Path(sys.argv[1])
OUT.mkdir(parents=True, exist_ok=True)
BLUE, GREEN, GREY = "#d6e8f7", "#d9efdc", "#ececec"


def save(fig, name):
    T.spara(fig, OUT / name, tight=False, dpi=130, bbox_inches="tight")
    plt.close(fig)


def dim(a, p, q, text, off=(0, 0)):
    a.annotate("", p, q, arrowprops=dict(arrowstyle="<->", lw=.9, color="#1f4e79", shrinkA=0, shrinkB=0))
    a.text((p[0] + q[0]) / 2 + off[0], (p[1] + q[1]) / 2 + off[1], text, ha="center", va="center", fontsize=9, color="#1f4e79",
           bbox=dict(fc="white", ec="none", pad=1))


# ---------------------------------------------------------------- joint (dimensions as in skript/halvmodell.py)
fig, (a, b) = plt.subplots(2, 1, figsize=(11, 9), gridspec_kw=dict(height_ratios=[1, 2.6]))
PARTS = [(-300, 0, 320, 8.46, "#c9d6e2"), (-20, 8.46, 320, 8.46, "#dfe7ee"), (-10, -6.93, 20, 6.93, "#e9c9a8"), (-10, 16.92, 20, 1.6, "#f0dcae"),
         (-7.5, 18.52, 15, 5, "#b9c7b0"), (-5, -16.93, 10, 35.45, "#b9c7b0")]
for x in (a, b):
    for q in PARTS:
        x.add_patch(Rectangle(q[:2], *q[2:4], fc=q[4], ec="#33475b", lw=.8))
    x.set_aspect("equal")
    x.axis("off")
a.add_patch(Rectangle((-306, -8), 6, 24, fc="none", ec="#33475b", hatch="////"))
dim(a, (-300, -32), (20, -32), "320")
dim(a, (-20, 40), (300, 40), "320")
dim(a, (-20, -50), (20, -50), T("överlapp 40", "overlap 40"))
a.text(-314, 4, T("fast inspänd", "fixed"), ha="right", va="center", fontsize=9)
a.annotate(T("transversell excitation\n(längs plåtarna)", "transverse excitation\n(along the plates)"), (300, 12.7), (345, 12.7), va="center", fontsize=9, arrowprops=dict(arrowstyle="->", color="#c0392b", lw=1.6))
a.annotate(T("axiell excitation\n(längs skruvaxeln)", "axial excitation\n(along the bolt axis)"), (250, 17), (250, 58), ha="center", fontsize=9, arrowprops=dict(arrowstyle="->", color="#c0392b", lw=1.6))
a.set(xlim=(-345, 430), ylim=(-60, 78))
for s in (-1, 1):       # clearance between shank and hole
    b.add_patch(Rectangle((5 if s > 0 else -5.5, 0), .5, 16.92, fc="white", ec="none"))
    b.add_patch(Rectangle((5 if s > 0 else -6, 16.92), 1, 1.6, fc="white", ec="none"))
dim(b, (-5, -21), (5, -21), T("d = 10"))
dim(b, (-5.5, 26), (5.5, 26), T("$d_h$ = 11 (hål)", "$d_h$ = 11 (hole)"), (0, 1.7))
dim(b, (-7.5, 31), (7.5, 31), T("$d_w$ = 15 (skallens anliggning)", "$d_w$ = 15 (head bearing)"), (0, 1.7))
dim(b, (-10, 36), (10, 36), T("$d_{wa}$ = 20 (brickans och mutterns anliggning)", "$d_{wa}$ = 20 (washer and nut bearing)"), (0, 1.7))
dim(b, (31, 0), (31, 8.46), "8.46")
dim(b, (31, 8.46), (31, 16.92), "8.46")
dim(b, (15, 16.92), (15, 18.52), "1.6", (3, 1))
dim(b, (-31, 0), (-31, 18.52), T("$l_k$ = 18.52"))
b.plot([-31, -10], [18.52, 18.52], color="#1f4e79", lw=.5)
b.set(xlim=(-38, 38), ylim=(-24, 40))
save(fig, "joint_drawing.png")

# ---------------------------------------------------------------- ISO metric thread, M10x1.5
P, d = 1.5, 10.
H = np.sqrt(3) / 2 * P
d1, d2, d3 = d - 1.0825 * P, d - .6495 * P, d - 1.2269 * P
fig, a = plt.subplots(figsize=(9, 5))
hh = lambda D: D / 2
xs, ys = [], []
for i in range(3):
    c = i * P
    xs += [c - P / 16, c + P / 16, c + P / 2 - P / 16, c + P / 2 + P / 16]
    ys += [hh(d), hh(d), hh(d3), hh(d3)]
a.fill_between(xs, ys, 3.6, color="#dfe7ee")
a.plot(xs, ys, color="#33475b", lw=2)
for D, n, t in ((d, "$d$ = 10.000", T("gängtopp", "crest")), (d2, "$d_2$ = 9.026", T("medeldiameter, på flankerna", "pitch diameter, on the flanks")), (d1, "$d_1$ = 8.376", T("innerdiameter, basprofil", "basic minor diameter")), (d3, "$d_3$ = 8.160", T("gängbotten", "thread root"))):
    a.axhline(hh(D), color="#c8602b", lw=.9, ls="--")
    a.text(3.95, hh(D), T(f"{n.replace('.', ',')}   {T.par[t]}", f"{n}   {t}"), va="center", fontsize=10, bbox=dict(fc="white", ec="none", pad=1))
dim(a, (0, 5.12), (P, 5.12), T("P = 1.5"))
a.text(1.9, 3.75, T("M10 × 1,5 utvändig gänga, radiellt snitt [mm]\n(ej skalenlig: höjderna är uttänjda)", "M10 × 1.5 external thread, radial section [mm]\n(not to scale: heights are stretched)"), ha="center", fontsize=9)
a.set(xlim=(-.2, 6.2), ylim=(3.6, 5.25))
a.axis("off")
save(fig, "thread_geometry.png")


# ---------------------------------------------------------------- flowcharts
def box(a, x, y, w, h, t, c, fs=9.5):
    a.add_patch(FancyBboxPatch((x - w / 2, y - h / 2), w, h, boxstyle="round,pad=0,rounding_size=.12", fc=c, ec="#33475b", lw=1))
    a.text(x, y, t, ha="center", va="center", fontsize=fs)


def arrow(a, p, q, t=None, off=(0, 0)):
    a.annotate("", q, p, arrowprops=dict(arrowstyle="-|>", color="#33475b", lw=1.1, shrinkA=0, shrinkB=0))
    if t:
        a.text((p[0] + q[0]) / 2 + off[0], (p[1] + q[1]) / 2 + off[1], t, fontsize=9.5, style="italic", ha="center", va="center")


fig, a = plt.subplots(figsize=(11, 5.6))
box(a, 5.5, 5.2, 7.6, .6, T("Ett M10-förband, en låst modelldefinition, ett utvärderingsområde", "One M10 joint, one locked model definition, one evaluation region"), GREEN)
for x, t in ((2.9, T("Transversellt", "Transverse")), (8.1, T("Axiellt", "Axial"))):
    box(a, x, 4.1, 2.2, .55, t, GREEN)
    arrow(a, (x, 4.9), (x, 4.38))
    for dx, p in ((-1.1, T("NASA")), (1.1, T("T43A"))):
        box(a, x + dx, 3.05, 1.7, .55, p, GREEN)
        arrow(a, (x + dx * .6, 3.82), (x + dx, 3.33))
        arrow(a, (x + dx, 2.77), (x + dx, 2.28))
box(a, 5.5, 1.95, 9.4, .66, T("Solid (referens)   |   Balk   |   CBUSH   |   Bonded (kon 13,0 mm, kon 14,9 mm, ring 7,5 mm)",
                           "Solid (reference)   |   Beam   |   CBUSH   |   Bonded (13.0 mm cone, 14.9 mm cone, 7.5 mm ring)"), BLUE)
for x, t in ((2.0, T("Tre nät per\nhuvudmodell", "Three meshes\nper main model")), (5.5, T("Två friktionsvärden\n(0,2 och 0,1)", "Two friction values\n(0.2 and 0.1)")),
             (9.0, T("Verklig friktionskontakt\n(axiellt, transversellt,\nandra tjocklekar)", "Real frictional contact\n(axial, transverse,\nother thicknesses)"))):
    box(a, x, .55, 2.9, .90, t, GREY)
    arrow(a, (x, 1.62), (x, 1.00))
a.set(xlim=(0, 11), ylim=(0, 5.6))
a.axis("off")
save(fig, "research_method.png")

fig, a = plt.subplots(figsize=(11.5, 11))
Q = [(T("Vad behöver du förutsäga?", "What do you need to predict?"), None, None),
     (T("Bara egenfrekvenser eller\nglobal respons?", "Only natural frequencies or\nglobal response?"),
      T("Valfri modell med realistisk\nklämd yta. Bonded kon är billigast", "Any representation with a realistic\nclamped area. Bonded cone is cheapest"), BLUE),
     (T("Spänning eller relativ livslängd i\nplåtarna, bort från kontaktkanterna?", "Stress or relative life in the\nclamped members, away from contact edges?"),
      T("Bonded över tryckkonen från skallen (avsnitt 4.3)\nom förbandet liknar det studerade. Andra eller\nolika tjocka plåtar: solid med verklig kontakt", "Bonded over the head-side cone (Section 4.3)\nif the joint is like the one studied. Other or\nunequal plates: solid with real contact"), BLUE),
     (T("Skruvkrafter i en större\nsammansättning?", "Bolt forces in a larger assembly?"), T("Balk eller CBUSH med kontakt och förspänning", "Beam or CBUSH with contact and preload"), BLUE),
     (T("Spänning i radien under skallen?", "Under-head fillet stress?"),
      T("Solid skruv med verklig kälradie och\nverklig kontakt även i vibrationslasten", "Solid bolt with the real fillet radius and\nreal contact also in the vibration load"), BLUE),
     (T("Utmattning i gängan?", "Thread fatigue?"),
      T("Kontroll enligt VDI 2230 med skruvlaster från FEA.\nEn gängad solid om gängspänningen behövs", "VDI 2230 check with bolt loads from FEA.\nA threaded solid if thread stress is needed"), BLUE),
     (T("Glidning, lossning, glapp,\nhålförlängning?", "Slip, loosening, gapping,\nhole elongation?"),
      T("Handberäkna först. Om resultatet inte ligger tydligt\nunder gränsen: olinjär transient analys", "Analytical check first. If it is not clearly\nbelow the limit: nonlinear transient analysis"), BLUE)]
y0, dy = 10.3, 1.42
for i, (t, r, c) in enumerate(Q):
    y = y0 - i * dy
    box(a, 3, y, 4.7, .85, t, GREEN, 10)
    if r:
        box(a, 9, y, 4.7, .95, r, c, 9.5)
        arrow(a, (5.35, y), (6.65, y), T("Ja", "Yes"), (0, .17))
    if i:
        arrow(a, (3, y + dy - .425), (3, y + .425), T("Nej", "No") if i > 1 else None, (.3, 0))
y = y0 - len(Q) * dy + .1
box(a, 6, y, 10.7, .8, T("Alltid: glidkontroll vid 3σ, nätkontroll av det mått som används, låg och hög friktion.\nVälj inte modell efter högsta nodspänning, och använd inte livslängderna för dimensionering utan provdata.",
                   "Always: slip check at 3σ, mesh check of the quantity used, low and high friction.\nDo not select a model on its peak nodal stress, and do not use the lives for design without test data."), GREY, 9.5)
arrow(a, (3, y0 - 6 * dy - .425), (3, y + .4), T("Nej", "No"), (.3, 0))
a.set(xlim=(.4, 11.6), ylim=(y - .6, 10.9))
a.axis("off")
save(fig, "decision_flowchart.png")
