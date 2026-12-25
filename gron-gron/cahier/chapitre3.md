# Chapitre 3 : le néolithique (codé en v13.2, 24/12)

Demandé et validé par Gaël le 24/12 (« OK pour tout »).

## Carte en H : 7 salles
```
G3 BOSS            D3 secret
G2  ———  M2  ———   D2
G1                 D1 départ
```
Trajet normal : D1, D2, M2, G2, G3. D3 et G1 sont facultatives. Le passage secret relie D3 et G1 et évite M2.

| Salle | Décor | Ennemis |
|---|---|---|
| D1 | Campement abandonné | Chiens errants, vagues de 3, 4 et 5 |
| D2 | Champs de blé | 3 sangliers |
| D3 | Pré clôturé | 1 aurochs, rocher gravé |
| M2 | Village pillé, maisons en feu | Tribu pillarde, vagues de 2, 3 et 4 |
| G2 | Lisière, souches | 1 ours et 4 loups |
| G1 | Hautes herbes | Vipères, vagues de 3, 4 et 5, rocher gravé |
| G3 | Cercle de menhirs | Boss |

## Passage secret
Un rocher gravé d'une spirale. Une fois la salle vidée, rester appuyé contre lui une demi-seconde : il glisse et découvre un trou. Le trou mène à l'autre salle, dans les deux sens. On peut l'ouvrir depuis D3 ou depuis G1.

## Ennemis (valeurs réglables dans le bestiaire)
| Ennemi | PV | Dégâts | Attaque |
|---|---|---|---|
| Chien errant | 8 | 1 | Tourne à 2,5 GG, puis bondit et recule |
| Sanglier | 16 | 1 | Vise 0,7 s, charge jusqu'au mur ; un rocher l'assomme 1,2 s |
| Aurochs | 36 | 3 | Deux charges de suite, puis souffle 1,4 s ; un rocher l'assomme 2 s |
| Pillard | 12 | 1 | Un sur deux à la massue, l'autre à la fronde (contourne les rochers pour viser) |
| Vipère | 5 | 1 | Lente, cachée dans l'herbe ; siffle 0,5 s, puis mord d'un bond |

## Boss : les trois guerriers
- Guerrier, lanceur et sorcier empilés, 5 PV chacun.
- Celui du bas agit, puis grimpe tout en haut. Le suivant se retrouve en bas et agit à son tour.
- On ne touche que celui du bas. Chaque touche retire 1 PV, quelle que soit l'arme.
- Guerrier : coup d'épée devant lui, même dans le vide (2 dégâts). Lanceur : sagaie en ligne droite (2 dégâts). Sorcier : zone de 2 GG qui ralentit de 50 % pendant 6 s, ou soin de 1 PV au plus blessé, en alternance. Un saut passe au-dessus de la zone.
- Un mort reste au sol, les autres continuent. Seul, le sorcier ne peut plus soigner.
- Celui qui grimpe lâche la lance et les flèches plantées en lui.
- Confirmé par Gaël le 24/12 : après une touche, 1 s de répit (il clignote). Sans lui, les couteaux tuaient la pile en 7 s, avant son premier tour. Avec, le combat dure environ 18 s au minimum.

## Pièces
Règle du jeu : valeur du bestiaire × (chapitre + 1), donc ×4 ici. Petit ennemi 4, gros 12, boss 40 (chapitre 2 : 3, 9 et 30). Elles tombent en 8 pièces au plus (v14.0, une seule monnaie).

## Code
- `chapitre3.js` : tout le chapitre (carte `CARTE3`, IA, dessins, décors `fond3`, passage `TROU3`, zones, boss `trio`).
- `chapitre1.js` : quelques prises ajoutées : `CARTES`, `SALLE_INIT` (ennemis d'une salle), `DESSIN_ENNEMI`, `C1.sous` et `C1.sur` (calques), `e.encaisse` (dégâts particuliers d'un ennemi).
- Charger après `chapitre1.js` et `ennemis.js`.

## v14.1 (25/12/2026)
PV relevés à la demande de Gaël, pour suivre les armes du joueur (réglage « PV » ou « PV au chapitre N » du bestiaire). Comptés pour la fronde ou la sarbacane (4 dégâts). Loup 8, ours 24. Boss inchangé : une touche retire 1 PV, quelle que soit l'arme.
