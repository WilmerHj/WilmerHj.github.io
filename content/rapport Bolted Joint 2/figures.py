"""New figures (English and Swedish) and extra numbers for the revised report.

figures.py REFERENS OUTDIR      run from the project folder with AutoMeshing's Python

Name.png is in English and name_sv.png in Swedish. Texts are written T(swedish, english), see skript/sprak.py.

Reads the published JSON files and the local solver fields (falt.npz, model.inp, not in Git). Nothing is solved again.
"""
import json
import pathlib
import sys

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np
from matplotlib.collections import PolyCollection

sys.path.insert(0, str(pathlib.Path(__file__).parents[1] / "skript"))
import utvardera as u
from sprak import Figurtext
from utmattning import C, K, SU, dirlik, steinberg
from utvardera_ref import omrade, vp

T = Figurtext("en")
R, OUT = pathlib.Path(sys.argv[1]), pathlib.Path(sys.argv[2])
OUT.mkdir(parents=True, exist_ok=True)
load = lambda n: json.loads((R / f"{n}.json").read_text(encoding="utf-8"))
CASES = [("NASA", 0, "NASA transverse"), ("NASA", 1, "NASA axial"), ("T43A", 0, "T43A transverse"), ("T43A", 1, "T43A axial")]
KEY = {"NASA transverse": "NASA transversell", "NASA axial": "NASA axiell", "T43A transverse": "T43A transversell", "T43A axial": "T43A axiell"}
SW = {"Beam": "Balk", "CBUSH": "CBUSH", "Bonded, 13.0 mm cone": "Bonded, kon 13,0 mm", "Bonded, 14.9 mm cone": "Bonded, kon 14,9 mm", "Bonded, 7.5 mm ring": "Bonded, ring 7,5 mm"}     # names in the JSON files
STYLE = {"Solid": ("#333333", "g3_solid"), "Beam": ("#0072b2", "g3_balk"), "CBUSH": ("#56b4e9", "g3_cbush"),
         "Bonded, 13.0 mm cone": ("#009e73", "h133_bonded"), "Bonded, 14.9 mm cone": ("#e69f00", "h149_bonded"),
         "Bonded, 7.5 mm ring": ("#d55e00", "z75_bonded")}
plt.rcParams.update({"font.size": 10, "axes.spines.top": False, "axes.spines.right": False})


def save(fig, name):
    T.spara(fig, OUT / name, dpi=130)
    plt.close(fig)


def label(n):
    return T(SW.get(n, n), n)


def case_label(e):
    return T(KEY[e].replace("ell", "ellt"), e)


# ---------------------------------------------------------------- response fields
D = {n: np.load(R / f"{m}_modal/falt.npz") for n, (_, m) in STYLE.items()}
X, w = D["Solid"]["X"], D["Solid"]["w"]
assert all(np.allclose(d["X"], X) for d in D.values()), "plate meshes differ"
reg = omrade(X)
A6 = u.A6
extra = {"cases": {}, "input_grms": {}}


def response(d, prof, ax):
    fn = d["fn"]
    pf, pv = u.PROF[prof]
    f = u.grid(fn, .01, pf[0], 2000.)
    G = np.exp(np.interp(np.log(f), np.log(pf), np.log(pv)))
    W, wn = 2 * np.pi * f, 2 * np.pi * fn[:, None]
    q = -d["gam"][:, ax, None] * 9810. / (wn**2 - W**2 + .02j * wn * W)
    return f, G, q


for p in u.PROF:
    pf, pv = u.PROF[p]
    f = np.geomspace(pf[0], pf[-1], 20001)
    extra["input_grms"][p] = float(np.sqrt(np.trapezoid(np.exp(np.interp(np.log(f), np.log(pf), np.log(pv))), f)))

