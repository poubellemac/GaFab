"""Animaux et monstres absents du pack, dessinés dans le même style. Tous regardent à droite.

Chaque fonction rend la liste des images de l'animation (0 et 1 : marche ; 2 : attaque).
"""
from crayon import Dessin

MAM = ("B", "b", "j")


def mammouth(tons=("m", "B", "b"), poil="j", trompe=None):
    out = []
    for f in (0, 1):
        d = Dessin(35, 29)
        for x, o in ((7, 1), (20, 1)):
            d.patte(x - (o if f else 0), 19, 4, 7, (tons[0], tons[0]), "n")
        d.poly([(1, 14), (2, 9), (7, 6), (13, 6), (19, 4), (24, 7), (25, 20), (20, 22), (4, 21)], tons)
        for x, o in ((3, 1), (16, 1)):
            d.patte(x + (o if f else 0), 20, 4, 7, tons, "Y")
        for x in range(4, 23, 3):  # franges de poils
            d.pts([(x, 20), (x + 1, 20), (x, 21)], tons[0])
        for x, y in ((7, 9), (12, 9), (10, 13), (16, 12), (6, 15), (14, 17)):
            d.pts([(x, y), (x + 1, y + 1)], tons[2])
        d.boudin([(31, 13), (32, 18), (31, 23), (29, 25)], (5, 3), tons)
        d.rond(26, 10, 6.4, 7, tons)
        d.rond(26, 4.6, 4, 2.6, (tons[1], tons[2], poil))
        d.rond(21.5, 11, 3, 4.4, (tons[0], tons[0], tons[1]))
        d.rect(27, 9, 2, 2, "o")
        d.pt(27, 9, "w")
        d.boudin([(26, 15), (27, 19), (30, 21), (34, 19)], (3, 1.6), ("Y", "W", "w"))
        d.pts([(1, 12), (0, 13), (0, 14)], "o")
        out.append(d.im)
    return out


def rhino():
    out = []
    T = ("S", "s", "l")
    for f in (0, 1):
        d = Dessin(26, 18)
        for x in (6, 15):
            d.patte(x - f, 12, 3, 4, ("n", "S"))
        d.rond(10, 8.5, 9, 6, T)
        for x in (3, 12):
            d.patte(x + f, 12, 3, 4, T)
        d.pts([(8, 4), (7, 5), (7, 6), (7, 7), (14, 4), (14, 5), (13, 6)], "S")
        d.poly([(22, 5), (25, 0), (25.9, 1), (25, 8)], ("Y", "W", "w"))
        d.rond(20, 9, 4.6, 4, T)
        d.poly([(17, 6), (16, 1.5), (19, 4)], ("P", "s", "s"))
        d.rect(20, 7, 1, 2, "o")
        d.pts([(23, 10)], "o")
        d.pts([(22, 12), (23, 12)], "S")
        d.pts([(0, 6), (0, 7), (1, 5)], "o")
        out.append(d.im)
    return out


def insecte():
    out = []
    for f in (0, 1):
        d = Dessin(15, 13)
        y = 3 if f else 5
        d.rond(5, y, 4, 2.2, ("E", "L", "w"), "d")
        d.rond(5, 8, 4, 2.6, ("G", "g", "V"))
        d.pts([(3, 7), (3, 8), (5, 6), (5, 7), (5, 8), (5, 9)], "z")
        d.rond(10.5, 7, 2.8, 2.8, ("G", "g", "V"))
        d.rect(10, 5, 2, 2, "r")
        d.pt(10, 5, "w")
        d.pts([(12, 3), (13, 2), (3, 11), (6, 11), (9, 11)], "o")
        d.pts([(2 + f, 12), (6 + f, 12), (10 - f, 12)], "o")
        out.append(d.im)
    return out


