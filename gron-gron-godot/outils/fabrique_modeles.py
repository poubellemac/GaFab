#!/usr/bin/env python3
"""Fabrique les modèles 3D du jeu (petits cubes, mêmes couleurs que les sprites) au format .glb.

Lancer depuis n'importe où : python3 outils/fabrique_modeles.py
Repère : x à droite, y en haut, z vers l'avant du personnage. 16 cubes = 1 GG = 1 unité Godot.
"""
import json
import struct
from pathlib import Path

from PIL import Image

RACINE = Path(__file__).resolve().parent.parent
SORTIE = RACINE / "modeles"
COULEURS = {
    "o": "#141b1b", "h": "#4b2a20", "H": "#80492c", "k": "#f2b888", "K": "#c97b54",
    "w": "#fff6e4", "f": "#f0a03c", "s": "#a34f20",
    "r": "#e0663a", "R": "#a83a30", "y": "#ffd27a", "e": "#ffe94a",
    "g": "#8f9880", "G": "#b7bfa9", "d": "#5f7160",
    "v": "#74a334", "V": "#adbc3a", "u": "#4c8148", "U": "#34585a",
    "t": "#ef7d42", "T": "#9d5a42", "B": "#ffcc8c",
}
FACES = [  # direction, axe normal, axes de la face
    ((1, 0, 0), 0, 1, 2), ((-1, 0, 0), 0, 1, 2),
    ((0, 1, 0), 1, 0, 2), ((0, -1, 0), 1, 0, 2),
    ((0, 0, 1), 2, 0, 1), ((0, 0, -1), 2, 0, 1),
]


def teinte(couleur):
    """Couleur #rrggbb en nombres entre 0 et 1.

    Le format glTF demande des valeurs linéaires, mais le rendu « Compatibilité » de Godot
    affiche ces valeurs telles quelles : on garde donc les couleurs des sprites.
    """
    return [v / 255 for v in bytes.fromhex(couleur[1:])] + [1.0]


def maillage(cubes, pivot, taille):
    """Garde les faces visibles et réunit les voisines de même couleur."""
    points, normales, teintes, indices = [], [], [], []
    for sens, n, a, b in FACES:
        visibles = {
            p: c for p, c in cubes.items()
            if (p[0] + sens[0], p[1] + sens[1], p[2] + sens[2]) not in cubes
        }
        for p in sorted(visibles):
            if p not in visibles:
                continue
            couleur = visibles[p]

            def voisin(i, j):
                q = list(p)
                q[a] += i
                q[b] += j
                return tuple(q)

            large = 1
            while visibles.get(voisin(large, 0)) == couleur:
                large += 1
            haut = 1
            while all(visibles.get(voisin(i, haut)) == couleur for i in range(large)):
                haut += 1
            for i in range(large):
                for j in range(haut):
                    del visibles[voisin(i, j)]
            debut = len(points)
            for i, j in ((0, 0), (large, 0), (large, haut), (0, haut)):
                q = list(p)
                q[a] += i
                q[b] += j
                q[n] += 1 if sens[n] > 0 else 0
                points.append([(q[k] - pivot[k]) * taille for k in range(3)])
                normales.append(list(map(float, sens)))
                teintes.append(teinte(couleur))
            # le sens de rotation des sommets dépend de l'axe et du côté
            direct = (sens[n] > 0) == (n != 1)
            ordre = (0, 1, 2, 0, 2, 3) if direct else (0, 2, 1, 0, 3, 2)
            indices += [debut + i for i in ordre]
    return points, normales, teintes, indices


