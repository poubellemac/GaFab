#!/usr/bin/env python3
"""Fabrique les images du nouveau style de Gron Gron.

python3 outils/images.py "/chemin/Ninja Adventure - Asset Pack"
Puis relancer outils/chapitre5.py : ce script refabrique graphismes-donnees.js en entier, sans le chapitre 5.
Écrit images/sprites.png, images/decors_0.png à decors_4.png et graphismes-donnees.js.
Le pack (Pixel-Boy et AAA, licence CC0) n'est pas dans le dépôt : seulement les morceaux utiles, assemblés ici.
"""
import json
import sys
from pathlib import Path

from PIL import Image

sys.dont_write_bytecode = True
sys.path.insert(0, str(Path(__file__).resolve().parent))
import betes  # noqa: E402
import decors  # noqa: E402
import fleurs  # noqa: E402
import gron  # noqa: E402
import objets  # noqa: E402
from crayon import recolore, rgb  # noqa: E402

JEU = Path(__file__).resolve().parent.parent
PACK = Path(sys.argv[1])

# personnages du pack pour les ennemis armés, par époque
EPOQUES = dict(
    paleo="Caveman2", meso="Cavegirl", neo="Hunter", chalco="Villager", bronze="CaveLion2", egypte="Sultan2",
    fer="Villager4", antiq="GladiatorBlue", grece="LionBoy", alexandre="LionYellow", cesar="RedGladiator", aztec="CaveLion",
    ma="Knight", charlemagne="KnightGold", vikings="Monk", mongols="Villager5", japon="Samurai", croisades="Sultan",
    chine="CamouflageGreen", centans="Knight", modernes="Noble", leonard="SorcererOrange", pirates="FighterRed",
    revus="SamuraiBlue", revfr="Villager6", napoleon="Noble", secession="Inspector", steam="Inspector",
    guerres="RobotGreen", atom="Vampire", num="RobotGrey", futur="DemonGreen")
HUMAINS = dict(pillard="Hunter", guerrier="CaveLion2", lanceur="Cavegirl", sorcier="Shaman", marin="LionBoy", archer4="Sultan2")


def perso(nom, col, ligne):
    im = Image.open(PACK / "Actor/Character" / nom / "SpriteSheet.png").convert("RGBA")
    return im.crop((col * 16, ligne * 16, col * 16 + 16, ligne * 16 + 16))


def animal(chemin, n=2, h=None):
    im = Image.open(PACK / "Actor/Animal" / chemin).convert("RGBA")
    l = im.width // n
    return [im.crop((i * l, 0, i * l + l, im.height)) for i in range(n)]