def tigre(neige=False):
    T = ("j", "Y", "y") if not neige else ("L", "W", "w")
    raye = "B" if not neige else "n"
    out = []
    for f in (0, 1, 2):
        d = Dessin(24, 18)
        dy = 3 if f == 2 else 0
        d.boudin([(4, 8 + dy), (1.5, 6 + dy), (1.5, 2 + dy)], (2, 1.6), T)
        d.pt(1, 2 + dy, raye)
        if f < 2:
            for x in (6, 14):
                d.patte(x - f, 12, 2, 4, (T[0], T[0]))
        d.rond(9.5, 9.5 + dy, 7.5, 4 if f < 2 else 3, T)
        if f < 2:
            for x in (3, 12):
                d.patte(x + f, 12, 2, 4, T, T[2])
        else:
            d.rect(3, 15, 5, 2, T[1])
            d.rect(12, 15, 6, 2, T[1])
            d.pts([(x, 17) for x in list(range(3, 8)) + list(range(12, 18))], "o")
        for x in (5, 8, 11):
            d.pts([(x, 6 + dy), (x, 7 + dy), (x + 1, 8 + dy)], raye)
        d.poly([(13.5, 3 + dy), (14, 0 + dy), (17, 3 + dy)], (T[0],))
        d.poly([(19, 3 + dy), (21.5, 0 + dy), (22.5, 3 + dy)], (T[0],))
        d.rond(18, 6.5 + dy, 5, 4.4, T)
        d.pts([(15, 3 + dy), (17, 2 + dy), (17, 3 + dy), (19, 2 + dy), (19, 3 + dy), (14, 6 + dy), (14, 8 + dy)], raye)
        d.rect(18, 5 + dy, 1, 2, "o")
        d.rect(21, 5 + dy, 1, 2, "o")
        d.rect(18, 8 + dy, 4, 2, "W")
        d.pts([(20, 8 + dy), (21, 8 + dy)], "a")
        for x in (18, 21):  # dents de sabre
            d.rect(x, 10 + dy, 1, 4, "w")
            d.pts([(x - 1, 11 + dy), (x - 1, 12 + dy), (x - 1, 13 + dy), (x + 1, 11 + dy), (x + 1, 12 + dy), (x, 14 + dy)], "o")
        out.append(d.im)
    return out


def ours():
    T = ("m", "B", "b")
    out = []
    for f in (0, 1):
        d = Dessin(25, 20)
        for x in (6, 14):
            d.patte(x - f, 13, 3, 5, (T[0], T[0]))
        d.rond(9.5, 10, 8.5, 6.4, T)
        for x in (2, 11):
            d.patte(x + f, 13, 4, 5, T, "Y")
        d.rond(14.5, 4, 2, 2, T)
        d.rond(21, 3.6, 2, 2, T)
        d.rond(18, 8, 5.4, 5, T)
        d.rond(21, 10, 2.6, 2.2, ("j", "Y", "W"), False)
        d.rect(22, 8, 2, 1, "o")
        d.rect(17, 6, 1, 2, "o")
        d.rect(20, 6, 1, 2, "o")
        d.pts([(21, 11), (22, 11)], "o")
        out.append(d.im)
    d = Dessin(24, 27)  # debout, griffes levées
    for x in (6, 13):
        d.patte(x, 21, 4, 4, T, "Y")
    d.rond(12, 16, 7.5, 7.5, T)
    d.rond(12, 17, 4, 5, ("b", "j", "j"), False)
    d.boudin([(5, 13), (2.5, 8)], (5, 4), T)
    d.boudin([(19, 13), (21.5, 8)], (5, 4), T)
    for x in (1, 3, 20, 22):
        d.pts([(x, 4), (x, 5)], "w")
    d.rond(7.5, 3, 2, 2, T)
    d.rond(16.5, 3, 2, 2, T)
    d.rond(12, 6.5, 5.6, 5, T)
    d.rond(12, 8.5, 3, 2.4, ("j", "Y", "W"), False)
    d.rect(11, 7, 2, 1, "o")
    d.rect(9, 5, 1, 2, "o")
    d.rect(14, 5, 1, 2, "o")
    d.rect(10, 9, 4, 2, "a")
    d.pts([(10, 9), (13, 9)], "w")
    out.append(d.im)
    return out