fig, ax = plt.subplots(2, 2, figsize=(12, 8))
fig2, ax2 = plt.subplots(2, 2, figsize=(11, 9))
for a, a2, (prof, k, name) in zip(ax.flat, ax2.flat, CASES):
    ut = extra["cases"][name] = {}
    probe = None
    for n, d in D.items():
        f, G, q = response(d, prof, k)
        M = u.spektra(d["s"], q, f, G)
        rms = np.sqrt(M[0])
        TS = np.zeros((len(X), 3, 3))
        for c, (i, j) in enumerate(((0, 0), (1, 1), (2, 2), (0, 1), (1, 2), (0, 2))):
            TS[:, i, j] = TS[:, j, i] = d["T"][:, c]
        ce = C * (1 - np.clip(np.linalg.eigvalsh(TS)[:, 2], 0, .99 * SU) / SU)**K
        dd, ds = dirlik(*(m[reg] for m in M[:4]), ce[reg]), steinberg(*(m[reg] for m in M[:4]), ce[reg])
        if probe is None:       # node of the solid whose RMS is closest to the regional P95
            idx = np.flatnonzero(reg)
            probe = idx[np.argmin(abs(rms[idx] - vp(rms[idx], w[idx])))]
            ut["probe_xyz"] = X[probe].round(2).tolist()
        s = d["s"][:, probe]
        S = np.einsum("mf,mi,ij,nj,nf->f", q, s, A6, s, q.conj(), optimize=True).real * G
        a.loglog(f, S, color=STYLE[n][0], lw=1.6 if n == "Solid" else 1.1, ls="--" if n == "CBUSH" else "-", label=label(n))
        cum = np.concatenate([[0], np.cumsum(np.diff(f) * (S[1:] + S[:-1]) / 2)])
        ut[n] = dict(p95=vp(rms[reg], w[reg]), probe_rms=float(np.sqrt(cum[-1])),
                     share_below_60Hz=float(np.interp(60, f, cum) / cum[-1]), share_above_1400Hz=float(1 - np.interp(1400, f, cum) / cum[-1]),
                     life_ratio_steinberg_dirlik_p95=vp(dd, w[reg]) / vp(ds, w[reg]),
                     life_ratio_steinberg_dirlik_range=[float((dd / ds).min()), float((dd / ds).max())])
        if n in ("Solid", "Beam", "Bonded, 13.0 mm cone"):
            r = np.random.default_rng(0).choice(reg.sum(), 1500, replace=False)
            a2.loglog(1 / dd[r], 1 / ds[r], ".", ms=2.5, color=STYLE[n][0], label=label(n))
    a.set(title=case_label(name), xlabel=T("Frekvens [Hz]", "Frequency [Hz]"), ylabel=T("PSD för von Mises-spänning [MPa²/Hz]", "von Mises stress PSD [MPa²/Hz]"))
    lo = a.get_ylim()[1]
    a.set_ylim(lo * 1e-9, lo)
    a.grid(alpha=.25)
    lim = [min(a2.get_xlim()[0], a2.get_ylim()[0]), max(a2.get_xlim()[1], a2.get_ylim()[1])]
    a2.plot(lim, lim, "k--", lw=1)
    a2.set(title=case_label(name), xlabel=T("Livslängd enligt Dirlik [s]", "Dirlik life [s]"), ylabel=T("Livslängd enligt Steinberg [s]", "Steinberg life [s]"), xlim=lim, ylim=lim)
    a2.grid(alpha=.25)
ax[0, 0].legend(fontsize=8, frameon=False)
ax2[0, 0].legend(fontsize=9, frameon=False, markerscale=5)
save(fig, "stress_psd.png")
save(fig2, "steinberg_dirlik.png")

# ---------------------------------------------------------------- P95 ratio, four cases and two friction values
rec = json.loads(pathlib.Path("rekommendation.json").read_text(encoding="utf-8"))
fig, a = plt.subplots(figsize=(10, 4.6))
mk = dict(zip(KEY.values(), "osD^"))
for i, (n, sw) in enumerate(SW.items()):
    for key, v in rec[sw]["kvoter"]["robust"].items():
        mu, case = key[3:6], key[7:]
        a.plot(v[2], i + (-.13 if mu == "0.2" else .13), mk[case], color=STYLE[n][0], mfc=STYLE[n][0] if mu == "0.2" else "none", ms=7)