def sprites():
    s = {}
    for nom, bras in (("hero", "normal"), ("heroCut", "coupe"), ("heroAlien", "alien")):
        for vue, images in gron.heros(bras).items():
            s[f"{nom}_{vue}"] = images
    # la famille a les mêmes cheveux bruns que Gron Gron
    brun = {"#6d3346": "#4b2a20", "#8f3e56": "#80492c", "#b1485a": "#80492c"}
    s["femme"] = [recolore(perso("Cavegirl2", 0, i), brun) for i in (0, 1)]
    s["enfant"] = betes.poupon("h", "f", "j")
    s["raptor"] = gron.raptor()
    s["dino"] = betes.dino()
    s["dhead"] = betes.tete_dino()
    s["bird"] = betes.oiseau()
    s["gbird"] = betes.geant()
    s["grey"] = betes.petit_gris()
    s["alien"] = [betes.grand_gris(), betes.grand_gris(True)]
    s["ship"] = [betes.soucoupe()]
    s["shipSmall"] = [betes.petite_soucoupe()]
    s["mammouth"] = betes.mammouth()
    s["mblanc"] = betes.mammouth(("L", "W", "w"), "l")
    for nom in ("rhino", "insecte", "tigre", "ours", "trex", "tortue", "loup", "aurochs", "vipere", "scorpion", "cobra", "croco", "hippo", "cheval"):
        s[nom] = getattr(betes, nom)()
    s["tigreneige"] = betes.tigre(True)
    s["petitcroco"] = betes.croco(True)
    s["chien"] = animal("DogOrange/SpriteSheetBrown.png")
    s["sanglier"] = animal("WildBoar/SpriteSheet.png")
    s["lion"] = animal("Lion/SpriteSheetYellowSide.png")
    s["lionne"] = animal("Lioness/SpriteSheetLionessSide.png")
    s["lionceau"] = animal("LionCub/SpriteSheet.png")
    s["tigreau"] = [tigreau(i) for i in s["lionceau"]]
    bat = Image.open(PACK / "Actor/Monster/BlueBat/SpriteSheet.png").convert("RGBA")
    s["chauve"] = [bat.crop((0, y, 16, y + 16)) for y in (0, 16)]
    for nom, p in HUMAINS.items():
        s[nom] = [perso(p, 3, i) for i in (0, 1, 4)]
    for ep, p in EPOQUES.items():
        s["ep_" + p] = [perso(p, 3, 0), perso(p, 3, 1), perso(p, 1, 0), perso(p, 1, 1)]
    s["rock"] = [decors.rocher(0), decors.rocher(1)]
    s["bush"] = [decors.nature(0, 0, 2, 2).crop((0, 0, 32, 26))]
    s["coin"] = gron.pieces()
    for nom in ("crachat", "baton", "lien", "caillou", "oeuf", "plume"):
        s[nom] = [getattr(gron, nom)()]
    # pots du pack (grand, petit, rouge) : plus dans les décors, le jeu les pose et on les casse
    s["pot"] = [rogne(decors.tuile("TilesetElement", a, 0)) for a in (1, 4, 3)]
    for nom in ("char", "bateau", "epave", "cage", "porte_bronze", "panier", "tas_os"):
        s[nom] = getattr(objets, nom)()
    s["porte"] = [decors.porte()]
    s["barricade"] = [decors.barricade(False), decors.barricade(True)]
    s["couronne"] = [decors.couronne("herbe"), decors.couronne("neige")]
    return {k: [rogne(i) if k in ("rock", "bush", "chauve", "lionceau", "tigreau", "chien", "sanglier") else i for i in v] for k, v in s.items()}


def tigreau(im):
    """Lionceau du pack repeint en bébé tigre : orange, avec des rayures."""
    im = recolore(im, {"#f1c471": "#ef914f", "#d78b4a": "#d14b34"})
    for x in range(3, 9, 2):
        ligne = [y for y in range(im.height) if im.getpixel((x, y))[3]]
        for y in ligne[1:4]:
            im.putpixel((x, y), rgb("o"))
    return im


def rogne(im):
    return im.crop(im.getbbox())


def range_planche(s, largeur=512):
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


def main():
    decors.prepare(PACK)
    (JEU / "images").mkdir(exist_ok=True)
    salles, dessins = {}, {}
    for n in range(5):
        pieces = getattr(decors, "chapitre%d" % n if n else "prologue")()
        if n == 1:
            pieces["herbes"] = decors.hautes_herbes("herbe")
        if n == 3:
            pieces["herbes_ete"] = decors.hautes_herbes("ete")
        bande = Image.new("RGBA", (decors.L, decors.H * len(pieces)))
        for i, (nom, im) in enumerate(pieces.items()):
            bande.paste(im, (0, i * decors.H))
            salles[nom] = [n, i]
            if not nom.startswith("herbes"):
                dessins[nom] = im
        bande.save(JEU / f"images/decors_{n}.png", optimize=True)
    s = sprites()
    s["sol_fleurs"], places = fleurs.prepare(dessins)  # fleurs à casser : sol propre à poser dessus
    planche, place = range_planche(s)
    planche.save(JEU / "images/sprites.png", optimize=True)
    donnees = dict(sprites=place, salles=salles, epoques=EPOQUES, fleurs=places)
    (JEU / "graphismes-donnees.js").write_text(
        "// fichier fabriqué par outils/images.py, ne pas modifier à la main\n"
        "const GFX_DONNEES=" + json.dumps(donnees, ensure_ascii=False, separators=(",", ":")) + ";\n")


main()