def ecrire(nom, morceaux, taille=1 / 16):
    """morceaux : {nom: (cubes, pivot)}. Chaque morceau devient un nœud animable dans Godot."""
    binaire = bytearray()
    vues, acces, mailles, noeuds = [], [], [], []

    def ajoute(valeurs, genre, composant, cible, bornes=False):
        while len(binaire) % 4:
            binaire.append(0)
        debut = len(binaire)
        if genre == "SCALAR":
            binaire.extend(struct.pack(f"<{len(valeurs)}I", *valeurs))
        else:
            for v in valeurs:
                binaire.extend(struct.pack(f"<{len(v)}f", *v))
        vues.append({"buffer": 0, "byteOffset": debut, "byteLength": len(binaire) - debut, "target": cible})
        acc = {"bufferView": len(vues) - 1, "componentType": composant, "count": len(valeurs), "type": genre}
        if bornes:
            acc["min"] = [min(v[i] for v in valeurs) for i in range(3)]
            acc["max"] = [max(v[i] for v in valeurs) for i in range(3)]
        acces.append(acc)
        return len(acces) - 1

    faces = 0
    for morceau, (cubes, pivot) in morceaux.items():
        points, normales, teintes, indices = maillage(cubes, pivot, taille)
        faces += len(indices) // 6
        mailles.append({"name": morceau, "primitives": [{
            "attributes": {
                "POSITION": ajoute(points, "VEC3", 5126, 34962, True),
                "NORMAL": ajoute(normales, "VEC3", 5126, 34962),
                "COLOR_0": ajoute(teintes, "VEC4", 5126, 34962),
            },
            "indices": ajoute(indices, "SCALAR", 5125, 34963),
            "material": 0,
        }]})
        noeuds.append({
            "name": morceau, "mesh": len(mailles) - 1,
            "translation": [v * taille for v in pivot],
        })
    entete = json.dumps({
        "asset": {"version": "2.0", "generator": "fabrique_modeles.py"},
        "scene": 0, "scenes": [{"name": nom, "nodes": list(range(len(noeuds)))}],
        "nodes": noeuds, "meshes": mailles,
        "materials": [{"name": "cubes", "pbrMetallicRoughness": {"metallicFactor": 0, "roughnessFactor": 1}}],
        "accessors": acces, "bufferViews": vues, "buffers": [{"byteLength": len(binaire)}],
    }).encode()
    entete += b" " * (-len(entete) % 4)
    binaire += b"\0" * (-len(binaire) % 4)
    total = 28 + len(entete) + len(binaire)
    (SORTIE / f"{nom}.glb").write_bytes(
        struct.pack("<4sII", b"glTF", 2, total)
        + struct.pack("<I4s", len(entete), b"JSON") + entete
        + struct.pack("<I4s", len(binaire), b"BIN\0") + bytes(binaire)
    )
    print(f"{nom} : {faces} faces")


def hasard(*p):
    """Nombre entre 0 et 99, toujours le même pour un même cube."""
    n = 0
    for v in p:
        n = (n * 31 + (v + 64) * 7919) % 100003
    return n * 37 % 100


def bloc(cubes, xs, ys, zs, c):
    """Pavé plein ; les bornes sont comprises."""
    for x in range(xs[0], xs[1] + 1):
        for y in range(ys[0], ys[1] + 1):
            for z in range(zs[0], zs[1] + 1):
                cubes[x, y, z] = COULEURS[c]