a.axvline(1, color="#333", lw=1)
a.set_yticks(range(len(SW)), [label(n) for n in SW])
a.invert_yaxis()
a.set(xlabel=T("Plåtspänning (P95 av RMS von Mises) relativt soliden med låst kontakt", "Plate stress (P95 of RMS von Mises) relative to the solid with frozen contact"),
      title=T("Fylld: µ = 0,2.  Ofylld: µ = 0,1", "Filled: µ = 0.2.  Open: µ = 0.1"))
h = [plt.Line2D([], [], marker=m, ls="", color="#555", label=case_label(e)) for e, m in zip(KEY, "osD^")]
a.legend(handles=h, frameon=False, fontsize=9)
a.grid(axis="x", alpha=.3)
save(fig, "p95_ratio.png")

# ---------------------------------------------------------------- ranking index against cost
fig, ax = plt.subplots(1, 2, figsize=(12, 4.8), sharey=True)
for a, m, t in zip(ax, ("topp", "robust"), (T("Toppmått (ursprunglig definition)", "Peak measures (original definition)"), T("Robusta mått", "Robust measures"))):
    for n in STYLE:
        r = rec[SW.get(n, "Solid")]
        v = r["RI"][m]
        a.errorbar(r["kostnad"]["vagg_s"], v["medel"], yerr=[[v["medel"] - v["min"]], [v["max"] - v["medel"]]], fmt="s" if n == "CBUSH" else "o",
                   mfc="none" if n == "CBUSH" else STYLE[n][0], color=STYLE[n][0], ms=8, capsize=4, label=label(n))
    a.set(xscale="log", xlabel=T("Lösartid, väggtid [s], 8 trådar", "Solver wall-clock time [s], 8 threads"), title=t, ylim=(0, 105))
    a.grid(alpha=.3)
ax[0].set_ylabel(T("Rankningsindex", "Ranking Index"))
ax[0].legend(fontsize=8.5, frameon=False, loc="lower right")
save(fig, "index_cost.png")

# ---------------------------------------------------------------- frozen models against real contact
con = json.loads((R / "forenkling_mot_kontakt.json").read_text(encoding="utf-8"))
SC = {"Solid": "Solid g3, låst", "Beam": "Balk", "CBUSH": "CBUSH", "Bonded, 13.0 mm cone": "Bonded, kon 13,0 mm", "Bonded, 14.9 mm cone": "Bonded, kon 14,9 mm", "Bonded, 7.5 mm ring": "Bonded, ring 7,5 mm"}
fig, a = plt.subplots(figsize=(10, 4.4))
for i, (n, s) in enumerate(SC.items()):
    v = [con[s][f"kvot_r{q}"] for q in ("12.2", "15", "18")]
    b = a.bar(np.arange(3) + (i - 2.5) * .14, v, .13, color=STYLE[n][0], label=T("Solid (låst)", "Solid (frozen)") if n == "Solid" else label(n))
    a.bar_label(b, [f"{q:.2f}" for q in v], fontsize=7.5)
a.axhline(1, color="k", lw=1.2)
a.set_xticks(range(3), [T("r ≤ 12.2 mm"), T("r ≤ 15 mm"), T("r ≤ 18 mm")])
a.set(ylabel=T("P95-spänning / P95 med verklig kontakt", "P95 stress / real-contact P95"), ylim=(0, 2.15))
a.legend(frameon=False, fontsize=8.5, ncol=2)
save(fig, "frozen_vs_contact.png")

