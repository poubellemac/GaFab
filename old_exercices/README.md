> Ancienne copie, plus tenue à jour. Le site est maintenant ici : https://poubellemac.github.io/patrick/exercices/

# Exercices

Page d'exercices pour enfant (CM1-CM2) : maths et conjugaison, réponses à taper. Au bout de 6 bonnes réponses, elle débloque du temps libre sur un téléphone Android équipé de Tasker. Ouverte dans un navigateur, elle marche aussi, sans rien débloquer.

Essayer : https://poubellemac.github.io/GaFab/exercices/

## Changer les exercices

Tout est dans `exercices.json` :
- `reglages` : nombre de bonnes réponses et minutes de temps libre ;
- `devoirs` : les leçons du moment. Quand il y en a, environ une question sur deux vient de là. Exemple :
  `{"titre": "Leçon sur les fractions", "questions": [{"q": "La moitié de 8 ?", "r": ["4"], "aide": "4 + 4 = 8"}]}` ;
- `problemes` : questions de maths, avec un niveau de 1 à 3 ;
- `conjugaison` : un verbe, un temps, les 6 formes.

Les calculs sont tirés au hasard par `page.js`. Le niveau monte après 5 réussites de suite et descend après 2 erreurs de suite.

Le dépôt est public : jamais de nom d'enfant, d'école, ni de photo de devoirs ici.
