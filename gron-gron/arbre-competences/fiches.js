// ===================== FICHES DES ARMES (ARMURERIE) =====================
// Une fiche par arme. Pour les armes déjà jouables, les valeurs viennent de ../bestiaire/donnees.js (celles que lit le jeu).
// Pour les autres, ce sont des valeurs de départ proposées, calculées ici : elles attendent que l'arme soit codée dans le jeu.
// Les changements de Gaël vont dans ggb_reglages (navigateur), comme ceux du bestiaire : {arme_xxx:{champ:valeur}}.

// Armes jouables : "Nom dans l'arbre" : [achat dans la sauvegarde du jeu (null = donné), fiche, objet à trouver avant, donné par l'histoire]
const JOUABLE={
"Caillou":[null,"arme_caillou"],"2 cailloux":["c2","arme_caillou"],"3 cailloux":["c3","arme_caillou"],"4 cailloux":["c4","arme_caillou"],
"Couteaux":["couteaux","arme_couteaux"],"2 couteaux":["k2","arme_couteaux"],"3 couteaux":["k3","arme_couteaux"],"4 couteaux":["k4","arme_couteaux"],
"Fronde":["fronde","arme_fronde"],"Fronde 2":["f2","arme_fronde"],"Fronde 3":["f3","arme_fronde"],"Sarbacane":["sarbacane","arme_sarbacane"],"Arc":["arc","arme_arc"],"Arc composite":["arc_comp","arme_arc_composite"],"Arc long, yumi":["arc_long","arme_arc_long_yumi"],"Arbalète":["arbalete","arme_arbalete"],
"Boomerang":["boomerang","arme_boomerang"],"Hache de jet":["hache_de_jet","arme_hache_de_jet"],"Tomahawk":["tomahawk","arme_tomahawk"],"Shuriken":["shuriken","arme_shuriken"],"Disque laser":["disque_laser","arme_disque_laser"],
"Carquois : 2 flèches":["q2","arme_carquois"],"Carquois : 3 flèches":["q3","arme_carquois"],"Carquois : 4 flèches":["q4","arme_carquois"],"Carquois : 5 flèches":["q5","arme_carquois"],
"Lance":["lance","arme_lance"],"Propulseur":["propulseur","arme_propulseur","os"],
"Bâton":[null,"arme_baton"],"Massue":["massue","arme_massue"],"Massue à dents":["dents","arme_massue_dents"],"Hache polie":["hache","arme_hache"],"Gros marteau":["marteau","arme_marteau"],
"Poignard en os":["poignard_en_os","arme_poignard_en_os"],"Poignard de bronze":["poignard_de_bronze","arme_poignard_de_bronze"],"Épée de bronze":["epee_de_bronze","arme_epee_de_bronze"],"Katana":["katana","arme_katana"],"Épée viking":["epee_viking","arme_epee_viking"],"Épée de chevalier":["epee_de_chevalier","arme_epee_de_chevalier"],"Taser":["taser","arme_taser"],"Cyberattaque":["cyberattaque","arme_cyberattaque"],"Canon à micro-ondes":["canon_a_micro_ondes","arme_canon_a_micro_ondes"],"Arme sonique":["arme_sonique","arme_arme_sonique"],"Lame laser":["lame_laser","arme_lame_laser"],"Os et dents de dinos":["os_et_dents_de_dinos","arme_os_et_dents_de_dinos"],"Masse d’armes":["masse_d_armes","arme_masse_d_armes"],"Fléau d’armes":["fleau_d_armes","arme_fleau_d_armes"],"Fouet":["fouet","arme_fouet"],"Fouet électrique":["fouet_electrique","arme_fouet_electrique"],"Hache de guerre":["hache_de_guerre","arme_hache_de_guerre"],"Tronçonneuse":["tronconneuse","arme_tronconneuse"],"Marteau de guerre":["marteau_de_guerre","arme_marteau_de_guerre"],"Marteau à énergie":["marteau_a_energie","arme_marteau_a_energie"],
"Arquebuse":["arquebuse","arme_arquebuse"],"Mousquet":["mousquet","arme_mousquet"],"Fusil à culasse":["fusil_a_culasse","arme_fusil_a_culasse"],"Fusil à répétition":["fusil_a_repetition","arme_fusil_a_repetition"],"Fusil d’assaut":["fusil_d_assaut","arme_fusil_d_assaut"],"Fusil à plasma":["fusil_a_plasma","arme_fusil_a_plasma"],"Lance de bronze":["lance_de_bronze","arme_lance_de_bronze"],"Javelot de fer":["javelot_de_fer","arme_javelot_de_fer"],"Arbalète lourde":["arbalete_lourde","arme_arbalete_lourde"],"Arquebuse à croc":["arquebuse_a_croc","arme_arquebuse_a_croc"],"Fusil long rayé":["fusil_long_raye","arme_fusil_long_raye"],"Fusil à lunette":["fusil_a_lunette","arme_fusil_a_lunette"],"Railgun":["railgun","arme_railgun"],"Arbalète de poing":["arbalete_de_poing","arme_arbalete_de_poing"],"Pistolet à silex":["pistolet_a_silex","arme_pistolet_a_silex"],"Revolver":["revolver","arme_revolver"],"Pistolet auto":["pistolet_auto","arme_pistolet_auto"],"Pistolaser":["pistolaser","arme_pistolaser"],"Arbalète à répétition":["arbalete_a_repetition","arme_arbalete_a_repetition"],"Orgue à canons":["orgue_a_canons","arme_orgue_a_canons"],"Gatling":["gatling","arme_gatling"],"Mitrailleuse lourde":["mitrailleuse_lourde","arme_mitrailleuse_lourde"],"Mitraillette":["mitraillette","arme_mitraillette"],"Tromblon":["tromblon","arme_tromblon"],"Fusil de chasse":["fusil_de_chasse","arme_fusil_de_chasse"],"Fusil à pompe":["fusil_a_pompe","arme_fusil_a_pompe"],"Éclateur à énergie":["eclateur_a_energie","arme_eclateur_a_energie"],"Trident":["trident","arme_trident"],"Hallebarde":["hallebarde","arme_hallebarde"],"Sagaie en os":["sagaie_en_os","arme_sagaie_en_os"],"Fusée chinoise":["fusee_chinoise","arme_fusee_chinoise"],"Fusée Congreve":["fusee_congreve","arme_fusee_congreve"],"Roquette":["roquette","arme_roquette"],"Fusée V2":["fusee_v2","arme_fusee_v2"],"Bombe atomique":["bombe_atomique","arme_bombe_atomique"],"Missile":["missile","arme_missile"],"Missile guidé":["missile_guide","arme_missile_guide"],"Missile hypersonique":["missile_hypersonique","arme_missile_hypersonique"],"Frappe orbitale":["frappe_orbitale","arme_frappe_orbitale"],"Grenade à main":["grenade_a_main","arme_grenade_a_main"],"Lance-grenades":["lance_grenades","arme_lance_grenades"],"Grenade à plasma":["grenade_a_plasma","arme_grenade_a_plasma"],"Flèche enflammée":["fleche_enflammee","arme_fleche_enflammee"],"Lance à feu":["lance_a_feu","arme_lance_a_feu"],"Lance-flammes":["lance_flammes","arme_lance_flammes"],"Cocktail Molotov":["cocktail_molotov","arme_cocktail_molotov"],"Jet de plasma":["jet_de_plasma","arme_jet_de_plasma"],"Dynamite":["dynamite","arme_dynamite"],"C4":["explo_c4","arme_explo_c4"],"Bolas":["bolas","arme_bolas"],"Bras alien soudé":["bras_alien_soude","arme_bras_alien_soude",null,true],"Armes de cristal":["armes_de_cristal","arme_armes_de_cristal"],"Armes aliens":["armes_aliens","arme_armes_aliens"],"Bras alien amélioré":["bras_alien_ameliore","arme_bras_alien_ameliore"],
"Torche":["torche","arme_torche"],"Lampe frontale à huile":["lampe_huile","arme_lampe_huile"],"Lampe frontale électrique":["lampe_elec","arme_lampe_elec"],"Lampe sur l’arme":["lampe_arme","arme_lampe_arme"]};
// Améliorations d'une même arme : elles partagent sa fiche ; leur prix est prix_2, prix_3, prix_4 ou prix_5
const AMELIORE={"2 cailloux":"Caillou","3 cailloux":"Caillou","4 cailloux":"Caillou","2 couteaux":"Couteaux","3 couteaux":"Couteaux","4 couteaux":"Couteaux","Fronde 2":"Fronde","Fronde 3":"Fronde",
"Carquois : 3 flèches":"Carquois : 2 flèches","Carquois : 4 flèches":"Carquois : 2 flèches","Carquois : 5 flèches":"Carquois : 2 flèches"};
const NOM_FICHE={"Caillou":"Cailloux","Carquois : 2 flèches":"Carquois"};
// Règle des prix (Gaël) : nouvelle arme = 40, puis x1,5 à chaque nouvelle arme de la branche (24/12) ;
// une amélioration coûte presque le prix de l'arme, et moins que l'arme suivante (25/12). Le carquois est à part : environ la moitié de l'arc ou un peu plus.
const PRIX_1=40,PRIX_X=1.5,PRIX_CARQUOIS={prix_2:60,prix_3:70,prix_4:80,prix_5:90};
const arrondi=p=>p<100?Math.round(p):Math.round(p/5)*5;
// Bras alien : donné par l'histoire, puis 3 améliorations très chères (prix proposés)
const PRIX_FIXE={"Caillou":5,"Bâton":0,"Bras alien soudé":0,"Armes de cristal":10000,"Armes aliens":15000,"Bras alien amélioré":22500};

