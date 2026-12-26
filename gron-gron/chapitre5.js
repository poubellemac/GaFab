// ===================== MODULE CHAPITRE 5 : l'âge du fer (carte en triskell) =====================
// À charger après chapitre4.js : même moteur de salles (C1), mêmes projectiles (trait, neoStep) ; les guerriers et les légionnaires viennent d'ennemis.js.
// Cahier qui fait foi : cahier/chapitre5.md. Départ au village (M2), au centre de trois branches de deux salles qui tournent dans le même sens.
// Le forgeron a besoin du charbon, du minerai et du soufflet, un au bout de chaque branche, dans l'ordre qu'on veut. Il ouvre alors la grille du boss.
// Mémoire des salles (rs, données simples seulement) : rs.pris = matière ramassée ; M2 : livre {matière:1}, porte, soupe ; M3 : corps, gui, chene ; D3 : or.
const rs5=id=>C1.rs[id]||{};
Object.assign(CARTE5,{
 M2:{n:'Le village du forgeron',k:'VILLAGE',get ex(){return rs5('M2').porte?{L:'G2',R:'D2',D:'M1',U:'M3'}:{L:'G2',R:'D2',D:'M1'}}},
 G2:{n:'La forêt aux corbeaux',k:'CORBO',ex:{R:'M2',U:'G3'}},
 G3:{n:'La clairière des charbonniers',k:'SANGEANT',ex:{D:'G2'}},
 M1:{n:'La lande du clan rival',k:'CELTES',ex:{U:'M2',L:'G1'}},
 G1:{n:'La mine de fer',k:'MINE',ex:{R:'M1'}},
 D2:{n:'La voie romaine',k:'VOIE',ex:{L:'M2',D:'D1'}},
 D1:{n:'Le camp des légionnaires',k:'CAMP',ex:{U:'D2'}},
 M3:{n:'Le cercle du druide',k:'BOSS5',get ex(){return rs5('M3').chene?{D:'M2',R:'D3',U:'END'}:{D:'M2',U:'END'}}},
 D3:{n:'La source sacrée',k:'SOURCE',ex:{L:'M3'}}});
Object.assign(ET,{corbeau:['corbeau',8,16,20,.9,1],rat:['rat',6,5,14,.95,1],sanglier_geant:['sanglier_geant',18,14,140,.8,2,1],druide:['druide',10,12,240,.8,1]});
Object.assign(AVOID,{rat:1});
DEPART[5]='M2';
INTRO[5]=['L\'âge du fer','Le forgeron a besoin de 3 choses.','Trois chemins, dans l\'ordre que tu veux.'];
BOSS_VAINCU.BOSS5='Le druide est vaincu !';
CHAPTERS[5]={id:5,name:'Chapitre 5',begin(){c1Begin(5)},next:{}};
OBJ[5]=[['time','Finir en moins de 15 min',s=>s.time<=900],['coins','Ramasser 200 pièces',s=>s.coins>=200],['secret','Trouver la source sacrée',s=>s.secret],['anach','Anachronie : arme d\'une autre époque',s=>false]];
document.getElementById('ch5').onclick=()=>startChapter(5);

// ---------- la quête du forgeron ----------
// matière : [salle qui la donne, nom dans les phrases]
const MATIERES={charbon:['G3','Le charbon de bois'],minerai:['G1','Le minerai de fer'],soufflet:['D1','Le soufflet de forge']};
const livre5=m=>!!(rs5('M2').livre||{})[m],porte5=m=>!!rs5(MATIERES[m][0]).pris&&!livre5(m);// porte5 : Gron Gron l'a sur lui
const FORGE5={x:112,y:140},FORGERON5={x:154,y:146},ENCLUME5={x:180,y:152},MARMITE5={x:262,y:196},CUISINIER5={x:292,y:200};
const GRILLE5={x:192,y:66},CHENE5={x:346,y:170},SOURCE5={x:225,y:156,rx:84,ry:48},MATIERE5={x:192,y:165};

// ---------- salles ----------
const auHasard=(a,b,p)=>Math.random()<p?a:b,combien5=(...ids)=>S.en.filter(e=>ids.includes(e.id)).length;
Object.assign(SALLE_INIT,{
 CORBO(){S.waves=[3,4,5];S.wtype='corbeau'},
 SANGEANT(){S.en.push(mk('sanglier_geant',192,110,{boss:1}));say('Un sanglier géant garde le charbon !',2.5)},
 // jamais plus de deux boucliers à la fois
 CELTES(){S.waves=[2,3,3];S.wtype=()=>combien5('e_bouclier_cercle')<2?auHasard('e_bouclier_cercle','e_epee_longue_en_fer',.5):'e_epee_longue_en_fer'},
 MINE(){S.waves=[3,4,5];S.wtype='rat';S.eboulT=2.5;say('La mine est noire, et le plafond s\'effrite...',2.5)},
 VOIE(){S.waves=[2,3,4];S.wtype=()=>combien5('e_pilum')<2?auHasard('e_pilum','e_glaive',.5):'e_glaive'},
 // la baliste et sa garde, puis une patrouille, puis la tortue
 CAMP(){S.en.push(mk('e_baliste_scorpion',192,226),mk('e_bouclier_casque',120,178),mk('e_bouclier_casque',264,178));S.waves=[3,2];
  S.wtype=()=>S.wave<2?(combien5('e_pilum')<1?'e_pilum':'e_glaive'):combien5('e_formation_en_tortue')?'e_pilum':'e_formation_en_tortue'},
 BOSS5(){const e=mk('druide',192,160,{boss:1,phase:1,n:0});e.encaisse=encaisse5;S.en.push(e);say('Un druide... Il n\'a pas l\'air content.',3)}});
const ROCHERS5={M2:[],G2:[[196,108],[214,214]],G3:[[104,140],[280,140],[192,214]],M1:[[110,124],[284,206],[250,106]],G1:[[96,206],[284,112]],D2:[[120,104],[262,214]],D1:[[112,128],[272,128]],D3:[]};
const MENHIRS5=[[106,186],[278,186],[192,112]];
function rochers5(id){if(id==='M3')return MENHIRS5.map(([x,y])=>({x,y,r:12,v:2}));
 const r=rng((C1.seed||0)+id.charCodeAt(0)*7+id.charCodeAt(1));return ROCHERS5[id].map(([x,y],i)=>({x:x+r()*16-8,y:y+r()*10-5,r:12,v:i%2}))}
