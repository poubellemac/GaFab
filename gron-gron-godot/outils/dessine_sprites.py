#!/usr/bin/env python3
"""Dessine les sprites de Gron Gron et du raptor (style 16 x 16, gros contour, aplats de couleur).

Lancer depuis n'importe où : python3 outils/dessine_sprites.py
Chaque planche suit le même ordre que le pack Ninja Adventure :
colonnes = bas, haut, gauche, droite ; lignes = images de l'animation.
"""
from pathlib import Path
from PIL import Image

SORTIE = Path(__file__).resolve().parent.parent / "sprites"
COULEURS = {
    "o": "#141b1b", "h": "#4b2a20", "H": "#80492c", "k": "#f2b888", "K": "#c97b54",
    "w": "#fff6e4", "f": "#f0a03c", "s": "#a34f20",
    "r": "#e0663a", "R": "#a83a30", "y": "#ffd27a", "e": "#ffe94a",
    "g": "#8d8a94", "G": "#c5c3c4", "d": "#5a5666", "Y": "#ffd23e", "O": "#c07a1c",
}
VIDE = "." * 16


def image(lignes, miroir=False):
    """Transforme 16 lignes de 16 lettres en image ; le point est transparent."""
    im = Image.new("RGBA", (len(lignes[0]), len(lignes)))
    for y, ligne in enumerate(lignes):
        assert len(ligne) == len(lignes[0]), (y, ligne)
        for x, c in enumerate(ligne):
            if c != ".":
                im.putpixel((x, y), tuple(bytes.fromhex(COULEURS[c][1:])) + (255,))
    return im.transpose(Image.Transpose.FLIP_LEFT_RIGHT) if miroir else im


def planche(nom, bas, haut, droite):
    """Assemble la planche : 4 colonnes (bas, haut, gauche, droite)."""
    n = len(bas)
    im = Image.new("RGBA", (64, 16 * n))
    for i in range(n):
        for col, (lignes, miroir) in enumerate(
            [(bas[i], False), (haut[i], False), (droite[i], True), (droite[i], False)]
        ):
            im.paste(image(lignes, miroir), (col * 16, i * 16))
    im.save(SORTIE / nom)


# ---------------------------------------------------------------- Gron Gron
TETE_BAS = [
    "....oo.oo.oo....",
    "...ohhohhohho...",
    "..ohHhhHhhhhho..",
    ".ohhhhhhhhhhhho.",
    ".ohhhkkkkkkhhho.",
    ".ohhkkkkkkkkhho.",
    ".ohhkokkkkokhho.",
    ".ohhkokkkkokhho.",
    ".ohhhkkKKkkhhho.",
    "..ohhhhhhhhhho..",
]
TETE_HAUT = [
    "....oo.oo.oo....",
    "...ohhohhohho...",
    "..ohHhhHhhhhho..",
    ".ohhhhhhhhHhhho.",
    ".ohhHhhhhhhhhho.",
    ".ohhhhhhHhhhhho.",
    ".ohhhhhhhhhhhho.",
    ".ohHhhhhhhhHhho.",
    ".ohhhhhHhhhhhho.",
    "..ohhhhhhhhhho..",
]
TETE_DROITE = [
    "....oo.oo.oo....",
    "...ohhohhohho...",
    "..ohHhhHhhhhho..",
    ".ohhhhhhhhhhhho.",
    ".ohhhhhhhkkkko..",
    ".ohhHhhhkkkkko..",
    ".ohhhhhhkkkoko..",
    ".ohhhhhkkkkokko.",
    ".ohhhhhhkkkkKo..",
    "..ohhhhhhhhhho..",
]
CORPS_BAS = ["...ohhhhhhhho...", "..okkohhhhfoko..", "..okoffsfffsko..", "...offsffsfoo..."]
CORPS_HAUT = ["...ohhhhhhhho...", "..okokkhhffoko..", "..okokffsfffko..", "...offsffsfoo..."]
CORPS_DROITE = ["...ohhhhhhhho...", "...ofkkohhffo...", "...offkkoffso...", "...osffsffsfo..."]
JAMBES = {
    "pause": ["....okko.okko...", "....oooo.oooo..."],
    "a": ["....okko.oooo...", "....oooo........"],
    "b": ["....oooo.okko...", ".........oooo..."],
}
JAMBES_COTE = {
    "pause": [".....okkoko.....", ".....ooooooo...."],
    "a": ["...okkooookko...", "...oooo..oooo..."],
    "b": ["....ookkoo......", ".....oooo......."],
}
# bras levé puis tendu, pour le lancer
LANCE_BAS = ["okkohhhhhhhho...", "okkohhhhhhffko..", ".oooffsfffsoko..", "...offsffsfoo..."]
LANCE_HAUT = ["...ohhhhhhhhokko", "..okhhhhhhhhokko", "..okoffsfffsooo.", "...offsffsfoo..."]
LANCE_DROITE = ["...ohhhhhhhhoooo", "...offhhhkkkkkko", "...offsfkkkkooo.", "...osffsffsfo..."]


