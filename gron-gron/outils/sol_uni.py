#!/usr/bin/env python3
"""Sol plus uniforme (Gaël, 26/12) : ce qui n'arrête pas Gron Gron devient pâle et plat, sans contour noir.

python3 outils/sol_uni.py [dossier des images d'origine]     (par défaut v14.4/images, les images d'avant)
Règle : contour noir net dans la salle = ça bloque, ou ça se casse (pots, fleurs). Le reste se fond dans le sol.
Écrit images/decors_0.png à decors_5.png, et les morceaux de sol sous les fleurs dans sprites.png et sprites_5.png.
À lancer après outils/images.py et outils/chapitre5.py, avec un dossier où leurs images ont été copiées : jamais deux fois
de suite sur les mêmes images, sinon tout pâlit deux fois.
"""
import json
import sys
from collections import Counter
from pathlib import Path

from PIL import Image

JEU = Path(__file__).resolve().parent.parent
L, H, E = 256, 192, 1.5
PALE = 0.2  # ce qui reste du dessin quand on marche dessus
ZONE = (20, 41, 236, 174)  # l'intérieur de la salle, en pixels de l'image (1 pixel = 1,5 unité du jeu)
BORD = 12  # le chemin des portes se fond peu à peu sur cette longueur

# Exceptions, en unités du jeu : salle -> [(x0, y0, x1, y1, part gardée)]. 1 = intact (ça bloque, ou c'est le décor
# principal de la salle), 0 = enlevé (on aurait dit un obstacle, et on passait à travers).
BOITES = {
    "p_marais": [(45, 85, 132, 142, 0.6), (200, 70, 285, 112, 0.6), (250, 135, 350, 192, 0.6), (120, 185, 200, 232, 0.6)],
    "p_nid": [(105, 105, 280, 222, 1)],
    "c1_D1": [(172, 108, 216, 150, 1), (134, 150, 250, 196, 1)],
    "c1_G2": [(45, 85, 132, 142, 0.6), (200, 70, 285, 112, 0.6), (250, 135, 350, 192, 0.6), (120, 185, 200, 232, 0.6)],
    "c2_G1": [(166, 108, 220, 150, 1), (132, 150, 252, 198, 1)],
    "c2_D1": [(180, 112, 268, 154, 0.6)],
    "c2_D2": [(180, 190, 268, 228, 0.6)],
    "c3_D1": [(92, 115, 146, 170, 0.35)],
    "c3_D2": [(68, 82, 158, 122, 0.45), (68, 122, 172, 146, 0), (210, 178, 322, 234, 0.45)],
    "c3_D3": [(40, 55, 290, 80, 0)],
    "c3_G2": [(50, 70, 104, 113, 0), (200, 68, 250, 108, 0), (280, 92, 332, 132, 0), (102, 174, 152, 212, 0)],
    "c3_G3": [(165, 128, 220, 182, 0.35)],
    "c4_G3": [(0, 0, 384, 288, 0.45)],
    "c4_M3": [(0, 176, 384, 288, 1), (0, 150, 384, 176, 1)],
    "c4_D3": [(272, 60, 384, 288, 1)],
    "c4_D2": [(105, 70, 300, 262, 0.3)],
    "c4_D1": [(50, 95, 128, 124, 0.6), (270, 78, 330, 132, 0.5), (106, 210, 168, 238, 0.6), (220, 190, 312, 226, 0.6)],
    "c5_M2": [(306, 182, 326, 195, 1), (296, 195, 336, 205, 1), (286, 205, 346, 216, 1), (276, 216, 356, 250, 1), (240, 50, 280, 78, 1)],
    "c5_G2": [(64, 52, 118, 106, 1), (240, 66, 296, 118, 1), (118, 174, 170, 218, 1)],
    "c5_G3": [(46, 40, 110, 86, 1), (110, 54, 142, 84, 0), (240, 60, 281, 86, 0), (281, 40, 342, 86, 1)],
    "c5_M1": [(210, 60, 242, 94, 0), (30, 110, 64, 140, 0), (195, 226, 224, 256, 0), (228, 226, 256, 256, 0)],
    "c5_G1": [(70, 40, 116, 84, 1), (270, 40, 318, 84, 1), (138, 90, 164, 120, 0), (192, 60, 220, 86, 0), (34, 118, 62, 142, 0),
              (134, 166, 162, 192, 0), (66, 192, 134, 236, 0), (236, 166, 266, 194, 0), (310, 134, 334, 150, 0),
              (310, 188, 338, 216, 0), (274, 230, 300, 258, 0), (18, 146, 366, 170, 0.45)],
    "c5_D2": [(76, 94, 98, 134, 1), (270, 94, 296, 134, 1), (0, 136, 384, 192, 1)],
    "c5_D1": [(0, 0, 384, 78, 1)],
    "c5_M3": [(74, 84, 312, 236, 0.5)],
    "c5_D3": [(74, 40, 106, 86, 1), (308, 40, 340, 86, 1), (128, 80, 336, 228, 0.6)],
}
# la falaise se voit de côté, elle n'a pas de sol ; les pistes du troupeau (c1_M2) guident ; les herbes hautes cachent
INTACTES = {"p_falaise", "c1_M2", "herbes", "herbes_ete"}


