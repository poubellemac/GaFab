// ===================== ENNEMIS ARMÉS : les armes sorties de l'arbre des compétences =====================
// Demande de Gaël (24/12) : une arme sortie de l'arbre n'est pas supprimée, elle sert à un ennemi. Une ligne = un ennemi.
// Charger APRÈS donnees.js. Le comportement est dans ennemis.js. Leurs chapitres n'existent pas encore : on les essaie dans l'arène du jeu.
// Ligne : [arme, porteur, époque, façon d'attaquer, niveau 1 à 8, dessin, options]
//   façon : contact, charge, jet (tir droit), lob (en cloche), colle (bloque Gron Gron), piege, bouclier
//   options : dg dégâts, r portée (GG), z rayon d'explosion (GG), n projectiles, raf tirs à la suite, sol 'feu' ou 'gaz', flash, tire (attire Gron Gron),
//             mv machine : 'fixe', 'bord' (longe le haut), 'vol' (traverse en lâchant des bombes), 'roule' ; boss
(function(){
const D=window.GGB_DATA;if(!D)return;
const LIGNES=[
// ---------- 1 : pierre ----------
['Biface','Clan rival','paleo','contact',1,'poing'],['Couteau de silex','Chasseur','paleo','contact',1,'dague'],['Poignard de silex','Pillard','neo','contact',1,'dague'],
['Poignée de cailloux','Enfant du clan','paleo','jet',1,'caillou',{n:5,r:5}],['Bâton de jet','Chasseur','meso','jet',1,'baton'],['Rocher roulé','Montagnard','neo','jet',1,'rocher',{dg:2,v:1.6}],
['Hameçon en os','Pêcheur','meso','colle',1,'crochet',{tire:1}],['Harpon barbelé','Pêcheur','meso','jet',1,'lance'],['Liane à nœud','Chasseur','paleo','colle',1,'corde'],
['Piège à fosse','Trappeur','paleo','piege',1,'fosse'],['Bouclier en peau','Guerrier','neo','bouclier',1,'bouclier'],['Pirogue de guerre','Chasseurs rivaux','meso','jet',1,'pirogue',{mv:'bord',p:'lance'}],
// ---------- 2 : cuivre et bronze ----------
['Poignard de cuivre','Chasseur des montagnes','chalco','contact',2,'dague'],['Hache de cuivre','Chasseur des montagnes','chalco','contact',2,'hache'],['Hache de bronze','Guerrier','bronze','contact',2,'hache'],
['Khépesh','Soldat égyptien','egypte','contact',2,'courbe'],['Lasso','Berger','bronze','colle',2,'corde'],['Filet','Gladiateur','antiq','colle',3,'filet'],['Char de guerre','Conducteur','egypte','charge',2,'char',{mv:'roule'}],
['Macuahuitl','Guerrier jaguar','aztec','contact',2,'masse',{dg:2}],
// ---------- 3 : fer et antiquité ----------
['Xiphos','Hoplite','grece','contact',3,'epee'],['Dory grecque','Hoplite','grece','charge',3,'lance'],['Sarisse','Phalangiste','alexandre','contact',3,'lance',{r:4}],['Bouclier cerclé','Guerrier celte','fer','bouclier',3,'bouclier'],
['Épée longue en fer','Guerrier gaulois','cesar','contact',3,'epee'],['Glaive','Légionnaire','cesar','contact',3,'epee'],['Pilum','Légionnaire','cesar','jet',3,'lance'],['Bouclier, casque','Légionnaire','antiq','bouclier',3,'bouclier'],
['Formation en tortue','Légionnaires','cesar','bouclier',3,'bouclier',{pv:2}],['Ceste','Pugiliste','antiq','contact',3,'poing'],['Chausse-trape','Éclaireur','antiq','piege',3,'pointes'],['Miroir ardent','Savant grec','grece','jet',3,'miroir',{rayon:1,sol:'feu'}],
['Fronde à grenaille','Frondeur','antiq','jet',3,'caillou',{n:4}],['Chakram','Guerrier indien','alexandre','jet',3,'disque'],['Trirème','Rameurs','grece','jet',3,'bateau',{mv:'bord',p:'lance'}],
['Catapulte','Servants','antiq','lob',3,'catapulte',{mv:'fixe',dg:2,z:1.4,p:'rocher'}],['Onagre','Servants','antiq','lob',3,'catapulte',{mv:'fixe',dg:2,z:1.2,p:'rocher'}],['Baliste, scorpion','Servants','cesar','jet',3,'baliste',{mv:'fixe',dg:2,p:'lance',v:4}],
['Baliste à répétition','Servants','antiq','jet',3,'baliste',{mv:'fixe',raf:4,p:'lance',v:3.5}],['Éléphant de guerre','Cornac','antiq','charge',3,'elephant',{mv:'roule',dg:2,boss:1}],['Pierre en cloche','Frondeur','antiq','lob',3,'caillou',{z:.7}],
// ---------- 4 : Moyen Âge ----------
['Francisque','Guerrier franc','charlemagne','jet',4,'hache'],['Épée franque','Guerrier franc','charlemagne','contact',4,'epee'],['Lance franque, viking','Berserker','vikings','charge',4,'lance'],['Hache danoise','Berserker','vikings','contact',4,'hache',{dg:2,r:2.2}],
['Feu grégeois','Marin byzantin','ma','jet',4,'tube',{n:3,r:4,p:'feu',sol:'feu'}],['Pot à feu','Assiégeant','ma','lob',4,'bombe',{z:1.2,sol:'feu'}],['Pluie de flèches','Archers','centans','lob',4,'arc',{pluie:6,z:.6}],['Lance de chevalier','Chevalier','ma','charge',4,'cavalier',{mv:'roule',dg:2}],
['Cavalerie','Archer à cheval','mongols','jet',4,'cavalier',{mv:'roule',p:'fleche'}],['Pavois','Arbalétrier','centans','bouclier',4,'bouclier',{tir:'fleche'}],['Épée bâtarde','Chevalier','ma','contact',4,'epee'],['Grappin','Assaillant','ma','colle',4,'crochet',{tire:1}],
['Faux de guerre','Paysan révolté','ma','contact',4,'hache',{r:2.4}],['Sabre courbe, dao','Cavalier','croisades','contact',4,'courbe'],['Épée dadao','Soldat','chine','contact',4,'courbe',{dg:2}],['Nunchaku','Moine combattant','chine','contact',4,'masse',{coups:3}],
['Katar','Assassin','croisades','contact',4,'dague',{coups:2}],['Griffes de tigre','Ninja','japon','contact',4,'poing',{coups:3}],['Kusarigama','Ninja','japon','colle',4,'crochet',{tire:1}],['Naginata','Samouraï','japon','contact',4,'lance',{r:2.8}],
['Trébuchet','Servants','ma','lob',4,'catapulte',{mv:'fixe',dg:3,z:2,p:'rocher'}],['Hwacha','Artilleurs coréens','ma','lob',4,'baliste',{mv:'fixe',pluie:9,z:.6}],['Bombarde','Artilleurs','centans','lob',4,'canon',{mv:'fixe',dg:2,z:1.6}],['Grenade à mèche','Soldat','chine','lob',4,'bombe',{z:1.3}],
// ---------- 5 : temps modernes ----------
['Espadon','Lansquenet','modernes','contact',5,'epee',{dg:2,r:2.6}],['Rapière','Mousquetaire','modernes','charge',5,'epee'],['Sabre d’abordage','Pirate','pirates','contact',5,'courbe',{coups:2}],['Arbalète géante','Ingénieur de Léonard','leonard','jet',5,'baliste',{mv:'fixe',dg:3,p:'lance',v:5}],
['Char de Léonard','Condottieri','leonard','jet',5,'tortue',{mv:'roule',n:8,tour:1,p:'boulet',v:2}],['Canon à rouages','Automate','leonard','jet',5,'canon',{mv:'fixe',raf:3,p:'boulet'}],['Galion','Pirates','pirates','jet',5,'bateau',{mv:'bord',n:3,p:'boulet',boss:1}],['Canon de bronze','Canonnier','pirates','jet',5,'canon',{mv:'fixe',dg:2,p:'boulet'}],
['Mine à poudre','Sapeur','modernes','piege',5,'mine',{z:1.3}],['Fusil à air comprimé','Chasseur','modernes','jet',5,'fusil'],
// ---------- 6 : de 1770 à 1900 ----------
['Pique révolutionnaire','Sans-culotte','revfr','charge',6,'lance'],['Baïonnette','Grognard','napoleon','charge',6,'fusil'],['Sabre de cavalerie','Hussard','napoleon','charge',6,'cavalier',{mv:'roule'}],['Lance de uhlan','Uhlan','napoleon','charge',6,'cavalier',{mv:'roule',dg:2}],
['Canon de campagne','Artilleurs','napoleon','jet',6,'canon',{mv:'fixe',dg:2,p:'boulet',v:4.5}],['Canon Parrott','Artilleurs','secession','jet',6,'canon',{mv:'fixe',dg:2,p:'boulet',v:5.5}],['Ballon','Éclaireur','secession','lob',6,'ballon',{mv:'vol',z:1.2}],['Cuirassé','Monitor','secession','jet',6,'bateau',{mv:'bord',dg:2,p:'boulet',boss:1}],
['Mine marine','Marin','secession','piege',6,'mine',{z:1.6}],['Fusil à vapeur','Policier à vapeur','steam','jet',6,'fusil',{raf:3}],
// ---------- 7 : guerres mondiales et guerre froide ----------
['Coup-de-poing américain','Bandit','guerres','contact',7,'poing',{coups:2}],['Fil barbelé','Fantassin','guerres','piege',7,'barbele'],['Gaz','Fantassin','guerres','lob',7,'bombe',{z:1.7,sol:'gaz',dg:0}],['Mortier','Fantassins','guerres','lob',7,'mortier',{mv:'fixe',dg:2,z:1.6}],
['Torpille','Sous-marin','guerres','jet',7,'sousmarin',{mv:'bord',dg:2,p:'torpille',v:2,zt:1.2}],['Zeppelin','Bombardier','guerres','lob',7,'zeppelin',{mv:'vol',dg:2,z:1.6,boss:1}],['Char d’assaut','Tankistes','guerres','jet',7,'tank',{mv:'roule',dg:2,p:'boulet',v:5}],['Canon antiaérien','Artilleurs','guerres','jet',7,'canon',{mv:'fixe',raf:5,p:'balle',v:6}],
['Avion de combat','Pilote','guerres','lob',7,'avion',{mv:'vol',z:1.3}],['Napalm','Pilote','atom','lob',7,'avion',{mv:'vol',z:1.6,sol:'feu'}],['Pistolet à silencieux','Espion','atom','jet',7,'fusil',{v:6}],['Fusil hypodermique','Savant','atom','colle',7,'fusil',{p:'balle'}],
['Hélicoptère','Pilote','atom','jet',7,'helico',{mv:'vol',raf:4,p:'balle'}],['Sous-marin nucléaire','Équipage','atom','lob',7,'sousmarin',{mv:'bord',dg:3,z:2.2,boss:1}],
// ---------- 8 : aujourd'hui et futur ----------
['Bouclier antiémeute','Robot de sécurité','num','bouclier',8,'bouclier'],['Grenade aveuglante','Robot de sécurité','num','lob',8,'bombe',{z:2,flash:1,dg:0}],['Mine moderne','Soldat','num','piege',8,'mine',{z:1.6,dg:2}],['Gants électriques','Cyborg','num','colle',8,'poing',{r:1.6}],
['Laser anti-drone','Robot de sécurité','num','jet',8,'fusil',{rayon:1}],['Avion furtif','Pilote','num','lob',8,'avion',{mv:'vol',dg:2,z:1.6,furtif:1}],['Mine à gravité','Clone','futur','piege',8,'mine',{z:2,gravite:1}],['Lance à énergie','Clone','futur','charge',8,'lance',{dg:2}],['Canon à plasma','Grand alien','futur','jet',8,'canon',{mv:'fixe',dg:2,p:'plasma',v:3,zt:1}]];
const PV=[8,16,26,36,60,85,110,180],PIECES=[1,2,5,10,20,50,100,200],VIT=[.6,.6,.65,.65,.7,.7,.7,.75];
const slug=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/œ/g,'oe').toLowerCase().replace(/[^a-z0-9]+/g,'_').replace(/^_|_$/g,'');
const ICO={contact:'⚔️',charge:'🔱',jet:'🎯',lob:'💣',colle:'🕸️',piege:'⚠️',bouclier:'🛡️'},ICM={bateau:'⛵',pirogue:'⛵',sousmarin:'🌊',avion:'✈️',helico:'🚁',zeppelin:'🛸',ballon:'🎈',tank:'🚜',elephant:'🐘',cavalier:'🐎',char:'🐎',canon:'💥',mortier:'💥'};
const POR={contact:1.8,charge:7,jet:9,lob:8,colle:6,piege:0,bouclier:1.6},ATT={contact:1.2,charge:2,jet:2,lob:2.6,colle:3,piege:2.5,bouclier:1.6};
const DIT={contact:'S\'approche, lève son arme (signal), puis frappe devant lui.',charge:'Vise (trait rouge), puis fonce tout droit.',jet:'Garde ses distances, vise (trait rouge), puis tire.',lob:'Un cercle rouge montre où ça va tomber.',
 colle:'Bloque Gron Gron un moment. La roulade libère.',piege:'Pose des pièges au sol, actifs 1 s après.',bouclier:'Son bouclier arrête les coups de face : frappe-le quand il attaque, ou par-derrière. Les explosions passent.'};
const DITM={fixe:'Machine qui ne bouge presque pas.',bord:'Longe le haut de la salle.',vol:'Traverse le ciel : seules les armes de loin et les explosions la touchent.',roule:'Fonce sur Gron Gron.'};
D.niveaux=['Pierre','Bronze','Fer et Antiquité','Moyen Âge','Temps modernes','Révolutions','Guerres','Futur'];
D.chapitres.push('Ennemis armés (arène)');
D.armes_ennemis=LIGNES.map(([arme,qui,ep,style,niv,dessin,o={}])=>({arme,qui,ep,style,niv,dessin,o,id:'e_'+slug(arme)}));
for(const a of D.armes_ennemis){const{o,niv,style,ep}=a,m=!!o.mv;
 D.ennemis.push({id:a.id,nom:a.qui+' : '+a.arme.toLowerCase(),icone:ICM[a.dessin]||ICO[style],chapitre:'Ennemis armés (arène)',boss:!!o.boss,niveau:niv,epoque:ep,
  lieux:[(D.epoques[ep]||ep)+' (chapitre à venir)'],taille:m?1.6:1,pv:Math.round(PV[niv-1]*(o.boss?4:m?2:style==='bouclier'?1.3:1)*(o.pv||1)),degats:o.dg===undefined?1:o.dg,
  vitesse:o.mv==='fixe'?.15:o.mv==='vol'?1:VIT[niv-1],attaque:ATT[style]*(m?1.2:1),pieces:PIECES[niv-1]*(o.boss?5:m?3:1),
  stun:o.boss?0:m?25:50,stun_duree:o.boss?0:.3,apparition:1,sprite:'armeIcone("'+a.id+'")',
  extra:{visee:style==='contact'||style==='bouclier'?.45:m?1:.8,portee:o.r||POR[style]*(m&&style!=='charge'?1.6:1),...(o.z||o.zt?{zone:o.z||o.zt}:{}),...(style==='colle'?{bloque:1.2}:{}),...(style==='piege'?{pieges_max:4}:{})},
  comportement:(m?DITM[o.mv]+' ':'')+DIT[style]+(o.sol?' Laisse '+(o.sol==='gaz'?'un nuage de gaz':'des flammes')+' au sol.':'')+(style==='colle'?' Puis il vient frapper.':'')+(o.flash?' Éblouit : l\'écran devient blanc un instant.':'')})}
})();
