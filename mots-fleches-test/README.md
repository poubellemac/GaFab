# Mots fléchés, version de test

Lien : https://poubellemac.github.io/GaFab/mots-fleches-test/

Copie de la version 9.3 de `mots-fleches/`, pour essayer avant de toucher au vrai jeu :

- menus, règles et messages en français, anglais, espagnol, italien, portugais et allemand (`textes.js`). Toucher une langue met tout le jeu dans cette langue ; au premier lancement, c'est celle de l'appareil ;
- grilles entre n'importe quelles deux langues parmi les 6, dans les 2 sens. Le menu montre les 5 autres langues, puis les 2 sens. Le bouton « Autre » ouvre la page pour changer la langue du jeu, avec les langues à venir. Les listes sont reliées par le mot français ; les mots qui donneraient un faux sens sont écartés (`paires.js`).

Les parties et les scores restent sur l'appareil : rien ne va dans Supabase.

Pour passer en vrai : remettre la clé `mots-fleches-v1` et le Hall of Fame Supabase (nouveau script pour les nouvelles paires), et retrouver la clé française (`fr`) des mots dans les parties déjà commencées.
Les textes et les mots n'ont pas été relus par des gens dont c'est la langue.
