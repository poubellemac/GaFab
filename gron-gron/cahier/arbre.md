# Module arbre (`arbre.js`) – v10.1

## Résumé de fin de chapitre (écran `stats`)
Titre « FIN DU PROLOGUE » ou « FIN DU CHAPITRE N ». Lignes : pièces ramassées, monstres tués, morts, passage secret (trouvé / non trouvé). Pièces en poche. Clic → arbre des armes.

## Deux arbres séparés
Règles communes :
- Chaque branche est un rond relié à Gron Gron. On y voit le prochain achat, son prix et son nom. Survol : description. Clic : achat si on a assez de pièces.
- Un achat fait apparaître le suivant de la branche. Les achats faits sont de petits points sur le trait.
- Une branche terminée se regroupe en un rond « OK » avec son titre.
- Les achats sont gardés dans le navigateur. Les prix sont provisoires.

### 1. Arbre des armes (écran `tree`, écran principal)
| Branche | Achats (prix) | Terminée |
|---|---|---|
| Lance | déjà acquise (5 dégâts) | « Acquise » |
| Cailloux | 2 cailloux (3) ; Pierre taillée (4) : portée +25 % ; 3 cailloux (5) ; Silex (6) : 2 dégâts ; 4 cailloux (8) : la mitraillette ; Couteaux (10) : 3 dégâts | « Maître du couteau » |

Au départ, Gron Gron ne lance qu'un caillou à la fois. Chaque achat « N cailloux » permet d'avoir N cailloux en l'air en même temps (`maxStones()` dans le moteur).
| Massue | Massue (6) : coup en arc de 180°, portée 36 px, 3 dégâts | « Massue prête » |

- **Armes portées** : 3 boutons (Cailloux ou Couteaux, Lance, Massue). Clic gauche sur un bouton : l'arme va sur le clic gauche. Clic droit : elle va sur le clic droit. Si l'arme est déjà sur l'autre clic, les deux armes s'échangent. Les boutons portent la marque G ou D. Par défaut : cailloux à gauche, lance à droite.
- Clic sur Gron Gron (au centre) : ouvre l'arbre du personnage.
- Bouton « CHAPITRE 1 > » : lance le chapitre 1.
- Plus tard : un rond « compagnon » attaché à Gron Gron, qui ouvrira l'arbre de l'animal.

### 2. Arbre du personnage (écran `treeP`)
| Branche | Achats (prix) | Terminée |
|---|---|---|
| Déplacement | Diagonales (3) ; Pas rapide (5) ; Roulade (5) ; Double saut (8) ; Aimant à pièces (5) | « Acrobate » |
| Tir | Tir à 360° (3) : viser vers la souris, sinon 4 directions ; Tir rapide (5) ; Tir en marchant (8) | « Tireur d'élite » |

- Bouton « < SORTIE » : retour à l'arbre des armes.