def lum(c):
    return 0.3 * c[0] + 0.59 * c[1] + 0.11 * c[2]


def ecart(a, b):
    return sum(abs(x - y) for x, y in zip(a, b))


def melange(base, c, k):
    return tuple(round(b + (x - b) * k) for b, x in zip(base[:3], c[:3])) + tuple(c[3:])


def forme(px, sol, fleur, cases):
    """Pixels de la fleur : ceux qui changent quand on compare avec le morceau de sol propre rangé dans la planche des sprites."""
    x, y, l, h, i, *_ = fleur
    a, b = cases[i][:2]
    return {(x + u, y + v) for u in range(l) for v in range(h) if ecart(px[x + u, y + v][:3], sol[a + u, b + v][:3]) > 30}


def murs(px, base):
    """Bouts de mur qui dépassent dans la zone : morceaux contrastés, touchant le bord et restant tout près de lui."""
    x0, y0, x1, y1 = ZONE
    garde, vu = set(), set()
    for x in range(x0, x1):
        for y in range(y0, y1):
            if (x, y) in vu or not (x in (x0, x1 - 1) or y in (y0, y1 - 1)) or lum(px[x, y]) > 60 and ecart(px[x, y], base) < 150:
                continue
            tas, file = set(), [(x, y)]
            while file:
                a, b = file.pop()
                if (a, b) in tas or not (x0 <= a < x1 and y0 <= b < y1) or px[a, b] == base:
                    continue
                if not (a < x0 + 7 or a >= x1 - 7 or b < y0 + 8 or b >= y1 - 7):
                    continue
                tas.add((a, b))
                file += [(a + 1, b), (a - 1, b), (a, b + 1), (a, b - 1)]
            vu |= tas
            if any(lum(px[p]) < 48 or p[1] == y0 for p in tas):
                garde |= tas
    return garde


def salle(im, nom, fleurs, sol, cases):
    """Pâlit l'image d'une salle ; rend la couleur de son sol."""
    x0, y0, x1, y1 = ZONE
    px, src = im.load(), im.copy().load()
    base = Counter(src[x, y] for x in range(x0, x1) for y in range(y0, y1)).most_common(1)[0][0]
    intact = murs(src, base)
    for f in fleurs:
        intact |= forme(src, sol, f, cases)
    boites = [([v / E for v in b[:4]], b[4]) for b in BOITES.get(nom, [])]
    intact -= {(x, y) for (a, b, d, e), part in boites if part == 0 for x, y in intact if a <= x < d and b <= y < e}
    for x in range(x0, x1):
        for y in range(y0, y1):
            if (x, y) in intact:
                continue
            c, k = src[x, y], PALE
            for (a, b, d, e), part in boites:
                if a <= x < d and b <= y < e:
                    k = part
                    break
            else:
                # chemin d'une porte, à gauche, à droite ou en bas
                bord = min(x - x0, x1 - 1 - x) if abs(y - 107) < 20 else y1 - 1 - y if abs(x - 128) < 24 else BORD
                if bord < BORD and lum(c) >= 48:
                    k = 1 - bord / BORD * (1 - PALE)
            px[x, y] = melange(base, c, k)
    # ce qu'on enlève peut dépasser un peu au-dessus de la zone
    for (a, b, d, e), part in boites:
        if part == 0:
            for x in range(round(a), round(d)):
                for y in range(max(38, round(b)), y0):
                    px[x, y] = base
    return base


def main():
    source = Path(sys.argv[1]) if len(sys.argv) > 1 else JEU / "v14.4/images"
    texte = (JEU / "graphismes-donnees.js").read_text()
    D = json.loads(texte[texte.index("{"): texte.rindex("}") + 1])
    planches = {n: Image.open(source / f"decors_{n}.png").convert("RGBA") for n in range(6)}
    fonds = [Image.open(source / f"{n}.png").convert("RGBA").load() for n in ("sprites", "sprites_5")]
    cases = [D["sprites"]["sol_fleurs"], D["sprites5"]["sol_fleurs5"]]
    sol = {}  # morceau de sol sous une fleur -> couleur du sol de sa salle
    for nom, (n, i) in D["salles"].items():
        if nom in INTACTES:
            continue
        boite = (0, i * H, L, i * H + H)
        im = planches[n].crop(boite)
        fl = D["fleurs"].get(nom, [])
        c5 = nom.startswith("c5_")
        base = salle(im, nom, fl, fonds[c5], cases[c5])
        planches[n].paste(im, boite)
        for f in fl:
            sol.setdefault((c5, f[4]), base)
    for n, im in planches.items():
        im.save(JEU / f"images/decors_{n}.png", optimize=True)
    for c5, nom in ((False, "sprites"), (True, "sprites_5")):
        im = Image.open(source / f"{nom}.png").convert("RGBA")
        px = im.load()
        for i, (x, y, l, h) in enumerate(cases[c5]):
            if (c5, i) not in sol:
                continue
            for a in range(x, x + l):
                for b in range(y, y + h):
                    if px[a, b][3]:
                        px[a, b] = melange(sol[c5, i], px[a, b], PALE)
        im.save(JEU / f"images/{nom}.png", optimize=True)


if __name__ == "__main__":
    main()
