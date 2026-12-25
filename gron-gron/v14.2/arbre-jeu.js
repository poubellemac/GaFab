// ===================== LE PETIT ARBRE DES COMPÉTENCES, DANS LE JEU (règles de Gaël, 25/12) =====================
// Survol d'une case : ses informations. Double-clic : acheter (le bouton ACHETER fait la même chose).
// Gron Gron au milieu. Sur chaque branche on voit ce qu'on a et SEULEMENT la prochaine compétence à acheter ; le reste est caché.
// Quand on change de style d'arme, les anciennes armes se compilent dans une seule case (REGLES). Un clic sur cette case la
// redéveloppe, un autre clic la referme. Les données viennent de arbre-donnees.js (fabriqué à partir du grand arbre).
// Le grand arbre (arbre-competences/) reste la page de paramétrage, ouverte par le bouton sous le jeu.
const ARMES={};ARBRE.armes.forEach((a,i)=>{a.i=i;a.nom=a.nom.replace(/’/g,"'");a.enf=[];ARMES[a.id]=a});
ARBRE.armes.forEach(a=>{if(a.p)ARMES[a.p].enf.push(a)});
// Les points de compilation : [case qui reste, armes qui entrent dedans, armes qui déclenchent (par défaut la case elle-même), nom de la case]
const REGLES=[
 // tirer
 ['c4',['caillou','c2','c3'],null,'Cailloux'],['k4',['couteaux','k2','k3'],null,'Couteaux'],['f3',['fronde','f2'],null,'Fronde'],
 ['sarbacane',['c4','k4','f3']],['arbalete',['sarbacane','arc','arc_comp','arc_long'],['arquebuse','pistolet_a_silex','orgue_a_canons','tromblon']],
 ['cocktail_molotov',['arbalete_a_repetition','orgue_a_canons','gatling','mitraillette','mitrailleuse_lourde']],['jet_de_plasma',['cocktail_molotov','lance_flammes']],
 ['fusil_a_plasma',['arquebuse','mousquet','fusil_a_culasse','fusil_a_repetition','fusil_d_assaut']],
 ['pistolaser',['arbalete_de_poing','pistolet_a_silex','revolver','pistolet_auto']],['eclateur_a_energie',['tromblon','fusil_de_chasse','fusil_a_pompe']],
 ['disque_laser',['boomerang','hache_de_jet','tomahawk','shuriken']],['q3',['q2'],null,'Carquois'],['q4',['q3'],null,'Carquois'],['q5',['q4'],null,'Carquois'],
 // lances
 ['arbalete_lourde',['lance','propulseur','sagaie_en_os','lance_de_bronze','javelot_de_fer','trident','lance_a_feu','hallebarde']],
 ['arquebuse_a_croc',['arbalete_lourde']],['railgun',['arquebuse_a_croc','fusil_long_raye','fusil_a_lunette']],
 // corps à corps
 ['massue',['baton']],['epee_de_bronze',['poignard_en_os','poignard_de_bronze']],['taser',['epee_de_bronze','katana','epee_viking','epee_de_chevalier']],
 ['lame_laser',['taser','cyberattaque','canon_a_micro_ondes','arme_sonique']],['fouet',['os_et_dents_de_dinos','masse_d_armes','fleau_d_armes']],
 ['marteau_a_energie',['marteau','marteau_de_guerre']],['tronconneuse',['hache_de_guerre']],
 // feu, explosifs, lampes
 ['fusee_chinoise',['fleche_enflammee']],['missile',['fusee_chinoise','fusee_congreve','roquette','fusee_v2']],['bombe_atomique',['missile','missile_guide']],
 ['grenade_a_plasma',['grenade_a_main','lance_grenades']],['lampe_elec',['lampe_huile']],['lampe_arme',['lampe_elec']]];