// obstacles du décor, qu'on ne bouge pas : [x, y, rayon]
const FIXES5={M2:[[FORGE5.x,FORGE5.y-8,22],[FORGERON5.x,FORGERON5.y,7],[ENCLUME5.x,ENCLUME5.y-2,10],[MARMITE5.x,MARMITE5.y-6,14],[CUISINIER5.x,CUISINIER5.y,7],[300,228,17],[330,228,17],[315,222,18]],G2:[[90,98,13],[267,110,13],[144,212,13]],G3:[[78,64,24],[311,64,24]],G1:[[93,62,18],[294,62,18]],D2:[[86,124,9],[283,124,9]]};
// appelée à chaque construction de salle, même vidée
function salle5(id,rs){for(const[x,y,r]of FIXES5[id]||[])S.rocks.push({x,y,r,v:0,fixe:1});
 if(id==='M2'){rs.done=true;S.open=true;rs.livre=rs.livre||{};if(rs.soupe===undefined)rs.soupe=1;
  S.deco.push({y:FORGE5.y,d:forgeDraw},{y:FORGERON5.y,d:forgeronDraw},{y:ENCLUME5.y,d:()=>pose5('enclume',0,ENCLUME5.x,ENCLUME5.y)},{y:MARMITE5.y,d:()=>pose5('marmite',rs.soupe?1:0,MARMITE5.x,MARMITE5.y)},{y:CUISINIER5.y,d:cuisinierDraw})}
 if(id==='M3'){S.deco.push({y:CHENE5.y-14,d:cheneDraw});S.gui=3;if(!rs.chene)S.rocks.push({x:350,y:152,r:12,v:0,fixe:1,chene:1});if(rs.corps)S.deco.push({y:rs.corps.y,d:()=>pose5('druide',3,rs.corps.x,rs.corps.y)})}
 if(id==='D3'){// 20 pièces simples et 4 de 10, une seule fois par sauvegarde
  if(!rs.or)rs.or=bought.has('sec5')?[]:Array.from({length:24},(_,i)=>{const a=i*2.4,q=.35+.6*Math.random();return{x:SOURCE5.x+Math.cos(a)*SOURCE5.rx*q,y:SOURCE5.y+Math.sin(a)*SOURCE5.ry*q,val:i<4?10:1}});
  bought.add('sec5');saveGame();stats.secret=true;rs.done=true;S.open=true;for(const c of rs.or)S.coinsOnFloor.push({...c,t:0,z:0,vz:0,perm:1});say(rs.or.length?'La source sacrée ! Des offrandes brillent au fond de l\'eau.':'L\'eau de la source soigne toujours.',3)}}
// le gui du vieux chêne brille une fois le druide vaincu : trois coups ouvrent le tronc
const cibles5=()=>C1.cur==='M3'&&S.open&&!rs5('M3').chene&&S.anim<=0?[{x:340,y:150,r:22,cy:14,hp:1,big:0,frappe:cheneTouche}]:[];
function cheneTouche(){if((S.guiT||0)>T)return;S.guiT=T+.15;S.gui--;shake=.1;beep(200,.12,'square',.06,110);puff(340,118,'v',10);if(S.gui>0)return;
 C1.rs.M3.chene=1;S.rocks=S.rocks.filter(k=>!k.chene);shake=.3;puff(340,150,'Y',18);beep(400,.5,'triangle',.05,1200);say('Le tronc s\'ouvre... Il y a un passage dedans !',3)}

// ---------- une image ----------
function ferStep(h,dt,rs){const id=C1.cur;if(S.venin>0)S.venin-=dt;neoStep(h,dt);if(state!=='play')return;
 // une branche vidée laisse sa matière, tant qu'on ne l'a pas prise
 for(const m in MATIERES)if(MATIERES[m][0]===id&&rs.done&&!rs.pris&&!S.items.some(i=>i.kind==='mat5')){S.items.push({kind:'mat5',m,...MATIERE5});say(MATIERES[m][1]+' ! Le forgeron en a besoin.',3)}
 if(id==='M2')villageStep(h,rs);
 if(id==='G1'&&!rs.done)eboulStep(h,dt);
 if(id==='M3')druideStep(h,dt);
 if(id==='D3'){rs.or=S.coinsOnFloor.map(({x,y,val})=>({x,y,val}));
  if(hearts<maxHearts()&&((h.x-SOURCE5.x)/SOURCE5.rx)**2+((h.y-SOURCE5.y)/SOURCE5.ry)**2<1){hearts=maxHearts();beep(700,.3,'triangle',.05,1300);puff(h.x,h.y-10,'S',14);say('L\'eau de la source rend tous les cœurs.',2.5)}}}
for(const k in CARTE5)ROOM_UP[CARTE5[k].k]=ferStep;
PRISE.mat5=(it,rs)=>{rs.pris=1;puff(it.x,it.y-6,'Y',12);beep(600,.1,'square',.05);setTimeout(()=>beep(900,.2,'square',.05),110);say(MATIERES[it.m][1]+' est à toi. Rapporte-le au village.',3)};
function villageStep(h,rs){const pres=(p,d)=>Math.hypot(h.x-p.x,h.y-p.y)<d;
 if(pres(FORGERON5,52)){const L=Object.keys(MATIERES).filter(porte5);
  if(L.length){for(const m of L)rs.livre[m]=1;rs.soupe=1;const n=Object.keys(rs.livre).length;puff(FORGE5.x,FORGE5.y-20,'f',14);beep(500,.1,'square',.05,900);
   if(n<3)say('Merci ! Il en manque encore '+(3-n)+'. La marmite est de nouveau pleine.',3);
   else{S.anim=2.6;S.forge=1;say('Tout y est ! Le forgeron se met au travail...',2.6);for(let i=0;i<5;i++)setTimeout(()=>beep(1500,.12,'triangle',.05,900),200+i*450);
    S.onAnim=()=>{S.forge=0;rs.porte=1;shake=.4;puff(GRILLE5.x,GRILLE5.y-20,'l',20);beep(90,.6,'square',.06,40);say('La clé est forgée : la grille du nord est ouverte !',3.5)}}}
  else if(!S.bonjour&&!rs.porte){S.bonjour=1;say('« Charbon, minerai, soufflet : ramène-moi ça et j\'ouvre la grille. »',4)}}
 else S.bonjour=0;
 if(rs.soupe&&hearts<maxHearts()&&pres(MARMITE5,36)){hearts=maxHearts();rs.soupe=0;beep(600,.25,'triangle',.05,1100);puff(h.x,h.y-10,'B',12);say('Une bonne soupe ! Tous les cœurs sont revenus.',2.5)}}