def marche(tete, corps, jambes):
    """4 images : pause, pied gauche, pause, pied droit."""
    cadres = []
    for pas in ("pause", "a", "pause", "b"):
        cadres.append(tete + corps + jambes[pas])
    return cadres


def heros():
    bas = marche(TETE_BAS, CORPS_BAS, JAMBES) + [TETE_BAS + LANCE_BAS + JAMBES["pause"]]
    haut = marche(TETE_HAUT, CORPS_HAUT, JAMBES) + [TETE_HAUT + LANCE_HAUT + JAMBES["pause"]]
    droite = marche(TETE_DROITE, CORPS_DROITE, JAMBES_COTE) + [
        TETE_DROITE + LANCE_DROITE + JAMBES_COTE["pause"]
    ]
    planche("gron_gron.png", bas, haut, droite)


# ---------------------------------------------------------------- vélociraptor
R_DROITE = [
    VIDE,
    ".......ooooo....",
    "......orrrrroo..",
    ".....orRrrrrrro.",
    ".....orrrweorrro",
    ".....orrrwoorrro",
    "oo...orrrrrrrrro",
    "oro..orryywowowo",
    "orro.orrryooooo.",
    ".orrorrrryo.....",
    ".oRrrRrRryyo....",
    "..orrrrrryyko...",
    "...orrrrryyoo...",
]
R_BAS = [
    VIDE,
    "....oooooooo....",
    "...orrrRRrrro...",
    "..orrrrrrrrrro..",
    "..oweorrrroewo..",
    "..owoorrrroowo..",
    "..orrrrrrrrrro..",
    "..orrorrrrorro..",
    "...oywowwowyo...",
    "...ooyyyyyyoo...",
    "....orryyrro....",
    "...okryyyyrko...",
    "....oryyyyro....",
]
R_HAUT = [
    VIDE,
    "....oooooooo....",
    "...orrrRRrrro...",
    "..orrrrrrrrrro..",
    "..orrrrRRrrrro..",
    "..orrrrrrrrrro..",
    "..orrrrRRrrrro..",
    "...orrrrrrrro...",
    "...oorrRRrroo...",
    "....orrrrrro....",
    "...okrrRRrrko...",
    "....orrrrrro....",
    "....orrRRrro....",
]
R_PATTES = {
    "pause": ["....oRo..oRo....", "....oro..oro....", "....ooo..ooo...."],
    "a": ["....oRo..oRo....", "....oro..ooo....", "....ooo........."],
    "b": ["....oRo..oRo....", "....ooo..oro....", ".........ooo...."],
}
R_PATTES_COTE = {
    "pause": ["....oRooro......", "....oRooro......", "....ooooooo....."],
    "a": ["...oRo..oro.....", "..oRo....oro....", "..ooo....oooo..."],
    "b": [".....oRro.......", ".....oRro.......", ".....ooooo......"],
}


def raptor():
    planche(
        "raptor.png",
        marche(R_BAS, [], R_PATTES),
        marche(R_HAUT, [], R_PATTES),
        marche(R_DROITE, [], R_PATTES_COTE),
    )


# ---------------------------------------------------------------- objets
def objets():
    image([
        ".oooo.",
        "oGGgdo",
        "oGgggo",
        "oggddo",
        ".oooo.",
    ]).save(SORTIE / "pierre.png")
    faces = [
        ["..oooo..", ".oYYYYo.", "oYwYYYOo", "oYwYOYOo", "oYYYOYOo", "oYYYYYOo", ".oOOOOo.", "..oooo.."],
        ["..oooo..", "..oYYo..", ".oYwYOo.", ".oYwYOo.", ".oYYYOo.", ".oYYYOo.", "..oOOo..", "..oooo.."],
        ["...oo...", "..oYOo..", "..oYOo..", "..oYOo..", "..oYOo..", "..oYOo..", "..oYOo..", "...oo..."],
        ["..oooo..", "..oYYo..", ".oOYwYo.", ".oOYwYo.", ".oOYYYo.", ".oOYYYo.", "..oOOo..", "..oooo.."],
    ]
    im = Image.new("RGBA", (32, 8))
    for i, f in enumerate(faces):
        im.paste(image(f), (i * 8, 0))
    im.save(SORTIE / "piece.png")
    image([
        "...ooo...",
        "...owo...",
        "...owo...",
        "oooo.oooo",
        "oww...wwo",
        "oooo.oooo",
        "...owo...",
        "...owo...",
        "...ooo...",
    ]).save(SORTIE / "viseur.png")
    image([
        ".....o.....",
        "....oYo....",
        "...oYYYo...",
        "..oYYYYYo..",
        ".oYYYYYYYo.",
        "oooOYYYOooo",
        "..oOYYYOo..",
        "..ooooooo..",
    ]).save(SORTIE / "fleche.png")
    ombre = Image.new("RGBA", (12, 5))
    for y in range(5):
        for x in range(12):
            if ((x - 5.5) / 6) ** 2 + ((y - 2) / 2.6) ** 2 <= 1:
                ombre.putpixel((x, y), (20, 16, 32, 90))
    ombre.save(SORTIE / "ombre.png")


if __name__ == "__main__":
    SORTIE.mkdir(exist_ok=True)
    heros()
    raptor()
    objets()