const REGLE_DE={};REGLES.forEach(r=>r[1].forEach(m=>REGLE_DE[m]=r));
const NOM_CASE={};REGLES.forEach(r=>{if(r[3])NOM_CASE[r[0]]=r[3]});
// l'arme est-elle à Gron Gron ? (le bras alien n'arrive qu'à la fin du prologue)
const aLui=id=>id==='bras_alien_soude'?prologueReplay():!!ARMES[id].donne||bought.has(id);
// dans quelle case se trouve cette arme ?
function caseDe(id){for(let r;(r=REGLE_DE[id])&&aLui(r[0])&&(r[2]||[r[0]]).some(aLui);)id=r[0];return id}
const contenu=id=>ARBRE.armes.filter(a=>aLui(a.id)&&caseDe(a.id)===id);
const prixArme=a=>a.k?BP(a.f,a.k,a.prix):0;
// ---------- la partie visible de l'arbre ----------
// rend les cases accrochées à Gron Gron : {a, eu, n (nombre d'armes dans la case), enf}
function arbreVisible(){const C={},vue=a=>aLui(a.id)||!a.p||a.p==='caillou'||aLui(a.p);
 for(const a of ARBRE.armes)if(vue(a)){const id=caseDe(a.id);if(!C[id])C[id]={a:ARMES[id],eu:aLui(id),n:0,enf:[]};C[id].n++}
 const racines=[];
 for(const id in C){let p=ARMES[id].p;while(p&&(!C[caseDe(p)]||caseDe(p)===id))p=ARMES[p].p;
  // la branche des cailloux part de Gron Gron ; les 4 autres aussi, même si le caillou est leur parent dans le grand arbre
  if(!p||p==='caillou'&&id!=='c2')racines.push(C[id]);else C[caseDe(p)].enf.push(C[id])}
 return racines}
const branche=c=>{let a=c.a;while(a.p&&a.p!=='caillou')a=ARMES[a.p];return a.id==='c2'||a.id==='caillou'?'tir':a.id};
const COTE={bras_alien_soude:1,tir:1,lance:1,torche:-1,baton:-1},RANG=['bras_alien_soude','tir','lance','torche','baton'];
const AY=133,HAUT=30,BAS=236;// milieu et limites de l'arbre sur l'écran
// place chaque case : une ligne par bout de branche, une colonne par étape. Tout tient toujours à l'écran.
function placeArbre(){const R=arbreVisible().sort((a,b)=>RANG.indexOf(branche(a))-RANG.indexOf(branche(b)));
 const bouts=c=>c.enf.length?c.enf.reduce((s,e)=>s+bouts(e),0):1,fond=c=>1+Math.max(0,...c.enf.map(fond)),cote=s=>R.filter(c=>COTE[branche(c)]===s);
 const lignes=Math.max(...[1,-1].map(s=>cote(s).reduce((n,c)=>n+bouts(c),0))),pasY=Math.min(32,(BAS-HAUT)/lignes);
 const pasX=c=>Math.min(32,(W/2-52)/Math.max(1,fond(c)-1)),large=Math.min(pasY,...R.map(pasX)),T=large>=16?14:12,cases=[];// petites cases (Gaël, 25/12) ; la zone de clic h est plus large que le dessin
 for(const s of[1,-1]){const L=cote(s),n=L.reduce((t,c)=>t+bouts(c),0);let l=0;
  for(const r of L){const px=pasX(r),pose=(c,d,p)=>{c.p=p;c.x=Math.round(GX+s*(34+d*px));c.T=T;c.h=Math.min(T/2+5,large/2);cases.push(c);
    if(!c.enf.length)c.y=AY+(l++-(n-1)/2)*pasY;else{c.enf.forEach(e=>pose(e,d+1,c));c.y=(c.enf[0].y+c.enf[c.enf.length-1].y)/2}
    c.y=Math.round(c.y)};pose(r,0,null)}}
 return cases}
// ---------- dessin d'une case : verte = acquise, dorée = achetable maintenant, grise = pas encore ----------
const ICONES_ARBRE={};
function iconeArbre(k,c='#10200f'){const cle=k+c;if(ICONES_ARBRE[cle])return ICONES_ARBRE[cle];const o=document.createElement('canvas');o.width=o.height=8;const g=o.getContext('2d');g.fillStyle=c;
 ARBRE.icones[k].split(' ').forEach((r,y)=>[...r].forEach((p,x)=>{if(p==='#')g.fillRect(x,y,1,1)}));return ICONES_ARBRE[cle]=o}