// ---------- ronds au sol : prévenir assez tôt, et laisser la place de rouler (Gaël, 26/12) ----------
// Une roulade fait 190 px/s x 0,25 s = 48 px. Entre deux centres il y a ECART_RONDS = un rayon (20) + la roulade + un rayon + 6 px de marge :
// de n'importe quel point d'un rond, une roulade dans n'importe quel sens ne finit jamais dans un autre rond.
const ECART_RONDS=94,EBOUL_T=2.3,EBOUL_CD=7,RACINE_T=1.95;
// n ronds : le premier sous Gron Gron, les autres autour. deja = ronds encore au sol. S'il n'y a pas la place, il y a un rond de moins.
function ronds5(h,n,deja,mx,my0,my1){const L=[],loin=p=>[...deja,...L].every(q=>Math.hypot(p.x-q.x,p.y-q.y)>=ECART_RONDS);
 for(let i=0;i<n;i++)for(let t=0;t<(i?80:1);t++){const a=Math.random()*6.28,q=i?ECART_RONDS+Math.random()*45:0,p={x:clamp(h.x+Math.cos(a)*q,FL.x0+mx,FL.x1-mx),y:clamp(h.y+Math.sin(a)*q,FL.y0+my0,FL.y1-my1)};if(loin(p)){L.push(p);break}}
 return L}
// mine : une pierre tombe là où est Gron Gron, une autre plus loin, toutes les 7 s. L'ombre l'annonce ; elle fait mal aussi aux rats.
function eboulStep(h,dt){S.eboulT-=dt;const L=S.ebouls=S.ebouls||[];
 if(S.eboulT<=0){S.eboulT=EBOUL_CD;ronds5(h,2,L,10,10,6).forEach((p,q)=>L.push({...p,t:EBOUL_T+q*.25}));beep(120,.3,'sawtooth',.03,80)}
 for(const o of L){o.t-=dt;if(o.t>0)continue;shake=Math.max(shake,.12);beep(80,.2,'square',.05,40);puff(o.x,o.y,'r',10);
  for(const e of[...S.en])if(!e.emerge&&Math.hypot(e.x-o.x,e.y-o.y)<18+e.r)c1Hit(e,12,0,0);
  if(Math.hypot(h.x-o.x,h.y-o.y)<17)hurtHero(1);if(state!=='play')return}
 S.ebouls=L.filter(o=>o.t>0)}

// ---------- comportement des ennemis ----------
// charge qui rebondit sur les bords (sanglier géant, druide changé en sanglier) ; un rocher ou un menhir l'assomme
function rebond5(e,dt,dx,dy,o){e.cdmg=e.ai==='charge'?e.dmg:0;
 if(e.ai==='walk'){e.face=dx<0?-1:1;const d=Math.hypot(dx,dy)||1;versHero(e,dx,dy,d,e.sp*.35,dt);pushOut(e,e.r);if(e.aiT<=0){e.ai='crouch';e.aiT=o.visee;beep(120,o.visee,'sawtooth',.04,170)}}
 else if(e.ai==='crouch'){e.face=dx<0?-1:1;if(e.aiT>.2)e.ang=Math.atan2(dy,dx);if(e.aiT<=0){e.ai='charge';e.nb=o.nb;e.aiT=3;e.vx=Math.cos(e.ang)*e.sp*o.v;e.vy=Math.sin(e.ang)*e.sp*o.v;beep(90,.4,'sawtooth',.06,45)}}
 else if(e.ai==='charge'){e.x+=e.vx*dt;e.y+=e.vy*dt;e.face=e.vx<0?-1:1;if(Math.random()<.3)puff(e.x-e.face*14,e.y,'j',1);
  const k=S.rocks.find(k=>Math.hypot(k.x-e.x,k.y-e.y)<e.r+k.r+1);
  if(k){const l=Math.hypot(e.x-k.x,e.y-k.y)||1;e.x=k.x+(e.x-k.x)/l*(e.r+k.r+3);e.y=k.y+(e.y-k.y)/l*(e.r+k.r+3);e.ai='stun';e.aiT=e.dazed=o.etourdi;shake=.3;beep(60,.5,'square',.06,30);return}
  const mx=e.x<=FL.x0+9&&e.vx<0||e.x>=FL.x1-9&&e.vx>0,my=e.y<=FL.y0+7&&e.vy<0||e.y>=FL.y1-1&&e.vy>0;
  if(mx||my||e.aiT<=0){shake=Math.max(shake,.12);beep(80,.2,'square',.05,40);if(--e.nb<0||e.aiT<=0){e.ai='souffle';e.aiT=o.repos;if(o.fin)o.fin(e)}else{if(mx)e.vx=-e.vx;if(my)e.vy=-e.vy}}}
 else if(e.aiT<=0){e.ai='walk';e.aiT=.5+Math.random()*.6}}
// plume noire du grand corbeau, tuyau clair en avant, barbes derrière, avec des encoches (v14.5 : avant, on aurait dit des pierres)
function plumeShape(){const h=[1,2,3,3,4,4,4,4,4,4,4,3,3,3,2,2,1],coupe=[4,9];X.fillStyle='#f4f0dc';X.fillRect(1,-.5,10,1);X.fillRect(1,-1,5,2);
 for(let i=0;i<h.length;i++){const x=-15+i,y=Math.round(Math.sin(i/16*3)*-1.5),b=coupe.includes(i)?1:h[i],t=coupe.includes(i-3)?1:h[i];X.fillStyle='#10121f';X.fillRect(x,y-t-1,1,t+b+2);X.fillStyle='#39427a';X.fillRect(x,y-t,1,t);X.fillStyle='#232848';X.fillRect(x,y,1,b);if(i>2){X.fillStyle='#aeb8e6';X.fillRect(x,y-.5,1,1)}if(i%3===0&&t>2){X.fillStyle='#6a78c0';X.fillRect(x,y-t+.5,1,1.5)}}}
