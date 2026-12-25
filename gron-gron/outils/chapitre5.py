#!/usr/bin/env python3
"""Images du chapitre 5 (âge du fer), à part des autres pour ne rien refaire du reste.

python3 outils/chapitre5.py "/chemin/Ninja Adventure - Asset Pack"
Seuls TilesetNature.png et TilesetFloor.png du pack servent (dossier Backgrounds/Tilesets).
Écrit images/decors_5.png et images/sprites_5.png, et complète graphismes-donnees.js (salles, sprites5, fleurs).
À relancer après outils/images.py, qui refabrique graphismes-donnees.js en entier.
"""
import json
import math
import random
import sys
from pathlib import Path

from PIL import Image

sys.dont_write_bytecode = True
sys.path.insert(0, str(Path(__file__).resolve().parent))
import decors  # noqa: E402
import fleurs  # noqa: E402
from crayon import Dessin, recolore, rgb  # noqa: E402
from decors import H, L, Salle, nature, tuile  # noqa: E402

JEU = Path(__file__).resolve().parent.parent


# ---------------------------------------------------------------- animaux
def corbeau(e=1.0):
    """0 ailes hautes, 1 ailes basses, 2 posé. e : échelle (le druide changé en corbeau est plus grand)."""
    T = ("N", "n", "S")
    out = []
    for f in (0, 1, 2):
        k = lambda *p: [(a * e, b * e) for a, b in p]
        d = Dessin(round(22 * e), round(18 * e))
        d.poly(k((0, 9), (5, 8), (6, 11), (1, 12.4)), T)
        if f == 2:
            for x in (9, 12):
                d.rect(round(x * e), round(14 * e), 1, round(3 * e), "Z")
        d.rond(9.5 * e, 10.5 * e, 5.4 * e, 3.6 * e, T)
        d.rond(15.5 * e, 7 * e, 3.3 * e, 3 * e, T)
        d.poly(k((18, 6), (22, 8), (17.6, 9)), ("Z", "z", "y"))
        x, y, c = round(15.6 * e), round(5.6 * e), max(1, round(e * 1.4))
        d.rect(x, y, c, c, "r")
        d.pt(x, y, "w")
        if f == 0:
            d.poly(k((6, 9), (1, 0.6), (5, 2), (7, 0.6), (9, 2.4), (12, 9)), ("n", "S", "s"), coupe=(-0.7, 0.2))
        elif f == 1:
            d.poly(k((6, 10), (2, 17), (6, 15.6), (8, 17.4), (10, 15), (12.6, 10)), ("N", "n", "S"), coupe=(-0.6, 0.4))
        else:
            d.poly(k((5, 9.4), (13, 9.6), (9, 13), (2, 12.6)), ("N", "S", "s"), coupe=(-0.6, 0.3))
        out.append(d.im)
    return out


def rat():
    T = ("U", "S", "s")
    out = []
    for f in (0, 1):
        d = Dessin(19, 11)
        d.boudin([(5, 8), (2, 9 - f), (0.6, 6 + f)], (1.4, 1), ("p", "p", "p"))
        for x in (6, 11):
            d.rect(x + (f if x < 9 else -f), 8, 2, 2, "p")
        d.rond(8.4, 6.4, 5, 3.4, T)
        d.poly([(11, 4), (15, 4), (18.4, 7.6), (12, 9)], T)
        d.rond(12, 2.8, 1.5, 1.6, ("a", "p", "p"))
        d.pts([(15, 5), (15, 6)], "r")
        d.pt(17, 7, "p")
        out.append(d.im)
    return out


