"""Décors des salles (256 x 192 pixels du pack = 384 x 288 dans le jeu), assemblés avec les tuiles du pack.

1 pixel du pack = 1,5 unité du jeu. Zone où l'on marche : x de 21 à 235, y de 44 à 171.
"""
import math
import random
from pathlib import Path

from PIL import Image

import betes
from crayon import Dessin, recolore, rgb

L, H = 256, 192
PACK = None
_images = {}


def tuile(nom, x, y, l=1, h=1):
    """Morceau d'un jeu de tuiles, en cases de 16 pixels."""
    if nom not in _images:
        _images[nom] = Image.open(PACK / "Backgrounds/Tilesets" / (nom + ".png")).convert("RGBA")
    return _images[nom].crop((x * 16, y * 16, (x + l) * 16, (y + h) * 16))


def nature(x, y, l=1, h=1):
    return tuile("TilesetNature", x, y, l, h)


def u(v):
    """Unités du jeu vers pixels du pack."""
    return round(v / 1.5)


class Salle:
    def __init__(self, theme, graine=1):
        self.im = Image.new("RGBA", (L, H))
        self.r = random.Random(graine)
        self.t = theme
        self.t["sol"](self)

    def pose(self, im, x, y, miroir=False):
        x, y = round(x), round(y)
        if miroir:
            im = im.transpose(Image.Transpose.FLIP_LEFT_RIGHT)
        if x + im.width > 0 and y + im.height > 0 and x < L and y < H:
            c = im.crop((max(0, -x), max(0, -y), im.width, im.height))
            self.im.alpha_composite(c, (max(0, x), max(0, y)))

    def pied(self, im, cx, by):
        """Pose une image par le milieu de son pied."""
        self.pose(im, cx - im.width / 2, by - im.height)

    def pave(self, im, x0=0, y0=0, x1=L, y1=H):
        for y in range(y0, y1, im.height):
            for x in range(x0, x1, im.width):
                self.pose(im.crop((0, 0, min(im.width, x1 - x), min(im.height, y1 - y))), x, y)

    def cadre9(self, jeu, x, y, l, h):
        """Rectangle de terrain : jeu(i, j) donne les 9 tuiles, l et h en cases (au moins 2)."""
        for j in range(h):
            for i in range(l):
                a = 0 if i == 0 else 2 if i == l - 1 else 1
                b = 0 if j == 0 else 2 if j == h - 1 else 1
                self.pose(jeu(a, b), x + i * 16, y + j * 16)

    def terre(self, x, y, l, h):
        self.cadre9(self.t["terre"], x, y, l, h)

    def seme(self, choix, n, marge=6, evite=()):
        """Petits détails posés au hasard dans la zone de jeu."""
        faits = list(evite)
        for _ in range(n * 12):
            if n <= 0:
                break
            x, y = self.r.randint(24 + marge, 232 - marge), self.r.randint(50, 168)
            if any(abs(x - a) < 20 and abs(y - b) < 15 for a, b in faits):
                continue
            faits.append((x, y))
            self.pied(self.r.choice(choix), x, y + 6)
            n -= 1

    def foret(self, sorties="", haut=True, cotes="GD", bas=True):
        """Murs d'arbres (ou de rochers) sur les quatre côtés ; sorties : lettres parmi L R D."""
        a, liste, r = self.t["arbres"], [], self.r
        larg = 32
        for cote, dx in (("G", 0), ("D", 1)):
            if cote not in cotes:
                continue
            for col, x in ((0, -24), (1, -13)):
                X = x if not dx else L - x - larg
                ouvert = ("L" if not dx else "R") in sorties
                y = 38 + col * 9
                while y < 212:
                    if not (ouvert and 97 < y + 8 and y - 26 < 119):
                        liste.append((X + r.randint(-1, 1), y))
                    y += 18
                if ouvert:
                    liste += [(X, 95), (X, 148)]
        if haut:
            for rang, by in ((0, 22), (1, 40)):
                for i in range(-1, 11):
                    liste.append((i * 25 + (12 if rang else 0) - 8 + r.randint(-1, 1), by + r.randint(-1, 1)))
        if bas:
            for i in range(-1, 11):
                x = i * 25 + r.randint(-1, 1)
                if "D" in sorties and x + larg > 116 and x < 140:
                    continue
                liste.append((x, 206 + r.randint(0, 1)))
            if "D" in sorties:
                liste += [(84, 206), (140, 206)]
        dernier = None
        for x, by in sorted(liste, key=lambda q: q[1]):
            im = r.choice([i for i in a if i is not dernier] or a)
            dernier = im
            self.pose(im, x + (larg - im.width) / 2, by - im.height)

    def chemins(self, sorties):
        if "L" in sorties:
            self.terre(-16, 91, 3, 2)
        if "R" in sorties:
            self.terre(L - 32, 91, 3, 2)
        if "D" in sorties:
            self.terre(112, 164, 2, 3)

    def mare(self, cx, cy, rx, ry, tons=("#965340", "#ffffff", "#79b8ce", "#71ddee")):
        """Mare ovale : bord de terre, écume, eau en deux tons."""
        for y in range(int(cy - ry) - 3, int(cy + ry) + 4):
            for x in range(int(cx - rx) - 3, int(cx + rx) + 4):
                if not (0 <= x < L and 0 <= y < H):
                    continue
                a = math.atan2(y - cy, x - cx)
                k = 1 + 0.05 * math.sin(a * 5 + cx) + 0.04 * math.sin(a * 8 + cy)
                d = lambda m: ((x + 0.5 - cx) / ((rx + m) * k)) ** 2 + ((y + 0.5 - cy) / ((ry + m) * k)) ** 2
                c = tons[3] if d(-3) <= 1 else tons[2] if d(-1.4) <= 1 else tons[1] if d(0) <= 1 else tons[0] if d(1.6) <= 1 else None
                if c:
                    self.im.putpixel((x, y), rgb(c))
        for i in range(max(2, int(rx / 5))):
            x, y = cx + self.r.uniform(-0.6, 0.6) * rx, cy + self.r.uniform(-0.5, 0.5) * ry
            for k in range(4):
                self.im.putpixel((int(x) + k, int(y)), rgb("#ffffff" if k in (1, 2) else tons[2]))