def trex():
    T = ("G", "g", "V")
    out = []
    for f in (0, 1, 2):
        d = Dessin(40, 34)
        g = 1 if f == 1 else 0
        d.patte(17 - 2 * g, 24, 4, 7, ("G", "G"), "Y")
        d.boudin([(14, 18), (7, 17), (1.5, 12)], (11, 1.6), T)
        d.rond(17, 17, 9.4, 8, T)
        d.boudin([(20, 15), (25, 10)], (11, 9), T)
        d.boudin([(22, 19), (23, 23)], (5, 3), ("Y", "y", "y"), False)
        for x in range(12, 22, 2):
            d.pts([(x, 21), (x + 1, 22), (x, 23)], "y")
        d.patte(11 + 2 * g, 23, 5, 8, T, "Y")
        d.rect(10 + 2 * g, 30, 8, 1, "Y")
        d.pts([(x + 2 * g, 31) for x in range(10, 18)], "o")
        d.boudin([(24, 18), (28, 19), (28, 21)], (2.4, 2), T)
        d.pts([(28, 22), (29, 21)], "w")
        for x, y in ((3, 12), (7, 14), (11, 12), (15, 9), (19, 8)):  # crête
            d.poly([(x, y + 1), (x + 1.6, y - 2.4), (x + 3.4, y + 1)], ("a", "R", "R"))
        if f == 2:
            d.rect(26, 9, 12, 9, "a")
            d.rect(27, 14, 9, 2, "p")
            d.poly([(24, 13), (27, 16), (37, 16), (38, 19), (27, 20), (23, 17)], T)
            d.poly([(22, 5), (25, 1), (33, 1), (39, 4), (39, 9), (27, 10), (23, 12)], T)
            for x in range(28, 38, 3):
                d.rect(x, 10, 1, 2, "w")
                d.rect(x - 1, 14, 1, 2, "w")
        else:
            d.poly([(22, 8), (25, 3), (33, 3), (39, 6), (39, 14), (36, 16), (26, 16), (22, 13)], T)
            d.rect(28, 12, 11, 1, "o")
            for x in range(29, 39, 2):
                d.pt(x, 13, "w")
        y = 4 if f == 2 else 6
        d.rect(28, y - 1, 3, 3, "z")
        d.rect(29, y, 1, 2, "o")
        d.rect(27, y - 2, 5, 1, "o")
        d.pt(37, y + 1, "o")
        for x, yy in ((12, 14), (16, 13), (14, 17), (19, 16)):
            d.pts([(x, yy), (x + 1, yy)], "G")
        out.append(d.im)
    return out


def tortue():
    out = []
    for f in (0, 1):
        d = Dessin(30, 24)
        for x, y in ((6, 6), (24, 6), (6, 18), (24, 18)):
            d.rond(x + (f if y < 9 else -f), y, 3, 3, ("g", "V", "v"))
        d.rond(15, 12.5, 12, 9.4, ("m", "B", "b"))
        d.rond(15, 11, 9.6, 7, ("B", "b", "j"), "m")
        d.poly([(12, 7), (18, 7), (20.5, 11), (18, 15), (12, 15), (9.5, 11)], ("b", "j", "Y"), "m")
        for a, b in (((12, 7), (11, 4)), ((18, 7), (19, 4)), ((9, 11), (6, 11)), ((20, 11), (24, 11)), ((12, 15), (11, 17)), ((18, 15), (19, 17))):
            n = 4
            for i in range(n):
                d.pt(a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n, "m")
        out.append(d.im)
    return out


def loup(T=("S", "u", "L"), oeil="z"):
    out = []
    for f in (0, 1):
        d = Dessin(18, 14)
        d.boudin([(4, 6), (1.5, 3 + f)], (2.6, 1.6), T)
        for x in (5, 11):
            d.patte(x - f, 9, 1, 3, (T[0], T[0]))
        d.rond(7, 7, 5.4, 3.2, T)
        for x in (3, 9):
            d.patte(x + f, 9, 2, 3, T)
        d.poly([(9.5, 3), (10, -0.6), (12, 2)], (T[0],))
        d.poly([(12.6, 2), (14, -0.6), (14.6, 3)], (T[0],))
        d.rond(12, 5, 3.4, 3.2, T)
        d.rect(14, 5, 3, 2, T[2])
        d.pts([(14, 4), (15, 4), (16, 4), (17, 5), (17, 6), (16, 7), (15, 7), (14, 7)], "o")
        d.pt(16, 5, "o")
        d.rect(12, 4, 1, 2, oeil)
        d.pt(12, 5, "o")
        d.pts([(14, 8), (15, 8)], "o")
        out.append(d.im)
    return out