function etatArme(a){if(aLui(a.id))return'eu';if(a.id==='bras_alien_soude')return'histoire';if(a.objet&&!bought.has(a.objet))return'objet';return coins>=prixArme(a)?'possible':'cher'}
function dessineCase(a,x,y,T,n,choisie){const e=etatArme(a),t=T/2,z=8,b=n>1?2:0,fond={eu:VERT,possible:OR}[e]||GRIS;
 // une case compilée a l'air d'un petit paquet : d'autres cases dépassent derrière
 if(b){X.fillStyle=VERT;X.fillRect(x-t+b+1,y-t+b+1,T,T);X.fillStyle='#0a1c0c';X.fillRect(x-t+b,y-t+b,T,T)}
 X.fillStyle='#0a1c0c';X.fillRect(x-t,y-t,T,T);X.fillStyle=fond;X.fillRect(x-t+1,y-t+1,T-2,T-2);
 X.drawImage(iconeArbre(a.ic,e==='eu'||e==='possible'?'#10200f':'#a9b8a4'),x-z/2,y-z/2,z,z);
 if(e==='possible'&&(T_ARBRE*2|0)%2){X.strokeStyle=OR;X.lineWidth=1;X.strokeRect(x-t-.5,y-t-.5,T+1,T+1)}
 if(choisie||Math.abs(mouse.x-x)<=t&&Math.abs(mouse.y-y)<=t){X.strokeStyle=P.w;X.lineWidth=1;X.strokeRect(x-t-1.5,y-t-1.5,T+3,T+3)}}
let T_ARBRE=0;
// ---------- armes en main ----------
const G_ARME={loin:'pierre',mel:'massue',lan:'lance',feu:'feu',brs:'bras'},TRONC_LOIN=['couteaux','fronde','sarbacane','arc','arc_comp','arc_long','arbalete'];
const enMain=a=>a.g==='loin'?a.id===(loin&&bought.has(loin)&&(LOIN[loin]||TIRS[loin])?loin:TRONC_LOIN.filter(i=>bought.has(i)).pop()):a.g==='mel'?meleeAchat(a.id)===meleeId():a.g==='lan'?a.id===(lan&&bought.has(lan)?lan:bought.has('propulseur')?'propulseur':'lance'):a.g==='feu'?a.id===feuId():a.g==='brs'?a.id===brasId():false;
const surClic=a=>[0,1].some(i=>slotW(i)===G_ARME[a.g]);
function choisitArme(a){if(a.g==='loin')loin=a.id;else if(a.g==='mel')mel=a.id;else if(a.g==='lan')lan=a.id;else if(a.g==='feu')feu=a.id;else if(a.g==='brs')brs=a.id}
function prendArme(a){choisitArme(a);const w=G_ARME[a.g];if(!surClic(a)){if(a.g==='loin')equip[0]=w;else equip[1]=w}saveGame()}
function acheteArme(a){const pr=prixArme(a);if(etatArme(a)!=='possible')return false;depense(pr);bought.add(a.id);choisitArme(a);saveGame();beep(700,.1,'square',.05,1200);return true}
// ---------- l'écran ----------
let choixArbre=null,ouverte=null;// arme choisie (son prix s'affiche en bas) ; case compilée redéveloppée
const BT={retour:{x:8,y:262,w:120,h:20},armes:{x:132,y:262,w:120,h:20},gg:{x:256,y:262,w:120,h:20},agir:{x:262,y:240,w:114,h:18}},PANNEAU={x:56,y:0,w:272,h:0};
// les cases d'une case compilée, redéveloppées sur des lignes de 8
function placeOuverte(){const L=contenu(ouverte),k=8,h=Math.ceil(L.length/k)*30+32;PANNEAU.h=h;PANNEAU.y=Math.round(AY-h/2);return L.map((a,i)=>({a,x:PANNEAU.x+24+(i%k)*32,y:PANNEAU.y+40+(i/k|0)*30,T:14,h:12}))}
const sous=c=>Math.abs(mouse.x-c.x)<=c.h&&Math.abs(mouse.y-c.y)<=c.h;
// la case sous la souris (la plus proche, si deux zones se touchent)
const caseSous=L=>L.filter(sous).sort((a,b)=>Math.hypot(a.x-mouse.x,a.y-mouse.y)-Math.hypot(b.x-mouse.x,b.y-mouse.y))[0];
const boutonAgir=a=>{const e=etatArme(a);return e==='possible'?'ACHETER':e==='eu'&&a.g&&!(enMain(a)&&surClic(a))?'EN MAIN':null};
function ligneArme(a,n){const e=etatArme(a),nom=(n>1&&NOM_CASE[a.id]||a.nom);
 if(!ouverte&&n>1)return[nom+' : '+n+' en une case','Clic : ouvrir la case'];
 if(e==='eu')return[nom,a.g&&enMain(a)&&surClic(a)?'En main':'Acquis'];
 if(e==='histoire')return[nom,'À la fin du prologue'];
 if(e==='objet')return[nom,'Il faut un os de squelette'];
 return[nom,'Prix : '+prixTxt(prixArme(a))+(e==='cher'?' (manque '+court(prixArme(a)-coins)+')':'')]}