# ---------------------------------------------------------------- thèmes
def _sol(fond, details, n, dy=0):
    def f(s):
        s.pave(fond)
        for _ in range(n):
            s.pose(s.r.choice(details), s.r.randrange(0, 16) * 16, s.r.randrange(2, 12) * 16)
    return f


def prepare(pack):
    global PACK
    PACK = Path(pack)
    F = lambda x, y, l=1, h=1: tuile("TilesetFloor", x, y, l, h)
    W_ = lambda x, y, l=1, h=1: tuile("TilesetWater", x, y, l, h)
    herbe = W_(0, 11)
    # herbe d'été, plus dorée, pour le néolithique
    ete = {"#adbc3a": "#c9bb45", "#a8a129": "#b59a2c", "#74a334": "#9a9a2e", "#4a7f4b": "#6f7f3c", "#345a52": "#4d6440"}
    dore = lambda im: recolore(im, ete)
    pierre = {"#adbc3a": "#657766", "#a8a129": "#56675a", "#d3865f": "#7d8d7e", "#bd7959": "#6f8071"}
    t = {}
    t["herbe"] = dict(
        sol=_sol(herbe, [F(i, 12) for i in (1, 2, 3, 4)] + [F(2, 11), F(3, 11)], 46),
        terre=lambda i, j: F(i, 7 + j),
        arbres=[nature(0, 0, 2, 2), nature(2, 0, 2, 2), nature(0, 0, 2, 2), nature(16, 0, 2, 2)],
        plantes=[nature(i, 10) for i in (3, 8, 9)] + [nature(i, 11) for i in (0, 2, 3, 6, 8, 9)])
    t["ete"] = dict(
        sol=_sol(dore(herbe), [dore(F(i, 12)) for i in (1, 2, 3, 4)], 46),
        terre=lambda i, j: dore(F(i, 7 + j)),
        arbres=[dore(nature(0, 0, 2, 2)), nature(0, 0, 2, 2), dore(nature(18, 0, 2, 2)), dore(nature(6, 0, 2, 2))],
        plantes=[dore(nature(i, 10)) for i in (3, 8, 9)] + [dore(nature(8, 11))] + [nature(i, 11) for i in (0, 1, 2)])
    neige = F(1, 19).crop((0, 0, 1, 1)).resize((16, 16))
    t["neige"] = dict(
        sol=_sol(neige, [F(i, 19) for i in (1, 2, 3, 4)], 40),
        terre=lambda i, j: F(i, 14 + j),
        arbres=[nature(8, 0, 2, 2), nature(10, 0, 2, 2), nature(10, 0, 2, 2), nature(12, 0, 2, 2)],
        plantes=[nature(i, 12) for i in (6, 9, 9, 11, 11)])
    # sable : on échange le clair et le foncé, pour un sol clair et des taches foncées
    ech = {"#ffad5d": "#ffcb8d", "#ffcb8d": "#ffb56a", "#ffbc75": "#ffb56a", "#ef914f": "#f0aa66"}
    sable = lambda im: recolore(im, ech)
    t["sable"] = dict(
        sol=_sol(W_(0, 5), [sable(F(i, 5)) for i in (1, 2, 3, 4)], 40),
        terre=lambda i, j: sable(F(i, j)),
        arbres=[nature(13, 8, 2, 2), nature(15, 10, 2, 2), nature(15, 12, 2, 2)],
        plantes=[tuile("TilesetReliefDetail", 0, 3), tuile("TilesetReliefDetail", 4, 5)])
    palme = tuile("TilesetDesert", 10, 10, 2, 2)
    t["nil"] = dict(
        sol=_sol(W_(0, 5), [sable(F(i, 5)) for i in (1, 2, 3, 4)], 30),
        terre=lambda i, j: recolore(F(i, 7 + j), {"#adbc3a": "#ffcb8d", "#a8a129": "#f0aa66", "#d3865f": "#adbc3a", "#bd7959": "#a8a129"}),
        arbres=[palme, tuile("TilesetDesert", 12, 10, 2, 2), nature(0, 0, 2, 2)],
        plantes=[nature(i, 10) for i in (3, 4, 5, 7)])
    dalle = tuile("TilesetVolcano", 0, 3)
    t["grotte"] = dict(
        sol=_sol(dalle, [dalle], 1),
        terre=lambda i, j: recolore(F(i, 7 + j), pierre),
        arbres=[nature(17, 8, 2, 2), nature(15, 14, 2, 2), nature(15, 16, 2, 2)],
        plantes=[tuile("TilesetReliefDetail", 0, 0), tuile("TilesetReliefDetail", 0, 2)])
    chair = {"#adbc3a": "#cf736d", "#74a334": "#b1485a", "#4a7f4b": "#8f3e56", "#345a52": "#5e2a44", "#e46d3a": "#8f3e56", "#965746": "#5e2a44",
             "#a8a129": "#b1485a", "#d3865f": "#b1485a", "#bd7959": "#8f3e56"}
    t["ventre"] = dict(
        sol=_sol(recolore(herbe, chair), [recolore(F(i, 12), chair) for i in (1, 2, 3, 4)], 46),
        terre=lambda i, j: recolore(F(i, 7 + j), chair),
        arbres=[recolore(nature(0, 0, 2, 2), chair), recolore(nature(16, 0, 2, 2), chair)], plantes=[])
    THEMES.update(t)


THEMES = {}


