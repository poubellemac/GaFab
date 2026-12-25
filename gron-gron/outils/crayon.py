"""Petit crayon à pixels : dessine des sprites dans le style du pack Ninja Adventure.

Chaque partie du corps est un aplat en 3 tons (ombre, base, lumière) cerné d'un trait sombre.
"""
import math

from PIL import Image

TRAIT = "#141b1b"
# palette du pack
C = {
    "o": TRAIT, "w": "#ffffff", "W": "#fce2ca", "n": "#4e484a", "N": "#3b3643",
    "v": "#adbc3a", "V": "#74a334", "g": "#4a7f4b", "G": "#345a52",
    "r": "#e0394c", "R": "#d14b34", "a": "#8f3e56", "O": "#e46d3a", "f": "#ef914f",
    "y": "#ffe18d", "Y": "#f1c471", "j": "#d78b4a", "b": "#a3754e", "B": "#965340", "m": "#5a3a34",
    "s": "#8d977f", "S": "#5f7160", "l": "#b6beb0", "L": "#abc2bc",
    "e": "#71ddee", "E": "#79b8ce", "d": "#548789", "D": "#2d697b", "p": "#cf736d", "P": "#f2ad7d",
    "k": "#f2b888", "K": "#c97b54", "h": "#4b2a20", "H": "#80492c", "z": "#ffd23e", "Z": "#c07a1c",
    "t": "#a5608b", "T": "#543c52", "x": "#d3a2c0", "u": "#9ba7aa", "U": "#695953",
}


def rgb(c):
    c = C.get(c, c).lstrip("#")
    return tuple(bytes.fromhex(c)) + (255,)


class Dessin:
    """Une image en pixels du pack. Les coordonnées partent du coin en haut à gauche."""

    def __init__(self, l, h):
        self.im = Image.new("RGBA", (l, h))
        self.l, self.h = l, h

    def pt(self, x, y, c):
        x, y = math.floor(x), math.floor(y)
        if 0 <= x < self.l and 0 <= y < self.h:
            self.im.putpixel((x, y), (0, 0, 0, 0) if c is None else rgb(c))

    def pts(self, liste, c):
        for x, y in liste:
            self.pt(x, y, c)

    def rect(self, x, y, l, h, c):
        for j in range(h):
            for i in range(l):
                self.pt(x + i, y + j, c)

    def _pose(self, forme, tons, cerne=True, coupe=(-0.45, 0.35)):
        """forme : {(x, y): d} où d va de -1 (en haut à gauche, clair) à 1 (en bas, sombre)."""
        sombre, base, clair = tons if len(tons) == 3 else (tons[0],) * 3
        if cerne:
            for x, y in forme:
                for i, j in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                    if (x + i, y + j) not in forme:
                        self.pt(x + i, y + j, cerne if isinstance(cerne, str) else "o")
        for (x, y), d in forme.items():
            self.pt(x, y, clair if d < coupe[0] else sombre if d > coupe[1] else base)

    def rond(self, cx, cy, rx, ry, tons, cerne=True, coupe=(-0.45, 0.35)):
        f = {}
        for y in range(self.h):
            for x in range(self.l):
                u, v = (x + 0.5 - cx) / rx, (y + 0.5 - cy) / ry
                if u * u + v * v <= 1:
                    f[x, y] = u * 0.35 + v * 0.85
        self._pose(f, tons, cerne, coupe)

    def poly(self, points, tons, cerne=True, coupe=(-0.45, 0.35)):
        ys = [p[1] for p in points]
        y0, y1 = min(ys), max(ys)
        f = {}
        for y in range(self.h):
            for x in range(self.l):
                a, b, dans = x + 0.5, y + 0.5, False
                for (x1, yy1), (x2, yy2) in zip(points, points[1:] + points[:1]):
                    if (yy1 > b) != (yy2 > b) and a < (x2 - x1) * (b - yy1) / (yy2 - yy1) + x1:
                        dans = not dans
                if dans:
                    f[x, y] = (b - y0) / max(1, y1 - y0) * 2 - 1
        self._pose(f, tons, cerne, coupe)

    def boudin(self, points, ep, tons, cerne=True, coupe=(-0.45, 0.35)):
        """Trait épais qui suit les points ; ep = (épaisseur au début, à la fin)."""
        f = {}
        n = len(points) - 1
        for k in range(n):
            (x1, y1), (x2, y2) = points[k], points[k + 1]
            pas = max(2, int(math.hypot(x2 - x1, y2 - y1) * 3))
            for i in range(pas + 1):
                t = i / pas
                cx, cy = x1 + (x2 - x1) * t, y1 + (y2 - y1) * t
                r = (ep[0] + (ep[1] - ep[0]) * (k + t) / n) / 2
                for y in range(int(cy - r) - 1, int(cy + r) + 2):
                    for x in range(int(cx - r) - 1, int(cx + r) + 2):
                        u, v = x + 0.5 - cx, y + 0.5 - cy
                        if u * u + v * v <= r * r + 0.05:
                            f[x, y] = min(f.get((x, y), 9), v / max(r, 0.5))
        self._pose(f, tons, cerne, coupe)

    def patte(self, x, y, l, h, tons, pied=None):
        """Patte droite : ton sombre à l'arrière, contour, sabot éventuel."""
        self.rect(x - 1, y, l + 2, h + 1, "o")
        self.rect(x, y, l, h, tons[1])
        self.rect(x, y, 1, h, tons[0])
        if pied:
            self.rect(x, y + h - 1, l, 1, pied)

    def texte(self, x, y, lignes, table=None):
        for j, ligne in enumerate(lignes):
            for i, c in enumerate(ligne):
                if c != ".":
                    self.pt(x + i, y + j, (table or C).get(c, c))
        return self


def recolore(im, table):
    """Change des couleurs exactes : {ancienne: nouvelle}."""
    t = {rgb(a): rgb(b) for a, b in table.items()}
    im = im.convert("RGBA")
    px = im.load()
    for y in range(im.height):
        for x in range(im.width):
            if px[x, y] in t:
                px[x, y] = t[px[x, y]]
    return im


def cadre(im):
    """Retire le vide autour d'une image."""
    return im.crop(im.getbbox())