def aurochs():
    T = ("N", "m", "B")
    out = []
    for f in (0, 1):
        d = Dessin(36, 27)
        for x in (8, 20):
            d.patte(x - f, 18, 3, 6, (T[0], T[0]), "o")
        d.poly([(1, 11), (3, 7), (12, 7), (17, 3), (23, 3), (27, 8), (26, 18), (20, 20), (4, 19)], T)
        for x in (4, 16):
            d.patte(x + f, 18, 4, 7, T, "o")
        d.rect(5, 8, 12, 1, "b")
        d.boudin([(1.5, 10), (0.8, 17)], (1.4, 1.4), T)
        d.pts([(0, 18), (1, 18), (0, 19), (1, 19)], "o")
        d.boudin([(25, 8), (24, 3), (27, 1)], (3, 1.6), ("Y", "W", "w"))
        d.boudin([(31, 8), (34.5, 5), (34, 1.4)], (3, 1.6), ("Y", "W", "w"))
        d.rond(28.5, 11.5, 5, 5, T)
        d.rond(31.5, 14.6, 3.4, 2.8, ("j", "P", "W"))
        d.pts([(31, 14), (33, 14)], "o")
        d.rect(27, 10, 2, 2, "w")
        d.rect(28, 10, 1, 2, "r")
        d.rect(26, 9, 3, 1, "o")
        d.pts([(x, 6) for x in range(26, 31)] + [(27, 7), (29, 7)], "b")
        out.append(d.im)
    return out


def vipere():
    out = []
    for f in (0, 1):
        d = Dessin(20, 11)
        import math
        p = [(1.5 + i, 6.6 + math.sin(i * 0.9 + f * 1.7) * 1.9) for i in range(13)]
        d.boudin(p, (1.4, 3.4), ("g", "V", "v"))
        for i in range(2, 13, 2):
            d.pt(p[i][0], p[i][1], "a")
        d.rond(15.5, 5, 3.2, 2.8, ("g", "V", "v"))
        d.rect(16, 3, 2, 2, "z")
        d.rect(17, 3, 1, 2, "o")
        d.pts([(19, 6), (19, 7)], "r")
        out.append(d.im)
    return out


def scorpion():
    T = ("a", "R", "O")
    out = []
    for f in (0, 1):
        d = Dessin(20, 17)
        for x in (4, 7, 10):
            d.pts([(x, 13), (x - 1 + f, 14), (x - 1 + f, 15)], "o")
        d.boudin([(4, 11), (2, 8), (2.6, 4), (6, 2.4)], (3.4, 2.6), T)
        d.poly([(6.6, 1), (10.5, 3.4), (7, 4.6)], ("Y", "W", "w"))
        d.pt(10, 4, "v")
        d.rond(8, 11, 5.4, 2.8, T)
        d.pts([(6, 9), (6, 10), (6, 11), (9, 9), (9, 10), (9, 11)], "a")
        d.boudin([(12, 12), (14.5, 13)], (1.8, 1.8), T)
        d.rond(16.5, 9, 2.6, 2.2, T)
        d.rond(16.5, 13.6, 2.6, 1.9, T)
        d.pts([(18, 9), (19, 9), (18, 13), (19, 13)], None)
        d.pts([(18, 9), (17, 9), (18, 13), (17, 13)], "o")
        d.pts([(11, 9), (12, 10)], "w")
        out.append(d.im)
    return out