# ---------------------------------------------------------------- mesh convergence of the regional measure
G3 = [load(n)["lastfall"] for n in ("g1", "g2", "g3")]
fig, ax = plt.subplots(1, 4, figsize=(14, 3.6))
for a, (e, s) in zip(ax, KEY.items()):
    for n, k in (("Solid", "solid"), ("Beam", "balk"), ("CBUSH", "cbush"), ("Bonded, 13.0 mm cone", "bonded")):
        a.plot(range(3), [g[s][k]["p95"] for g in G3], "o--" if n == "CBUSH" else "o-", color=STYLE[n][0], label=label(n) if k != "bonded" else T("Bonded, solidens kontaktyta", "Bonded, solid's contact area"))
    a.set(title=case_label(e), ylim=(0, None))
    a.set_xticks(range(3), [T("grovt", "coarse"), T("mellan", "medium"), T("fint", "fine")])
    a.grid(axis="y", alpha=.3)
ax[0].set_ylabel(T("P95 av RMS von Mises [MPa]", "P95 of RMS von Mises [MPa]"))
ax[0].legend(fontsize=8, frameon=False)
save(fig, "mesh_convergence.png")

# ---------------------------------------------------------------- fillet and edges
P, P6 = [load(n)["punkter"] for n in ("r1", "r2", "r3")], load("R6")["punkter"]
PT = {"kälradie": ("Under-head fillet", "#0072b2"), "brickans ytterkant": ("Washer outer edge", "#e69f00"), "brickans innerkant": ("Washer inner edge", "#d55e00"),
      "mutterns ytterkant": ("Nut outer edge", "#009e73"), "hålkant mot mutter": ("Hole edge at nut", "#cc79a7")}
fig, ax = plt.subplots(1, 3, figsize=(14, 4.2))
for a, q, t in zip(ax, ("forsp_mises", "last_last", "last_kontakt"), (T("Förspänning", "Preload"), T("Vibrationslast vid 3σ, låst kontakt", "Vibration load at 3σ, frozen contact"),
                                                                   T("Vibrationslast vid 3σ, verklig kontakt", "Vibration load at 3σ, real contact"))):
    for k, (n, c) in PT.items():
        a.plot(range(3), [p[k][q][0] for p in P], "o-", color=c, label=T(k[0].upper() + k[1:], n))
        a.plot(3, P6[k][q][0], "D", color=c, mfc="none")
    a.set_xticks(range(4), [T("grovt", "coarse"), T("mellan", "medium"), T("fint", "fine"), T("0,6 mm kanter\n(mellan)", "0.6 mm edges\n(medium)")])
    a.set(title=t, ylabel=T("Högsta von Mises-spänning [MPa]", "Peak von Mises stress [MPa]"), ylim=(0, None))
    a.grid(alpha=.3)
ax[0].axhline(940, color="#555", ls="--", lw=1)
ax[0].text(0, 955, T("sträckgräns 940 MPa", "yield strength 940 MPa"), fontsize=8, color="#555")
ax[1].legend(fontsize=8.5, frameon=False)
save(fig, "fillet_convergence.png")


# ---------------------------------------------------------------- section through the meshes
def section(path, half):
    N, on, cur, P, F, c = {}, None, [], [], [], dict(LP="#c9d6e2", UP="#dfe7ee", NUT="#e9c9a8", WA="#f0dcae", BOLT="#b9c7b0")
    for ln in open(path):
        if ln[0] == "*":
            on = "N" if ln.startswith("*NODE,NSET=NALL") else "E" if ln.startswith("*ELEMENT,TYPE=C3D20") else None
            b = ln.split("ELSET=")[1].strip() if on == "E" else None
            continue
        if on == "N":
            v = ln.split(",")
            N[int(v[0])] = [float(x) for x in v[1:4]]
        elif on == "E":
            cur += [int(x) for x in ln.split(",") if x.strip()]
            if len(cur) == 21:
                n, cur = cur[1:], []
                for f, m in (((0, 1, 5, 4), (8, 17, 12, 16)), ((1, 2, 6, 5), (9, 18, 13, 17)), ((2, 3, 7, 6), (10, 19, 14, 18)), ((3, 0, 4, 7), (11, 16, 15, 19))):
                    A = np.array([N[n[j]] for q in zip(f, m) for j in q])
                    if np.all(abs(A[:, 2]) < 1e-6) and abs(A[:, 0]).max() < 26 and (not half or A[:, 0].min() >= 0):
                        P.append(A[:, :2])
                        F.append(c[b])
    return P, F