const eventail5=(e,h,n,ecart,genre,v,dmg)=>{const a=Math.atan2(h.y-6-(e.y-9),h.x-e.x);for(let i=0;i<n;i++)trait(e,a+(i-(n-1)/2)*ecart,genre,v,dmg)};
Object.assign(AI,{
 // corbeau : tourne en l'air, chipe les pièces au sol, croasse puis plonge ; tué, il rend tout. Il passe au-dessus des rochers.
 corbeau(e,h,dt,dx,dy,d){e.vole=1;if(!e.sens)e.sens=Math.random()<.5?-1:1;e.cdmg=e.ai==='bond'?e.dmg:0;
  if(e.ai==='walk'){e.face=dx<0?-1:1;const c=(e.butin||0)<3?S.coinsOnFloor.find(c=>!c.got&&!c.perm&&c.z<4&&c.t>.8&&Math.hypot(c.x-e.x,c.y-e.y)<110):null;
   if(c){const ux=c.x-e.x,uy=c.y-e.y,u=Math.hypot(ux,uy)||1;e.x+=ux/u*e.sp*dt;e.y+=uy/u*e.sp*dt;e.face=ux<0?-1:1;if(u<9){c.got=1;e.butin=(e.butin||0)+(c.val||1);beep(1300,.06,'square',.03,900)}}
   else{const R=84;e.x+=(-dy/d*e.sens+dx/d*(d-R)*.03)*e.sp*dt;e.y+=(dx/d*e.sens+dy/d*(d-R)*.03)*e.sp*dt}
   if(e.aiT<=0&&d<130&&!c){e.ai='crouch';e.aiT=BP('corbeau','visee',.6);beep(700,.2,'sawtooth',.03,420)}}
  else if(e.ai==='crouch'){e.face=dx<0?-1:1;if(e.aiT>.15)e.ang=Math.atan2(dy,dx);if(e.aiT<=0){e.ai='bond';e.aiT=.62}}
  else if(e.ai==='bond'){e.x+=Math.cos(e.ang)*220*dt;e.y+=Math.sin(e.ang)*220*dt;e.face=Math.cos(e.ang)<0?-1:1;if(e.aiT<=0){e.ai='repos';e.aiT=.8}}
  else if(e.aiT<=0){e.ai='walk';e.aiT=1+Math.random()*1.4;e.sens=-e.sens}},
 // rat : petit, rapide, il zigzague et mord
 rat(e,h,dt,dx,dy,d){const w=Math.sin(T*7+e.ph)*1.1;const vx=dx/d-dy/d*w,vy=dy/d+dx/d*w;e.face=vx<0?-1:1;e.x+=vx*e.sp*.72*dt;e.y+=vy*e.sp*.72*dt},
 sanglier_geant(e,h,dt,dx,dy,d){const mal=e.hp<e.max/2;rebond5(e,dt,dx,dy,{visee:BP('sanglier_geant','visee',.9),v:3.1,nb:mal?2:1,repos:BP('sanglier_geant','repos',1.4),etourdi:BP('sanglier_geant','etourdi',2),
  fin:mal?e=>{eventail5(e,h,5,.3,'boue',130,1);beep(200,.2,'sawtooth',.04,90)}:null})},
 druide(e,h,dt,dx,dy,d){if(e.ai==='mue'){e.cdmg=0;if(Math.random()<.5)puff(e.x+Math.random()*24-12,e.y-Math.random()*30,'w',2);if(e.aiT<=0){forme5(e);e.ai='walk';e.aiT=.9}return}
  FORMES5[e.phase](e,h,dt,dx,dy,d)}});
MORT.corbeau=e=>{if(e.butin)lacher(e.x,e.y,e.butin)};

// ---------- boss : le druide aux trois visages ----------
// 240 PV, un tiers par visage : l'homme, le sanglier blanc, le grand corbeau. Un coup ne peut pas sauter un visage.
function encaisse5(e,d){if(e.ai==='mue'||e.change)return 0;const reste=e.hp-e.max*(3-e.phase)/3;if(d<reste||e.phase===3)return d;
 e.change=1;return reste}// le changement se fait à l'image suivante (druideStep)
function mue5(e){e.phase++;e.ai='mue';e.aiT=1.3;e.dazed=0;e.sous=0;e.cdmg=0;S.serpe=null;S.racines=[];S.traits=[];shake=.3;puff(e.x,e.y-10,'w',24);beep(300,1.2,'sawtooth',.05,e.phase===2?70:1200);
 say(e.phase===2?'Le druide change de peau !':'Il change encore !',2.5)}
function forme5(e){const f=e.phase===2?[18,14,2,1.05]:[15,24,2,1.15];[e.r,e.cy,e.dmg]=f;e.sp=f[3]*GGS*BP('druide','vitesse',.8);e.big=true;e.vole=e.phase===3;e.n=0;e.x=clamp(e.x,FL.x0+20,FL.x1-20);puff(e.x,e.y-12,'w',20)}
const FORMES5={
 // 1. l'homme : garde ses distances ; serpe d'or qui revient, racines sous les pieds, puis il disparaît dans la fumée
 1(e,h,dt,dx,dy,d){e.cdmg=0;e.face=dx<0?-1:1;
  if(e.ai==='walk'){versHero(e,dx,dy,d,d<90?-e.sp*.8:d>150?e.sp*.7:0,dt);e.x+=-dy/d*e.sp*.4*dt;e.y+=dx/d*e.sp*.4*dt;if(e.aiT<=0){const q=e.n++%3;e.ai=['crouch','leve','fume'][q];e.aiT=[BP('druide','visee',.7),.7,.5][q];if(q===1)racines5(h);if(q===2){puff(e.x,e.y-10,'w',18);beep(500,.4,'sine',.04,120)}else beep(420,.2,'triangle',.04,800)}}
  else if(e.ai==='crouch'){if(e.aiT>.15)e.ang=Math.atan2(h.y-6-(e.y-10),dx);if(e.aiT<=0){S.serpe={x:e.x,y:e.y-10,vx:Math.cos(e.ang)*210,vy:Math.sin(e.ang)*210,t:0,e};beep(900,.3,'triangle',.05,500);e.ai='repos';e.aiT=1.1}}
  else if(e.ai==='leve'||e.ai==='repos'){if(e.aiT<=0){e.ai='walk';e.aiT=.8+Math.random()*.5}}
  else if(e.ai==='fume'){e.sous=1;if(e.aiT<=0){const L=[[80,110],[304,110],[80,226],[304,226],[192,190]].filter(([x,y])=>farFrom(x,y)),p=L[Math.random()*L.length|0]||[192,100];e.x=p[0];e.y=p[1];e.sous=0;e.calm=APP(e);puff(e.x,e.y-10,'w',18);e.ai='walk';e.aiT=.3}}},
 // 2. le sanglier blanc : trois rebonds ; les menhirs l'assomment
 2(e,h,dt,dx,dy){rebond5(e,dt,dx,dy,{visee:.75,v:2.9,nb:2,repos:1.2,etourdi:BP('druide','etourdi',2)})},
 // 3. le grand corbeau : plumes en éventail, piqué, et deux corbeaux appelés en renfort
 3(e,h,dt,dx,dy,d){e.cdmg=e.ai==='bond'?e.dmg:0;if(!e.sens)e.sens=1;
  if(e.ai==='walk'){e.face=dx<0?-1:1;const R=100;e.x+=(-dy/d*e.sens+dx/d*(d-R)*.03)*e.sp*dt;e.y+=(dx/d*e.sens+dy/d*(d-R)*.03)*e.sp*dt;
   if(e.aiT<=0){const q=e.n++%3;if(q===2){beep(500,.4,'sawtooth',.05,900);for(let i=combien5('corbeau');i<2;i++)spawnEdge('corbeau');e.ai='repos';e.aiT=1}else{e.ai=q?'crouch':'leve';e.aiT=q?.75:.7;beep(q?600:900,.25,'sawtooth',.04,300)}}}
  else if(e.ai==='crouch'){e.face=dx<0?-1:1;if(e.aiT>.2)e.ang=Math.atan2(dy,dx);if(e.aiT<=0){e.ai='bond';e.aiT=.9}}
  else if(e.ai==='leve'){e.face=dx<0?-1:1;if(e.aiT<=0){eventail5(e,h,5,.26,'plume',120,1);e.ai='repos';e.aiT=.9}}
  else if(e.ai==='bond'){e.x+=Math.cos(e.ang)*235*dt;e.y+=Math.sin(e.ang)*235*dt;e.face=Math.cos(e.ang)<0?-1:1;if(e.aiT<=0){e.ai='repos';e.aiT=1.3}}
  else if(e.aiT<=0){e.ai='walk';e.aiT=.7+Math.random()*.5;e.sens=-e.sens}}};