// Les champs : [clé, nom, explication au survol]
const CHAMPS={
prix:["Prix","Prix de l’arme, en pièces."],
prix_2:["Prix du niveau 2","2 cailloux, 2 couteaux, fronde 2 ou 2 flèches, en pièces."],prix_3:["Prix du niveau 3","3 cailloux, 3 couteaux, fronde 3 ou 3 flèches, en pièces."],prix_4:["Prix du niveau 4","4 cailloux, 4 couteaux ou 4 flèches, en pièces."],prix_5:["Prix du niveau 5","5 flèches, en pièces."],
degats:["Dégâts","Points de vie retirés à l’ennemi touché."],
portee:["Portée (GG)","Distance maximale. 1 GG = la taille de Gron Gron. La salle fait 16 GG de large."],
vitesse:["Vitesse du tir","Vitesse du projectile. 1 = la vitesse de marche de Gron Gron."],
angle:["Largeur du coup (°)","180 = tout ce qui est devant Gron Gron. 360 = tout autour de lui. 30 = droit devant seulement."],
cadence:["Temps entre 2 coups (s)","Temps minimal entre deux tirs ou deux coups, en secondes. Plus c’est petit, plus ça va vite."],
nombre:["Nombre en l’air","Projectiles en l’air en même temps, sans amélioration."],
nombre_max:["Nombre maximum","Projectiles en l’air en même temps, quand toutes les améliorations sont achetées."],
poison:["Poison (dégâts par s)","Points de vie perdus chaque seconde après la fléchette."],
poison_duree:["Durée du poison (s)","Combien de temps le poison agit, en secondes."],
plombs:["Projectiles par tir","Nombre de balles ou de plombs qui partent en même temps, en éventail."],
feu:["Brûlure (dégâts par s)","Points de vie perdus chaque seconde par un ennemi en feu."],
feu_duree:["Durée du feu (s)","Combien de temps l’ennemi (ou le sol) brûle, en secondes."],
zone:["Rayon d’explosion (GG)","Tous les ennemis dans ce rayon sont touchés. 0 = pas d’explosion."],
halo:["Rayon de lumière (GG)","Taille du halo autour de Gron Gron quand il fait noir."],
faisceau:["Portée du faisceau (GG)","Jusqu’où la lampe éclaire, dans la direction où l’on vise."],
etourdi:["Étourdit","Oui = l’ennemi touché est étourdi. Non = seulement le petit ralenti habituel. Jamais sur les boss."],
etourdi_force:["Force (%)","100 = l’ennemi ne bouge plus du tout. 50 = il va deux fois moins vite."],
etourdi_duree:["Durée (s)","Combien de temps l’ennemi reste étourdi, en secondes."],
etourdi_rayon:["Rayon (GG)","Étourdit aussi les ennemis autour de Gron Gron, jusqu’à cette distance. 0 = seulement l’ennemi touché."]};

