"""Gron Gron et le raptor, pixel par pixel (mêmes dessins que l'essai Godot), et quelques objets.

Les vues : bas, haut, droite (la gauche est le miroir de la droite).
"""
from PIL import Image

from crayon import Dessin, rgb

COULEURS = {
    "o": "#141b1b", "h": "#4b2a20", "H": "#80492c", "k": "#f2b888", "K": "#c97b54",
    "w": "#fff6e4", "f": "#f0a03c", "s": "#a34f20",
    "r": "#e0663a", "R": "#a83a30", "y": "#ffd27a", "e": "#ffe94a",
    "g": "#8d8a94", "G": "#c5c3c4", "d": "#5a5666", "Y": "#ffd23e", "O": "#c07a1c",
}
VIDE = "." * 16


def image(lignes):
    """Lignes de lettres vers image ; le point est transparent."""
    d = Dessin(len(lignes[0]), len(lignes))
    d.texte(0, 0, lignes, COULEURS)
    return d.im


def miroir(im):
    return im.transpose(Image.Transpose.FLIP_LEFT_RIGHT)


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
LANCE_BAS = ["okkohhhhhhhho...", "okkohhhhhhffko..", ".oooffsfffsoko..", "...offsffsfoo..."]
LANCE_HAUT = ["...ohhhhhhhhokko", "..okhhhhhhhhokko", "..okoffsfffsooo.", "...offsffsfoo..."]
LANCE_DROITE = ["...ohhhhhhhhoooo", "...offhhhkkkkkko", "...offsfkkkkooo.", "...osffsffsfo..."]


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



def marche(tete, corps, jambes):
    return [image(tete + corps + jambes[p]) for p in ("pause", "a", "pause", "b")]


def raptor():
    """Deux pas de course, puis gueule ouverte."""
    ouvert = list(R_DROITE)
    ouvert[7], ouvert[8] = "oro..orryywooooo", "orro.orrrRwowoo."
    return [image(R_DROITE + R_PATTES_COTE["a"]), image(R_DROITE + R_PATTES_COTE["b"]), image(ouvert + R_PATTES_COTE["pause"])]





def heros(bras="normal"):
    """{vue: 4 images de marche + 1 image de lancer}. bras : normal, coupe ou alien."""
    out = {}
    for vue, tete, corps, jambes, lance in (
        ("bas", TETE_BAS, CORPS_BAS, JAMBES, LANCE_BAS),
        ("haut", TETE_HAUT, CORPS_HAUT, JAMBES, LANCE_HAUT),
        ("droite", TETE_DROITE, CORPS_DROITE, JAMBES_COTE, LANCE_DROITE),
    ):
        out[vue] = marche(tete, corps, jambes) + [image(tete + lance + jambes["pause"])]
    out["gauche"] = [miroir(i) for i in out["droite"]]
    if bras == "normal":
        return out
    # le bras gauche se voit de face (à gauche de l'image), de dos (à droite) et du côté gauche
    peau = {rgb(COULEURS["k"]), rgb(COULEURS["K"])}
    for vue, x0, x1 in (("bas", 0, 5), ("haut", 0, 5), ("gauche", 8, 13)):
        for n, im in enumerate(out[vue]):
            for y in range(10, 14):
                for x in range(x0, x1):
                    if im.getpixel((x, y)) in peau:
                        im.putpixel((x, y), rgb("#9ba7aa") if bras == "alien" else rgb(COULEURS["o"]))
    if bras == "coupe":
        for n in range(4):
            for y in (11, 12):
                for x in (2, 3, 4):
                    out["bas"][n].putpixel((x, y), (0, 0, 0, 0))
                    out["haut"][n].putpixel((x, y), (0, 0, 0, 0))
    return out


# ---------------------------------------------------------------- objets
def pieces():
    faces = [
        ["..oooo..", ".oYYYYo.", "oYwYYYOo", "oYwYOYOo", "oYYYOYOo", "oYYYYYOo", ".oOOOOo.", "..oooo.."],
        ["..oooo..", "..oYYo..", ".oYwYOo.", ".oYwYOo.", ".oYYYOo.", ".oYYYOo.", "..oOOo..", "..oooo.."],
        ["...oo...", "..oYOo..", "..oYOo..", "..oYOo..", "..oYOo..", "..oYOo..", "..oYOo..", "...oo..."],
        ["..oooo..", "..oYYo..", ".oOYwYo.", ".oOYwYo.", ".oOYYYo.", ".oOYYYo.", "..oOOo..", "..oooo.."],
    ]
    return [image(f) for f in faces]


def crachat():
    d = Dessin(6, 6)
    d.rond(3, 3, 2, 2, ("V", "v", "y"))
    return d.im


def baton():
    d = Dessin(11, 11)
    d.boudin([(2, 9), (9, 2)], (1.4, 1.4), ("B", "j", "Y"))
    d.pts([(6, 7), (7, 7)], "o")
    d.pt(6, 6, "j")
    return d.im


def lien():
    d = Dessin(12, 10)
    d.rond(5.5, 4.5, 4.6, 3.4, ("B", "j", "Y"))
    d.rond(5.5, 4.5, 2, 1, (None,) * 3)
    d.pts([(9, 7), (10, 8)], "j")
    d.pts([(10, 7), (11, 8), (10, 9), (9, 8)], "o")
    return d.im


def caillou():
    d = Dessin(10, 9)
    d.rond(5, 4.5, 3.8, 3.2, ("S", "s", "l"))
    d.pts([(3, 3), (4, 2)], "w")
    return d.im


def oeuf():
    d = Dessin(9, 11)
    d.rond(4.5, 5.5, 3.4, 4.4, ("L", "W", "w"))
    return d.im


def plume():
    d = Dessin(8, 5)
    d.rond(3.5, 2.5, 2.6, 1.3, ("B", "j", "Y"))
    d.pts([(6, 2), (7, 2)], "o")
    return d.im
