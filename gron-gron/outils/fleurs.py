"""Fleurs à casser (demande de Gaël, 25/12/2026) : elles restent dessinées dans les décors.

Ce fichier les retrouve dans chaque salle et prépare le morceau de sol propre que le jeu pose dessus quand elles sont cassées.
"""
from PIL import Image

# une fleur de chaque sorte : [sorte, salle, boîte où la découper]
MODELES = [(0, "p_plain", (194, 41, 212, 59)), (1, "p_plain", (102, 102, 119, 120)), (2, "p_plain", (97, 139, 116, 157)),
           (1, "c3_D1", (52, 150, 70, 168))]
# à moitié cachées ou dans l'ombre : [salle, boîte, couleurs du sol à garder, chercher le sol surtout dans l'herbe]
PARTICULIERES = [("p_marais", (67, 86, 84, 99), {"#adbc3a", "#a8a129", "#71ddee", "#79b8ce", "#ffffff", "#965340"}, True),
                 ("c1_D1", (145, 112, 161, 126), {"#899738", "#86842b", "#a57052", "#95674e"}, False)]
# crânes et os du désert (chapitre 4) : même principe, places connues
CRANES = {"c4_G2": [(42, 132, 75, 146), (196, 90, 226, 104)]}
SOL = {"#adbc3a", "#a8a129", "#d3865f", "#bd7959", "#c9bb45", "#b59a2c"}
OS = {"#141b1b", "#f2eaf1", "#965340", "#eecf9b"}


def hexa(p):
    return "#%02x%02x%02x" % p[:3]


def modele(im, boite):
    """Pixels de la fleur (tout ce qui n'est pas du sol), relatifs au coin de la boîte."""
    x0, y0, x1, y1 = boite
    return {(x - x0, y - y0): im.getpixel((x, y))[:3] for y in range(y0, y1) for x in range(x0, x1) if hexa(im.getpixel((x, y))) not in SOL}


def cherche(px, l, h, m):
    """Places où au moins 80 % des pixels du modèle se retrouvent."""
    pts = list(m.items())
    teste = pts[:: max(1, len(pts) // 12)]
    out = []
    for y in range(36, h - 18):
        for x in range(8, l - 24):
            if sum(px[x + a, y + b][:3] == c for (a, b), c in teste) * 10 < len(teste) * 7:
                continue
            if sum(px[x + a, y + b][:3] == c for (a, b), c in pts) >= len(pts) * 0.8:
                out.append((x, y))
    return out


def nettoie(im, masque, herbe=False):
    """Remplace chaque pixel du masque par le sol le plus proche sur la même ligne."""
    for x, y in sorted(masque):
        for d in range(1, 24):
            c = [q for q in (x - d, x + d) if 0 <= q < im.width and (q, y) not in masque]
            c = [q for q in c if hexa(im.getpixel((q, y))) not in ("#141b1b", "#1a2221") and (not herbe or hexa(im.getpixel((q, y))) in SOL)]
            if c:
                im.putpixel((x, y), im.getpixel((c[0], y)))
                break


def prepare(salles):
    """salles : {nom: image}. Rend (morceaux de sol, {nom: [[x, y, l, h, morceau, sorte], ...]})."""
    modeles = [(s, modele(salles[n], b)) for s, n, b in MODELES]
    sols, places = [], {}
    for nom, brut in salles.items():
        im = brut.convert("RGBA")
        px, propre, liste = im.load(), im.copy(), []
        for s, m in modeles:
            for x, y in cherche(px, im.width, im.height, m):
                liste.append((s, {(x + a, y + b) for (a, b), c in m.items() if px[x + a, y + b][:3] == c}, False))
        for n, (x0, y0, x1, y1), sol, herbe in PARTICULIERES:
            if n == nom:
                liste.append((2, {(x, y) for y in range(y0, y1) for x in range(x0, x1) if hexa(px[x, y]) not in sol}, herbe))
        for x0, y0, x1, y1 in CRANES.get(nom, []):
            liste.append((3, {(x, y) for y in range(y0, y1) for x in range(x0, x1) if hexa(px[x, y]) in OS}, False))
        for s, masque, herbe in liste:
            nettoie(propre, masque, herbe)
        for s, masque, _ in liste:
            xs, ys = [p[0] for p in masque], [p[1] for p in masque]
            boite = (min(xs), min(ys), max(xs) + 1, max(ys) + 1)
            sol = propre.crop(boite)
            deja = [i for i, q in enumerate(sols) if q.size == sol.size and q.tobytes() == sol.tobytes()]
            if not deja:
                sols.append(sol)
            places.setdefault(nom, []).append([boite[0], boite[1], sol.width, sol.height, deja[0] if deja else len(sols) - 1, s])
    return sols, places