function racines5(h){S.racines=S.racines||[];for(const p of ronds5(h,3,S.racines,14,14,6))S.racines.push({...p,t:0})}
function druideStep(h,dt){const s=S.serpe,m=S.en.find(e=>e.change);if(m){m.change=0;mue5(m)}
 if(s){s.t+=dt;if(s.t>.75){const ux=s.e.x-s.x,uy=s.e.y-10-s.y,u=Math.hypot(ux,uy)||1;s.vx=ux/u*230;s.vy=uy/u*230;if(u<10||s.t>3||!S.en.includes(s.e))S.serpe=null}s.x+=s.vx*dt;s.y+=s.vy*dt;if(Math.hypot(h.x-s.x,h.y-7-s.y)<13&&h.z<12)hurtHero(1);if(state!=='play')return}
 for(const r of S.racines||[]){const av=r.t;r.t+=dt;if(av<RACINE_T&&r.t>=RACINE_T){beep(140,.2,'square',.04,70);puff(r.x,r.y,'j',6)}if(r.t>RACINE_T&&r.t<RACINE_T+.3&&!r.hit&&h.z<6&&Math.hypot(h.x-r.x,(h.y-r.y)*1.3)<20){r.hit=1;if(!(S.inv>0))S.venin=1.2;hurtHero(1);if(state!=='play')return}}
 if(S.racines)S.racines=S.racines.filter(r=>r.t<RACINE_T+.65)}
MORT.druide=e=>{S.serpe=null;S.racines=[];S.traits=[];for(const q of S.en){puff(q.x,q.y-14,'n',10);q.gone=1}S.en.length=0;
 const p={x:clamp(e.x,FL.x0+40,FL.x1-60),y:clamp(e.y,FL.y0+30,FL.y1-10)};pushOut(p,14);C1.rs[C1.cur].corps=p;S.deco.push({y:p.y,d:()=>pose5('druide',3,p.x,p.y)});shake=.6;puff(e.x,e.y-14,'w',34);beep(70,1,'sawtooth',.06,30)};

// ---------- dessins ----------
// Nouveaux graphismes : graphismes.js remplit SPR.c5 et remplace ART. Anciens : petits dessins ci-dessous, à la même taille.
const DESSINS5={
 corbeau:()=>frames(3,f=>corbeau5(f,1)),
 rat:()=>frames(2,f=>{const g=grid(24,14),R=['u','r','R'];for(let i=0;i<7;i++)dot(g,6-i,9-Math.sin(i*.7+f)*2,'P');ell(g,12,8,6,3.6,R);ell(g,19,9,3,2.4,R);dot(g,16,3,'P');dot(g,17,4,'P');dot(g,20,8,'B');dot(g,22,10,'P');for(const x of[9,15])dot(g,x+f,12,'P');return spr(outline(g))}),
 sanglier_geant:()=>frames(3,f=>sanglier5(f,['N','n','j'],'B')),
 druide:()=>frames(4,f=>{const g=grid(24,30),R=['R','w','w'];ell(g,12,19,7,8,R);ell(g,12,8,5.6,5.6,R);ell(g,12,8,3.2,3,['k','k','k']);ell(g,12,13,3.4,3.6,R);dot(g,10,7,'o');dot(g,14,7,'o');for(let x=6;x<19;x++)dot(g,x,20,'y');const s=f===2?-9:3;for(const d of[-1,1])for(let i=0;i<4;i++){dot(g,12+d*(7+i*.5),17+s*i/3,'w');dot(g,12+d*(8+i*.5),17+s*i/3,'w')}for(const x of[9,14])for(let i=0;i<2;i++)dot(g,x+i+(f===1?1:0),27,'n');
  const im=spr(outline(g));if(f<3)return im;const o=canvasOf(im.height,im.width),c=o.getContext('2d');c.translate(0,im.width);c.rotate(-Math.PI/2);c.drawImage(im,0,0);return o})};
const corbeau5=(f,k)=>{const g=grid(33*k|0,27*k|0),R=['o','a','b'];ell(g,14*k,16*k,8*k,5*k,R);ell(g,23*k,11*k,4.4*k,4*k,R);for(let i=0;i<5*k;i++)dot(g,27*k+i,12*k,'Y');for(let i=0;i<6*k;i++)dot(g,6*k-i,16*k+i*.3,'a');dot(g,24*k,9*k,'B');
 if(f<2)for(let i=0;i<9*k;i++)for(let j=0;j<7*k;j++)dot(g,11*k+j-i*.4,f?17*k+i*.8:14*k-i*1.2,i%3?'a':'b');return spr(outline(g))};
const sanglier5=(f,R,oeil)=>{const g=grid(60,45),b=f===2?4:0;ell(g,24,23,19,12,R);ell(g,43,24+b,10,9,R);ell(g,52,28+b,5,4,['P','P','P']);for(let i=0;i<16;i++){dot(g,8+i*2,13-Math.sin(i/5)*3,'o');dot(g,8+i*2,12-Math.sin(i/5)*3,'o')}for(let i=0;i<6;i++){dot(g,49,28+b-i,'w');dot(g,50,28+b-i,'w')}for(let x=0;x<2;x++)for(let y=0;y<2;y++)dot(g,44+x,20+b+y,oeil);
 for(const[x,q]of[[10,0],[17,1],[30,0],[38,1]])for(let y=33;y<43;y++)for(let i=0;i<4;i++)dot(g,x+i+(f===1&&q?2:0),y,i?R[1]:R[0]);return spr(outline(g))};