def cobra():
    import math
    T = ("Z", "j", "Y")
    out = []
    for f in (0, 1):
        d = Dessin(18, 16)
        p = [(1.5 + i, 12 + math.sin(i * 0.9 + f * 1.7) * 1.7) for i in range(12)]
        d.boudin(p, (1.4, 3.4), T)
        for i in range(2, 12, 2):
            d.pt(p[i][0], p[i][1], "B")
        d.rond(14, 9.5, 3, 2.6, T)
        d.rect(14, 8, 1, 2, "o")
        d.pts([(17, 10)], "r")
        out.append(d.im)
    d = Dessin(18, 19)
    d.rond(8, 16, 7, 2.6, T)
    d.rond(8, 14, 5, 2, T)
    d.boudin([(8, 14), (9.5, 9)], (3.6, 3.6), T)
    d.rond(9.5, 6.5, 6, 5, T)
    d.poly([(8, 5), (12, 5), (11.5, 12), (9, 12)], ("j", "y", "y"), False)
    for y in (7, 9, 11):
        d.pts([(9, y), (10, y), (11, y)], "j")
    d.rond(10.5, 3.2, 3.2, 2.6, T)
    d.rect(9, 2, 1, 1, "o")
    d.rect(12, 2, 1, 1, "o")
    d.pts([(13, 4), (14, 5), (14, 3)], "r")
    out.append(d.im)
    return out


def croco(petit=False):
    T = ("G", "g", "V")
    out = []
    if petit:
        for f in (0, 1):
            d = Dessin(20, 11)
            d.boudin([(6, 6), (1, 7 - f)], (4, 1.4), T)
            d.rond(8.5, 5.6, 4.6, 2.8, T)
            for x in (5, 10):
                d.patte(x + f, 7, 2, 2, T)
            d.poly([(11, 3.4), (18.6, 4.6), (19, 7.6), (11, 8)], T)
            d.pts([(13, 6), (14, 6), (15, 6), (16, 6), (17, 6), (18, 6)], "o")
            d.pts([(14, 7), (16, 7), (18, 7)], "w")
            d.rect(12, 2, 2, 2, "z")
            d.pt(13, 3, "o")
            for x in (4, 6, 8, 10):
                d.pt(x, 2 if x > 5 else 3, "o")
            out.append(d.im)
        return out
    for f in (0, 1, 2):
        d = Dessin(33, 15)
        g = 1 if f == 1 else 0
        for x in (10, 18):
            d.patte(x - g, 10, 2, 3, ("G", "G"))
        d.boudin([(9, 8), (4, 9), (1, 6)], (6, 1.6), T)
        d.rond(14, 7.6, 8, 4, T)
        for x in (7, 16):
            d.patte(x + g, 10, 3, 3, T, "Y")
        if f == 2:
            d.poly([(21, 7), (31, 9), (31, 12), (21, 11.6)], T)
            d.poly([(19, 5), (22, 2), (31, 0.4), (32, 3), (22, 7)], T)
            d.poly([(22, 7), (31, 3.4), (30, 9), (22, 7.6)], ("a", "p", "p"), False)
            for x in (24, 27, 30):
                d.rect(x, 4 if x > 25 else 5, 1, 2, "w")
                d.rect(x - 1, 8, 1, 1, "w")
        else:
            d.poly([(19, 4.4), (23, 4), (31, 6), (32, 10), (20, 11.4)], T)
            d.rect(23, 8, 9, 1, "o")
            for x in range(24, 32, 2):
                d.pt(x, 9, "w")
            d.pt(30, 6, "o")
        y = 1 if f == 2 else 2
        d.rect(21, y, 3, 3, "z")
        d.rect(22, y + 1, 1, 2, "o")
        d.pts([(20, y), (20, y + 1), (21, y - 1), (22, y - 1), (23, y - 1), (24, y)], "o")
        for x in range(4, 19, 3):
            d.pts([(x, 4 if x > 6 else 6), (x + 1, 4 if x > 6 else 6)], "o")
            d.pt(x, 5 if x > 6 else 7, "v")
        out.append(d.im)
    return out