// Valeurs proposées qui sortent du calcul général
const PROPOSE={
"Sarbacane":{degats:4,portee:9,poison:1,poison_duree:3},"Arbalète de poing":{degats:10},"Bolas":{degats:4,etourdi:1,etourdi_duree:1.5},"Boomerang":{degats:8,portee:7},
"Arbalète à répétition":{degats:6,cadence:.25,nombre:6},"Orgue à canons":{degats:9,cadence:1.2,nombre:8},"Gatling":{degats:8,cadence:.12,nombre:8},"Mitraillette":{degats:9,cadence:.1,nombre:8},"Mitrailleuse lourde":{degats:13,cadence:.12,nombre:8},
"Cocktail Molotov":{degats:25,portee:7,cadence:1.2,zone:2},"Lance-flammes":{degats:4,portee:4,cadence:.05,nombre:12},"Jet de plasma":{degats:8,portee:5,cadence:.05,nombre:12},
"Tromblon":{degats:14,portee:5,cadence:.9},"Fusil de chasse":{degats:20,portee:7,cadence:.8},"Fusil à pompe":{degats:28,portee:6,cadence:.7},"Éclateur à énergie":{degats:45,portee:7,cadence:.6},
"Flèche enflammée":{degats:6,zone:0},"Dynamite":{degats:20,portee:6,zone:2.5},"C4":{degats:35,portee:4,zone:3},"Bombe atomique":{degats:300,portee:16,cadence:10,zone:16},"Frappe orbitale":{degats:400,portee:16,cadence:8,zone:5},
"Marteau de guerre":{etourdi:1,etourdi_rayon:2},"Marteau à énergie":{etourdi:1,etourdi_duree:1.5,etourdi_rayon:3},
"Bras alien soudé":{degats:15},"Armes de cristal":{degats:60},"Armes aliens":{degats:90},"Bras alien amélioré":{degats:130}};