def sanglier_geant(oeil="r", poil=("m", "h", "H"), crete="n"):
    """0 et 1 : marche ; 2 : tête baissée, avant la charge. Vieilles flèches dans le dos."""
    out = []
    for f in (0, 1, 2):
        d = Dessin(40, 30)
        g, b = (2 if f == 1 else 0), (3 if f == 2 else 0)
        for x in (9, 21):
            d.patte(x - g, 21, 3, 6, (poil[0], poil[0]), "o")
        d.boudin([(3, 12), (0.8, 15), (1.6, 18)], (2, 1.2), (poil[0],) * 3)
        d.rond(15, 14, 13, 8.6, poil)
        d.rond(23, 13 + b * 0.5, 9, 8, poil)
        for x in (6, 24):
            d.patte(x + g, 21, 4, 7, poil, "o")
        for i in range(12):  # crête de poils raides
            x = 3 + i * 2
            y = 8.4 - math.sin(i / 11 * 3.1) * 4.6 + (b * 0.4 if i > 7 else 0)
            d.boudin([(x + 1, y + 1.6), (x - 0.6, y - 1.6)], (1.6, 1), (crete,) * 3, "o" if i % 2 else False)
        for x, y in ((9, 3), (14, 1)):  # flèches plantées
            d.boudin([(x, y), (x + 3, y + 8)], (1, 1), ("j",) * 3)
            d.rect(x - 1, y - 1, 3, 2, "r")
        d.poly([(27, 9 + b), (34, 11 + b), (39, 17 + b), (37, 21 + b), (28, 21 + b)], poil)
        d.rect(37, 15 + b, 2, 5, "p")
        d.pts([(38, 16 + b), (38, 18 + b)], "a")
        d.poly([(23, 8 + b), (26, 2 + b), (28, 8 + b)], (poil[0], poil[1], "p"))
        d.boudin([(33, 20 + b), (36, 19 + b), (36.5, 14 + b)], (2.4, 1.2), ("Y", "W", "w"))
        d.boudin([(29.5, 20.4 + b), (31.4, 19.6 + b), (31.6, 16 + b)], (2, 1), ("Y", "W", "w"))
        d.rect(30, 11 + b, 2, 2, oeil)
        d.pt(31, 11 + b, "w")
        d.pts([(29, 10 + b), (30, 9 + b)], "o")
        out.append(d.im)
    return out


def druide():
    """0 et 1 : marche ; 2 : bras levés ; 3 : tombé."""
    lignes = [
        "......ooooo.......",
        "....oolllllo......",
        "...olwwwwwwlo.....",
        "..olwwwwwwwwlo....",
        "..owwkkkkkkkwo....",
        "..owkkokkkokwo....",
        "..owkkokkkokwo....",
        "..olwkkkKkkwlo....",
        "..olwwllllwwlo....",
        "...owllwwllwo.....",
        "...oVlwwwwlVo.....",
        "..owwVlwwlVwwo....",
        ".olwwwVVVVwwwlo...",
        ".olwwwwzzwwwwlo...",
        ".okolwwwwwwlokko..",
        "..oolwwwwwwloo....",
        "...olwwwwwwlo.....",
        "...ollwwwwllo.....",
        "...ooooooooo......",
    ]
    out = []
    for f in (0, 1):
        d = Dessin(18, 21)
        d.texte(0, f, lignes)
        for x in ((5, 9) if f else (4, 10)):
            d.rect(x - 1, 19, 4, 2, "o")
            d.rect(x, 19, 2, 1, "B")
        out.append(d.im)
    d = Dessin(18, 21)
    haut = lignes[:]
    haut[12] = "...owwVVVVwwo....."
    haut[13] = "...owwwzzwwwo....."
    haut[14] = "...olwwwwwwlo....."
    haut[15] = "...olwwwwwwlo....."
    d.texte(0, 0, haut)
    d.boudin([(3, 13), (0.8, 9), (1.4, 4)], (3, 2.4), ("l", "w", "w"))
    d.boudin([(12, 13), (15.4, 9), (15, 4)], (3, 2.4), ("l", "w", "w"))
    d.rect(1, 2, 2, 2, "k")
    d.rect(14, 2, 2, 2, "k")
    for x in (4, 10):
        d.rect(x - 1, 19, 4, 2, "o")
        d.rect(x, 19, 2, 1, "B")
    out.append(d.im)
    out.append(out[0].rotate(90, expand=True))
    return out


# ---------------------------------------------------------------- objets
def minerai():
    d = Dessin(14, 12)
    d.poly([(3, 3), (8, 1), (12, 5), (13, 10), (2, 11), (1, 6)], ("a", "R", "O"))
    d.pts([(5, 4), (9, 6), (6, 8), (10, 9), (3, 8)], "y")
    d.pts([(6, 4), (4, 6), (8, 9)], "S")
    return [d.im]


def charbon():
    d = Dessin(14, 13)
    d.poly([(2, 6), (12, 6), (13, 12), (1, 12)], ("B", "b", "j"))
    for x, y in ((4.5, 5), (9.5, 5), (7, 3)):
        d.rond(x, y, 2.6, 2.2, ("o", "N", "n"))
    d.pts([(6, 2), (4, 4), (10, 4)], "s")
    d.rect(3, 9, 8, 1, "B")
    return [d.im]


