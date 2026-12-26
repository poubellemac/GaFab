# Gron Gron – cahiers des charges par module (v12)

Le jeu est découpé en modules. Chaque module a son cahier des charges. Il suffit pour le refaire sans autre explication.

| Fichier | Rôle | Cahier |
|---|---|---|
| `index.html` | Page, boutons, chargement des modules dans l'ordre, démarrage | ce fichier |
| `moteur.js` | Commun à tout le jeu : affichage, palettes, sprites, son, contrôles, Gron Gron, pièces, chapitres, capacités, sauvegarde, viseur | `moteur.md` |
| `salles.js` | Les 3 salles réutilisables : jungle, nid, vaisseau | `salles.md` |
| `prologue.js` | Histoire animée, falaise, cinématique finale, enchaînement du prologue | `prologue.md` |
| `arbre.js` | Résumé de fin de chapitre et arbre d'évolution | `arbre.md` |
| `chapitre1.js` | Chapitre 1 : enchaînement et couleurs des créatures | `chapitre1.md` |

## Ordre de chargement (index.html)
`moteur.js` → `salles.js` → `prologue.js` → `arbre.js` → `arbre-donnees.js` → `arbre-jeu.js` → `chapitre1.js` → petit script de démarrage :
`loadGame(); CH = CHAPTERS[0]; build(); fit();` puis boucle `update(dt)` → `draw()` → `drawAim()` à chaque image.

Tous les modules partagent les mêmes variables globales (pas de modules ES, pour que la page marche aussi en ouvrant le fichier en local).

## Ajouter un chapitre 2
1. Créer `chapitre2.js` sur le modèle de `chapitre1.js` : `CHAPTERS[2] = { id, name, begin(), next:{…}, skin:{…} }`.
2. L'ajouter dans `index.html` après `chapitre1.js`.
3. Dans `arbre.js`, faire pointer le bouton du bas vers `startChapter(2)` quand le chapitre 1 est fini.
Rien d'autre à toucher.

## Règles de travail (Gaël)
- Demander l'accord avant de coder ; questions numérotées ; réponses en français.
- Ne rien supprimer : renommer en `old_…`. Chaque version est gardée dans `vN/`. Numéro de version visible en jeu.
- **Référence unique pour Godot** : `gron-gron/GRON_GRON_REFERENCE.md` (+ Google Doc dans gafab). À mettre à jour à chaque version.
- chapitre2.md : chapitre 2 d'hiver (conception en cours).
- chapitre3.md : chapitre 3, le néolithique (`chapitre3.js`, codé en v13.2).
- chapitre4.md : chapitre 4, l'âge du bronze (`chapitre4.js`, codé en v13.3).
- chapitre5.md : chapitre 5, l'âge du fer (`chapitre5.js`, codé en v14.4, réglé en v14.5).
- graphismes.md : nouveaux graphismes style Ninja Adventure (`graphismes.js`, `images/`, `outils/`).