// les informations au survol : nom, prix, dégâts, portée, effet
const FICHE_ARME={};((window.GGB_DATA||{}).armes||[]).forEach(f=>FICHE_ARME[f.id]=f);
const nombreFr=v=>String(Math.round(v*100)/100).replace('.',','),couper=(t,n)=>{if(t.length<=n)return t;const p=t.lastIndexOf('. ',n);/* de préférence à la fin d'une phrase */return p>20?t.slice(0,p+1):t.slice(0,t.lastIndexOf(' ',n)).replace(/[,;:. ]+$/,'')+'...'};
function infoArme(a,n){const e=etatArme(a),f=FICHE_ARME[a.f],d=BP(a.f,'degats',0),p=BP(a.f,'portee',0),I=[[n>1&&NOM_CASE[a.id]||a.nom,'3']];
 I.push(e==='eu'?[a.g&&enMain(a)&&surClic(a)?'Acquis, en main':'Acquis','Q']:e==='histoire'?['À la fin du prologue','w']:e==='objet'?['Il faut un os de squelette','w']:['Prix : '+prixTxt(prixArme(a)),e==='cher'?'B':'w']);
 if(e==='cher')I.push(['Il manque '+prixTxt(prixArme(a)-coins),'B']);
 if(d)I.push(['Dégâts : '+nombreFr(d)+(p?' / Portée : '+nombreFr(p):''),'w']);
 if(n>1)I.push(['Contient : '+couper(contenu(a.id).filter(x=>x!==a).map(x=>x.nom).join(', '),70),'2'],['Clic : ouvrir la case','2']);
 else{if(f&&f.effet)I.push([couper(f.effet,100),'2']);if(e==='possible')I.push(['Double-clic : acheter','3'])}
 return I}
// double-clic : vrai si on vient déjà de cliquer sur la même chose. Un achat remet à zéro : jamais deux achats d'un coup.
let dernierClic={id:null,t:0};
function doubleClic(id){const t=performance.now(),ok=dernierClic.id===id&&t-dernierClic.t<450;dernierClic=ok?{id:null,t:0}:{id,t};return ok}
function achatArbre(k){if(!acheteArme(k)){if(etatArme(k)!=='eu')beep(150,.15,'square',.04);return}
 const c=caseDe(k.id);choixArbre=c===k.id?k.id:null;if(!choixArbre)say(k.nom+' : acquis !',2.5)}