def soufflet():
    d = Dessin(16, 13)
    d.poly([(1, 5), (8, 1), (12, 5), (12, 8), (8, 12), (1, 8)], ("a", "R", "O"))
    for x in (4, 6, 8):
        d.rect(x, 3 if x > 5 else 4, 1, 7, "a")
    d.poly([(12, 5), (16, 6), (16, 7), (12, 8)], ("S", "s", "l"))
    d.rect(0, 5, 2, 3, "j")
    return [d.im]


def forge(feu):
    """Bas fourneau en terre, avec sa cheminée (32 x 40)."""
    d = Dessin(32, 40)
    d.poly([(11, 2), (21, 2), (28, 26), (29, 38), (3, 38), (4, 26)], ("B", "b", "j"), coupe=(-0.9, 0.3))
    d.rect(9, 1, 14, 3, "o")
    d.rect(10, 1, 12, 2, "s")
    r = random.Random(4)
    for _ in range(16):
        x, y = r.randint(7, 24), r.randint(8, 34)
        if d.im.getpixel((x, y))[:3] != (20, 27, 27):
            d.rect(x, y, 2, 1, "B")
    for x, y in ((5, 37), (11, 38), (21, 38), (27, 37)):
        d.rond(x, y, 3, 2, ("S", "s", "l"))
    d.rond(16, 30, 7, 6.5, ("o",) * 3)
    d.rect(9, 31, 14, 6, "o")
    if feu:
        d.poly([(10, 36), (11, 28), (14, 31), (16, 24), (19, 30), (21, 27), (22, 36)], ("R", "O", "f"), False)
        d.poly([(12, 36), (14, 31), (16, 28), (19, 32), (20, 36)], ("z", "y", "w"), False)
        d.rect(12, 0, 8, 2, "O")
        d.rect(14, 0, 4, 1, "y")
    else:
        d.rect(11, 35, 10, 2, "N")
        d.pts([(12, 35), (16, 35), (19, 36)], "R")
    return d.im


def enclume():
    d = Dessin(20, 14)
    d.poly([(5, 8), (15, 8), (16, 13), (4, 13)], ("B", "b", "j"))
    d.poly([(0, 2), (17, 2), (19, 4), (13, 7), (13, 9), (7, 9), (7, 7), (3, 5)], ("N", "S", "l"), coupe=(-0.5, 0.3))
    return [d.im]


def marmite():
    """0 : vide ; 1 : pleine, elle fume (24 x 24)."""
    out = []
    for f in (0, 1):
        d = Dessin(24, 24)
        for a, b in ((2, 12), (22, 12)):
            d.boudin([(a, 23), (b, 3)], (2, 2), ("B", "b", "j"))
        for x in (6, 12, 18):
            d.rond(x, 22, 2.6, 1.8, ("S", "s", "l"))
        d.poly([(8, 21), (10, 17), (12, 19), (14, 16), (16, 21)], ("R", "O", "z"), False)
        d.rond(12, 14, 7, 5.4, ("N", "n", "S"))
        d.rond(12, 10.6, 6.4, 2, ("Z", "j", "y") if f else ("o",) * 3)
        if f:
            d.pts([(9, 10), (14, 11)], "V")
            d.pts([(12, 10)], "r")
        out.append(d.im)
    return out


def grille():
    """Grille de fer devant l'escalier du nord (48 x 43)."""
    d = Dessin(48, 43)
    for x in range(8, 40, 6):
        d.rect(x - 1, 3, 4, 40, "o")
        d.rect(x, 4, 2, 38, "S")
        d.rect(x, 4, 1, 38, "l")
        d.poly([(x - 1, 5), (x + 1, 0), (x + 3, 5)], ("S", "s", "l"))
    for y in (11, 24, 36):
        d.rect(4, y - 1, 40, 5, "o")
        d.rect(5, y, 38, 3, "S")
        d.rect(5, y, 38, 1, "l")
    d.rond(24, 25, 6, 6, ("Z", "z", "y"))
    triskell(d, 24, 25, 4, "B")
    return [d.im]