g, h = section(R / "g3_solid_modal/model.inp", False), section(R / "r3_solid_forsp2/model.inp", True)
fig, ax = plt.subplots(1, 2, figsize=(13, 6), gridspec_kw=dict(width_ratios=[1.25, 1]))
for a, (P_, F_), l in zip(ax, (g, h), ((-24, 24, -17, 26), (4.6, 8, 17.8, 21))):
    a.add_collection(PolyCollection(P_, facecolor=F_, edgecolor="#33475b", lw=.35))
    a.set(xlim=l[:2], ylim=l[2:], xlabel=T("x [mm]"), ylabel=T("y [mm]"))
    a.set_aspect("equal")
x, y = np.meshgrid(np.linspace(-18, 18, 721), np.linspace(1.217, 18.137, 340))
q = abs(x)
m = (q >= 5.5) & (np.minimum(np.hypot(q - 10, y - 1.217), np.hypot(q - 10, y - 18.137)) >= 1.5) & ~((q > 12) & (abs(y - 9.677) < 1.5))
ax[0].contourf(x, y, m, levels=[.5, 1.5], colors=["#2a78d6"], alpha=.3)
ax[0].set_title(T("(a) Referenssoliden, fint nät. Utvärderat område i blått", "(a) Reference solid, fine mesh. Evaluated region in blue"))
ax[1].set_title(T("(b) Modell med verkliga radier: kälradie och brickans kant", "(b) Model with real radii: head fillet and washer edge"))
save(fig, "mesh_section.png")

# ---------------------------------------------------------------- original against revised life ratios
O = {"Beam": [.848, .598, .296, .696], "CBUSH": [.264, .101, .329, .151], "Bonded": [.073, .139, .0259, .0099]}
g3, h1 = load("g3")["lastfall"], load("h133")["lastfall"]
N = {"Beam": [g3[s]["balk"]["kvot_liv95"] for s in KEY.values()], "CBUSH": [g3[s]["cbush"]["kvot_liv95"] for s in KEY.values()], "Bonded": [h1[s]["bonded"]["kvot_liv95"] for s in KEY.values()]}
fig, ax = plt.subplots(1, 2, figsize=(12, 4.2), sharey=True)
for a, V, t in zip(ax, (O, N), (T("Ursprungligt examensarbete (minsta nodliv)", "Original thesis (minimum nodal life)"),
                            T("Reviderat (liv vid skadans P95; bonded = kon 13,0 mm)", "Revised (life at P95 of damage; bonded = 13.0 mm cone)"))):
    for i, (n, v) in enumerate(V.items()):
        b = a.bar(np.arange(4) + (i - 1) * .27, v, .25, color=STYLE[n if n != "Bonded" else "Bonded, 13.0 mm cone"][0], label=label(n))
        a.bar_label(b, [f"{q:.2g}" for q in v], fontsize=8)
    a.axhline(1, color="k", lw=1)
    a.set(yscale="log", ylim=(5e-3, 6), title=t)
    a.set_xticks(range(4), [T(KEY[e].replace("ell", "ellt").replace(" ", "\n"), e.replace(" ", "\n")) for e in KEY])
ax[0].set_ylabel(T("Livslängd relativt studiens egen solid", "Life relative to the study's own solid"))
ax[0].legend(frameon=False, fontsize=9, ncol=3, loc="upper center")
save(fig, "original_vs_revised.png")

(OUT / "extra.json").write_text(json.dumps(extra, indent=1), encoding="utf-8", newline="\n")
print(json.dumps(extra, indent=None))
