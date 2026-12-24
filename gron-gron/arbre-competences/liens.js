// ===================== ARBRE DES COMPÉTENCES : LES LIENS =====================
// Les armes viennent de ../arbre-armes/armes.js. Par défaut, une arme part de celle d'avant dans sa ligne.
// PARENTS change ce départ : "Arme" : "Arme d'où elle part". C'est ce qui fait les embranchements.
const CENTRE="Caillou";
const PARENTS={
// les 4 grandes branches partent du caillou ; celle du bâton se coupe en tranchant / contondant après la massue
"Lance":"Caillou","Bâton":"Caillou","Biface":"Massue","Gourdin en os":"Massue à dents","Rocher roulé":"2 cailloux","Torche":"Caillou","Animal dressé":"Bâton de jet","Bras alien soudé":"Arme sonique",
// tirer et lancer
"Poignée de cailloux":"3 cailloux","Arbalète":"Arc","Arc long, yumi":"Arc composite","Arquebuse":"Arbalète","Pluie de flèches":"Arc","Arbalète à répétition":"Arbalète","Arbalète de poing":"Arbalète","Orgue à canons":"Arbalète à répétition","Gatling":"Orgue à canons","Mitraillette":"Gatling","Canon à plasma":"Mitrailleuse lourde","Fusil à vapeur":"Fusil à culasse","Fusil d’assaut":"Fusil à répétition","Lance de bronze":"Lance","Javelot de fer":"Propulseur",
"Bâton de jet":"2 cailloux","Chakram":"Boomerang","Francisque":"Hache de jet","Shuriken":"Chakram","Tomahawk":"Francisque","Disque laser":"Shuriken",
"Sarbacane":"Fronde","Fusil à air comprimé":"Mousquet","Pistolet à silencieux":"Pistolet auto","Fusil hypodermique":"Fléchettes empoisonnées",
// frapper
"Hache de cuivre":"Hache polie","Masse d’armes":"Massue à dents","Macuahuitl":"Massue à dents","Marteau de guerre":"Gros marteau","Marteau à énergie":"Marteau de guerre","Tronçonneuse":"Hache de guerre","Gants électriques":"Armure de plaques",
"Épée longue en fer":"Épée de bronze","Xiphos":"Épée de bronze","Épée franque":"Épée longue en fer","Épée de chevalier":"Épée franque","Sabre courbe, dao":"Khépesh","Épée bâtarde":"Épée de chevalier","Rapière":"Épée bâtarde","Sabre d’abordage":"Sabre courbe, dao","Baïonnette":"Rapière","Sabre de cavalerie":"Sabre d’abordage","Épée dadao":"Sabre courbe, dao","Lame laser":"Katana",
"Dory grecque":"Lance de bronze","Trident":"Harpon barbelé","Lance franque, viking":"Dory grecque","Naginata":"Lance franque, viking","Hallebarde":"Lance franque, viking","Pique révolutionnaire":"Hallebarde","Lance de uhlan":"Lance de chevalier",
"Sagaie en os":"Lance","Poignard en os":"Couteau de silex",
"Fouet":"Massue à dents","Fléau d’armes":"Masse d’armes","Kusarigama":"Fouet","Nunchaku":"Fléau d’armes","Fouet électrique":"Fouet",
// exploser
"Fusée chinoise":"Flèche enflammée","Bombarde":"Fusée chinoise","Fusée Congreve":"Fusée chinoise","Torpille":"Fusée Congreve","Roquette":"Fusée Congreve","Fusée V2":"Roquette","Missile":"Fusée V2","Frappe orbitale":"Missile guidé",
"Pierre en cloche":"Rocher roulé","Grenade à main":"Grenade à mèche","Cocktail Molotov":"Pot à feu","Feu grégeois":"Flèche enflammée","Lance-flammes":"Feu grégeois","Jet de plasma":"Lance-flammes",
"C4":"Dynamite",
// aider
"Gaz":"Grenade à mèche","Taser":"Gants électriques","Grenade aveuglante":"Grenade à main","Cyberattaque":"Taser",
"Chien de guerre":"Animal dressé","Faucon":"Animal dressé","Nanorobots":"Drone armé",
"Cotte de mailles":"Épée de chevalier","Gilet pare-balles":"Armure de plaques",
"Bolas":"Fronde",
"Avion télécommandé":"Pigeon voyageur",
// recollées ailleurs après le tri du 24/12
"Lance à feu":"Lance franque, viking","Pot à feu":"Flèche enflammée","Dynamite":"Grenade à mèche"
};
// Sorties de l'arbre (toujours dans la page en lignes). Pour en remettre une : effacer son nom ici.
const ENLEVEES={
decor:["Fortifications","Tranchées","Griffe d’Archimède","Bélier","Tour de siège"], // liées à des bâtiments : peut-être utiles comme décor du jeu
ennemis:["Catapulte","Onagre","Trébuchet","Baliste, scorpion","Baliste à répétition","Arbalète géante",
 "Pirogue de guerre","Char de guerre","Trirème","Cavalerie","Éléphant de guerre","Char de Léonard","Galion","Ballon","Cuirassé","Zeppelin","Char d’assaut","Avion de combat","Hélicoptère","Sous-marin nucléaire","Avion furtif",
 "Canon de bronze","Canon de campagne","Canon Parrott","Canon antiaérien","Canon à rouages","Hwacha"], // machines de siège, canons et locomotion : pas pour Gron Gron, plutôt des ennemis plus tard
gael:["Filet","Lasso","Liane à nœud",
 "Hameçon en os","Grappin","Miroir ardent","Piège à fosse","Chausse-trape","Mine à poudre","Mine marine","Mine moderne","Mine à gravité","Fil barbelé","Bouclier en peau","Ceste","Griffes de tigre","Katar","Coup-de-poing américain","Bouclier, casque","Bouclier cerclé","Formation en tortue","Pavois","Bouclier antiémeute"] // « Reste pas » de Gaël et la suite de ces branches, 24/12 : utilisables par des ennemis
};
// Armes rangées ici dans une autre ligne que sur la page en lignes
const AUTRE_LIGNE={"Lance à feu":"piques"};
// Les grandes branches (logique de Gaël : la façon de jouer) : [1re arme, nom, couleur du trait, 1 = fourche de la branche au-dessus]
const BRANCHES=[["2 cailloux","Cailloux : lancer, tirer","#6fb4e8"],["Lance","Lances : une par une","#f0b45a"],["Bâton","Corps à corps","#b79cf0"],["Biface","Tranchant","#f2f2e6",1],["Massue à dents","Contondant","#e58fc0",1],["Torche","Feu et explosifs","#ff7f5c"]];
// Objets à trouver : simple note d'idée, sans effet sur l'arbre. [objet, où le trouver, 1 = déjà dans le jeu]
const OBJETS={
"Propulseur":["Un os","Sur un squelette.",1],
"Lance":["La lance perdue","Au nid de l’oiseau géant, stage secret du prologue.",1],
"Massue":["Un lien et une pierre taillée","Dans le marais puis la carrière du prologue.",1],
"Os et dents de dinos":["Une dent de T-rex","Chapitre Dinosaures, sur le boss."],
"Fronde":["Une lanière de cuir","Âge de pierre, sur un animal chassé."],
"Arc":["Une corde en boyau","Âge de pierre, sur un loup."],
"Fléchettes empoisonnées":["Du poison de plante","Jungle, chapitre Aztèques et Incas."],
"Hache de cuivre":["Du minerai de cuivre","Chapitre Âge du cuivre, dans la montagne d’Ötzi."],
"Poignard de bronze":["De l’étain","Âge du bronze, sur un marchand : cuivre + étain = bronze."],
"Khépesh":["L’épée du pharaon","Chapitre Égypte, dans un tombeau."],
"Épée longue en fer":["Une forge","Chapitre César et la Gaule, dans un village gaulois."],
"Trident":["Le trident d’un gardien","Chapitre Atlantide."],
"Arbalète":["Une détente en bronze","Chapitre Chine impériale."],
"Feu grégeois":["Du naphte (pétrole)","Chapitre Croisades, étape à Constantinople."],
"Lance à feu":["La poudre noire","Chapitre Chine impériale. Sans elle, pas d’arme à feu."],
"Bombarde":["Une cloche à fondre","Chapitre guerre de Cent Ans, dans une église en ruine (avec la poudre de Chine)."],
"Arbalète lourde":["Un cranequin (manivelle pour tendre la corde)","Chapitre guerre de Cent Ans."],
"Hache danoise":["La hache d’un jarl","Chapitre Vikings, sur le drakkar."],
"Faucon":["Un œuf de faucon","Chapitre Empire mongol."],
"Katana":["De l’acier de sabre","Chapitre Japon féodal, chez un forgeron."],
"Shuriken":["L’étoile d’un ninja","Chapitre Japon féodal."],
"Macuahuitl":["Des lames d’obsidienne","Chapitre Aztèques et Incas, près d’un volcan."],
"Arquebuse":["Une mèche et un canon de fer","Chapitre Léonard de Vinci (avec la poudre de Chine)."],
"Pistolet à silex":["Un silex","Chapitre Pirates. Clin d’œil : la pierre du tout début ressert."],
"Fusil long rayé":["Un canon rayé","Chapitre Révolution américaine."],
"Fusée Congreve":["Une caisse de fusées anglaises","Chapitre Napoléon."],
"Revolver":["Des cartouches en métal","Chapitre Far West."],
"Dynamite":["De la nitroglycérine","Chapitre Far West, sur le chantier du chemin de fer."],
"Gatling":["Une manivelle","Chapitre guerre de Sécession, train blindé."],
"Gants électriques":["Une bobine électrique","Chapitre Steampunk, chez le savant fou."],
"Fusil à lunette":["Une lentille de télescope","Temps modernes, dans l’atelier de Galilée."],
"Bombe atomique":["De l’uranium","Ère atomique, dans la base secrète."],
"Laser anti-drone":["Un rubis","Ère atomique, dans un labo : le premier laser (1960) utilisait un rubis."],
"Missile guidé":["Une puce GPS","Ère numérique, dans un satellite tombé."],
"Drone armé":["Une puce électronique","Ère numérique, sur un robot de sécurité."],
"Railgun":["Des aimants géants","Futur, sur un vaisseau."],
"Pistolaser":["Le pistolaser du boss","Sur le grand gris du prologue, bien plus tard."],
"Armes de cristal":["Un cristal d’énergie","Chapitre Atlantide."],
"Fusil à plasma":["Une cellule d’énergie alien","Chapitre Planète des aliens."]
};