# ---------------------------------------------------------------- objets dessinés
def menhir(l, h):
    return nature(21, 14, 2, 3).crop((0, 0, 32, 48)) if h > 40 else nature(15, 14, 2, 2)


def cloture(n):
    d = Dessin(n * 10 + 4, 13)
    for i in range(n * 10 + 2):
        d.pts([(i + 1, 3), (i + 1, 8)], "O")
        d.pts([(i + 1, 4), (i + 1, 9)], "B")
        d.pts([(i + 1, 2), (i + 1, 5), (i + 1, 7), (i + 1, 10)], "o")
    for i in range(n + 1):
        d.rect(i * 10, 0, 4, 13, "o")
        d.rect(i * 10 + 1, 1, 2, 11, "f")
        d.rect(i * 10 + 2, 2, 1, 10, "R")
    return d.im


def hutte(feu=False):
    """Maison du néolithique : murs de torchis, toit de chaume."""
    d = Dessin(48, 38)
    d.rect(4, 20, 40, 17, "o")
    d.rect(5, 20, 38, 16, "Y")
    d.rect(5, 32, 38, 4, "j")
    for x in (10, 34, 41):
        d.rect(x, 20, 2, 16, "B")
    for x, y in ((14, 24), (30, 28), (37, 25), (7, 28), (31, 23)):
        d.rect(x, y, 2, 1, "j")
    d.rect(18, 22, 12, 15, "o")
    d.rect(19, 23, 10, 13, "N")
    d.rect(17, 21, 14, 2, "B")
    d.poly([(9, 1), (39, 1), (48, 21), (0, 21)], ("j", "Y", "y"), coupe=(-0.6, 0.5))
    r = random.Random(3)
    for y in range(3, 21, 3):
        for x in range(2, 47, 2):
            if d.im.getpixel((x, y))[:3] not in ((20, 27, 27), (0, 0, 0)) and r.random() < 0.6:
                d.pts([(x, y), (x, y + 1)], "j" if y < 16 else "b")
    d.rect(9, 1, 30, 1, "W")
    if feu:
        for x, h in ((10, 11), (17, 15), (25, 10), (33, 14), (39, 8)):
            d.poly([(x - 4, 13), (x, 13 - h), (x + 4, 13), (x, 17)], ("R", "O", "O"), "a")
            d.poly([(x - 2, 14), (x, 13 - h * 0.4), (x + 2, 14), (x, 16)], ("z", "z", "y"), False)
    return d.im


def pyramide(h):
    d = Dessin(h * 2 + 2, h + 1)
    for y in range(h):
        for x in range(h - y - 1, h + 1):
            d.pt(x + 0, y + 0, None)
        for x in range(h - y, h + y + 1):
            d.pt(x, y, ("y" if (y % 5) else "Y") if x < h + y * 0.25 else ("j" if y % 5 else "b"))
        d.pt(h - y - 1, y, "o")
        d.pt(h + y + 1, y, "o")
    d.rect(0, h, h * 2 + 2, 1, "o")
    return d.im


def epaisseur(s, y, t):
    """Falaise du haut : t = tuiles de Relief (ligne de départ)."""
    haut = tuile("TilesetRelief", 5, t)
    mil = tuile("TilesetRelief", 5, t + 1)
    bas = tuile("TilesetRelief", 5, t + 2)
    for x in range(0, L, 16):
        s.pose(mil, x, y - 48)
        s.pose(mil, x, y - 32)
        s.pose(bas, x, y - 16)
        if y - 40 >= 0:
            s.pose(haut, x, y - 40)


def rocher(v):
    """Rocher à facettes (20 x 17), à la taille des rochers du jeu."""
    d = Dessin(20, 17)
    if v:
        d.poly([(4, 2), (13, 1), (18, 6), (19, 13), (16, 16), (3, 16), (1, 10)], ("S", "s", "s"), coupe=(-9, 9))
        clair, sombre = [(4, 2), (13, 1), (15, 5), (6, 8), (2, 9)], [(15, 5), (18, 7), (18, 13), (16, 15), (11, 15), (13, 10)]
    else:
        d.poly([(7, 1), (14, 2), (19, 9), (18, 15), (3, 16), (1, 11), (3, 5)], ("S", "s", "s"), coupe=(-9, 9))
        clair, sombre = [(7, 1), (12, 2), (9, 8), (3, 10), (3, 5)], [(14, 4), (18, 9), (17, 14), (9, 15), (12, 9)]
    d.poly(clair, ("l", "l", "l"), False)
    d.poly(sombre, ("S", "S", "S"), False)
    d.pts([(5, 12), (6, 13), (7, 13)] if v else [(4, 13), (5, 13), (10, 11)], "S")
    return d.im


def nid(s):
    r = random.Random(5)
    cx, cy = 128, u(166)
    d = Dessin(L, H)
    for k in range(2):
        for i in range(90):
            a = i / 90 * 6.283 + r.uniform(-0.05, 0.05)
            q = 46 + r.uniform(-5, 5) + (3 if k else 0)
            x, y = cx + math.cos(a) * q, cy + math.sin(a) * q * 0.62
            b, n = a + 1.57 + r.uniform(-0.35, 0.35), r.randint(5, 9)
            d.boudin([(x - math.cos(b) * n, y - math.sin(b) * n * 0.62), (x + math.cos(b) * n, y + math.sin(b) * n * 0.62)],
                     (2, 1.4), r.choice([("B", "b", "j"), ("m", "B", "b"), ("b", "j", "Y")]), "o")
    fond = Dessin(L, H)
    fond.rond(cx, cy, 46, 28, ("b", "j", "Y"), "o", coupe=(-0.75, 0.75))
    for _ in range(90):
        a, q = r.uniform(0, 6.283), math.sqrt(r.random())
        fond.rect(int(cx + math.cos(a) * q * 42), int(cy + math.sin(a) * q * 25), 3, 1, r.choice("Yb"))
    s.im.alpha_composite(fond.im)
    s.im.alpha_composite(d.im)
    for x, y in ((117, 106), (138, 112), (126, 119)):
        o = Dessin(9, 11)
        o.rond(4.5, 5.5, 3.4, 4.4, ("L", "W", "w"))
        o.pts([(3, 4), (5, 7), (6, 5)], "j")
        s.pied(o.im, x, y + 5)