SCREENS.tree={
 update(dt){T_ARBRE+=dt},
 draw(){topBar('ARBRE DES COMPÉTENCES','GRON GRON ET SES ARMES');const L=placeArbre();
  for(const c of L){X.strokeStyle='#0a1c0c';X.lineWidth=4;const x=c.p?c.p.x:GX,y=c.p?c.p.y:AY;X.beginPath();X.moveTo(x,y);X.lineTo(c.x,c.y);X.stroke()}
  for(const c of L){X.strokeStyle=c.a.id==='caillou'?'#6fb4e8':c.a.b;X.lineWidth=2;const x=c.p?c.p.x:GX,y=c.p?c.p.y:AY;X.beginPath();X.moveTo(x,y);X.lineTo(c.x,c.y);X.stroke()}
  for(const c of L)dessineCase(c.a,c.x,c.y,c.T,c.n,choixArbre===c.a.id&&!ouverte);
  drawGG(true,GX,AY);drawPetNode(AY);
  let vu=null;
  if(ouverte){const O=placeOuverte();X.globalAlpha=.6;X.fillStyle='#0a1c0c';X.fillRect(0,27,W,210);X.globalAlpha=1;X.fillStyle='#22341a';X.fillRect(PANNEAU.x,PANNEAU.y,PANNEAU.w,PANNEAU.h);X.strokeStyle='#ffd84a';X.lineWidth=2;X.strokeRect(PANNEAU.x+1,PANNEAU.y+1,PANNEAU.w-2,PANNEAU.h-2);
   txt(NOM_CASE[ouverte]||ARMES[ouverte].nom,PANNEAU.x+10,PANNEAU.y+10,'3',8,'left');txt('X fermer',PANNEAU.x+PANNEAU.w-10,PANNEAU.y+10,'w',8,'right');
   O.forEach((c,i)=>{if(i%8){X.fillStyle=c.a.b;X.fillRect(c.x-24,c.y-1,16,2)}});for(const c of O){dessineCase(c.a,c.x,c.y,c.T,1,choixArbre===c.a.id)}const c=caseSous(O);if(c)vu=[c.a,1]}
  else{const c=caseSous(L);if(c)vu=[c.a,c.n]}
  // en bas : l'arme sous la souris, sinon l'arme choisie
  const k=choixArbre&&ARMES[choixArbre],a=vu?vu[0]:k,n=vu?vu[1]:k&&!ouverte?(L.find(c=>c.a===k)||{n:1}).n:1;X.fillStyle='#0c160a';X.fillRect(0,237,W,24);
  if(a){const[t,d]=ligneArme(a,n);txt(t.slice(0,31),8,240,'3',8,'left');txt(d.slice(0,31),8,250,etatArme(a)==='cher'?'B':'w',8,'left');if(k&&(!vu||vu[0]===k)&&!(n>1)&&boutonAgir(k))button(BT.agir,boutonAgir(k))}
  else if(caption)txt(caption,W/2,245,'w',8);
  else{txt('Vert : acquis',8,240,'Q',8,'left');txt('Doré : achetable',W/2+2,240,'3',8);txt('Gris : cher',W-8,240,'w',8,'right');txt('Double-clic sur une case : acheter',W/2,250,'w',8)}
  button(BT.retour,enPause()?'REPRENDRE':'< RETOUR');button(BT.armes,'MES ARMES');button(BT.gg,'GRON GRON');
  if(vu){tip=infoArme(vu[0],ouverte?1:vu[1]);drawTip(236);tip=null}},
 click(){
  if(inBox(BT.retour)){choixArbre=ouverte=null;if(enPause())reprendre();else{state='prog';T=0}return}
  if(inBox(BT.armes)){state='treeM';T=0;beep(500,.08,'square',.04,800);return}
  if(inBox(BT.gg)){state='treeP';T=0;beep(500,.08,'square',.04,800);return}
  const L=placeArbre(),k=choixArbre&&ARMES[choixArbre];
  if(k&&inBox(BT.agir)&&(ouverte||(L.find(c=>c.a===k)||{n:1}).n<2)){const b=boutonAgir(k);if(b==='ACHETER'){achatArbre(k);return}if(b){prendArme(k);beep(800,.06,'square',.04);return}}
  if(ouverte){const c=caseSous(placeOuverte());if(c){choixArbre=c.a.id;if(doubleClic(c.a.id))achatArbre(c.a);else beep(600,.05,'square',.03);return}
   if(!inBox(PANNEAU)||mouse.y<PANNEAU.y+24&&mouse.x>PANNEAU.x+PANNEAU.w-90){ouverte=choixArbre=null;beep(400,.08,'square',.04,300)}return}
  const c=caseSous(L);if(c){choixArbre=c.a.id;if(c.n>1){ouverte=c.a.id;beep(500,.08,'square',.04,800)}else if(doubleClic(c.a.id))achatArbre(c.a);else beep(600,.05,'square',.03);return}
  if(Math.hypot(mouse.x-GX,mouse.y-AY)<17){state='treeP';T=0;beep(500,.08,'square',.04,800);return}
  if(hasPet()&&Math.hypot(mouse.x-PET.x,mouse.y-(AY+42))<13){state='treeC';T=0;beep(500,.08,'square',.04,800);return}
  choixArbre=null}};