// Calcule les fiches à partir des nœuds de l'arbre (cle, nom, p = parent, brs = branches). Rend {id:fiche} et pose n.fiche, n.achat, n.jouable sur chaque nœud.
function faireFiches(L,slug){
 const F={},jeu={};(window.GGB_DATA?GGB_DATA.armes:[]).forEach(a=>jeu[a.id]=a);
 const vu=new Set(),suivre=n=>{if(vu.has(n))return;if(n.p)suivre(n.p);vu.add(n);
  const j=JOUABLE[n.cle];n.jouable=!!j;n.achat=j?j[0]:"x-"+n.id;n.objet=j&&j[2];n.donne=!!(j&&(!j[0]||j[3]));
  const base=AMELIORE[n.cle];n.plus=!!base;
  n.rang=!n.p?0:base||PRIX_FIXE[n.cle]===0?n.p.rang:n.p.rang+1;
  if(base){n.fiche=n.p.fiche;n.fiche.nn.push(n);return}
  const id=j?j[1]:"arme_"+slug(NOM_FICHE[n.cle]||n.cle).replace(/-/g,"_"),pf=n.p&&n.p.fiche&&n.p.fiche.v;
  const pr=PROPOSE[n.cle]||{},lum=n.ligne.id=="lumiere"||n.cle=="Torche",car=n.ligne.id=="carquois",br=n.brs.map(b=>b[0]);
  const f=n.fiche=F[id]={id,nom:NOM_FICHE[n.cle]||n.nom,n,nn:[n],jouable:!!j,v:{},ks:[]};
  const prix=PRIX_FIXE[n.cle]??arrondi(PRIX_1*PRIX_X**(n.rang-1));
  if(car){Object.assign(f.v,PRIX_CARQUOIS);f.ks=Object.keys(f.v);f.v.degats=pf.degats;f.v.portee=pf.portee;return}
  if(lum){const fx=n.cle=="Lampe sur l’arme";f.v=fx?{prix,faisceau:9}:{prix,halo:2.7};f.ks=Object.keys(f.v)}
  else{const contact=pr.contact??(br.includes("Bâton")?1:0),boum=br.includes("Torche"),d=pf&&pf.degats||3;f.contact=contact;
   f.v={prix,degats:Math.max(d+1,Math.round(d*1.18)),portee:contact?1.6:Math.min(16,Math.round((8+n.rang*.7)*10)/10),vitesse:contact?0:4,cadence:contact?.4:boum?1:.5,angle:180,nombre:1,nombre_max:1,zone:boum?2:0,etourdi:0,etourdi_force:100,etourdi_duree:1,etourdi_rayon:0,...pr};
   if(f.v.nombre>f.v.nombre_max)f.v.nombre_max=f.v.nombre;
   f.ks=["prix","degats","portee",...(contact?["angle"]:["vitesse"]),"cadence",...(contact||["Lance","Propulseur","Arc","Arc composite","Arc long, yumi","Arbalète"].includes(n.cle)?[]:["nombre"]),...(pr.poison?["poison","poison_duree"]:[]),...(boum||pr.zone?["zone"]:[]),"etourdi","etourdi_force","etourdi_duree",...(contact?["etourdi_rayon"]:[])]}
  // armes jouables : les vraies valeurs du jeu
  const a=jeu[id];if(a){for(const k in f.v){const x=a[k]??(a.extra&&a.extra[k]);if(x!==undefined)f.v[k]=x}const niv=Object.keys(a.extra||{}).filter(k=>/^prix_\d$/.test(k));niv.forEach(k=>f.v[k]=a.extra[k]);f.ks.splice(1,0,...niv);if(f.v.nombre_max>1&&f.v.nombre_max>f.v.nombre&&!f.contact)f.ks.splice(f.ks.indexOf("nombre")+1,0,"nombre_max")}
  // armes du module arsenal.js : leurs propres champs
  if(a&&a.tir){Object.assign(f.v,a.extra);if(!(a.extra&&a.extra.zone))f.v.zone=0;f.ks=["prix","degats","portee","vitesse","cadence",...Object.keys(a.extra||{}).filter(k=>CHAMPS[k]),"etourdi","etourdi_force","etourdi_duree"]}
  if(n.donne)f.ks=f.ks.filter(k=>k!="prix")};
 L.forEach(suivre);return F}
// champ de la fiche où se lit le prix d'un nœud : "2 cailloux" -> prix_2, "Fronde 3" -> prix_3, une arme -> prix
const champPrix=n=>n.plus||n.ligne.id=="carquois"?"prix_"+n.cle.match(/\d/)[0]:"prix";
const prixDe=(n,val)=>n.donne?0:val(n.fiche,champPrix(n));
// Monnaie : une seule sorte de pièce ; 1K = 1000, puis M = un million (arrondi en dessous, comme dans le jeu)
const court=n=>{n=Math.max(0,Math.round(n));const f=(v,u)=>String(Math.floor(v*10+1e-6)/10).replace(".",",")+u;return n<1e3?String(n):n<1e6?f(n/1e3,"K"):f(n/1e6,"M")};
