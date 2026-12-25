# Chapitre 4 : l'âge du bronze (codé en v13.3, 24/12)

Demandé par Gaël le 24/12, 8 points validés (« OK pour tous les points »).

## Carte en P : 7 salles et une grotte
```
G3 cobras     | M3 crocodiles | D3 hippopotames (mer)
G2 scorpions  | M2 BOSS       | D2 lions (plage)
G1 loups,     |               | D1 grotte secrète
   départ     |               |    (hors du P)
```
Trajet : G1, G2, G3, M3, D3, D2, M2. Une porte de bronze ferme le passage entre G2 et M2 ; elle s'ouvre quand le boss est battu.

| Salle | Décor | Ennemis |
|---|---|---|
| G1 | Steppe, tertres | Loups, vagues de 3, 4 et 5 |
| G2 | Désert, pyramides | Scorpions, vagues de 3, 4 et 5 |
| G3 | Temple égyptien | Cobras, vagues de 2, 3 et 4 |
| M3 | Rive du Nil | Crocodiles, vagues de 2, 3 et 3 |
| D3 | Estuaire, mer à droite | 2 hippopotames |
| D2 | Plage, mer à droite | 1 lion et 2 lionnes, puis les Peuples de la mer en bateau, vagues de 3 et 4 |
| M2 | Arène d'un palais | Boss |

On ne nage pas : ni dans la mer, ni dans le Nil. Une arme ou une pièce qui tombe à l'eau revient au bord.

## Grotte secrète (D1)
Une fois D2 vidée, la marée monte et descend (9 s haute, 7 s basse). À marée basse, l'entrée d'une grotte se découvre en bas à droite de la plage. Dedans : 20 pièces de 1 et 3 pièces de 10, une seule fois par sauvegarde (marqueur « sec4 »).

## Ennemis (valeurs réglables dans le bestiaire)
| Ennemi | PV | Dégâts | Attaque |
|---|---|---|---|
| Scorpion | 12 | 1 | Avance de côté, lève la queue 0,55 s, pique ; venin : ralenti 2 s |
| Cobra | 14 | 1 | Se dresse 0,6 s, crache du venin tout droit ; mord de près |
| Crocodile du Nil | 24 | 2 | Nage caché (bulles), sort la tête 1 s, bondit sur la rive, reste 1,3 s à terre |
| Hippopotame | 48 | 3 | Charge jusqu'au mur ; onde au sol de 2,3 GG à sauter (1 dégât) ; un rocher l'assomme 2 s |
| Lionne | 20 | 1 | Tourne autour de Gron Gron, puis bondit |
| Lion | 40 | 2 | Bondit de loin ; rugit (cercle de 3 GG annoncé 0,9 s) : ralenti 1,5 s |
| Peuple de la mer | 20 | 1 | Un sur deux à l'épée, l'autre à l'arc |

## Boss : le char
- Deux ennemis séparés : le cheval (64 PV) et l'archer (32 PV, sur le char).
- Le cheval vise 1 s, fonce jusqu'au mur (3 dégâts), souffle 1,6 s. Un rocher coince le char 2,5 s. Sous la moitié de ses PV, il charge deux fois de suite.
- L'archer tire pendant la course (1 dégât par flèche), jamais à l'arrêt.
- **L'archer meurt d'abord** : le cheval s'enfuit et l'archer laisse un cœur. Il est définitif, une seule fois par sauvegarde, et s'ajoute au maximum de 3 (donc 4 cœurs). Les fois suivantes : les pièces du cheval à la place.
- **Le cheval meurt d'abord** : le char se renverse, l'archer finit à pied, pas de bonus.

## Bébé lion
- Dans une cage derrière la barque échouée de D2. Une fois la salle vidée, il miaule toutes les 5 s. On casse la cage en 3 coups, avec n'importe quelle arme.
- Il remplace le bébé tigre à partir du chapitre 4. Tous les achats de l'arbre du compagnon sont communs (vitesse, pièces, objets, compagnons de combat). Avant de l'avoir trouvé, aucun compagnon au chapitre 4.
- Rugissement : les ennemis à moins de 4 GG sont figés 1 s, toutes les 10 s. Il marche aussi quand un compagnon de combat a pris sa place.
- Quand on rejoue les chapitres 1 à 3, c'est le bébé tigre qui suit.

## Pièces
Valeur du bestiaire × 5. Petit ennemi 5, lion et hippopotame 15, cheval 30, archer 20. Objectif : 160 pièces.

## Code
- `chapitre4.js` : tout le chapitre (carte `CARTE4`, `salle4`, `bronzeStep`, `plageStep`, IA, dessins, décors `fond4`, `lionStep`).
- `chapitre1.js` : prises ajoutées : `MORT` (à la mort d'un ennemi), `PRISE` (objet ramassé), `DEPART`, `INTRO`, `BOSS_VAINCU`, `e.sous` (sous l'eau, intouchable), `e.parti` (il s'enfuit).
- `arbre.js` : `petOn`, `petLion`, `A_COMPAGNON`. `moteur.js` : `coeursBase` (3 au maximum) et `maxHearts` (avec le cœur du char).
- Charger après `chapitre3.js`.

## v14.1 (25/12/2026)
PV relevés à la demande de Gaël, pour suivre les armes du joueur (réglage « PV » ou « PV au chapitre N » du bestiaire). Comptés pour l'arc (8 dégâts). Loup 12.