for(const k in DESSINS5)Object.defineProperty(ART,k,{configurable:true,get(){const v=DESSINS5[k]();Object.defineProperty(ART,k,{configurable:true,value:v});return v}});
// objets, anciens graphismes : [largeur, hauteur, dessin(f, image)]
const OBJETS5={
 minerai:[21,18,f=>{f('o',2,4,17,13);f('#a8452a',3,5,15,11);f('#d8703a',4,6,7,4);for(const[x,y]of[[6,8],[12,7],[14,12],[8,13]])f('Y',x,y,2,2)}],
 charbon:[21,20,f=>{f('o',1,8,19,11);f('#7a4a24',2,9,17,9);for(const[x,y]of[[4,4],[10,3],[14,6],[7,7]]){f('o',x-1,y-1,7,7);f('#3a3a48',x,y,5,5)}}],
 soufflet:[24,20,f=>{f('o',2,5,15,11);f('#a8452a',3,6,13,9);for(const x of[5,8,11])f('o',x,6,1,9);f('o',16,8,8,5);f('R',17,9,7,3);f('n',0,8,3,4)}],
 forge:[48,60,(f,i)=>{for(let y=0;y<56;y++){const w=8+y*.27;f('o',24-w-1,y+3,w*2+2,1);f(y%9?'#8a5a34':'#6a4022',24-w,y+3,w*2,1)}f('o',13,40,22,18);if(i){f('f',15,44,18,14);f('Y',19,48,10,10);f('f',18,0,12,4)}else f('#4a1a10',17,54,14,3)}],
 enclume:[30,21,f=>{f('o',7,11,16,10);f('n',8,12,14,8);f('o',1,2,27,8);f('#6a7080',2,3,25,6);f('R',2,3,25,1)}],
 marmite:[36,36,(f,i)=>{f('n',4,6,2,29);f('n',30,6,2,29);f('n',4,6,28,2);f('f',12,29,12,5);f('o',8,14,20,16);f('#3a3a48',9,15,18,14);f(i?'#c88a3a':'o',10,14,16,3)}],
 grille:[72,64,f=>{for(let x=8;x<66;x+=9){f('o',x-1,2,6,62);f('R',x,3,4,60);f('w',x,3,1,60)}for(const y of[16,38,56]){f('o',4,y-1,64,6);f('R',5,y,62,4)}f('o',29,30,14,14);f('Y',30,31,12,12)}],
 pierre_levee:[30,48,f=>{for(let y=0;y<46;y++){const w=y<12?5+y*.7:13;f('o',15-w-1,y,w*2+2,1);f('r',15-w,y,w*2,1);f('R',15-w,y,w*.6,1)}f('#4a6a52',10,16,9,2);f('#4a6a52',17,18,2,7);f('#4a6a52',11,24,8,2);f('#4a6a52',11,20,2,4)}],
 chene:[75,90,(f,i)=>{f('o',22,38,32,50);f('N',23,39,30,48);f('n',28,39,8,48);f('o',12,80,52,9);f('N',13,81,50,7);if(i){f('o',27,58,22,30);f('#2f6f80',32,66,12,20)}for(const[x,y,r]of[[18,26,18],[54,26,18],[37,16,20],[37,36,17]])for(let j=-r;j<=r;j++){const w=Math.sqrt(r*r-j*j);f(j<-r*.3?'v':'V',x-w,y+j*.75,w*2,1)}}],
 gui:[23,24,f=>{f('o',4,5,15,16);f('Q',5,6,13,14);for(const[x,y]of[[6,8],[12,7],[9,13],[14,14]])f('w',x,y,3,3)}],
 serpe:[21,21,f=>{for(let i=0;i<20;i++){const a=2.4+i*.2;f('o',10+Math.cos(a)*7-1,8+Math.sin(a)*6-1,5,5)}for(let i=0;i<20;i++){const a=2.4+i*.2;f('Y',10+Math.cos(a)*7,8+Math.sin(a)*6,3,3)}f('n',4,13,4,7)}]};
function image5(nom,i=0){if(SPR.c5&&SPR.c5[nom])return SPR.c5[nom][i]||SPR.c5[nom][0];
 if(nom==='corbeau_geant')return ART5(nom+i,()=>corbeau5(i,1.7));if(nom==='sanglier_blanc')return ART5(nom+i,()=>sanglier5(i,['r','R','w'],'S'));if(!OBJETS5[nom])return art(nom)[i];
 return ART5(nom+i,()=>{const[w,h,d]=OBJETS5[nom],o=canvasOf(w,h),g=o.getContext('2d');d((c,x,y,a,b)=>{g.fillStyle=P[c]||c;g.fillRect(x|0,y|0,Math.max(1,a|0),Math.max(1,b|0))},i);return o})}
const garde5={},ART5=(k,f)=>garde5[k]||(garde5[k]=f());
// posé au sol, les pieds en y
function pose5(nom,i,x,y,o=.3){const im=image5(nom,i);if(o)shadow(x,y+1,im.width*.8,o);X.drawImage(im,x-im.width/2|0,y+3-im.height|0)}
const personne5=(x,y,ep,pas,face,outil)=>{shadow(x,y+1,16,.3);X.save();X.translate(x|0,y|0);if(face<0)X.scale(-1,1);porteur(X,ep,pas);X.translate(7,-8);if(outil)X.rotate(outil);if(outil!==null)armeTenue(X,{dessin:'masse',niv:3,arme:'',o:{}});X.restore()};
function forgeDraw(){pose5('forge',S.forge||Object.keys(rs5('M2').livre||{}).length?1:0,FORGE5.x,FORGE5.y);if(Math.random()<.04)puff(FORGE5.x,FORGE5.y-56,'R',1)}
function forgeronDraw(){const n=S.forge?Math.sin(T*14):Math.sin(T*3)*.4,p=FORGERON5;personne5(p.x,p.y,'fer',(T*2|0)%2,1,n-.6);if(S.forge&&n>.8)puff(ENCLUME5.x-4,ENCLUME5.y-16,Math.random()<.5?'Y':'f',4);
 if(rs5('M2').porte||S.forge)return;const x=p.x-39,y=p.y-62;X.fillStyle=P.o;X.fillRect(x-1,y-1,80,26);X.fillRect(p.x-3,y+25,7,4);X.fillStyle=P.w;X.fillRect(x,y,78,24);X.fillRect(p.x-2,y+24,5,3);
 Object.keys(MATIERES).forEach((m,i)=>{const im=image5(m),ok=livre5(m);X.globalAlpha=ok?.3:1;X.drawImage(im,x+14+i*25-im.width/2|0,y+13-im.height/2|0);X.globalAlpha=1;if(ok){F3('o',x+9+i*25,y+12,4,6);F3('o',x+12+i*25,y+6,8,10);F3('#4fae3a',x+10+i*25,y+12,3,4);F3('#4fae3a',x+13+i*25,y+9,3,5);F3('#4fae3a',x+16+i*25,y+7,3,4)}})}
function cuisinierDraw(){personne5(CUISINIER5.x,CUISINIER5.y,'fer',(T*2|0)%2,-1,null)}
function cheneDraw(){const rs=rs5('M3'),im=image5('chene',rs.chene?1:0),dx=S.guiT>T?Math.sin(T*50)*2:0;shadow(CHENE5.x,CHENE5.y+1,60,.35);X.drawImage(im,CHENE5.x-im.width/2+dx|0,CHENE5.y+3-im.height|0);
 if(rs.chene)return;const g=image5('gui');X.drawImage(g,CHENE5.x-26-g.width/2+dx|0,CHENE5.y-60|0);if(S.open&&(T*2.5|0)%2){const a=T*3;for(let i=0;i<4;i++)F3(i%2?'w':'Y',CHENE5.x-27+Math.cos(a+i*1.57)*15,CHENE5.y-49+Math.sin(a+i*1.57)*13,2,2)}}
