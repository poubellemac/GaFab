"""Objets : char, bateau, épave, cage, porte de bronze (chapitre 4) ; panier et tas d'os à casser (chapitres 1 et 2)."""
import math

from crayon import Dessin


def char():
    """Caisse de bronze et roue à rayons, deux positions de la roue (20 x 21)."""
    out = []
    for f in (0, 1):
        d = Dessin(20, 21)
        d.poly([(1, 6), (16, 6), (17, 14), (2, 14)], ("Z", "j", "Y"), coupe=(-0.8, 0.5))
        d.rect(1, 6, 16, 1, "y")
        d.rect(2, 11, 15, 1, "B")
        for x in (5, 9, 13):
            d.rect(x, 8, 2, 2, "z")
            d.pt(x, 8, "w")
        d.rect(15, 1, 3, 13, "o")
        d.rect(16, 2, 1, 11, "Y")
        d.rond(8.5, 14.5, 5.4, 5.4, ("B", "b", "j"))
        d.rond(8.5, 14.5, 3.6, 3.6, ("o",) * 3, False)
        for i in range(4):
            a = i * math.pi / 4 + f * math.pi / 8
            for k in (-3, -2, -1, 1, 2, 3):
                d.pt(8.5 + math.cos(a) * k, 14.5 + math.sin(a) * k, "j")
        d.rect(8, 14, 2, 2, "z")
        out.append(d.im)
    return out


def bateau():
    """Bateau des Peuples de la mer, vu de dessus (32 x 74)."""
    d = Dessin(32, 74)
    g = [(16 - 13 * math.sin(math.pi * t) ** 0.6, 2 + 70 * t) for t in [i / 16 for i in range(17)]]
    coque = g + [(32 - x, y) for x, y in reversed(g)]
    d.poly(coque, ("B", "b", "j"), coupe=(-0.5, 0.5))
    pont = [(16 + (x - 16) * 0.72, 37 + (y - 37) * 0.86) for x, y in coque]
    d.poly(pont, ("m", "B", "B"), "o", coupe=(-9, 0.7))
    for y in range(12, 64, 5):
        for x in range(7, 25):
            if d.im.getpixel((x, y))[:3] == (150, 83, 64):
                d.pt(x, y, "m")
    for y in (22, 36, 50):
        d.rect(6, y, 20, 3, "o")
        d.rect(7, y, 18, 2, "j")
    d.rect(14, 16, 4, 40, "o")
    d.rect(15, 17, 2, 38, "b")
    d.rect(2, 24, 8, 26, "o")
    for j in range(24):
        d.rect(3, 25 + j, 6, 1, "r" if j // 4 % 2 else "W")
    for y in (18, 30, 42, 54):
        d.rond(28, y, 2.4, 3.2, ("Z", "z", "y"))
        d.pt(28, y, "r")
    return [d.im]


def epave():
    """Vieille barque échouée, vue de côté (54 x 34)."""
    d = Dessin(54, 34)
    d.rect(29, 1, 4, 22, "o")
    d.rect(30, 2, 2, 21, "b")
    d.poly([(33, 3), (44, 6), (41, 9), (43, 13), (33, 12)], ("Y", "W", "W"))
    d.poly([(2, 9), (6, 9), (9, 17), (45, 17), (48, 8), (52, 8), (49, 25), (42, 32), (12, 32), (5, 25)], ("m", "B", "b"), coupe=(-0.35, 0.45))
    for y in (21, 26):
        for x in range(6, 49):
            if d.im.getpixel((x, y))[3] and d.im.getpixel((x, y))[:3] != (20, 27, 27):
                d.pt(x, y, "o" if x % 9 else "m")
    d.rect(9, 17, 37, 1, "j")
    d.poly([(20, 21), (28, 20), (30, 25), (26, 28), (19, 27)], ("o",) * 3)
    for x in (13, 36, 42):
        d.pts([(x, 23), (x + 1, 29)], "L")
    return [d.im]


def cage():
    """Barreaux de bois (19 x 18) ; le fond est à part."""
    fond = Dessin(19, 18)
    fond.rect(0, 0, 19, 18, "o")
    fond.rect(1, 1, 17, 16, "N")
    d = Dessin(19, 18)
    for x in (1, 5, 9, 13, 17):
        d.rect(x, 1, 1, 16, "j")
        d.rect(x + 1, 2, 1, 14, "o")
    for y in (0, 15):
        d.rect(0, y, 19, 3, "o")
        d.rect(1, y + 1, 17, 1, "Y" if y == 0 else "b")
    return [fond.im, d.im]


def porte_bronze():
    d = Dessin(12, 31)
    d.rect(0, 0, 12, 31, "o")
    d.rect(1, 1, 10, 29, "Z")
    for x in (2, 5, 8):
        d.rect(x, 1, 2, 29, "j")
        d.rect(x, 1, 1, 29, "Y")
    for y in (5, 14, 23):
        d.rect(1, y, 10, 3, "o")
        d.rect(1, y, 10, 2, "z")
        d.pts([(2, y), (8, y)], "w")
    return [d.im]


def panier():
    """Panier d'osier à casser, avec une anse (16 x 17)."""
    d = Dessin(16, 17)
    d.boudin([(3, 8), (4, 3.5), (8, 1.8), (12, 3.5), (13, 8)], (1.6, 1.6), ("B", "j", "Y"))
    d.poly([(1, 8), (15, 8), (13, 16), (3, 16)], ("j", "j", "Y"), coupe=(-2, 2))
    for y in range(10, 16):  # tressage
        for x in range(2, 14):
            if d.im.getpixel((x, y))[:3] != (20, 27, 27) and d.im.getpixel((x, y))[3]:
                d.pt(x, y, "yjB"[(x + (y // 2) * 2) % 4 // 2 + (y % 2)])
    d.rect(1, 8, 14, 2, "Y")
    d.rect(2, 8, 12, 1, "y")
    return [d.im]


def tas_os():
    """Tas d'os à casser, avec un crâne (17 x 13)."""
    d = Dessin(17, 13)
    os_ = ("Y", "W", "w")
    d.boudin([(2, 10), (14, 8)], (2.6, 2.6), os_)
    d.boudin([(3, 7), (14, 11)], (2.6, 2.6), os_)
    for x, y in ((2, 9), (14, 7), (3, 6), (14, 11)):
        d.rond(x, y + 0.5, 1.6, 1.6, os_)
    d.rond(8.5, 4.6, 4.2, 3.6, os_)
    d.rect(6, 4, 2, 2, "o")
    d.rect(10, 4, 2, 2, "o")
    d.rect(8, 7, 1, 1, "o")
    return [d.im]