def boule(centre, rayons, couleur, puissance=2):
    """Ellipsoïde ; une puissance plus grande donne une forme plus carrée."""
    cubes = {}
    r = [int(v) + 2 for v in rayons]
    for x in range(-r[0], r[0] + 1):
        for y in range(-r[1], r[1] + 1):
            for z in range(-r[2], r[2] + 1):
                p = (int(centre[0] // 1) + x, int(centre[1] // 1) + y, int(centre[2] // 1) + z)
                d = [abs((p[i] + 0.5 - centre[i]) / rayons[i]) ** puissance for i in range(3)]
                if sum(d) <= 1:
                    cubes[p] = COULEURS[couleur(p) if callable(couleur) else couleur]
    return cubes


# ---------------------------------------------------------------- personnages
def gron_gron():
    tete = boule((0, 11, 0), (6.2, 5.3, 5.4), lambda p: "H" if hasard(*p) < 9 else "h", 4)
    for x in (-4, -1, 2):  # mèches du dessus
        bloc(tete, (x, x + 1), (16, 16), (-1, 1), "h")
    for x in range(-4, 4):
        for y in range(8, 13):
            if (x in (-4, 3)) and y == 12:
                continue
            avant = max(z for (a, b, z) in tete if a == x and b == y)
            c = "o" if x in (-3, 2) and y in (9, 10) else "k"
            tete[x, y, avant] = COULEURS[c]
    bloc(tete, (-1, 0), (9, 9), (5, 5), "K")  # nez
    bloc(tete, (-3, 2), (7, 7), (5, 5), "h")  # barbe
    bloc(tete, (-2, 1), (6, 6), (4, 5), "h")
    corps = {}
    bloc(corps, (-4, 3), (3, 7), (-3, 2), "f")
    for p in list(corps):
        if hasard(*p) < 16:
            corps[p] = COULEURS["s"]
    for p in list(corps):  # épaule nue, la peau de bête passe en travers
        if p[1] >= 6 and p[0] < p[1] - 8:
            corps[p] = COULEURS["k"]
    morceaux = {"corps": (corps, (0, 3, 0)), "tete": (tete, (0, 7, 0))}
    for nom, x in (("bras_g", 4), ("bras_d", -6)):
        bras = {}
        bloc(bras, (x, x + 1), (3, 7), (-1, 1), "k")
        bloc(bras, (x, x + 1), (3, 3), (-1, 1), "K")
        morceaux[nom] = (bras, (x + 1, 7, 0.5))
    for nom, x in (("jambe_g", 1), ("jambe_d", -3)):
        jambe = {}
        bloc(jambe, (x, x + 1), (0, 2), (-1, 0), "k")
        bloc(jambe, (x, x + 1), (0, 0), (1, 1), "K")
        morceaux[nom] = (jambe, (x + 1, 3, 0))
    ecrire("gron_gron", morceaux)


def raptor():
    def peau(p):
        if p[1] >= 8 and p[2] % 3 == 0:
            return "R"
        return "y" if p[1] <= 5 and p[2] > -3 else "r"

    corps = boule((0, 6.5, -1), (3.4, 3.2, 5), peau, 2.5)
    bloc(corps, (-2, 1), (7, 10), (2, 3), "r")
    bloc(corps, (-1, 0), (6, 9), (4, 4), "y")
    for x in (-4, 3):
        bloc(corps, (x, x), (5, 6), (2, 2), "R")
        bloc(corps, (x, x), (5, 5), (3, 3), "R")
    tete = {}
    bloc(tete, (-3, 2), (11, 14), (1, 6), "r")
    bloc(tete, (-2, 1), (11, 13), (7, 9), "r")
    bloc(tete, (-2, 1), (9, 9), (2, 8), "R")
    bloc(tete, (-2, 1), (10, 10), (2, 8), "o")
    for z in (3, 5, 7):
        for x in (-3, 2):
            bloc(tete, (x, x), (10, 10), (z, z), "w")
    for x in (-2, 1):
        bloc(tete, (x, x), (10, 10), (9, 9), "w")
        bloc(tete, (x, x), (13, 13), (9, 9), "o")
    for x in (-4, 3):  # yeux
        bloc(tete, (x, x), (12, 13), (4, 5), "e")
        bloc(tete, (x, x), (12, 13), (5, 5), "o")
    bloc(tete, (-1, 0), (15, 15), (1, 4), "R")
    queue = {}
    for i in range(8):
        e = max(0, 2 - i // 3)
        bloc(queue, (-e, e - 1 if e else 0), (6 + i // 2, 6 + i // 2 + e), (-6 - i, -6 - i), "R" if i % 3 == 0 else "r")
    morceaux = {"corps": (corps, (0, 5, 0)), "tete": (tete, (0, 10, 2)), "queue": (queue, (0, 7, -5))}
    for nom, x in (("jambe_g", 1), ("jambe_d", -3)):
        jambe = {}
        bloc(jambe, (x, x + 1), (0, 4), (-2, -1), "R")
        bloc(jambe, (x, x + 1), (0, 0), (0, 1), "r")
        morceaux[nom] = (jambe, (x + 1, 5, -1))
    ecrire("raptor", morceaux)


# ---------------------------------------------------------------- décor
def decor():
    def pierre(p):
        lumiere = p[1] + p[0] * -0.4 + hasard(p[0] // 3, p[1] // 3, p[2] // 3) * 0.06
        return "G" if lumiere > 12 else "g" if lumiere > 6 else "d"

    rocher = boule((0, 5, 0), (8, 8, 7), pierre, 2.6)
    ecrire("rocher", {"rocher": ({p: c for p, c in rocher.items() if p[1] >= 0}, (0, 0, 0))})
    caillou = boule((0, 0, 0), (2.4, 2, 2.2), lambda p: "G" if p[1] > 0 else "g")
    ecrire("pierre", {"pierre": (caillou, (0, 0, 0))})

    # les arbres ont des cubes deux fois plus gros
    def feuillage(p):
        n = hasard(*p)
        return "V" if p[1] > 8 or (p[1] > 6 and n < 50) else "v" if p[1] > 4 or n < 50 else "u"

    arbre = {}
    for x in range(-3, 3):
        for z in range(-3, 3):
            if abs(x + 0.5) + abs(z + 0.5) < 5:
                for y in range(0, 4):
                    arbre[x, y, z] = COULEURS["T" if (x + z) % 3 == 0 else "t"]
    arbre.update(boule((0, 9, 0), (8, 6.6, 8), feuillage, 2.6))
    ecrire("arbre", {"arbre": (arbre, (0, 0, 0))}, 1 / 8)
    sapin = {}
    for x in range(-2, 2):
        for z in range(-2, 2):
            for y in range(0, 3):
                sapin[x, y, z] = COULEURS["T"]
    for base, haut, rayon in ((2, 7, 8), (7, 6, 6.5), (12, 6, 4.8)):
        for i in range(haut):
            r = rayon * (1 - i / (haut + 1.5))
            for x in range(-9, 9):
                for z in range(-9, 9):
                    if (x + 0.5) ** 2 + (z + 0.5) ** 2 <= r * r:
                        c = "U" if i == 0 else "u" if i < 3 or hasard(x, i, z) < 30 else "v"
                        sapin[x, base + i, z] = COULEURS[c]
    ecrire("sapin", {"sapin": (sapin, (0, 0, 0))}, 1 / 8)

    tronc = {}
    for x in range(-8, 8):
        for y in range(0, 10):
            for z in range(-5, 5):
                d = (y - 4.5) ** 2 + (z + 0.5) ** 2
                if d <= 25:
                    if x in (-8, 7):
                        c = "B" if int(d ** 0.5) % 2 == 0 else "t"
                    else:
                        c = "T" if hasard(0, y, z) < 35 else "t"
                    tronc[x, y, z] = COULEURS[c]
    ecrire("tronc", {"tronc": (tronc, (0, 0, 0))})

    for nom, fichier, large in (("piece", "piece.png", 8), ("fleche", "fleche.png", 11)):
        im = Image.open(RACINE / "sprites" / fichier).convert("RGBA")
        plat = {}
        for x in range(large):
            for y in range(im.height):
                r, v, b, a = im.getpixel((x, y))
                if a:
                    for z in (-1, 0):
                        plat[x, im.height - 1 - y, z] = "#%02x%02x%02x" % (r, v, b)
        ecrire(nom, {nom: (plat, (large / 2, im.height / 2, 0))})


if __name__ == "__main__":
    SORTIE.mkdir(exist_ok=True)
    gron_gron()
    raptor()
    decor()