const menhirDraw=k=>pose5('pierre_levee',0,k.x,k.y+8);
// un oiseau en l'air : son ombre reste au sol
function oiseau5(e,hit,nom,h,l){const bas=e.ai==='bond'?h*.35:h+Math.sin(T*5+(e.ph||0))*2;shadow(e.x,e.y+1,l,.28);if(hit)return;const im=image5(nom,e.ai==='bond'?1:(T*7+(e.ph||0)|0)%2);X.save();X.translate(e.x|0,e.y-bas|0);if(e.face<0)X.scale(-1,1);if(e.ai==='bond')X.rotate(.35);X.drawImage(im,-im.width/2|0,-im.height/2|0);X.restore()}
Object.assign(DESSIN_ENNEMI,{
 corbeau(e,hit){oiseau5(e,hit,'corbeau',16,16);if(hit)return;if(e.butin)X.drawImage(SPR.coin[0],e.x-4|0,e.y-12|0);if(e.ai==='crouch'){alerte4(e,42);trait4(e,90)}},
 rat(e,hit){bete4(e,hit,image5('rat',(T*9+e.ph|0)%2),14)},
 sanglier_geant(e,hit){bete4(e,hit,image5('sanglier_geant',e.ai==='crouch'?2:e.ai==='charge'?(T*10|0)%2:e.ai==='walk'?(T*4|0)%2:0),44);if(!hit){if(e.ai==='crouch')trait4(e,220);vie4(e,50)}},
 druide(e,hit){if(e.sous)return;if(e.ai==='mue'){const k=(T*12|0)%2;X.globalAlpha=.75;bete4(e,false,k?image5('druide',2):image5(e.phase===2?'sanglier_blanc':'corbeau_geant',0),30);X.globalAlpha=1;return}
  if(e.phase===1){bete4(e,hit,image5('druide',e.ai==='leve'||e.ai==='crouch'?2:e.ai==='walk'?(T*4|0)%2:0),18);if(!hit&&e.ai==='crouch')trait4(e,170)}
  else if(e.phase===2){bete4(e,hit,image5('sanglier_blanc',e.ai==='crouch'?2:e.ai==='charge'?(T*10|0)%2:e.ai==='walk'?(T*4|0)%2:0),44);if(!hit&&e.ai==='crouch')trait4(e,240)}
  else{oiseau5(e,hit,'corbeau_geant',26,34);if(!hit&&e.ai==='crouch')trait4(e,230);if(!hit&&e.ai==='leve')alerte4(e,62)}
  // barre de vie en trois parts, une par visage
  if(!hit){const y=[0,40,52,58][e.phase];vie4(e,y,50);for(const i of[1,2])F3('0',e.x-25+i*17,e.y-y,1,4)}}});
const sous4=C1.sous,sur4=C1.sur,hud4=C1.hud;
C1.sous=function(){sous4();if(C1.ch!==5)return;const id=C1.cur,rs=C1.rs[id];
 if(id==='M2'&&!rs.porte){X.drawImage(doorSprite(),DOOR.x0-8,8);const im=image5('grille');X.drawImage(im,GRILLE5.x-im.width/2|0,GRILLE5.y+2-im.height|0)}
 for(const r of S.racines||[]){const k=Math.min(1,r.t/RACINE_T);if(r.t<RACINE_T){X.globalAlpha=.25+.25*k;X.fillStyle='#4a7a2a';X.beginPath();X.ellipse(r.x,r.y,18*k,14*k,0,0,7);X.fill();X.globalAlpha=.9;X.strokeStyle=P.B;X.setLineDash([4,3]);X.beginPath();X.ellipse(r.x,r.y,18,14,0,0,7);X.stroke();X.setLineDash([]);X.globalAlpha=1}
  else{const m=r.t<RACINE_T+.1?(r.t-RACINE_T)*10:Math.max(0,1-(r.t-RACINE_T-.3)*3);for(let i=0;i<6;i++){const a=i*1.05,x=r.x+Math.cos(a)*11,y=r.y+Math.sin(a)*8,H1=20*Math.min(1,m);F3('o',x-2,y-H1-1,5,H1+2);F3(i%2?'n':'v',x-1,y-H1,3,H1);F3('o',x+(i%2?-4:2),y-H1,3,3)}}}
 if(id==='D3')for(let i=0;i<8;i++){const k=(T*.5+i*.37)%1,x=SOURCE5.x+Math.cos(i*2.4)*60,y=SOURCE5.y+Math.sin(i*2.4)*30;X.globalAlpha=1-k;F3(i%2?'w':'S',x,y-k*22,2,2);X.globalAlpha=1}
 for(const it of S.items)if(it.kind==='mat5'){const im=image5(it.m),y=it.y-4-Math.abs(Math.sin(T*3))*5;shadow(it.x,it.y+8,22);X.globalAlpha=.25+.15*Math.sin(T*4);X.fillStyle=P.Y;X.beginPath();X.arc(it.x,y,17,0,7);X.fill();X.globalAlpha=1;X.drawImage(im,it.x-im.width/2|0,y-im.height/2|0)}};
C1.sur=function(){sur4();if(C1.ch!==5)return;const s=S.serpe;if(s){const im=image5('serpe');shadow(s.x,s.y+12,14,.25);X.save();X.translate(s.x|0,s.y|0);X.rotate(T*16);X.drawImage(im,-im.width/2|0,-im.height/2|0);X.restore()}};
// pierres qui tombent dans la mine : dessinées par-dessus le noir, pour qu'on puisse les éviter
function eboulDraw(){for(const o of S.ebouls||[]){const k=clamp(1-o.t/EBOUL_T,0,1);X.globalAlpha=.9;X.strokeStyle=P.B;X.lineWidth=2;X.setLineDash([4,3]);X.beginPath();X.ellipse(o.x,o.y,17,12,0,0,7);X.stroke();X.setLineDash([]);X.lineWidth=1;X.globalAlpha=.3+.4*k;X.fillStyle='#8a5a3a';X.beginPath();X.ellipse(o.x,o.y,17*k,12*k,0,0,7);X.fill();X.globalAlpha=1;if(o.t<.35)X.drawImage(SPR.rock[1],o.x-15|0,o.y-14-o.t*420|0)}}
// les trois matières du forgeron, toujours affichées (Gaël, 26/12) : grises tant qu'elles manquent, en couleur une fois trouvées,
// avec une coche quand elles sont données. Elles partent quand la grille du boss est ouverte.
function matieresHud(){if(rs5('M2').porte)return;Object.keys(MATIERES).forEach((m,i)=>{const im=image5(m),x=157+i*24,y=13,ok=livre5(m),pris=ok||porte5(m);X.fillStyle=pris?P.Y:P.u;X.fillRect(x,y,22,20);X.fillStyle=pris?'#2c4630':P['0'];X.fillRect(x+1,y+1,20,18);
 X.save();if(!pris){X.globalAlpha=.35;X.filter='grayscale(1)'}X.drawImage(im,x+3,y+2,16,16);X.restore();if(ok)[[13,15,2],[15,16,2],[17,13,2],[18,11,2]].forEach(([a,b,w])=>{F3('o',x+a-1,y+b-1,w+2,4);F3('#7dff6a',x+a,y+b,w,2)})})}