def hippo():
    T = ("T", "t", "x")
    out = []
    for f in (0, 1, 2):
        d = Dessin(34, 23)
        g = 1 if f == 1 else 0
        for x in (8, 18):
            d.patte(x - g, 16, 4, 4, ("T", "T"))
        d.rond(13, 11, 12, 8, T)
        for x in (3, 14):
            d.patte(x + g, 16, 5, 5, T, "Y")
        d.pts([(0, 9), (1, 8)], "o")
        for x in (21, 26):
            d.rond(x, 2.4, 1.5, 1.6, ("T", "p", "p"))
        if f == 2:
            d.rond(26, 17, 6, 3, T)
            d.rect(22, 9, 10, 7, "p")
            d.rect(22, 13, 9, 2, "r")
            d.rond(26, 6, 7, 4.6, T)
            for x in (24, 30):
                d.rect(x, 9, 2, 2, "w")
                d.rect(x, 13, 2, 2, "w")
            d.rect(23, 4, 1, 2, "o")
            d.rect(27, 4, 1, 2, "o")
            d.pts([(30, 3), (32, 4)], "o")
        else:
            d.rond(24, 8, 6, 6, T)
            d.rond(27, 13, 6, 4.4, ("t", "x", "W"))
            d.pts([(28, 11), (31, 11)], "o")
            d.rect(24, 6, 1, 2, "o")
            d.rect(28, 6, 1, 2, "o")
            d.pts([(x, 15) for x in range(24, 32)], "o")
            d.pts([(25, 16), (30, 16)], "w")
        out.append(d.im)
    return out


def cheval():
    T = ("a", "R", "O")
    out = []
    for f in (0, 1, 2):
        d = Dessin(34, 29)
        pas = {0: (0, 0, 0, 0), 1: (2, -2, 2, -2), 2: (-1, 0, 4, 5)}[f]
        d.boudin([(5, 11), (2, 13), (1.4, 19)], (3, 2), ("N", "n", "n"))
        for x, k in ((9, 1), (19, 3)):
            d.boudin([(x, 16), (x + pas[k] / 2, 21), (x + pas[k], 26 - (4 if f == 2 and k == 3 else 0))], (3.4, 2.4), ("a", "a", "a"))
        d.rond(12.5, 13, 9.4, 5.4, T)
        for x, k in ((6, 0), (17, 2)):
            y = 26 - (6 if f == 2 and k == 2 else 0)
            d.boudin([(x, 16), (x + pas[k] / 2, 21), (x + pas[k], y)], (3.6, 2.6), T)
            d.rect(x + pas[k] - 1, y, 3, 1, "n")
        d.boudin([(20, 12), (25, 5)], (7.6, 5), T)
        d.boudin([(18, 8), (20, 4.6), (23, 2.4)], (3, 2.6), ("N", "n", "n"))
        d.poly([(24, 2), (25, -0.6), (27, 2)], (("R"),))
        d.rond(27, 5, 4.2, 3.2, T)
        d.rond(31, 7, 2.6, 2.2, ("p", "P", "W"))
        d.pt(32, 6, "o")
        d.rect(27, 4, 1, 2, "o")
        d.rect(29, 3, 1, 6, "z")
        d.rect(16, 8, 2, 10, "z")
        d.pts([(18, 9), (18, 11), (18, 13)], "Z")
        d.pts([(24, 0), (23, 0), (23, 1), (22, 0)], "r")
        out.append(d.im)
    return out


def dino():
    """Petit dino cracheur du prologue (16 x 16 dans le jeu)."""
    T = ("g", "V", "v")
    out = []
    for f in (0, 1, 2):
        d = Dessin(15, 14)
        d.boudin([(5, 9), (1.4, 6)], (3.6, 1.4), T)
        d.rond(6.5, 9, 3.6, 2.8, T)
        g = 1 if f == 1 else 0
        for x in (4 + g, 8 - g):
            d.patte(x, 11, 1, 1, T)
            d.rect(x, 12, 2, 1, "Y")
            d.pts([(x - 1, 13), (x, 13), (x + 1, 13), (x + 2, 12), (x - 1, 12)], "o")
        d.rect(6, 9, 3, 2, "y")
        d.rond(9.5, 4.6, 4, 3.6, T)
        if f == 2:
            d.rect(11, 5, 3, 2, "a")
            d.pts([(14, 4), (14, 7), (13, 7), (12, 7)], "o")
        else:
            d.pts([(11, 6), (12, 6), (13, 5)], "g")
        d.rect(9, 3, 2, 2, "w")
        d.rect(10, 3, 1, 2, "o")
        d.pts([(7, 0), (9, 0)], "R")
        d.pts([(6, 0), (8, 0), (10, 0)], "o")
        out.append(d.im)
    return out