def triskell(d, cx, cy, r, c, ep=1):
    """Trois spirales qui tournent dans le même sens."""
    for k in range(3):
        a0 = k * 2.0944 - 1.57
        for i in range(60 * max(1, r // 6)):
            t = i / (60 * max(1, r // 6))
            q = r * math.sin(t * math.pi * 0.5) * (1 if t < 0.6 else 1 - (t - 0.6) * 0.5)
            a = a0 + t * 3.1
            x, y = cx + math.cos(a) * q, cy + math.sin(a) * q * (1 if ep == 1 else 0.62)
            for u in range(ep):
                for v in range(ep):
                    d.pt(x + u - ep / 2 + 0.5, y + v - ep / 2 + 0.5, c)


def pierre_levee():
    """Menhir gravé d'une spirale (20 x 30), à la place d'un rocher."""
    d = Dessin(20, 32)
    d.poly([(5, 4), (10, 0), (15, 3), (18, 14), (18, 30), (2, 30), (2, 14)], ("S", "s", "s"), coupe=(-9, 0.75))
    d.poly([(5, 4), (10, 1), (10, 14), (7, 28), (3, 29), (3, 14)], ("l",) * 3, False)
    d.poly([(14, 4), (17, 14), (17, 29), (13, 29), (14, 16)], ("S",) * 3, False)
    for i in range(44):
        a = i / 44 * 9.4
        d.pt(10 + math.cos(a) * a * 0.46, 13 + math.sin(a) * a * 0.5, "G")
    for x in (3, 8, 14):
        d.rect(x, 29, 3, 2, "V")
    d.pts([(4, 22), (5, 23), (15, 8), (12, 25)], "V")
    return [d.im]


def chene():
    """Vieux chêne au bord droit du cercle : 0 fermé, 1 le tronc s'ouvre (48 x 58)."""
    out = []
    for f in (0, 1):
        d = Dessin(50, 60)
        d.poly([(14, 24), (36, 24), (37, 44), (46, 58), (4, 58), (13, 44)], ("m", "B", "b"), coupe=(-2, 0.75))
        for x, a, b in ((18, 30, 50), (24, 28, 40), (31, 32, 52), (35, 28, 38)):
            d.rect(x, a, 1, b - a, "m")
        if f:
            d.rond(24, 48, 8, 11, ("o",) * 3)
            d.rect(16, 48, 17, 10, "o")
            d.rond(24, 51, 4, 6, ("#1d3a44",) * 3, False)
            d.pts([(23, 48), (25, 52), (24, 55)], "e")
        for x, y, a in ((13, 17, 12), (36, 17, 12), (25, 9, 13), (17, 25, 9), (34, 25, 9)):
            d.rond(x, y, a, a * 0.72, ("G", "g", "V"))
        r = random.Random(8)
        for _ in range(26):
            x, y = r.randint(4, 44), r.randint(3, 28)
            if d.im.getpixel((x, y))[:3] in (rgb("g")[:3], rgb("V")[:3]):
                d.pts([(x, y), (x + 1, y), (x, y + 1)], "v")
        out.append(d.im)
    return out


def gui():
    d = Dessin(15, 16)
    d.rect(7, 0, 1, 4, "B")
    d.rond(7.5, 9, 6, 5.6, ("V", "v", "y"))
    for x, y in ((3, 6), (8, 5), (11, 9), (5, 11), (9, 13), (6, 8)):
        d.rect(x, y, 2, 2, "w")
        d.pt(x + 1, y + 1, "L")
    return [d.im]


def serpe():
    d = Dessin(14, 14)
    d.boudin([(5, 9), (2.5, 5), (5, 2), (9, 1.6), (12, 4)], (2.6, 1), ("Z", "z", "y"))
    d.boudin([(5, 9), (8, 12.4)], (2.4, 2.4), ("m", "B", "b"))
    return [d.im]


def torque():
    d = Dessin(16, 14)
    d.boudin([(5, 12), (2, 8), (3, 3.6), (8, 1.8), (13, 3.6), (14, 8), (11, 12)], (2.6, 2.6), ("Z", "z", "y"))
    for x in (5, 11):
        d.rond(x, 12, 1.8, 1.6, ("Z", "z", "w"))
    return [d.im]


def sprites():
    return dict(
        corbeau=corbeau(), corbeau_geant=corbeau(1.7), rat=rat(), sanglier_geant=sanglier_geant(),
        sanglier_blanc=sanglier_geant("e", ("S", "l", "w"), "L"), druide=druide(),
        minerai=minerai(), charbon=charbon(), soufflet=soufflet(), forge=[forge(0), forge(1)], enclume=enclume(), marmite=marmite(),
        grille=grille(), pierre_levee=pierre_levee(), chene=chene(), gui=gui(), serpe=serpe(), torque=torque())


# ---------------------------------------------------------------- salles
def uni(im):
    return im.crop((0, 0, 1, 1)).resize((16, 16))


def themes():
    F = lambda x, y, l=1, h=1: tuile("TilesetFloor", x, y, l, h)
    sapin, petit = nature(2, 0, 2, 2), nature(0, 10)
    t = {}
    t["bois"] = dict(
        sol=decors._sol(uni(F(11, 12)), [F(i, 12) for i in (12, 13, 14, 15)], 50),
        terre=lambda i, j: F(11 + i, 7 + j),
        arbres=[sapin, nature(6, 0, 2, 2), sapin, nature(0, 0, 2, 2)],
        plantes=[nature(i, 11) for i in (4, 5)] + [petit, nature(12, 9)])
    t["village"] = dict(
        sol=decors._sol(uni(F(0, 12)), [F(i, 12) for i in (1, 2, 3, 4)], 40),
        terre=lambda i, j: F(i, 7 + j),
        arbres=[nature(0, 0, 2, 2), sapin, nature(16, 0, 2, 2)],
        plantes=[nature(i, 10) for i in (3, 8)] + [nature(i, 11) for i in (0, 2, 6)])
    t["lande"] = dict(  # lande rousse : collines du clan rival
        sol=decors._sol(uni(F(11, 19)), [F(i, 19) for i in (12, 13, 14, 15)], 46),
        terre=lambda i, j: F(11 + i, 14 + j),
        arbres=[nature(15, 14, 2, 2), sapin, nature(15, 16, 2, 2), nature(6, 0, 2, 2)],
        plantes=[nature(i, 10) for i in (4, 9)] + [nature(17, 17), nature(19, 17)])
    mine = lambda im: _sombre(im)
    t["mine"] = dict(
        sol=decors._sol(uni(mine(F(11, 19))), [mine(F(i, 19)) for i in (12, 13, 14, 15)], 40),
        terre=lambda i, j: mine(F(11 + i, 14 + j)),
        arbres=[nature(15, 14, 2, 2), nature(15, 16, 2, 2), nature(17, 8, 2, 2)],
        plantes=[nature(i, 14) for i in (4, 5, 6)] + [nature(i, 17) for i in (17, 18, 19)])
    return t


def _sombre(im):
    """Roche de la mine : le sol brun du pack, plus sombre et plus froid."""
    im = im.convert("RGBA")
    px = im.load()
    for y in range(im.height):
        for x in range(im.width):
            r, v, b, a = px[x, y]
            g = (r + v + b) // 3
            px[x, y] = (int(g * 0.52 + r * 0.1), int(g * 0.56 + v * 0.06), int(g * 0.66), a)
    return im


def hutte_ronde(feu=False):
    """Maison gauloise : mur rond en torchis, grand toit de chaume pointu (50 x 44)."""
    d = Dessin(50, 44)
    d.rect(7, 26, 36, 17, "o")
    d.rect(8, 26, 34, 16, "W")
    d.rect(8, 38, 34, 4, "Y")
    for x in (12, 18, 32, 38):
        d.rect(x, 26, 2, 16, "B")
    d.rect(20, 27, 11, 16, "o")
    d.rect(21, 28, 9, 14, "N")
    if feu:
        d.rect(21, 34, 9, 8, "O")
        d.rect(23, 36, 5, 6, "z")
    d.poly([(25, 0), (29, 4), (49, 29), (40, 32), (10, 32), (1, 29), (21, 4)], ("j", "Y", "y"), coupe=(-0.35, 0.55))
    r = random.Random(3)
    for y in range(6, 31, 3):
        for x in range(2, 48, 2):
            if d.im.getpixel((x, y))[:3] not in ((20, 27, 27), (0, 0, 0)) and r.random() < 0.5:
                d.pts([(x, y), (x, y + 1)], "j" if y < 20 else "b")
    d.rect(22, 2, 7, 2, "b")
    return d.im


def palissade(n, pique=True):
    """Pieux de bois serrés, taillés en pointe."""
    d = Dessin(n * 7 + 1, 28)
    for i in range(n):
        x = i * 7
        d.rect(x, 5, 8, 23, "o")
        d.rect(x + 1, 5, 6, 22, "b")
        d.rect(x + 1, 5, 2, 22, "j")
        d.rect(x + 6, 5, 1, 22, "B")
        if pique:
            d.poly([(x + 1, 6), (x + 4, 0), (x + 7, 6)], ("j", "Y", "y"))
        d.rect(x + 1, 13, 6, 2, "m")
    return d.im


def tente():
    """Tente de cuir des légionnaires (44 x 32)."""
    d = Dessin(44, 32)
    d.poly([(22, 1), (43, 30), (1, 30)], ("Z", "j", "Y"), coupe=(-0.4, 0.6))
    d.poly([(22, 3), (27, 30), (17, 30)], ("o", "N", "N"))
    d.poly([(22, 3), (18, 30), (11, 30)], ("j", "y", "y"))
    d.rect(1, 28, 42, 2, "r")
    d.rect(0, 30, 44, 1, "o")
    d.rect(17, 28, 11, 2, "N")
    return d.im


def enseigne():
    """Aigle et drap rouge de la légion (16 x 34)."""
    d = Dessin(16, 34)
    d.rect(7, 4, 3, 30, "o")
    d.rect(8, 5, 1, 28, "j")
    d.rect(2, 9, 13, 14, "o")
    d.rect(3, 10, 11, 12, "r")
    d.rect(3, 10, 11, 1, "p")
    d.rect(5, 14, 7, 1, "z")
    d.rect(5, 18, 7, 1, "z")
    d.poly([(8.5, 5), (1, 1), (6, 0), (8.5, 2), (11, 0), (16, 1)], ("Z", "z", "y"))
    return d.im


def crane_pieu():
    d = Dessin(9, 24)
    d.rect(3, 8, 3, 16, "o")
    d.rect(4, 9, 1, 15, "b")
    d.rond(4.5, 5, 3.4, 3.4, ("Y", "W", "w"))
    d.pts([(3, 5), (6, 5), (3, 6), (6, 6)], "o")
    return d.im


def tonneau():
    d = Dessin(13, 15)
    d.poly([(2, 2), (11, 2), (12, 8), (11, 14), (2, 14), (1, 8)], ("B", "b", "j"), coupe=(-0.6, 0.5))
    d.rond(6.5, 2.4, 4.6, 1.8, ("b", "j", "Y"))
    d.rect(1, 6, 11, 1, "S")
    d.rect(1, 11, 11, 1, "S")
    return d.im


def meule():
    """Meule de charbonnier qui fume (40 x 26)."""
    d = Dessin(40, 30)
    d.rond(20, 24, 18, 15, ("N", "U", "s"), coupe=(-0.8, 0.1))
    d.rect(0, 27, 40, 3, None)
    for x, y in ((10, 18), (24, 14), (30, 21), (17, 22)):
        d.pts([(x, y), (x + 1, y)], "O")
    d.rond(20, 9.6, 3.4, 1.6, ("o",) * 3)
    for x, y, r_ in ((21, 6, 2.6), (25, 3, 2)):
        d.rond(x, y, r_, r_ * 0.8, ("s", "l", "w"), False)
    return d.im


def filon(s, x, y):
    s.pied(nature(7, 14, 2, 2), x, y)


def etais(s, x):
    """Étai de bois dans la mine."""
    d = Dessin(38, 40)
    for a in (1, 31):
        d.rect(a, 6, 6, 34, "o")
        d.rect(a + 1, 6, 4, 33, "b")
        d.rect(a + 1, 6, 1, 33, "j")
    d.rect(0, 1, 38, 7, "o")
    d.rect(1, 2, 36, 5, "b")
    d.rect(1, 2, 36, 1, "j")
    s.pied(d.im, x, 43)


def rails(s, y):
    """Chemin de planches pour traîner le minerai."""
    d = Dessin(L, 16)
    for x in range(14, 240, 11):
        d.rect(x, 1, 5, 14, "o")
        d.rect(x + 1, 2, 3, 12, "B")
    for b in (3, 10):
        d.rect(10, b, 234, 3, "o")
        d.rect(10, b + 1, 234, 1, "b")
    s.pose(d.im, 0, y)


def paroi(s):
    """Mur du haut de la mine, en roche."""
    d = Dessin(L, 42)
    d.rect(0, 0, L, 41, "N")
    r = random.Random(2)
    for _ in range(70):
        x, y = r.randint(-4, L), r.randint(-2, 34)
        d.poly([(x, y + 7), (x + 3, y), (x + 11, y + 1), (x + 14, y + 7)], ("N", "n", "S"), False, coupe=(-0.75, 0.2))
    d.rect(0, 38, L, 3, "o")
    s.im.alpha_composite(d.im)


def voie(s, y=91, h=30):
    """Voie romaine pavée, d'un bord à l'autre."""
    d = Dessin(L, h + 6)
    d.rect(0, 1, L, h + 4, "S")
    r = random.Random(11)
    for j in range(5):
        x = -r.randint(0, 9)
        while x < L:
            l = r.randint(8, 13)
            d.rect(x, 3 + j * 6, l - 1, 5, r.choice(("s", "s", "l")))
            d.rect(x, 3 + j * 6, l - 1, 1, "l")
            x += l
    d.rect(0, 0, L, 2, "l")
    d.rect(0, h + 4, L, 2, "l")
    d.rect(0, h + 5, L, 1, "o")
    s.pose(d.im, 0, y)


def chapitre5():
    T = themes()
    out = {}
    simple = lambda nom, sorties, graine, taches=(), plantes=9: _simple(T[nom], sorties, graine, taches, plantes)
    # M2 : le village et sa forge
    s = simple("village", "LRD", 61, ((64, 52, 9, 6),), 4)
    for x in range(-2, L, 56):
        s.pied(palissade(8), x + 28, 43)
    for x in (52, 204):
        s.pied(hutte_ronde(), x, 50)
    s.pied(hutte_ronde(True), 210, 166)
    for x, y in ((166, 50), (178, 51)):
        s.pied(tonneau(), x, y)
    out["M2"] = s
    # branche ouest : la forêt
    s = simple("bois", "RU", 62, ((60, 76, 4, 3), (150, 118, 4, 2)), 12)
    for x, y in ((60, 70), (178, 78), (96, 146)):
        s.pied(nature(4, 0, 2, 2), x, y)
    out["G2"] = s
    s = simple("bois", "D", 63, ((62, 60, 8, 5),), 5)
    for x, y in ((52, 58), (206, 60)):
        s.pied(meule(), x, y)
    for x, y in ((84, 54), (170, 55), (182, 57)):
        s.pied(nature(4 if x < 100 else 5, 8), x, y)
    out["G3"] = s
    # branche sud : la lande et la mine
    s = simple("lande", "UL", 64, ((50, 70, 5, 4), (150, 100, 4, 4)), 9)
    for x, y in ((40, 62), (216, 62), (72, 48), (186, 48)):
        s.pied(crane_pieu(), x, y)
    for x in (62, 194):
        s.pied(palissade(6), x, 43)
    out["M1"] = s
    s = _simple(T["mine"], "R", 65, ((50, 56, 5, 3), (140, 120, 5, 2)), 9, haut=False)
    rails(s, 98)
    paroi(s)
    for x in (34, 92, 164, 222):
        etais(s, x)
    for x, y in ((62, 58), (196, 60), (74, 160)):
        filon(s, x, y)
    out["G1"] = s
    # branche est : la voie et le camp romains
    s = Salle(T["village"], 66)
    s.chemins("D")
    voie(s)
    s.seme(s.t["plantes"], 8, evite=[(x, 106) for x in range(20, 240, 16)])
    s.foret("LD")
    d = Dessin(14, 26)  # borne milliaire
    d.rect(1, 22, 12, 4, "o")
    d.rect(2, 22, 10, 3, "s")
    d.rect(3, 2, 8, 21, "o")
    d.rect(4, 3, 6, 19, "l")
    d.rect(4, 3, 2, 19, "w")
    for y in (7, 10, 13):
        d.rect(5, y, 4, 1, "S")
    for x in (58, 188):
        s.pied(d.im, x, 88)
    out["D2"] = s
    s = simple("village", "U", 67, ((52, 60, 9, 6),), 3)
    for x in range(-2, L, 56):
        s.pied(palissade(8), x + 28, 38)
    for x in (46, 88, 172, 212):
        s.pied(tente(), x, 52)
    for x in (108, 150):
        s.pied(enseigne(), x, 54)
    out["D1"] = s
    # M3 : le cercle du druide, un triskell dessiné au sol
    s = Salle(T["bois"], 68)
    d = Dessin(L, H)
    for k in (0, 1):
        for i in range(900):
            a = i / 900 * 6.2832
            for q in range(3):
                d.pt(128 + math.cos(a) * (76 + q), 107 + math.sin(a) * (48 + q), "Y" if q == 1 else "j")
    triskell(d, 128, 107, 66, "j", 7)
    triskell(d, 128, 107, 66, "Y", 3)
    s.im.alpha_composite(d.im)
    s.chemins("D")
    s.seme(s.t["plantes"], 4)
    s.foret("D")
    for x, g in ((34, 1), (62, 0), (90, 1), (166, 1), (194, 0), (222, 1)):
        s.pied(nature(21, 14, 2, 3) if g else nature(15, 14, 2, 2), x, 45)
    out["M3"] = s
    # D3 : la source sacrée
    s = Salle(T["bois"], 69)
    s.chemins("L")
    s.mare(150, 104, 58, 34, ("#8d977f", "#ffffff", "#79b8ce", "#71ddee"))
    r = random.Random(3)
    for i in range(22):  # margelle de pierres
        a = i / 22 * 6.2832
        s.pied(nature(17 + r.randint(0, 2), 17), 150 + math.cos(a) * 65, 111 + math.sin(a) * 41) if abs(a - 3.14) > 0.4 else None
    for x, y in ((118, 92), (140, 122), (170, 96), (188, 114), (152, 84)):
        s.pied(torque()[0], x, y)
    s.foret("L")
    for x in (60, 216):
        s.pied(pierre_levee()[0], x, 58)
    s.pied(nature(6, 8, 2, 2), 128, 52)
    out["D3"] = s
    return {"c5_" + k: v.im for k, v in out.items()}


def _simple(theme, sorties, graine, taches, plantes, haut=True):
    s = Salle(theme, graine)
    for q in taches:
        s.terre(*q)
    s.chemins(sorties)
    s.seme(s.t["plantes"], plantes)
    s.foret(sorties, haut)
    return s


# ---------------------------------------------------------------- écriture
def range_planche(s, largeur=320):
    """Range les sprites par étagères ; rend la planche et {nom: [[x, y, l, h], ...]}."""
    tous = sorted(((im, nom, i) for nom, v in s.items() for i, im in enumerate(v)), key=lambda t: -t[0].height)
    place, x, y, haut = {nom: [None] * len(v) for nom, v in s.items()}, 0, 0, 0
    for im, nom, i in tous:
        if x + im.width > largeur:
            x, y, haut = 0, y + haut + 1, 0
        place[nom][i] = [x, y, im.width, im.height]
        x, haut = x + im.width + 1, max(haut, im.height)
    planche = Image.new("RGBA", (largeur, y + haut))
    for im, nom, i in tous:
        planche.paste(im, tuple(place[nom][i][:2]))
    return planche, place


def modeles():
    """Fleurs de référence, relues dans les décors déjà fabriqués (voir fleurs.py)."""
    return [(s, fleurs.modele(Image.open(JEU / "images/decors_0.png").convert("RGBA").crop((0, 0, 256, 192)), b))
            for s, n, b in fleurs.MODELES if n == "p_plain"]


def main():
    decors.PACK = Path(sys.argv[1])
    f = JEU / "graphismes-donnees.js"
    entete, corps = f.read_text().split("const GFX_DONNEES=")
    donnees = json.loads(corps.strip().rstrip(";"))
    assert donnees["salles"]["p_plain"] == [0, 0], "p_plain a changé de place : corriger modeles()"
    salles = chapitre5()
    bande = Image.new("RGBA", (L, H * len(salles)))
    for i, (nom, im) in enumerate(salles.items()):
        bande.paste(im, (0, i * H))
        donnees["salles"][nom] = [5, i]
    bande.save(JEU / "images/decors_5.png", optimize=True)
    s = sprites()
    sol = []
    for nom, im in salles.items():
        im, propre = im.convert("RGBA"), im.convert("RGBA")
        px, liste = im.load(), []
        for sorte, m in modeles():
            for x, y in fleurs.cherche(px, L, H, m):
                liste.append((sorte, {(x + a, y + b) for (a, b), c in m.items() if px[x + a, y + b][:3] == c}))
        for _, masque in liste:
            fleurs.nettoie(propre, masque)
        donnees["fleurs"].pop(nom, None)
        for sorte, masque in liste:
            xs, ys = [p[0] for p in masque], [p[1] for p in masque]
            b = (min(xs), min(ys), max(xs) + 1, max(ys) + 1)
            sol.append(propre.crop(b))
            donnees["fleurs"].setdefault(nom, []).append([b[0], b[1], b[2] - b[0], b[3] - b[1], len(sol) - 1, sorte])
    s["sol_fleurs5"] = sol
    planche, donnees["sprites5"] = range_planche(s)
    planche.save(JEU / "images/sprites_5.png", optimize=True)
    f.write_text(entete + "const GFX_DONNEES=" + json.dumps(donnees, ensure_ascii=False, separators=(",", ":")) + ";\n")


if __name__ == "__main__":
    main()