C1.hud=function(){hud4();if(C1.ch===5&&state!=='intro'&&!AR.on)matieresHud()};

// ---------- décors (anciens graphismes) ----------
function fond5(id){if(id==='G1')return mine5();const o=canvasOf(W,H),g=o.getContext('2d'),r=rng(id.charCodeAt(0)*19+id.charCodeAt(1)),f=(c,x,y,w=1,h=1)=>{g.fillStyle=P[c]||c;g.fillRect(x|0,y|0,w,h)};
 g.drawImage(id==='M1'?dore(room('plain')):room('plain'),0,0);
 const terre=(x,y,w,h)=>{for(let j=0;j<h;j++){const q=Math.sin(j*.4)*3;f('#a8743c',x+q,y+j,w,1)}for(let i=0;i<w*h/60;i++)f('#96642f',x+4+r()*(w-8),y+r()*h,3,1)};
 const pieux=(x0,x1)=>{for(let x=x0;x<x1;x+=9){f('o',x,12,9,46);f('n',x+1,14,7,44);f('j',x+2,14,2,44);f('o',x,10,2,5);f('o',x+7,10,2,5)}f('N',x0,34,x1-x0,3)};
 const hutte=(x,y)=>{f('o',x-26,y-22,52,23);f('#d8c08a',x-25,y-21,50,21);f('o',x-7,y-18,14,18);for(let j=0;j<40;j++){f('o',x-j*.9-1,y-60+j,j*1.8+3,1);f(j%4?'#d8ac50':'#b8883a',x-j*.9,y-60+j,j*1.8+1,1)}};
 const tente=(x,y)=>{for(let j=0;j<40;j++){f('o',x-j*.75-1,y-40+j,j*1.5+3,1);f('#d8b070',x-j*.75,y-40+j,j*1.5+1,1);f('#2a1a10',x-j*.2,y-40+j,j*.4,1)}};
 const pierre=(x,y,w,h)=>{for(let j=0;j<h;j++){const q=j<w*.5?Math.sqrt(1-(1-j/(w*.5))**2):1;f('o',x-w*q/2-1,y-h+j,w*q+2,1);f('r',x-w*q/2,y-h+j,w*q,1);f('R',x-w*q/2,y-h+j,w*q*.3,1)}};
 if(id==='M2'){pieux(0,W);terre(100,86,206,130);hutte(78,76);hutte(308,76);hutte(316,250)}
 if(id==='G2'){g.fillStyle='rgba(10,40,30,.35)';g.fillRect(0,0,W,H);for(const[x,y]of FIXES5.G2){f('o',x-6,y-26,13,34);f('N',x-5,y-25,11,32);for(const[a,b]of[[-16,-32],[-10,-40],[8,-38],[14,-30]]){f('o',x+a,y+b,5,16);f('N',x+a+1,y+b,3,15)}}}
 if(id==='G3'){terre(96,92,176,104);for(const x of[78,310])for(let j=0;j<34;j++){const w=Math.sqrt(1-(1-j/34)**2)*28;f('o',x-w-1,46+j,w*2+2,1);f('#4a4038',x-w,46+j,w*2,1)}}
 if(id==='M1'){pieux(60,126);pieux(258,324);terre(78,112,90,60);terre(230,160,80,70)}
 if(id==='D2'){f('#6a6e72',0,136,W,54);for(let j=0;j<5;j++)for(let x=-r()*16;x<W;x+=18)f(r()<.5?'#a4a8a8':'#bcc0be',x,139+j*10,16,8);for(const x of[87,282])pierre(x,130,12,36)}
 if(id==='D1'){pieux(0,W);terre(84,96,202,128);for(const x of[68,130,258,318])tente(x,78);for(const x of[162,226]){f('n',x,34,3,46);f('#b02a28',x-8,42,18,20);f('Y',x-5,36,13,4)}}
 if(id==='M3'){for(const[x,h]of[[50,60],[92,48],[136,62],[250,62],[292,48],[334,60]])pierre(x,66,26,h);g.strokeStyle='#c8a860';g.lineWidth=3;g.beginPath();g.ellipse(192,160,115,73,0,0,7);g.stroke();
  g.lineWidth=7;for(let k=0;k<3;k++){g.beginPath();for(let i=0;i<40;i++){const t=i/40,a=k*2.094-1.57+t*3.1,q=96*Math.sin(t*1.57)*(t<.6?1:1-(t-.6)*.5);g.lineTo(192+Math.cos(a)*q,160+Math.sin(a)*q*.62)}g.stroke()}}
 if(id==='D3'){g.fillStyle='rgba(10,40,30,.25)';g.fillRect(0,0,W,H);for(const[e,c]of[[8,'#6a6e72'],[4,P.o],[0,'#3f9ac0']]){g.fillStyle=c;g.beginPath();g.ellipse(SOURCE5.x,SOURCE5.y,SOURCE5.rx+e,SOURCE5.ry+e,0,0,7);g.fill()}pierre(90,88,26,44);pierre(324,88,26,44)}
 f(P['0'],0,264,W,24);return o}
function mine5(){const o=canvasOf(W,H),g=o.getContext('2d'),f=(c,x,y,w,h)=>{g.fillStyle=P[c]||c;g.fillRect(x,y,w,h)};g.drawImage(caveRoom(),0,0);f('#2b2824',80,16,80,48);
 for(const x of[51,138,246,333]){f('o',x-26,8,54,10);f('n',x-25,9,52,8);for(const a of[-24,18]){f('o',x+a,17,9,48);f('n',x+a+1,17,7,47)}}for(let x=20;x<360;x+=16)f('#5a3a1c',x,147,7,20);f('#8a5a2c',14,151,352,3);f('#8a5a2c',14,161,352,3);for(const[x,y]of[[93,84],[294,86],[111,236]])for(const[a,b]of[[0,0],[6,-4],[-5,-3],[2,-7]]){f('o',x+a-4,y+b-4,9,8);f('#c85a2a',x+a-3,y+b-3,7,6)}return o}