def tete_dino():
    """Tête qui surgit d'un trou de la falaise : 0 gueule fermée, 1 ouverte."""
    T = ("G", "g", "V")
    out = []
    for f in (0, 1):
        d = Dessin(20, 16)
        if f:
            d.rond(10, 11, 7, 3.6, T)
            d.rect(4, 8, 12, 4, "a")
            for x in (5, 8, 11, 14):
                d.pts([(x, 11)], "w")
        d.rond(10, 6, 8, 4.8, T)
        for x in (5, 12):
            d.rect(x, 3, 3, 3, "z")
            d.rect(x + 1, 3, 1, 3, "o")
            d.rect(x, 2, 3, 1, "o")
        d.pts([(8, 7), (11, 7)], "o")
        for x in (4, 7, 10, 13):
            d.rect(x, 9, 2, 1, "w")
            d.pt(x, 10, "w")
        out.append(d.im)
    return out


def oiseau():
    """Oiseau de la falaise, de profil."""
    T = ("B", "b", "j")
    out = []
    for f in (0, 1):
        d = Dessin(15, 13)
        d.poly([(0, 5), (4, 6), (4, 9), (0, 8)], T)
        d.rond(6.5, 7.5, 4, 2.8, T)
        d.rond(10.5, 5.5, 2.6, 2.6, ("j", "W", "w"))
        d.poly([(13, 5), (15, 6.4), (12.6, 7.4)], ("Z", "z", "z"))
        d.rect(11, 4, 1, 2, "o")
        if f:
            d.poly([(4, 7), (2, 0.6), (6, 1), (8.6, 6)], ("m", "B", "b"))
        else:
            d.poly([(4, 8), (3, 12.4), (6, 12), (8.6, 8)], ("m", "B", "b"))
        out.append(d.im)
    return out


def geant(ptero=False):
    """Oiseau géant vu du dessus, tête en haut (64 x 48 dans le jeu)."""
    T = ("B", "b", "j") if not ptero else ("a", "R", "O")
    out = []
    for f in (0, 1):
        d = Dessin(44, 33)
        k = -3 if f else 0
        for s in (-1, 1):
            m = lambda x: 22 + s * x
            d.poly([(m(3), 11), (m(12), 6 + k), (m(20), 10 + k * 2), (m(21), 19 + k * 2), (m(17), 17 + k), (m(15), 22 + k), (m(11), 19 + k), (m(8), 24 + k), (m(3), 21)], T, coupe=(-0.55, 0.3))
            for x in (8, 12, 16):
                d.pts([(m(x) - (s < 0), 12 + k), (m(x) - (s < 0), 13 + k), (m(x) - (s < 0), 14 + k)], T[0])
        d.poly([(19, 24), (25, 24), (28, 32), (22, 29.6), (16, 32)], T)
        d.rond(22, 18, 5, 8, T)
        d.rond(22, 18, 2.4, 5, (T[2], "Y", "W"), False)
        d.poly([(20, 4), (22, -0.4), (24, 4)], ("Z", "z", "y"))
        d.rond(22, 7, 4, 4, ("j", "W", "w") if not ptero else T)
        for x in (19, 24):
            d.rect(x, 5, 1, 2, "o")
        if ptero:
            d.poly([(20.6, 8), (22, 14), (23.4, 8)], ("a", "a", "a"))
        out.append(d.im)
    return out