def vaisseau(ouvert):
    """Flanc du vaisseau, en haut de la salle (16 à 240, hauteur 37)."""
    d = Dessin(L, 40)
    d.rect(16, 0, 224, 38, "o")
    d.rect(17, 0, 222, 36, "S")
    d.rect(17, 0, 222, 5, "u")
    d.rect(17, 5, 222, 1, "o")
    d.rect(17, 29, 222, 1, "o")
    d.rect(17, 30, 222, 6, "n")
    for x in range(17, 239, 28):
        d.rect(x, 6, 1, 23, "o")
        d.rect(x + 1, 6, 1, 23, "u")
        for y in (8, 26):
            d.pts([(x + 3, y), (x + 25, y)], "L")
        d.rect(x + 12, 32, 4, 2, "z" if (x // 28) % 2 else "r")
        d.pt(x + 12, 32, "w")
    for cx in (64, 192):
        d.rond(cx, 17.5, 8, 8, ("n", "u", "L"))
        d.rond(cx, 17.5, 5.5, 5.5, ("D", "E", "e"))
        d.pts([(cx - 3, 14), (cx - 2, 14), (cx - 3, 15)], "w")
    d.rect(107, 3, 42, 35, "o")
    d.rect(108, 4, 40, 33, "L")
    if ouvert:
        d.rect(111, 7, 34, 30, "e")
        d.rect(114, 10, 28, 27, "w")
        d.rect(111, 7, 34, 1, "o")
    else:
        d.rect(111, 7, 34, 30, "u")
        d.rect(111, 7, 34, 2, "L")
        d.rect(127, 7, 2, 30, "o")
        d.rect(111, 24, 34, 1, "S")
        d.rect(121, 17, 4, 4, "r")
        d.rect(131, 17, 4, 4, "r")
        d.pts([(121, 17), (131, 17)], "w")
    d.rect(16, 37, 224, 1, "o")
    return d.im


def porte():
    """Passage ouvert en haut : marches de pierre entre deux buissons (48 x 43)."""
    d = Dessin(48, 43)
    d.rect(7, 0, 34, 42, "o")
    d.rect(8, 0, 32, 6, "N")
    for i in range(6):
        y = 6 + i * 6
        d.rect(8, y, 32, 5, "s")
        d.rect(8, y, 32, 2, "l")
        d.rect(8, y + 4, 32, 1, "S")
        d.rect(8, y + 5, 32, 1, "o")
        d.pts([(12 + (i * 11) % 22, y + 2), (13 + (i * 11) % 22, y + 3)], "S")
    for x in (3, 39):
        for y in (4, 17, 30):
            d.rond(x + 3, y + 5, 5, 6, ("S", "s", "l"))
    return d.im


def barricade(vertical):
    b = nature(5, 8)
    if vertical:
        im = Image.new("RGBA", (18, 32))
        for y in (0, 13):
            im.alpha_composite(b, (1, y))
        return im
    im = Image.new("RGBA", (32, 16))
    for x in (0, 16):
        im.alpha_composite(b, (x, 0))
    return im


def couronne(theme):
    """Feuillage du grand arbre (107 x 73), sans le tronc."""
    boule = THEMES[theme]["arbres"][0 if theme != "neige" else 3].crop((0, 0, 32, 25))
    im = Image.new("RGBA", (107, 74))
    r = random.Random(4)
    pts = [(20, 0), (54, 0), (36, -4), (4, 14), (70, 13), (28, 12), (50, 12), (12, 28), (62, 28), (36, 27), (2, 34), (74, 34), (22, 43), (52, 43), (37, 46)]
    for x, y in sorted(pts, key=lambda q: q[1]):
        im.alpha_composite(boule, (x, max(0, y)))
    for _ in range(16):
        x, y = r.randint(16, 90), r.randint(8, 58)
        if im.getpixel((x, y))[3]:
            for i, j, c in ((0, 0, "r"), (1, 0, "r"), (0, 1, "a"), (1, 1, "a"), (0, 0, "w")):
                im.putpixel((x + i, y + j), rgb(c))
    return im


def tronc(s):
    d = Dessin(L, H)
    d.rond(128, 117, 38, 13, ("#2b3631",) * 3, False)
    om = d.im
    om.putalpha(om.getchannel("A").point(lambda a: 70 if a else 0))
    s.im.alpha_composite(om)
    d = Dessin(L, H)
    d.poly([(121, 76), (135, 76), (136, 108), (143, 119), (132, 116), (128, 121), (122, 116), (113, 119), (120, 108)], ("a", "B", "O"), coupe=(-2, 0.75))
    for x, y0, y1 in ((124, 80, 104), (128, 84, 112), (132, 80, 100)):
        d.rect(x, y0, 1, y1 - y0, "m")
    d.rect(121, 80, 2, 28, "O")
    s.im.alpha_composite(d.im)


def hautes_herbes(theme):
    """Calque d'herbes hautes posé sur la zone de jeu (image de la salle entière)."""
    im = Image.new("RGBA", (L, H))
    t = recolore(nature(7, 11).crop((1, 1, 15, 16)), {"#141b1b": "#4a7f4b"})
    if theme == "ete":
        t = recolore(t, {"#adbc3a": "#dccb4c", "#74a334": "#b5a236", "#4a7f4b": "#87862f"})
    r = random.Random(9)
    for j, y in enumerate(range(42, 174, 9)):
        for x in range(18 - (j % 2) * 7, 238, 14):
            c = t.crop((0, r.choice((0, 0, 1)), 14, 15))
            xx = max(18, x)
            c = c.crop((xx - x, 0, min(14, 238 - x), c.height))
            if c.width > 0:
                im.alpha_composite(c, (xx, y))
    return im


def colonne():
    return tuile("TilesetTemple", 0, 0, 1, 3)


# ---------------------------------------------------------------- salles
def fleurs(s):
    return s.t["plantes"]


def simple(theme, sorties="", graine=1, taches=((70, 74, 4, 3), (150, 120, 3, 2), (34, 130, 3, 2)), plantes=11, haut=True):
    s = Salle(THEMES[theme], graine)
    for x, y, l, h in taches:
        s.terre(x, y, l, h)
    s.chemins(sorties)
    s.seme(s.t["plantes"], plantes) if s.t["plantes"] else None
    s.foret(sorties, haut)
    return s


def epave_lointaine(s):
    im = betes.petite_soucoupe().rotate(20, Image.Resampling.NEAREST, expand=True)
    s.pied(im, u(312), 24)


def prologue():
    out = {}
    for ovni in (0, 1):
        s = simple("herbe", graine=3)
        if ovni:
            epave_lointaine(s)
        out["ufo" if ovni else "plain"] = s
    s = simple("herbe", graine=8, taches=((40, 120, 3, 2),), plantes=10)
    for a, b, c, d in ((90, 120, 34, 14), (300, 170, 40, 16), (160, 215, 30, 11), (250, 96, 26, 10)):
        s.mare(a / 1.5, b / 1.5, c / 1.5 + 1, d / 1.5 + 1)
        for k in range(3):
            s.pied(nature(4 + k % 2 * 3, 10), a / 1.5 + (k - 1) * c / 1.7, b / 1.5 - d / 1.6 + abs(k - 1) * 9)
    s.foret()
    epave_lointaine(s)
    out["marais"] = s
    s = simple("grotte", graine=5, taches=((44, 60, 5, 3), (140, 104, 5, 3)), plantes=20)
    epave_lointaine(s)
    out["carriere"] = s
    s = simple("herbe", graine=3, taches=(), plantes=8)
    nid(s)
    epave_lointaine(s)
    out["nid"] = s
    for nom, o in (("vaisseau", 0), ("vaisseau_o", 1)):
        s = simple("herbe", graine=6, taches=((104, 40, 3, 4), (50, 110, 3, 2)))
        s.im.alpha_composite(vaisseau(o))
        for x in (18, 40, 88, 156, 214, 232):
            s.pied(nature(2, 10), x, 44)
        out[nom] = s
    s = simple("herbe", graine=6, taches=((104, 40, 3, 4), (50, 110, 3, 2)))
    out["envol"] = s
    out["falaise"] = falaise()
    return {"p_" + k: v.im for k, v in out.items()}


PLAT = [[0, 150, 256], [250, 330, 256], [110, 230, 214], [0, 120, 172], [260, 384, 172], [150, 270, 130], [240, 315, 88], [0, 100, 46], [185, 260, 46]]
TROUS = [(170, 214), (215, 130)]


def falaise():
    """La falaise vue de côté : paroi de terre, rebords d'herbe, trous à dinos."""
    s = Salle(THEMES["herbe"], 2)
    R = lambda x, y: tuile("TilesetRelief", x, y)
    r = s.r
    for y in range(0, H, 16):
        for x in range(0, L, 16):
            s.pose(R(4 + r.choice((0, 1, 1, 2)) if False else 5, 6), x, y)
    d = Dessin(L, H)
    for _ in range(46):  # pierres prises dans la paroi
        x, y = r.randint(0, L), r.randint(20, H - 16)
        d.rond(x, y, r.randint(4, 9), r.randint(3, 5), ("#965340", "#bd7959", "#d3865f"), "#543c52")
    s.im.alpha_composite(d.im)
    d = Dessin(L, H)
    d.rect(0, 0, L, 15, "e")
    for x, l in ((20, 26), (96, 34), (170, 22)):
        d.rect(x, 9, l, 2, "w")
        d.rect(x + 5, 7, l - 12, 2, "w")
    s.im.alpha_composite(d.im)
    s.pose(betes.petite_soucoupe().rotate(20, Image.Resampling.NEAREST, expand=True), 224, 0)
    for x in range(-6, L, 13):
        s.pose(nature(r.choice((0, 2, 6)), 10), x, 8 + r.randint(-1, 1))
    for _ in range(9):  # lianes
        x, y = r.randint(8, 248), r.choice((22, 22, 60, 88, 116))
        d = Dessin(8, 60)
        n = r.randint(18, 46)
        for k in range(n):
            q = 3 + math.sin(k * 0.35) * 1.3
            d.pts([(q - 1, k), (q + 1, k)], "o")
            d.pt(q, k, "V" if k % 4 else "v")
            if k % 7 == 3:
                d.pts([(q + 1, k), (q + 2, k)], "v")
                d.pts([(q + 3, k), (q + 2, k + 1), (q + 2, k - 1)], "o")
        s.pose(d.im, x, y)
    # gouffre
    d = Dessin(L, H)
    d.rect(0, 178, L, 14, "o")
    for x in range(0, L, 6):
        d.rect(x, 175 + (x // 6) % 2 * 2, 6, 4, "o")
    s.im.alpha_composite(d.im)
    for x, y in TROUS:
        d = Dessin(L, H)
        d.rond(x / 1.5, (y - 14) / 1.5, 9, 7, ("#543c52", "#965340", "#965340"))
        d.rond(x / 1.5, (y - 14) / 1.5 + 0.6, 7, 5.4, ("o",), False)
        s.im.alpha_composite(d.im)
    for x0, x1, y in PLAT:
        a, b, h = u(x0), u(x1), u(y)
        d = Dessin(L, H)
        d.rect(a - 1, h - 2, b - a + 2, 11, "o")
        d.rect(a, h + 3, b - a, 5, "#d3865f")
        d.rect(a, h + 6, b - a, 2, "#965340")
        d.rect(a, h - 1, b - a, 3, "v")
        d.rect(a, h + 2, b - a, 1, "V")
        for x in range(a, b, 3):
            d.rect(x, h + 2, 2 if x % 2 else 1, 2 + (x * 7) % 3, "V")
        for x in range(a + 1, b, 5):
            d.pt(x, h - 2, "v")
            d.pt(x, h - 3, "o")
        s.im.alpha_composite(d.im)
    return s


def chapitre1():
    out = {}
    out["M1"] = simple("herbe", "LR", 11)
    out["G1"] = simple("herbe", "R", 12, ((60, 60, 5, 3), (100, 120, 4, 2)))
    s = simple("herbe", "L", 13, ((96, 98, 4, 2),), 12)
    tronc(s)
    out["D1"] = s
    s = Salle(THEMES["herbe"], 14)
    s.chemins("D")
    for a, b, c, d in ((90, 120, 34, 14), (300, 170, 40, 16), (160, 215, 30, 11), (250, 96, 26, 10)):
        s.mare(a / 1.5, b / 1.5, c / 1.5 + 1, d / 1.5 + 1)
        for k in range(3):
            s.pied(nature(4 + k % 2 * 3, 10), a / 1.5 + (k - 1) * c / 1.7, b / 1.5 - d / 1.6 + abs(k - 1) * 9)
    s.foret("D")
    out["G2"] = s
    out["M2"] = traversee("herbe")
    out["D2"] = corniche("herbe", "D", 15)
    out["G3"] = simple("herbe", "DR", 16, (), 0)
    out["M3"] = simple("herbe", "LR", 17, ((50, 70, 6, 4), (150, 110, 4, 3)), 8)
    out["D3"] = grotte("DL", 18)
    out["GG3"] = ventre()
    return {"c1_" + k: v.im for k, v in out.items()}


def traversee(theme):
    s = Salle(THEMES[theme], 21)
    d = Dessin(L, H)
    for y in (100, 130, 160, 190, 220):
        a, b = u(y - 9.5), u(y + 9.5)
        d.rect(0, a, L, b - a, "#d3865f")
        for x in range(0, L, 4):
            k = (x * 7 + y) % 3
            d.rect(x, a - k + 1, 2, k, "#d3865f")
            d.rect(x + 1, b, 2, k, "#d3865f")
        for x in range(0, L, 9):
            d.rect(x + (y % 5), a + 3 + (x * 5 % 3) * 3, 5, 1, "#bd7959")
    s.im.alpha_composite(d.im)
    s.foret(cotes="", bas=True)
    return s


def corniche(theme, sorties, graine):
    """Salle fermée en haut par une falaise avec l'entrée d'une grotte."""
    s = Salle(THEMES[theme], graine)
    for x, y, l, h in ((40, 70, 4, 3), (140, 96, 5, 3)):
        s.terre(x, y, l, h)
    s.chemins(sorties)
    s.seme(s.t["plantes"], 10)
    s.foret(sorties, haut=False)
    epaisseur(s, 40, 0 if theme == "neige" else 5)
    s.pose(tuile("TilesetReliefDetail", 0 if theme == "neige" else 3, 7, 3, 3).crop((0, 0, 48, 43)), 104, -1)
    return s


def grotte(sorties, graine, eau=False):
    s = Salle(THEMES["grotte"], graine)
    s.terre(40, 60, 5, 3)
    s.terre(130, 110, 5, 3)
    s.chemins(sorties)
    if eau:
        for x, y, a, b in ((60, 70, 20, 8), (180, 140, 26, 9), (200, 74, 15, 6), (90, 150, 17, 6)):
            s.mare(x, y, a, b, ("#3b3643", "#abc2bc", "#2d697b", "#548789"))
        s.seme([nature(0, 14), nature(1, 14), nature(2, 14)], 7)
    else:
        s.seme(s.t["plantes"], 12)
    s.foret(sorties, haut=False)
    m = [tuile("TilesetVolcano", 5, i) for i in (0, 1, 2)]
    for x in range(0, L, 16):
        s.pose(m[1], x, -8)
        s.pose(m[1], x, 8)
        s.pose(m[2], x, 24)
    for x in (14, 60, 170, 226):
        s.pied(tuile("TilesetVolcano", 5, 5, 2, 3) if x % 4 else tuile("TilesetVolcano", 4, 6, 1, 2), x, 44)
    d = Dessin(44, 22)  # peinture rupestre : un mammouth et des chasseurs
    for x, y, a, b in ((9, 9, 7, 4), (15, 6, 3, 3)):
        d.rond(x, y, a, b, ("O", "O", "O"), False)
    for x in (4, 7, 11, 14):
        d.rect(x, 12, 1, 4, "O")
    d.pts([(18, 7), (19, 8), (19, 9), (18, 10)], "W")
    for x in (27, 33, 39):
        d.rect(x, 6, 2, 2, "W")
        d.rect(x, 8, 1, 4, "W")
        d.pts([(x - 1, 12), (x - 1, 13), (x + 1, 12), (x + 1, 13), (x - 1, 9), (x - 2, 9), (x - 3, 9), (x - 4, 8)], "W")
    if not eau:
        s.pose(d.im, 74, 12)
    return s


def ventre():
    s = Salle(THEMES["ventre"], 23)
    s.terre(50, 70, 4, 3)
    s.terre(150, 110, 4, 3)
    s.foret()
    d = Dessin(L, H)
    tons = [rgb(c) for c in ("#141b1b", "#5e2a44", "#8f3e56", "#b1485a", "#cf736d")]
    for x in range(L):
        for y in range(H):
            r, v, b, _ = s.im.getpixel((x, y))
            if v > r or (r > 200 and v < 115 and b < 80):  # vert ou orange des arbres
                s.im.putpixel((x, y), tons[min(4, (r + v + b) // 110)])
    os_ = ("Y", "W", "w")
    for x in (22, 56, 90, 166, 200, 234):
        k = 1 if x < 128 else -1
        d.boudin([(x, -2), (x - 5 * k, 14), (x + 2 * k, 30), (x + 9 * k, 40)], (7, 3.4), os_)
    for y in (62, 90, 128, 158):
        d.boudin([(-2, y - 6), (8, y - 9), (17, y - 5), (22, y + 3)], (6, 3), os_)
        d.boudin([(L + 2, y - 6), (L - 8, y - 9), (L - 17, y - 5), (L - 22, y + 3)], (6, 3), os_)
    d.rect(115, 0, 26, 20, "o")
    d.rond(128, 18, 13, 8, ("o",), False)
    s.im.alpha_composite(d.im)
    return s


def chapitre2():
    out = {}
    out["M1"] = simple("neige", "LR", 31)
    s = simple("neige", "R", 32, ((96, 98, 4, 2),), 12)
    tronc(s)
    out["G1"] = s
    out["D1"] = simple("neige", "L", 33)
    out["G2"] = corniche("neige", "DR", 34)
    out["M2"] = simple("neige", "LRD", 35, ((60, 70, 8, 5),), 8)
    out["D2"] = simple("neige", "DL", 36)
    out["G3"] = grotte("DR", 37)
    out["M3"] = simple("neige", "LRD", 38, ((50, 64, 5, 3), (140, 110, 4, 3)), 9)
    out["D3"] = simple("neige", "DL", 39, ((80, 80, 6, 3),))
    out["GG3"] = grotte("", 40)
    for k in ("M1", "D1", "M2", "D2", "M3", "D3"):  # étangs gelés
        s = out[k]
        if k in ("D1", "D2"):
            s.mare(150, 90 if k == "D1" else 140, 24, 9, ("#abc2bc", "#ffffff", "#79b8ce", "#b8dce5"))
    return {"c2_" + k: v.im for k, v in out.items()}


def ble(s, x, y, l, h):
    t = recolore(nature(7, 11).crop((1, 1, 15, 16)), {"#adbc3a": "#ffe18d", "#74a334": "#f1c471", "#4a7f4b": "#d78b4a", "#141b1b": "#d78b4a"})
    for j in range(h):
        for i in range(l):
            s.pose(t, x + i * 14, y + j * 9)


def foyer(vif):
    f = tuile("tileset_camp", 12, 3 if vif else 5, 2, 2)
    if vif:
        d = Dessin(32, 32)
        d.poly([(9, 22), (12, 10), (15, 14), (17, 4), (20, 13), (23, 11), (23, 22), (16, 25)], ("R", "O", "f"), "a")
        d.poly([(12, 22), (15, 14), (17, 17), (19, 13), (20, 22), (16, 24)], ("z", "y", "w"), False)
        f = f.copy()
        f.alpha_composite(d.im)
    return f


def chapitre3():
    out = {}
    pot = lambda s, *p: [s.pied(tuile("TilesetElement", a, 0), x, y) for a, x, y in p]
    s = simple("ete", "U", 41, ((64, 84, 4, 3), (150, 120, 3, 2)))
    for x in (49, 198):
        s.pied(hutte(), x, 44)
    s.pied(foyer(0), 80, 112)
    pot(s, (1, 100, 102), (4, 110, 108))
    out["D1"] = s
    s = Salle(THEMES["ete"], 42)
    s.chemins("DL")
    ble(s, u(70), u(84), 4, 3)
    ble(s, u(214), u(182), 5, 3)
    s.pied(cloture(6), u(118), 95)
    s.seme(s.t["plantes"], 8, evite=[(60, 70), (90, 70), (165, 135), (190, 135)])
    s.foret("DL")
    s.pied(hutte(), 188, 44)
    out["D2"] = s
    s = simple("ete", "D", 43, ((84, 70, 6, 4),))
    s.pied(cloture(9), 78, 52)
    s.pied(cloture(3), 172, 52)
    out["D3"] = s
    s = simple("ete", "LR", 44, ((84, 72, 6, 5),), 5)
    for x, f in ((38, 1), (98, 0), (162, 1), (222, 0)):
        s.pied(hutte(f), x, 43)
    s.pied(foyer(1), 128, 120)
    pot(s, (1, 156, 74), (4, 168, 80), (3, 80, 146))
    for x, y in ((66, 80), (180, 130), (100, 152), (196, 88)):
        s.pied(tuile("tileset_camp", 13, 0), x, y)
    out["M2"] = s
    s = simple("ete", "RD", 45)
    for x, y in ((52, 70), (150, 66), (84, 136), (204, 82)):
        s.pied(nature(0 if x % 4 else 2, 8, 2, 2), x, y + 8)
    out["G2"] = s
    s = simple("ete", "", 46, (), 0)
    s.pied(nature(21, 14, 2, 3), 78, 44)
    s.pied(nature(15, 14, 2, 2), 104, 44)
    out["G1"] = s
    s = simple("ete", "D", 47, (), 6)
    d = Dessin(L, H)
    for i in range(720):
        a = i / 720 * 6.2832
        for k, c in ((-3, "#bd7959"), (-2, "#d3865f"), (-1, "#d3865f"), (0, "#d3865f"), (1, "#d3865f"), (2, "#bd7959")):
            d.pt(128 + math.cos(a) * (69 + k), 107 + math.sin(a) * (40 + k), c)
    s.im.alpha_composite(d.im)
    for x, g in ((28, 1), (56, 0), (84, 1), (172, 1), (200, 0), (228, 1)):
        s.pied(nature(21, 14, 2, 3) if g else nature(15, 14, 2, 2), x, 45)
    s.pied(foyer(0), 128, 120)
    out["G3"] = s
    return {"c3_" + k: v.im for k, v in out.items()}


def chapitre4():
    out = {}
    s = simple("ete", "", 51)
    for x in (70, 180):
        s.pied(nature(17, 14, 4, 3), x, 46)
        s.pied(nature(21, 14, 2, 3), x + 26, 45)
    out["G1"] = s
    s = Salle(THEMES["sable"], 52)
    for x, y, l, h in ((60, 70, 5, 3), (140, 120, 4, 2)):
        s.terre(x, y, l, h)
    s.chemins("DR")
    s.seme(s.t["plantes"], 8)
    for x, y in ((50, 146), (204, 104)):
        s.pied(tuile("TilesetFloorDetail", 13, 0), x, y)
        s.pied(tuile("TilesetFloorDetail", 14, 0), x + 14, y + 2)
    for x, y in ((40, 66), (214, 162), (140, 160)):
        s.pied(tuile("TilesetDesert", 14, 10), x, y)
    epaisseur(s, 40, 5)
    s.pied(pyramide(34), 62, 36)
    s.pied(pyramide(22), 102, 36)
    s.foret("DR", haut=False)
    out["G2"] = s
    # temple
    s = Salle(THEMES["sable"], 53)
    s.pave(tuile("TilesetTemple", 5, 1, 3, 2), 0, 40, L, H)
    s.pave(tuile("TilesetTemple", 4, 7, 3, 1), 0, 0, L, 40)
    s.pave(tuile("TilesetTemple", 4, 8, 3, 1), 0, 25, L, 41)
    for x in (24, 56, 88, 168, 200, 232):
        s.pied(colonne(), x, 46)
    for y in (62, 96, 130, 164, 196):
        for x in (8, 248):
            if x == 8 or not 88 < y < 134:
                s.pied(colonne(), x, y)
    r = random.Random(6)
    d = Dessin(L, 40)
    for x0 in (36, 68, 180, 212):
        for i in range(4):
            c = r.choice("rDz")
            d.rect(x0 + r.randint(0, 3), 5 + i * 7, 4, 1, c)
            d.rect(x0 + r.randint(0, 5), 6 + i * 7, 1, 3, c)
            d.rect(x0 + 6, 7 + i * 7, 2, 2, r.choice("rDz"))
    s.im.alpha_composite(d.im)
    for a, x, y in ((1, 36, 60), (5, 48, 56), (1, 216, 60), (4, 34, 166)):
        s.pied(tuile("TilesetElement", a, 0), x, y)
    out["G3"] = s
    # Nil : herbe au bord de l'eau
    s = Salle(THEMES["nil"], 54)
    s.cadre9(s.t["terre"], -16, 100, 18, 3)
    s.terre(60, 60, 4, 2)
    s.seme(s.t["plantes"], 8)
    s.foret("LR")
    for x in range(20, 240, 13):
        s.pied(nature(4 + (x % 3), 10), x, 133 + x % 4)
    out["M3"] = s
    s = Salle(THEMES["nil"], 55)
    s.terre(50, 70, 6, 3)
    s.terre(110, 120, 4, 2)
    s.chemins("D")
    s.seme(s.t["plantes"], 8)
    s.foret("LD", cotes="G")
    for y in range(58, 180, 13):
        s.pied(nature(4 + (y % 3), 10), 188 + y % 5, y)
    out["D3"] = s
    s = Salle(THEMES["sable"], 56)
    s.seme([tuile("TilesetFloorDetail", 15, 0), tuile("TilesetReliefDetail", 0, 3)], 8)
    epaisseur(s, 40, 5)
    s.foret("L", haut=False, cotes="G", bas=False)
    etoile = Dessin(9, 9)
    etoile.poly([(4.5, 0), (6, 3), (9, 3.4), (6.6, 5.4), (7.6, 9), (4.5, 7), (1.4, 9), (2.4, 5.4), (0, 3.4), (3, 3)], ("R", "O", "f"))
    for x, y in ((153, 140), (93, 62)):
        s.pied(etoile.im, x, y)
    for x in (60, 120):
        s.pied(tuile("TilesetDesert", 10, 10, 2, 2), x, 44)
    out["D2"] = s
    # arène
    s = Salle(THEMES["sable"], 57)
    d = Dessin(L, H)
    for k in range(-9, 10):
        c = "#d78b4a" if abs(k) in (4, 5) else "#ffad5d" if abs(k) < 8 else None
        for i in range(1000):
            a = i / 1000 * 6.2832
            if c:
                d.pt(128 + math.cos(a) * (80 + k), 108 + math.sin(a) * (44 + k), c)
    s.im.alpha_composite(d.im)
    s.foret("LR", haut=False)
    s.pave(tuile("TilesetTemple", 4, 7, 3, 1), 0, 0, L, 40)
    s.pave(tuile("TilesetTemple", 4, 8, 3, 1), 0, 25, L, 41)
    b = Dessin(16, 26)
    b.rect(0, 0, 16, 23, "o")
    b.rect(1, 0, 14, 22, "D")
    b.rect(1, 0, 14, 2, "z")
    b.rond(8, 11, 4, 4, ("Z", "z", "y"))
    b.rect(7, 10, 2, 2, "D")
    for i in range(3):
        b.rect(1 + i * 5, 22, 4, 3, "z")
    for x in (40, 80, 176, 216):
        s.pose(b.im, x - 8, 6)
    out["M2"] = s
    s = grotte("", 58, True)
    s.pied(tuile("TilesetWater", 26, 0, 2, 1), u(281), 70)
    out["D1"] = s
    return {"c4_" + k: v.im for k, v in out.items()}