// ---------- « Mes armes » : quelle arme sur quel clic ----------
const MB=['pierre','lance','massue','feu','bras'].map((w,i)=>({w,x:40,y:62+i*30,w2:304,h:24}));
SCREENS.treeM={
 draw(){topBar('MES ARMES','QUELLE ARME SUR QUEL CLIC ?');txt('Clic gauche ou droit sur une ligne',W/2,34,'w',8);txt('pour mettre l\'arme sur ce clic.',W/2,45,'w',8);
  for(const b of MB){const own=owns(b.w),sel=[0,1].filter(i=>slotW(i)===b.w),hs=own&&inBox({x:b.x,y:b.y,w:b.w2,h:b.h});X.fillStyle=!own?'#2a3328':sel.length?P['3']:hs?P.w:P['2'];X.fillRect(b.x,b.y,b.w2,b.h);
   txt(own?WNAME[b.w]():{lance:'Lance',massue:'Massue',feu:'Feu et explosifs',bras:'Bras alien'}[b.w]+' : pas encore',b.x+10,b.y+8,own?'0':'u',8,'left');if(sel.length)txt(sel.map(i=>i?'DROIT':'GAUCHE').join('+'),b.x+b.w2-10,b.y+8,'0',8,'right')}
  txt('Pour changer d\'arme dans une ligne : clique',W/2,222,'2',8);txt('sur l\'arme dans l\'arbre, puis EN MAIN.',W/2,234,'2',8);button(START,'< RETOUR')},
 click(){if(inBox(START)){state='tree';T=0;beep(400,.08,'square',.04,300);return}
  for(const b of MB)if(inBox({x:b.x,y:b.y,w:b.w2,h:b.h})){if(!owns(b.w)){say(b.w==='bras'?'Gron Gron aura son bras alien à la fin du prologue.':'Achète d\'abord '+(b.w==='lance'?'la lance':b.w==='feu'?'une arme de feu ou un explosif':'la massue')+' dans l\'arbre.',2);beep(150,.15,'square',.04);return}
   const i=mouse.b===2?1:0,o=1-i;if(slotW(o)===b.w)equip[o]=slotW(i);equip[i]=b.w;saveGame();beep(800,.06,'square',.04);return}}};
// ---------- pause : ouvrir l'arbre pendant un stage, puis reprendre au même endroit ----------
let pause=null;
const enPause=()=>!!(pause&&pause.S===S&&pause.CH===CH);
function metEnPause(){if(state.startsWith('tree')||state==='prog'||state==='pause'||state==='arene')return;pause={state,T,S,CH,caption,capT,t:performance.now()}}
function reprendre(){const p=pause;pause=null;stats.t0+=performance.now()-p.t;T=p.T;caption=p.caption;capT=p.capT;btnL=btnR=false;for(const k in keys)delete keys[k];
 if(p.state==='play'){pause=p;p.t=performance.now();state='pause'}else state=p.state}
// une dépense faite pendant un stage est gardée même si Gron Gron meurt ensuite
function depense(n){coins-=n;if(enPause()&&stageIn)stageIn.coins=Math.max(0,stageIn.coins-n)}
SCREENS.pause={
 draw(){state='play';draw();state='pause';X.globalAlpha=.75;X.fillStyle=P['0'];X.fillRect(0,112,W,56);X.globalAlpha=1;txt('PAUSE',W/2,122,'3',16);txt('Cliquer pour reprendre',W/2,148,'w')},
 click(){stats.t0+=performance.now()-pause.t;state='play';T=pause.T;pause=null;btnL=btnR=false}};
document.getElementById('up').onclick=()=>{metEnPause();choixArbre=ouverte=null;state='tree';T=0;caption=''};