def petit_gris():
    d = Dessin(10, 11)
    T = ("d", "L", "w")
    d.rond(5, 8.4, 2.2, 2.2, T)
    d.pts([(1, 8), (8, 8)], "L")
    d.pts([(0, 8), (0, 9), (1, 7), (9, 8), (9, 9), (8, 7), (1, 9), (8, 9)], "o")
    d.rond(5, 4, 4.2, 3.6, T)
    d.rect(2, 4, 2, 2, "o")
    d.rect(6, 4, 2, 2, "o")
    d.pts([(2, 4), (6, 4)], "e")
    d.pts([(3, 10), (6, 10)], "o")
    return [d.im]


def grand_gris(manchot=False):
    d = Dessin(32, 33)
    T = ("d", "L", "w")
    for x in (12, 18):
        d.patte(x, 25, 2, 6, T)
        d.rect(x - 1, 30, 4, 1, "L")
        d.pts([(x - 2, 30), (x + 3, 30)] + [(x + i, 31) for i in range(-1, 3)], "o")
    if not manchot:
        d.boudin([(12, 19), (8, 24), (8, 27)], (2.6, 2.6), T)
        d.pts([(7, 29), (9, 29)], "L")
    d.boudin([(20, 19), (24, 24), (24, 27)], (2.6, 2.6), T)
    d.pts([(23, 29), (25, 29)], "L")
    d.rond(16, 22, 5, 5.4, T)
    d.pts([(14, 21), (18, 21), (15, 23), (17, 23)], "d")
    d.rond(16, 9.4, 9.4, 8.6, T)
    for s in (-1, 1):
        for y in range(4):
            for x in range(6 - y):
                d.pt(16 + s * (2 + x + (0 if s > 0 else 0)) - (s < 0), 9 + y if x < 5 else 9, "o")
        d.pts([(12, 9), (13, 9)] if s < 0 else [(19, 9), (20, 9)], "e")
    d.rect(14, 15, 4, 1, "o")
    if manchot:
        d.rect(10, 18, 2, 2, "v")
    return d.im


def soucoupe():
    d = Dessin(44, 27)
    d.rond(22, 9, 9, 8.4, ("E", "e", "w"))
    d.pts([(17, 6), (18, 5), (18, 6), (17, 7)], "w")
    d.rond(22, 15.6, 20.6, 7.4, ("S", "u", "L"))
    d.rond(22, 13.4, 14, 3.6, ("u", "L", "w"), "S")
    d.rond(22, 20.6, 8, 3.6, ("n", "S", "S"))
    for i, x in enumerate((4, 10, 17, 25, 32, 38)):
        y = 17 if i in (0, 5) else 19 if i in (1, 4) else 20
        d.rect(x, y - 1, 2, 2, "z" if i % 2 else "r")
        d.pt(x, y - 1, "w")
    d.rond(22, 9, 5, 5, ("E", "e", "w"), False)
    d.rect(20, 7, 1, 2, "o")
    d.rect(23, 7, 1, 2, "o")
    return d.im


def petite_soucoupe():
    d = Dessin(17, 11)
    d.rond(8.5, 4, 3.6, 3.4, ("E", "e", "w"))
    d.rond(8.5, 6.6, 7.4, 2.8, ("S", "u", "L"))
    d.pts([(3, 7), (8, 8), (13, 7)], "r")
    return d.im


def poupon(cheveux, tunique, raye):
    """Enfant de Gron Gron (11 pixels de haut)."""
    out = []
    for f in (0, 1):
        d = Dessin(11, 12)
        d.texte(0, 0, [
            "..oo.oo.o..",
            ".ohhohhoho.",
            "ohhhhhhhhho",
            "ohkkkkkkhho",
            "ohkokkokkho",
            "ohkokkokkho",
            ".ohkkkkkho.",
            "..ohhhhho..",
            ".okftftfko.",
            "..otftfto..",
            "..okoooko.." if not f else "..okooooo..",
            "..ooo.ooo.." if not f else "..ooo......",
        ], {"o": "o", "h": cheveux, "k": "k", "f": tunique, "t": raye})
        out.append(d.im)
    return out
