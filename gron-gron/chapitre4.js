// ===================== MODULE CHAPITRE 4 : l'âge du bronze (carte en P) =====================
// À charger après chapitre3.js : même moteur de salles (C1), mêmes projectiles (trait, neoStep) et mêmes gestes (arme3).
// Cahier qui fait foi : cahier/chapitre4.md. Départ en G1, on fait le tour du P, boss en M2. Une salle par animal de l'époque.
// La porte de bronze entre G2 et M2 ne s'ouvre qu'une fois le boss battu. Grotte secrète en D1, par la plage, à marée basse.
const fini4=id=>!!(C1.rs[id]&&C1.rs[id].done);
Object.assign(CARTE4,{
 G1:{n:'La steppe aux loups',k:'LOUPS4',ex:{U:'G2'}},
 G2:{n:'Le désert des scorpions',k:'SCORP',get ex(){return fini4('M2')?{D:'G1',U:'G3',R:'M2'}:{D:'G1',U:'G3'}}},
 G3:{n:'Le temple des cobras',k:'COBRA',ex:{D:'G2',R:'M3'}},
 M3:{n:'Les crocodiles du Nil',k:'NIL',ex:{L:'G3',R:'D3'}},
 D3:{n:'L\'estuaire des hippopotames',k:'HIPPO',ex:{L:'M3',D:'D2'}},
 D2:{n:'La plage aux lions',k:'LIONS',ex:{U:'D3',L:'M2'}},
 M2:{n:'L\'arène du char',k:'BOSS4',get ex(){return fini4('M2')?{R:'D2',L:'G2',U:'END'}:{R:'D2',U:'END'}}},
 D1:{n:'La grotte marine',k:'GROT4',ex:{U:'D2'}}});
Object.assign(ET,{scorpion:['scorpion',7,4,4,.6,1],cobra:['cobra',6,7,5,.4,1],croco:['crocodile_nil',10,5,10,.9,2],hippo:['hippopotame',17,12,24,.7,3,1],
 lionne:['lionne',9,7,8,.8,1],lion:['lion',11,9,18,.7,2,1],marin:['marin',9,11,9,.6,1],cheval:['cheval_char',16,13,30,.9,3,1],archer4:['archer_char',9,14,15,.7,1]});
Object.assign(AVOID,{scorpion:1,cobra:1,lionne:1,marin:1});
ARM_SALLES[4]=['G2','G3','M3','D3'];DEPART[4]='G1';
INTRO[4]=['L\'âge du bronze','7 salles, la mer, et une grotte cachée.','Un bébé lion attend qu\'on le délivre...'];
BOSS_VAINCU.BOSS4='Le char est vaincu !';
CHAPTERS[4]={id:4,name:'Chapitre 4',begin(){c1Begin(4)},next:{}};
OBJ[4]=[['time','Finir en moins de 12 min',s=>s.time<=720],['coins','Ramasser 160 pièces',s=>s.coins>=160],['secret','Trouver la grotte marine',s=>s.secret],['comp','Trouver le bébé lion',s=>s.comp],['anach','Anachronie : arme d\'une autre époque',s=>false]];
document.getElementById('ch4').onclick=()=>startChapter(4);

// ---------- salles ----------
Object.assign(SALLE_INIT,{
 LOUPS4(){S.waves=[3,4,5];S.wtype='loup'},
 SCORP(){S.waves=[3,4,5];S.wtype='scorpion'},
 COBRA(){S.waves=[2,3,4];S.wtype='cobra'},
 NIL(){S.waves=[2,3,3];S.wtype='croco'},
 HIPPO(){for(const[x,y]of loin3([[210,110],[230,215],[130,215]]).slice(0,2))S.en.push(mk('hippo',x,y))},
 // les lions d'abord ; les deux vagues sont les pillards, qui arrivent en bateau
 LIONS(){S.en.push(mk('lion',170,215),mk('lionne',90,160),mk('lionne',250,190));S.waves=[3,4];S.wtype='marin';S.spawnT=3},
 BOSS4(){const c=mk('cheval',110,120,{boss:1}),a=mk('archer4',76,120,{boss:1,tir:1});c.archer=a;a.char=c;S.en.push(c,a);say('Un char de guerre ! Deux adversaires : le cheval et l\'archer.',3)}});
// rochers : placés pour chaque salle, un peu décalés d'une partie à l'autre
const ROCHERS4={G1:[[100,110],[285,120],[250,215]],G2:[[120,130],[270,110],[290,220]],G3:[[110,120],[274,120],[110,212],[274,212]],M3:[[110,105],[275,110]],D3:[[90,105],[110,220],[250,160]],D2:[[230,120],[120,120]],M2:[[120,205],[262,205],[245,112]],D1:[]};
function rochers4(id){const r=rng((C1.seed||0)+id.charCodeAt(0)*7+id.charCodeAt(1));return ROCHERS4[id].map(([x,y],i)=>({x:x+r()*16-8,y:y+r()*10-5,r:12,v:i%2}))}
// bord de l'eau : la mer à droite (x), le Nil en bas (y). On n'y nage pas ; seuls les crocodiles et les hippopotames y vont.
const MER={D3:298,D2:300},NIL_Y=206,EPAVE={x:92,y:222},CAGE={x:92,y:214},GROTTE={x:326,y:226};
// appelée à chaque construction de salle, même vidée
function salle4(id,rs){S.mer=MER[id]||0;
 if(id==='D2'){for(const x of[72,92,112])S.rocks.push({x,y:EPAVE.y,r:13,v:0,fixe:1});S.deco.push({y:EPAVE.y+8,d:epaveDraw});
  if(!bought.has('lion'))S.deco.push({y:CAGE.y+4,d:cageDraw});S.cage=3;S.maree=0}
 if(id==='M2'&&rs.coeur)S.items.push({kind:'coeur4',x:rs.coeur.x,y:rs.coeur.y});
 if(id==='M2'&&rs.epave)S.deco.push({y:rs.epave.y,d:()=>charDraw(rs.epave.x,rs.epave.y,1,true)});
 if(id==='D1'){// 20 pièces de bronze et 3 d'argent, une seule fois par sauvegarde
  if(!rs.or)rs.or=bought.has('sec4')?[]:Array.from({length:23},(_,i)=>({x:FL.x0+30+Math.random()*(FL.x1-FL.x0-60),y:FL.y0+30+Math.random()*(FL.y1-FL.y0-60),k:i<3?'coinArg':'coin',val:i<3?10:1}));
  bought.add('sec4');saveGame();rs.done=true;for(const c of rs.or)S.coinsOnFloor.push({...c,t:0,z:0,vz:0,perm:1});say(rs.or.length?'Une grotte marine, et le trésor d\'un naufrage !':'La grotte marine est vide.',2.5)}}
// apparitions propres au chapitre : crocodiles sous l'eau, pillards qui descendent du bateau
function naitre4(type){
 if(type==='croco'){const x=60+Math.random()*264,e=mk('croco',x,234);e.sous=1;e.ai='nage';e.aiT=.6+Math.random()*1.6;S.en.push(e);return true}
 if(type==='marin'){let y,n=0;do y=90+Math.random()*110;while(!farFrom(S.mer-24,y)&&++n<20);if(n>=20)y=S.hero.y>150?80:225;const e=mk('marin',S.mer+16,y,{tx:S.mer-24,ty:y,emerge:.8,n:S.killed+S.en.length});S.en.push(e);puff(S.mer,y,'L',8);return true}
 return false}
const cibles4=()=>C1.cur==='D2'&&S.open&&S.cage>0&&!bought.has('lion')&&S.anim<=0?[{x:CAGE.x,y:CAGE.y,r:12,cy:8,hp:1,big:0,frappe:cageTouche}]:[];
function cageTouche(){if((S.cageT||0)>T)return;S.cageT=T+.15;S.cage--;shake=.1;beep(220,.1,'square',.06,120);puff(CAGE.x,CAGE.y-8,'j',8);if(S.cage>0)return;
 S.deco=S.deco.filter(d=>d.d!==cageDraw);puff(CAGE.x,CAGE.y-8,'n',16);S.anim=2;S.petAnim={x:CAGE.x,y:CAGE.y,img:lionSpr()};seen('bebe_lion');beep(700,.2,'triangle',.05,1200);say('Un bébé lion ! Il veut suivre Gron Gron.',3);
 S.onAnim=()=>{bought.add('lion');stats.comp=true;saveGame();S.pet={x:CAGE.x,y:CAGE.y-14,carry:0,mode:'follow',face:1,t:null};S.petAnim=null;say('Le bébé lion te suit ! Son rugissement fige les ennemis proches.',3.5)}}

// ---------- une image ----------
function bronzeStep(h,dt,rs){const id=C1.cur;
 // venin et rugissement : Gron Gron est ralenti (appliqué par neoStep)
 if(S.venin>0)S.venin-=dt;neoStep(h,dt);if(state!=='play')return;
 // ondes de choc de l'hippopotame : un saut passe au-dessus
 for(const o of S.ondes||[]){o.t+=dt;const r=o.t/.55*o.r;if(!o.hit&&h.z<6&&Math.abs(Math.hypot(h.x-o.x,(h.y-o.y)*1.3)-r)<8){o.hit=1;hurtHero(o.d);if(state!=='play')return}}
 if(S.ondes)S.ondes=S.ondes.filter(o=>o.t<.55);
 if(id==='D2')plageStep(h,dt,rs);if(C1.cur!==id)return;
 // bord de l'eau : Gron Gron, ses affaires et les pièces restent au sec
 const X1=S.mer?S.mer-6:1e9,Y1=id==='M3'?NIL_Y-4:1e9,sec=o=>{if(o.x>X1)o.x=X1;if(o.y>Y1)o.y=Y1};
 sec(h);for(const c of S.coinsOnFloor)sec(c);for(const c of S.items)sec(c);const sp=S.spearObj;if(sp&&!sp.fly&&!sp.stuck)sec(sp);for(const a of S.arrows||[])if(!a.fly&&!a.stuck)sec(a);
 if(S.pet)sec(S.pet);for(const e of S.en)if(e.type!=='croco'&&e.type!=='hippo'&&!e.parti&&!e.emerge)sec(e);
 if(id==='D1')rs.or=S.coinsOnFloor.map(({x,y,k,val})=>({x,y,k,val}));
 S.en=S.en.filter(e=>!e.gone)}
for(const k in CARTE4)ROOM_UP[CARTE4[k].k]=bronzeStep;
// plage : arrivée du bateau, cri du bébé lion, marée
function plageStep(h,dt,rs){
 // le bateau accoste pendant les 3 s qui suivent la mort du dernier lion, puis repart
 const vient=!rs.done&&S.killed>=3;S.bateau=clamp((S.bateau||0)+(vient?dt/2.4:-dt/3),0,1);
 if(vient&&!S.bateauDit){S.bateauDit=1;say('Un bateau accoste ! Les Peuples de la mer débarquent.',3);beep(110,.8,'sawtooth',.05,160)}
 if(!rs.done)return;
 if(!bought.has('lion')&&S.anim<=0){S.cri=(S.cri===undefined?3.2:S.cri)-dt;if(S.cri<=0){S.cri=5;S.criT=1.4;beep(900,.25,'triangle',.04,600);if(!S.criDit){S.criDit=1;say('Un petit cri derrière la barque... On dirait une cage.',3)}}}
 if(S.criT>0)S.criT-=dt;
 // marée : 9 s haute, 7 s basse ; à marée basse la grotte se découvre
 S.maree+=dt;const c=S.maree%16,bas=c>9,but=bas?342:MER.D2;S.mer+=clamp(but-S.mer,-26*dt,26*dt);if(bas&&!S.mareeDit&&S.maree>9){S.mareeDit=1;if(S.cri===undefined||bought.has('lion'))say('La mer se retire...',2)}
 if(S.mer>334&&h.z<6&&Math.hypot(h.x-GROTTE.x,h.y-GROTTE.y)<12){stats.secret=true;beep(200,.6,'sine',.05,60);if(S.pet&&S.pet.carry)gainCoin(S.pet.val);garderRochers();enterRoom('D1','S')}}

// ---------- comportement des ennemis ----------
Object.assign(AI,{
 // scorpion : avance de côté, lève la queue, pique ; le venin ralentit
 scorpion(e,h,dt,dx,dy,d){e.face=dx<0?-1:1;if(!e.sens)e.sens=Math.random()<.5?-1:1;e.cdmg=0;
  if(e.ai==='walk'){const w=Math.sin(T*2.2+e.ph)*1.1*e.sens;e.x+=(dx/d-dy/d*w)*e.sp*.8*dt;e.y+=(dy/d+dx/d*w)*e.sp*.8*dt;if(d<40){e.ai='crouch';e.aiT=.55;e.ang=Math.atan2(dy,dx);beep(1500,.08,'square',.02,1900)}}
  else if(e.ai==='crouch'){if(e.aiT>.2)e.ang=Math.atan2(dy,dx);if(e.aiT<=0){e.ai='bond';e.aiT=.24;e.fait=0;beep(500,.1,'square',.04,200)}}
  else if(e.ai==='bond'){e.x+=Math.cos(e.ang)*170*dt;e.y+=Math.sin(e.ang)*170*dt;
   if(!e.fait&&d<e.r+10&&h.z<8){e.fait=1;if(!(S.inv>0)){S.venin=BP('scorpion','venin',2);hurtHero(e.dmg)}}if(e.aiT<=0){e.ai='repos';e.aiT=1}}
  else{versHero(e,dx,dy,d,-e.sp*.4,dt);if(e.aiT<=0)e.ai='walk'}},
 // cobra : se dresse et crache ; de près, il mord
 cobra(e,h,dt,dx,dy,d){e.face=dx<0?-1:1;e.cdmg=e.ai==='bond'?e.dmg:0;
  if(e.ai==='walk'){const voit=ligneLibre(e,h),v=!voit||d>125?1:d<60?.6:0,w=Math.sin(T*4+e.ph)*.7;e.x+=(dx/d*v-dy/d*w)*e.sp*dt;e.y+=(dy/d*v+dx/d*w)*e.sp*dt;
   if(d<44&&e.aiT<=0){e.ai='crouch';e.pres=1;e.aiT=.45}else if(voit&&e.aiT<=0&&d<200){e.ai='crouch';e.pres=0;e.aiT=BP('cobra','visee',.6);beep(2400,.3,'sawtooth',.012,1800)}}
  else if(e.ai==='crouch'){if(e.aiT>.15)e.ang=Math.atan2(h.y-6-(e.y-9),dx);if(e.aiT<=0){if(e.pres){e.ai='bond';e.aiT=.24}else{trait(e,e.ang,'venin',135,e.dmg);beep(700,.12,'triangle',.05,300);e.ai='repos';e.aiT=.5}}}
  else if(e.ai==='bond'){e.x+=Math.cos(e.ang)*190*dt;e.y+=Math.sin(e.ang)*190*dt;if(e.aiT<=0){e.ai='repos';e.aiT=.9}}
  else if(e.aiT<=0){e.ai='walk';e.aiT=.9+Math.random()*.7}},
 // crocodile : nage caché, sort la tête (1 s immobile et inoffensif, règle absolue), bondit sur la rive, puis retourne à l'eau
 croco(e,h,dt,dx,dy,d){e.cdmg=e.ai==='bond'?e.dmg:0;
  if(e.ai==='nage'){e.sous=1;const c=h.x<192?1:-1,q=e.cote||(e.cote=Math.random()<.5?1:-1);let but=h.x+70*q;if(but<FL.x0+12||but>FL.x1-12)but=h.x+70*c;
   const ux=but-e.x,uy=234-e.y;e.x+=clamp(ux,-e.sp*dt,e.sp*dt);e.y+=clamp(uy,-e.sp*dt,e.sp*dt);if(Math.abs(ux)>3)e.face=ux<0?-1:1;
   if(e.aiT<=0&&Math.abs(uy)<3&&farFrom(e.x,e.y)&&Math.abs(dx)<150&&!S.en.some(o=>o!==e&&o.type==='croco'&&!o.sous&&o.y>NIL_Y&&Math.abs(o.x-e.x)<26)){e.sous=0;e.ai='guette';e.aiT=APP(e);puff(e.x,e.y,'L',8);beep(160,.2,'sine',.05,90)}}
  else if(e.ai==='guette'){e.face=dx<0?-1:1;if(e.aiT>.2)e.ang=Math.atan2(dy,dx);if(e.aiT<=0){e.ai='bond';e.aiT=.62;beep(240,.2,'sawtooth',.05,90);puff(e.x,e.y,'L',10)}}
  else if(e.ai==='bond'){e.x+=Math.cos(e.ang)*225*dt;e.y+=Math.sin(e.ang)*225*dt;e.face=Math.cos(e.ang)<0?-1:1;if(e.aiT<=0||S.rocks.some(k=>Math.hypot(k.x-e.x,k.y-e.y)<k.r+e.r+1)){e.ai='repos';e.aiT=BP('crocodile_nil','repos',1.3)}}
  else if(e.ai==='repos'){if(e.aiT<=0)e.ai='retour'}
  else{const uy=234-e.y;e.y+=Math.min(uy,e.sp*.9*dt);if(e.y>228){e.ai='nage';e.sous=1;e.cote=0;e.aiT=1+Math.random()*1.5;puff(e.x,e.y,'L',8)}}},
 // hippopotame : charge jusqu'au mur (même dans l'eau) ; le choc fait une onde au sol
 hippo(e,h,dt,dx,dy,d){const av=e.ai,n=e.nb||0;charge3(e,dt,dx,dy,{visee:BP('hippopotame','visee',.9),v:3,nb:1,repos:1.3,etourdi:BP('hippopotame','etourdi',2)});
  if(av==='charge'&&e.ai==='stun'&&e.nb>n){(S.ondes=S.ondes||[]).push({x:e.x,y:e.y,t:0,r:56,d:BP('hippopotame','onde',1)});shake=.3;beep(55,.5,'square',.06,30)}},
 lionne(...a){AI.chien(...a)},
 // lion : bondit de loin ; son rugissement (cercle annoncé) ralentit Gron Gron
 lion(e,h,dt,dx,dy,d){e.cdmg=e.ai==='bond'?e.dmg:0;e.cri=(e.cri===undefined?3:e.cri)-dt;const R=BP('lion','rugit',3)*24;
  if(e.ai==='walk'){e.face=dx<0?-1:1;versHero(e,dx,dy,d,e.sp*.8,dt);pushOut(e,e.r);if(e.cri<=0&&d<R*1.3){e.ai='rugit';e.aiT=.9;beep(140,.9,'sawtooth',.05,70)}else if(d<96&&e.aiT<=0){e.ai='crouch';e.aiT=.5}}
  else if(e.ai==='rugit'){if(e.aiT<=0){e.cri=6;e.ai='repos';e.aiT=.7;shake=.25;beep(90,.6,'sawtooth',.07,45);if(d<R){S.venin=BP('lion','rugit_ralenti',1.5);say('Le rugissement ralentit Gron Gron !',1.5)}}}
  else if(e.ai==='crouch'){e.face=dx<0?-1:1;if(e.aiT>.15)e.ang=Math.atan2(dy,dx);if(e.aiT<=0){e.ai='bond';e.aiT=.48;beep(200,.25,'sawtooth',.05,80)}}
  else if(e.ai==='bond'){e.x+=Math.cos(e.ang)*205*dt;e.y+=Math.sin(e.ang)*205*dt;pushOut(e,e.r);if(e.aiT<=0){e.ai='repos';e.aiT=.9}}
  else if(e.aiT<=0){e.ai='walk';e.aiT=.5}},
 marin(...a){AI.pillard(...a)},
 // ---------- boss : le cheval tire le char, l'archer tire dessus ----------
 // Deux ennemis séparés, chacun ses PV. L'archer est accroché au char tant que le cheval vit.
 cheval(e,h,dt,dx,dy,d){if(e.parti){e.cdmg=0;e.x+=e.face*150*dt;e.y+=clamp(160-e.y,-60*dt,60*dt);e.pas=(e.pas||0)+dt;if(e.x<-30||e.x>W+30)e.gone=1;return}
  const mal=e.hp<e.max/2;charge3(e,dt,dx,dy,{visee:BP('cheval_char','visee',1),v:mal?3.2:2.8,nb:mal?2:1,repos:BP('cheval_char','repos',1.6),etourdi:BP('cheval_char','etourdi',2.5)});if(e.ai==='charge')shake=Math.max(shake,.04)},
 archer4(e,h,dt,dx,dy,d){e.cdmg=0;e.tir-=dt;const c=e.char;
  if(c&&S.en.includes(c)&&!c.parti){e.monte=1;e.x=clamp(c.x-c.face*36,FL.x0,FL.x1);e.y=c.y+.2;e.cy=19;e.face=dx<0?-1:1;e.ang=Math.atan2(h.y-6-(e.y-9),dx);
   if(c.ai==='charge'&&e.tir<=0){e.tir=BP('archer_char','cadence',.6);trait(e,e.ang+(Math.random()-.5)*.24,'fleche',165,e.dmg);beep(420,.1,'triangle',.05,700)}return}
  if(e.monte){e.monte=0;e.cy=11;e.ai='sonne';e.aiT=1;e.y=clamp(e.y+10,FL.y0,FL.y1)}
  if(e.ai==='sonne'){if(e.aiT<=0){e.ai='walk';e.aiT=.5}return}
  // à pied : il garde ses distances, contourne les rochers et vise
  e.face=dx<0?-1:1;if(e.ai==='walk'){const voit=ligneLibre(e,h);versHero(e,dx,dy,d,!voit||d>140?e.sp:d<95?-e.sp:0,dt);if(voit&&e.aiT<=0){e.ai='crouch';e.aiT=BP('archer_char','visee',.6)}avoidRocks(e,h.x,h.y,dt)}
  else if(e.ai==='crouch'){if(e.aiT>.15)e.ang=Math.atan2(h.y-6-(e.y-9),dx);if(e.aiT<=0){trait(e,e.ang,'fleche',175,e.dmg);beep(420,.1,'triangle',.05,700);e.ai='frappe';e.aiT=.3}}
  else if(e.aiT<=0){e.ai='walk';e.aiT=.8+Math.random()*.5}}});
// qui meurt le premier ? L'archer : le cheval s'enfuit et laisse le bonus. Le cheval : le char se renverse, l'archer finit à pied.
MORT.archer4=e=>{const c=e.char;if(!c||!S.en.includes(c)||c.parti)return;c.parti=1;c.big=true;c.calm=0;c.emerge=0;c.slowT=0;c.dazed=0;c.cdmg=0;c.face=c.x<192?-1:1;beep(700,.5,'sawtooth',.05,300);
 if(bought.has('coeurChar')){say('Le cheval s\'enfuit ! Il laisse tomber ses sacoches.',3);lacher(e.x,e.y,BP(c.id,'pieces',6)*(C1.ch+1));return}
 const rs=C1.rs[C1.cur];rs.coeur={x:clamp(e.x,60,320),y:clamp(e.y,90,235)};pushOut(rs.coeur,12);S.items.push({kind:'coeur4',...rs.coeur});say('Le cheval est libre, il s\'enfuit ! L\'archer laisse un cœur.',3.5)};
MORT.cheval=e=>{const rs=C1.rs[C1.cur];rs.epave={x:clamp(e.x-e.face*36,FL.x0+14,FL.x1-14),y:e.y+1};S.deco.push({y:rs.epave.y,d:()=>charDraw(rs.epave.x,rs.epave.y,1,true)});shake=.4;beep(60,.7,'square',.06,30);if(e.archer&&S.en.includes(e.archer))say('Le char se renverse ! L\'archer continue à pied.',3)};
PRISE.coeur4=(it,rs)=>{rs.coeur=null;bought.add('coeurChar');hearts=Math.min(maxHearts(),hearts+1);saveGame();beep(600,.1,'square',.05);setTimeout(()=>beep(1200,.3,'square',.05),120);say('Un cœur de plus, pour toujours ! Gron Gron a maintenant '+maxHearts()+' cœurs.',3.5)};

// ---------- bébé lion ----------
// Il remplace le bébé tigre à partir du chapitre 4. Toutes les 10 s, s'il y a un ennemi assez près, il rugit : tous ceux du cercle sont figés 1 s.
function lionStep(dt,h){const p=S.pet;if(!p||!apresTigre()||!bought.has('lion'))return;p.rug=(p.rug===undefined?2:p.rug)-dt;if(p.rugT>0)p.rugT-=dt;if(p.rug>0)return;
 const R=BP('bebe_lion','rugit_rayon',4)*24,L=S.en.filter(e=>!e.sous&&!e.parti&&!e.emerge&&e.ai!=='enter'&&!(e.calm>0)&&Math.hypot(e.x-p.x,e.y-p.y)<R);if(!L.length)return;
 p.rug=BP('bebe_lion','rugit_pause',10);p.rugT=.6;for(const e of L){e.calm=BP('bebe_lion','rugit_duree',1);e.dazed=e.calm}beep(240,.45,'sawtooth',.05,110)}
function lionSpr(){return SPR.bebeLion||(SPR.bebeLion=[0,1].map(f=>{const g=grid(16,12),R=['t','f','Y'];ell(g,7,7.5,4.6,2.7,R);ell(g,12,5,3.8,3.8,['s','s','t']);ell(g,12.4,5.4,2.7,2.7,R);dot(g,9,1,'f');dot(g,14,1,'f');dot(g,12,5,'o');dot(g,14,5,'o');dot(g,14,6,'s');
 for(let x=0;x<3;x++)dot(g,x,5-x*.6,'f');dot(g,0,4,'s');dot(g,0,3,'s');for(const[x,y]of f?[[4,10],[6,10],[9,10],[11,10]]:[[5,10],[5,11],[10,10],[10,11]])dot(g,x,y,'f');return spr(outline(g))}))}

// ---------- dessins des ennemis ----------
const DESSINS4={
 scorpion:()=>frames(2,f=>{const g=grid(24,18),R=['N','T','t'];ell(g,11,12,6,3,R);for(const x of[7,10,13])dot(g,x,11,'N');for(const s of[0,1])for(const x of[7,10,13]){dot(g,x+(f?1:0),15+s,'N')}for(let i=0;i<4;i++){dot(g,17+i,12-(i>1?1:0),'t');dot(g,17+i,14,'T')}ell(g,21.5,10.5,2,1.8,R);ell(g,21.5,14.5,2,1.6,R);dot(g,16,11,'Y');
  for(const[x,y]of[[5,10],[4,8],[3,6],[4,4],[6,3],[8,3]])ell(g,x+.5,y+.5,1.5,1.5,R);dot(g,10,4,'B');dot(g,10,5,'B');return spr(outline(g))}),
 // 0 et 1 : rampe ; 2 : dressé
 cobra:()=>frames(3,f=>{const g=grid(24,24),R=['T','t','f'];if(f<2){for(let x=1;x<18;x++){const y=18+Math.sin(x*.8+f*1.6)*2;dot(g,x,y,'t');dot(g,x,y+1,x%4<2?'T':'t');dot(g,x,y+2,'T')}ell(g,19,16,3.4,2.8,R);dot(g,20,15,'Y');dot(g,23,17,'B');return spr(outline(g))}
  ell(g,10,20,7.5,2.8,R);for(let y=8;y<20;y++)for(let x=0;x<4;x++)dot(g,11+x+Math.sin(y*.5)*1.2,y,x<1?'T':'t');ell(g,14,8,5.5,5.5,R);for(let y=6;y<12;y++)dot(g,14,y,'Y');ell(g,16,4,3.2,2.6,R);dot(g,17,3,'B');dot(g,19,5,'w');dot(g,20,5,'B');return spr(outline(g))}),
 croco:()=>frames(3,f=>{const g=grid(46,18),R=['x','y','z'];ell(g,20,10,12,4.4,R);for(let i=0;i<11;i++)ell(g,9-i*.8,10+i*.12,3-i*.24,2.4-i*.18,R);ell(g,33,9,4.5,3.6,R);
  if(f===2){for(let x=34;x<45;x++){dot(g,x,5-(x-34)*.3,'y');dot(g,x,6-(x-34)*.3,'z');dot(g,x,12,'y');dot(g,x,13,'x');dot(g,x,8,'B');if(x%2){dot(g,x,7-(x-34)*.25,'w');dot(g,x,11,'w')}}}else for(let x=35;x<45;x++){dot(g,x,8,'z');dot(g,x,9,'y');dot(g,x,10,x%2?'w':'x');dot(g,x,11,'y')}
  dot(g,33,5,'Y');dot(g,34,5,'o');dot(g,33,4,'z');for(let x=8;x<30;x+=3)dot(g,x,5,'x');for(const[x,o]of[[12,0],[16,1],[25,0],[28,1]])for(let y=13;y<16;y++)dot(g,x+(f===1&&o?1:0),y,'x');return spr(outline(g))}),
 hippo:()=>frames(3,f=>{const g=grid(50,32),R=['a','u','r'];ell(g,20,16,17,10.5,R);ell(g,38,13,8,7,R);dot(g,34,5,'r');dot(g,35,5,'P');dot(g,39,5,'r');dot(g,40,9,'o');dot(g,40,8,'w');
  if(f===2){ell(g,43,8,6,3.4,R);ell(g,43,20,6,3,R);for(let x=38;x<48;x++)for(let y=11;y<18;y++)dot(g,x,y,'P');for(const x of[40,46]){dot(g,x,11,'w');dot(g,x,12,'w');dot(g,x,16,'w');dot(g,x,17,'w')}}else{ell(g,43,16,6,5,['u','r','P']);dot(g,46,13,'o');dot(g,43,13,'o');dot(g,41,20,'w');dot(g,45,20,'w')}
  for(const[x,o]of[[8,0],[14,1],[25,0],[30,1]])for(let y=25;y<31;y++)for(let i=0;i<4;i++)dot(g,x+i+(f===1&&o?1:0),y,i<1?'a':'u');dot(g,2,12,'a');dot(g,1,13,'a');return spr(outline(g))}),
 lionne:()=>felin4(0),lion:()=>felin4(1),
 marin:()=>trois({t:['1','S','L'],c:'Y',h:'h',barbe:1,plus:(g,f)=>{for(let x=8;x<19;x++){dot(g,x,4,'O');dot(g,x,3,'f')}for(let i=0;i<9;i++){dot(g,8+i*1.3,1-(i%2),'B');dot(g,8+i*1.3,2,'B')}ell(g,6,18,4.2,4.2,['T','O','Y']);dot(g,6,18,'w')}}),
 archer4:()=>trois({t:['O','f','Y'],c:'B',h:'o',plus:(g,f)=>{for(let y=1;y<5;y++)for(let x=9-(y>1?1:0);x<18+(y>1?1:0);x++)dot(g,x,y,y<3?'f':'O');dot(g,13,0,'B');dot(g,14,0,'B');for(const y of[15,17])for(let x=9;x<17;x+=2)dot(g,x,y,'O');for(let y=11;y<18;y++)dot(g,5,y,'T');dot(g,4,10,'w');dot(g,5,10,'B');dot(g,6,10,'w')}}),
 cheval:()=>frames(3,f=>{const g=grid(50,40),R=['h','H','t'];ell(g,20,20,14,7.5,R);for(let i=0;i<9;i++)ell(g,31+i*.8,17-i*1.2,4.6-i*.12,4.4-i*.12,R);ell(g,42,8,5.2,3.2,R);ell(g,45,10,3,2.2,R);dot(g,42,6,'o');dot(g,47,9,'o');dot(g,37,2,'H');dot(g,37,3,'H');dot(g,38,1,'H');
  for(let i=0;i<13;i++){dot(g,33-i*.2,5+i,'o');dot(g,32-i*.3,6+i,'o');dot(g,34-i*.1,4+i*.9,'h')}for(let i=0;i<11;i++){dot(g,6-i*.3,16+i,'o');dot(g,5-i*.4,17+i,'h')}for(let y=12;y<27;y++)dot(g,28,y,'Y');for(let x=39;x<46;x++)dot(g,x,11,'B');dot(g,35,1,'B');dot(g,36,0,'B');dot(g,35,0,'Y');
  const J=f===2?[[8,-5],[12,-3],[27,4],[31,6]]:f?[[9,2],[13,-2],[27,2],[31,-2]]:[[9,-1],[13,2],[27,-2],[31,2]];for(const[x,q]of J)for(let y=26;y<38;y++){const k=(y-26)/11;dot(g,x+q*k,y,y>35?'o':'H');dot(g,x+1+q*k,y,y>35?'o':'h');dot(g,x+2+q*k,y,y>35?'o':'h')}return spr(outline(g))})};
// lion et lionne : même corps ; la crinière en plus pour le mâle. Image 2 : ramassé
function felin4(male){return frames(3,f=>{const g=grid(38,26),R=['O','f','Y'],dy=f===2?4:0;ell(g,15,14+dy,11,5.4-dy*.3,R);if(male){ell(g,27,11+dy,8,8,['s','s','t']);ell(g,28.5,11.5+dy,4.6,4.6,R)}else{ell(g,27,11+dy,5,4.8,R);dot(g,24,6+dy,'f');dot(g,29,6+dy,'f')}
 dot(g,28,10+dy,'o');dot(g,31,10+dy,'o');ell(g,31,13+dy,2.2,1.7,['Y','F','F']);dot(g,32,12+dy,'o');for(let i=0;i<8;i++)dot(g,4-i*.5,12+dy-i*.9,'f');dot(g,0,5+dy,'s');dot(g,0,4+dy,'s');dot(g,1,4+dy,'s');
 if(f<2)for(const[x,o]of[[7,0],[11,1],[20,0],[24,1]])for(let y=18;y<25;y++){dot(g,x+(f&&o?1:0),y,'O');dot(g,x+1+(f&&o?1:0),y,'f')}else for(const x of[9,24])for(let i=0;i<5;i++)dot(g,x+i,22,'O');return spr(outline(g))})}
for(const k in DESSINS4)Object.defineProperty(ART,k,{configurable:true,get(){const v=DESSINS4[k]();Object.defineProperty(ART,k,{value:v});return v}});
const alerte4=(e,y)=>{if((T*8|0)%2)txt('!',e.x,e.y-y,'Y',8)};
function bete4(e,hit,im,w,dy=3){shadow(e.x,e.y+1,w,.3);if(hit)return;X.save();X.translate(e.x|0,e.y|0);if(e.face<0)X.scale(-1,1);X.drawImage(im,-im.width/2|0,-im.height+dy);X.restore()}
function vie4(e,h,w=44){X.fillStyle=P['0'];X.fillRect(e.x-w/2|0,e.y-h|0,w,4);X.fillStyle=P.B;X.fillRect(e.x-w/2+1|0,e.y-h+1|0,(w-2)*Math.max(0,e.hp)/e.max|0,2)}
function trait4(e,L){if(!(T*8|0)%2||e.ang===undefined)return;X.globalAlpha=.4;X.strokeStyle=P.B;X.lineWidth=2;X.setLineDash([5,5]);X.beginPath();X.moveTo(e.x,e.y-8);X.lineTo(e.x+Math.cos(e.ang)*L,e.y-8+Math.sin(e.ang)*L);X.stroke();X.setLineDash([]);X.lineWidth=1;X.globalAlpha=1}
// arc de guerre, tendu quand il vise
function arc4(x,y,ang,tendu){X.save();X.translate(x|0,y|0);X.rotate(ang);X.lineWidth=4;X.strokeStyle=P.o;X.beginPath();X.arc(-4,0,10,-1.15,1.15);X.stroke();X.lineWidth=2;X.strokeStyle='#d8923a';X.stroke();X.lineWidth=1;X.strokeStyle=P.w;X.beginPath();X.moveTo(0,-9);X.lineTo(tendu?-7:0,0);X.lineTo(0,9);X.stroke();if(tendu)arrowShape('arc');X.restore()}
// caisse du char : roue à rayons, panneau de bronze. chute : renversé
function charDraw(x,y,face,chute,roule){X.save();X.translate(x|0,y|0);if(face<0)X.scale(-1,1);if(chute){shadowLocal(40);X.translate(0,-6);X.rotate(-1.25)}
 F3('o',-13,-20,26,14);F3('#a8622a',-12,-19,24,12);F3('#d8923a',-12,-19,24,3);F3('#ffd98a',-12,-19,24,1);for(const i of[-8,0,8]){F3('#d8923a',i-1,-14,4,4);F3('#ffe9b0',i,-13,1,1)}F3('o',10,-26,4,20);F3('#d8923a',11,-25,2,18);
 X.lineWidth=5;X.strokeStyle=P.o;X.beginPath();X.arc(-1,-6,8,0,7);X.stroke();X.lineWidth=3;X.strokeStyle='#8a5a2c';X.stroke();X.lineWidth=1;X.strokeStyle='#d8923a';const a=(roule||0)*8;for(let i=0;i<3;i++){const c=Math.cos(a+i*1.047)*7,s=Math.sin(a+i*1.047)*7;X.beginPath();X.moveTo(-1-c,-6-s);X.lineTo(-1+c,-6+s);X.stroke()}F3('Y',-2,-7,3,3);X.restore()}
const shadowLocal=w=>shadow(0,2,w,.3);
Object.assign(DESSIN_ENNEMI,{
 scorpion(e,hit){bete4(e,hit,art('scorpion')[e.ai==='walk'?(T*8|0)%2:0],16);if(!hit&&e.ai==='crouch'){alerte4(e,26);X.fillStyle='#7dff6a';X.fillRect(e.x+e.face*-1|0,e.y-14|0,2,2)}},
 cobra(e,hit){bete4(e,hit,art('cobra')[e.ai==='crouch'||e.ai==='repos'?2:(T*5|0)%2],16);if(!hit&&e.ai==='crouch'){alerte4(e,32);if(!e.pres)trait4(e,60)}},
 croco(e,hit){if(e.sous){for(let i=0;i<3;i++){const k=(T*1.6+i*.33+e.ph)%1;X.globalAlpha=1-k;X.strokeStyle='#e8fbff';X.lineWidth=1;X.beginPath();X.arc(e.x-8+i*8,e.y-2-k*8,1.5+k*2,0,7);X.stroke();X.globalAlpha=1}return}
  const eau=e.y>NIL_Y+6,im=art('croco')[e.ai==='bond'||e.ai==='guette'&&e.aiT<.35?2:e.ai==='retour'?(T*6|0)%2:0];X.save();if(eau){X.beginPath();X.rect(0,0,W,e.y-3);X.clip()}bete4(e,hit,im,eau?1:36);X.restore();if(eau){X.fillStyle='#d8f4ff';X.fillRect(e.x-20|0,e.y-4|0,40,1)}if(e.ai==='guette'){alerte4(e,24);if(e.aiT<.7)trait4(e,130)}},
 hippo(e,hit){const eau=S.mer&&e.x>S.mer+6;X.save();if(eau){X.beginPath();X.rect(0,0,W,e.y-4);X.clip()}bete4(e,hit,art('hippo')[e.ai==='crouch'?2:e.ai==='charge'?(T*9|0)%2:e.ai==='walk'?(T*4|0)%2:0],eau?1:38);X.restore();if(eau){X.fillStyle='#d8f4ff';X.fillRect(e.x-20|0,e.y-5|0,40,1)}if(!hit){if(e.ai==='crouch')trait4(e,170);vie4(e,38)}},
 lionne(e,hit){bete4(e,hit,art('lionne')[e.ai==='crouch'?2:(T*7|0)%2],26);if(!hit&&e.ai==='crouch')alerte4(e,30)},
 lion(e,hit){if(e.ai==='rugit'){const R=BP('lion','rugit',3)*24,k=1-clamp(e.aiT/.9,0,1);X.globalAlpha=.18+.2*k;X.fillStyle='#ff8a2a';X.beginPath();X.ellipse(e.x,e.y,R*k,R*k,0,0,7);X.fill();X.globalAlpha=.8;X.strokeStyle='#ff8a2a';X.lineWidth=2;X.beginPath();X.arc(e.x,e.y,R,0,7);X.stroke();X.lineWidth=1;X.globalAlpha=1}
  bete4(e,hit,art('lion')[e.ai==='crouch'?2:e.ai==='walk'||e.ai==='bond'?(T*6|0)%2:0],30);if(!hit){if(e.ai==='crouch')alerte4(e,40);if(e.ai==='rugit')txt('GRRR',e.x,e.y-42,'f',8);vie4(e,32,34)}},
 marin(e,hit){shadow(e.x,e.y+1,16,.3);if(hit)return;const tir=e.n%2;humainDraw('marin',e.ai==='frappe'&&!tir?2:e.ai==='walk'?(T*5|0)%2:0,e.x,e.y,e.face);if(tir)arc4(e.x+e.face*8,e.y-9,e.ai==='crouch'?e.ang:e.face<0?Math.PI:0,e.ai==='crouch');else arme3('epee',e.x+e.face*7,e.y-9,geste3(e,'massue',e.ai),0);if(e.ai==='crouch')alerte4(e,37)},
 cheval(e,hit){const bouge=e.ai==='charge'||e.parti,cx=clamp(e.x-e.face*36,FL.x0-30*!!e.parti*9,FL.x1+30*!!e.parti*9);shadow(cx,e.y+1,30,.3);X.strokeStyle=P.o;X.lineWidth=4;X.beginPath();X.moveTo(cx+e.face*12,e.y-10);X.lineTo(e.x-e.face*4,e.y-15);X.stroke();X.strokeStyle='#8a5a2c';X.lineWidth=2;X.stroke();X.lineWidth=1;
  if(!S.en.some(q=>q.type==='archer4'&&q.monte))charDraw(cx,e.y,e.face,false,bouge?T:0);
  bete4(e,hit,art('cheval')[e.ai==='crouch'&&e.aiT<.4?2:bouge?(T*10|0)%2:e.ai==='walk'?(T*4|0)%2:0],40);if(e.parti)return;if(e.ai==='charge'&&Math.random()<.3)puff(e.x-e.face*20,e.y,'j',1);if(!hit){if(e.ai==='crouch')trait4(e,240);vie4(e,44)}},
 archer4(e,hit){const c=e.monte&&e.char;if(!c)shadow(e.x,e.y+1,16,.3);const y=e.y-(c?9:0);if(!hit){humainDraw('archer4',e.ai==='walk'&&!c?(T*5|0)%2:0,e.x,y,e.face);const vise=c?c.ai==='charge':e.ai==='crouch';arc4(e.x+e.face*8,y-9,e.ang||0,vise)}if(c)charDraw(e.x,e.y,c.face,false,c.ai==='charge'?T:0);if(!hit){if(e.ai==='crouch')alerte4(e,37);vie4(e,c?46:36,26)}}});

// ---------- objets du décor ----------
function epaveDraw(){const x=EPAVE.x,y=EPAVE.y+6;shadow(x,y+2,74,.35);X.save();X.translate(x,y);X.rotate(-.06);for(let j=0;j<20;j++){const w=36-Math.max(0,j-6)*.9,c=j<3?'#c79a5c':j%5===0?'#5a3418':'#8a5a2c';F3('o',-w-1,-24+j,w*2+2,1);F3(c,-w,-24+j,w*2,1)}F3('#2a1508',-6,-17,13,8);F3('#160a04',-4,-16,9,6);
 F3('o',-41,-34,7,14);F3('#a0662e',-40,-33,5,12);F3('o',36,-32,6,12);F3('#a0662e',37,-31,4,10);F3('o',4,-42,5,20);F3('#8a5a2c',5,-41,3,18);F3('#e8dcc0',9,-40,13,3);F3('#cbbd9c',9,-37,9,2);X.restore()}
function cageDraw(){const x=CAGE.x+(S.criT>0?Math.sin(T*40):0),y=CAGE.y;shadow(x,y+2,28,.3);F3('o',x-13,y-22,27,24);F3('#241a10',x-12,y-21,25,22);X.drawImage(lionSpr()[(T*2|0)%2],x-8|0,y-13|0);for(let i=0;i<5;i++)F3('#a0662e',x-12+i*6,y-21,2,22);F3('#c79a5c',x-13,y-23,27,3);F3('#6a3e1a',x-13,y-1,27,3);
 if(S.criT>0)txt('miaou',x,y-46-(1.4-S.criT)*6,'Y',8)}
function bateauDraw(){const k=S.bateau||0;if(k<=0)return;const x=W+46-k*58,y=150;X.save();X.translate(x|0,y+Math.sin(T*2)|0);
 for(let j=0;j<26;j++){const w=15+Math.sin(j/25*Math.PI)*8;F3('o',-w-1,-54+j*4,w*2+2,4);F3(j%2?'#7a4a24':'#8a5a2c',-w,-54+j*4,w*2,4)}F3('#4a2c14',-14,-40,28,76);for(let j=0;j<6;j++)F3('#a0662e',-14,-36+j*13,28,3);F3('o',-3,-26,6,50);F3('#a0662e',-2,-25,4,48);F3('o',-19,-20,9,42);F3('#f0ead0',-18,-19,7,40);for(let j=0;j<4;j++)F3('#c23a2a',-18,-15+j*11,7,4);for(let j=0;j<4;j++){F3('o',-22,-34+j*20,7,8);F3('Y',-21,-33+j*20,5,6)}X.restore()}
// porte de bronze entre G2 et M2, fermée jusqu'à la mort du boss
function porte4(x){F3('o',x-2,138,16,44);F3('#8a5a2c',x-1,139,14,42);for(let i=0;i<3;i++)F3('#d8923a',x+i*5-1,140,3,40);for(const y of[144,158,172]){F3('#d8923a',x-1,y,14,4);F3('#ffe9b0',x+1,y+1,2,1);F3('#ffe9b0',x+9,y+1,2,1)}}
// eau animée : x0..x1, y0..y1 ; bord = côté de l'écume
function eau4(x0,y0,x1,y1,bord,c='#2f7fb0',c2='#4a9cc8'){F3(c,x0,y0,x1-x0,y1-y0);for(let i=0;i<(x1-x0)*(y1-y0)/260;i++){const x=x0+((i*53+Math.sin(T*.8+i)*5)%(x1-x0)+(x1-x0))%(x1-x0),y=y0+(i*37)%(y1-y0);F3(i%3?c2:'#8fd0e8',x,y,Math.min(7,x1-x),1)}
 if(bord==='G')for(let y=y0;y<y1;y+=3){const o=Math.sin(y*.09+T*1.6)*3;F3('#c9ecf6',x0-3+o,y,6,3);F3('#ffffff',x0-4+o,y,2,3)}
 else for(let x=x0;x<x1;x+=3){const o=Math.sin(x*.09+T*1.6)*2;F3('#bfe4c8',x,y0-2+o,3,4);F3('#ffffff',x,y0-3+o,3,1)}}
const sous3=C1.sous,sur3=C1.sur;
C1.sous=function(){sous3();if(C1.ch!==4)return;const id=C1.cur;
 if(id==='D2'){// rocher de la grotte, puis la mer par-dessus
  X.fillStyle=P.o;X.beginPath();X.ellipse(GROTTE.x+10,GROTTE.y-8,31,25,0,0,7);X.fill();X.fillStyle='#6a6258';X.beginPath();X.ellipse(GROTTE.x+10,GROTTE.y-8,29,23,0,0,7);X.fill();X.fillStyle='#8a8276';X.beginPath();X.ellipse(GROTTE.x+4,GROTTE.y-16,17,10,0,0,7);X.fill();
  X.fillStyle='#0a0f14';X.beginPath();X.ellipse(GROTTE.x,GROTTE.y-1,11,9,0,0,7);X.fill();F3('#3f7a4a',GROTTE.x-14,GROTTE.y+8,30,3);
  if(S.mer>MER.D2+4){X.globalAlpha=.25;F3('#5a4a30',MER.D2,56,S.mer-MER.D2,208);X.globalAlpha=1}
  eau4(S.mer,54,W,264,'G');if(S.mer<GROTTE.x)for(let i=0;i<3;i++){const k=(T*.7+i*.33)%1;X.globalAlpha=(1-k)*.9;X.strokeStyle='#ffffff';X.beginPath();X.arc(GROTTE.x-6+i*6,GROTTE.y-k*10,1.5+k*2,0,7);X.stroke();X.globalAlpha=1}bateauDraw()}
 if(id==='D3')eau4(S.mer,54,W,264,'G');
 if(id==='M3')eau4(0,NIL_Y,W,264,'H','#3a7f78','#56a090');
 if(!fini4('M2')){if(id==='G2')porte4(FL.x1+8);if(id==='M2')porte4(12)}
 for(const o of S.ondes||[]){const k=o.t/.55;X.globalAlpha=1-k*.7;X.strokeStyle='#fff3c8';X.lineWidth=4;X.beginPath();X.ellipse(o.x,o.y,o.r*k,o.r*k/1.3,0,0,7);X.stroke();X.strokeStyle='#a87c3c';X.lineWidth=1;X.stroke();X.globalAlpha=1}};
C1.sur=function(){sur3();const p=S.pet;if(p&&p.rugT>0){const k=1-p.rugT/.6,R=BP('bebe_lion','rugit_rayon',4)*24;X.globalAlpha=1-k;X.strokeStyle='#ffd84a';X.lineWidth=3;for(const q of[1,.7]){X.beginPath();X.arc(p.x,p.y-6,R*k*q,0,7);X.stroke()}X.lineWidth=1;X.globalAlpha=1;txt('grrr',p.x,p.y-28,'Y',8)}};

// ---------- décors ----------
function fond4(id){if(id==='G1')return steppe4();const o=canvasOf(W,H),g=o.getContext('2d'),r=rng(id.charCodeAt(0)*17+id.charCodeAt(1)),f=(c,x,y,w=1,h=1)=>{g.fillStyle=P[c]||c;g.fillRect(x|0,y|0,w,h)},k=CARTE4[id].k;
 const sol=(c,L,n=900)=>{f(c,0,0,W,H);for(let i=0;i<n;i++)f(L[(r()*L.length)|0],r()*W,56+r()*212,1+r()*3,1)};
 const tache=(c,n)=>{for(let i=0;i<n;i++){g.fillStyle=c;g.beginPath();g.ellipse(50+r()*280,80+r()*165,10+r()*20,3+r()*5,0,0,7);g.fill()}};
 const ciel=()=>{const L=['#7cc4e8','#8fd0ec','#a8dcf0','#c4e8f0','#e4f0dc'];L.forEach((c,i)=>f(c,0,i*10,W,10));f('#fff6c8',300,10,14,14);f('#fff6c8',298,12,18,10)};
 const dune=(y,a,c,c2,ph)=>{for(let x=0;x<W;x++){const t=y+Math.sin(x*.018+ph)*a+Math.sin(x*.041+ph*2)*a*.4;f(c,x,t,1,60-t);if(Math.cos(x*.018+ph)>0)f(c2,x,t,1,3)}};
 // parois de roche à gauche et à droite
 const paroi=(x0,c,cl,cf)=>{const d=x0<W/2;for(let y=52;y<266;y++){const w=24+Math.sin(y*.13+x0)*2+Math.sin(y*.37)*1.5;const x=d?0:W-w;f(c,x,y,w,1);f(d?cl:cf,d?w-3:x,y,3,1);f(P.o,d?w:x-1,y,1,1)}for(let i=0;i<26;i++){const y=54+r()*208;f(cf,x0+(d?0:4)+r()*16,y,5+r()*9,1)}};
 const lisiere=(c,c2)=>{for(let x=0;x<W;x+=2)f(r()<.5?c:c2,x,55+r()*3,2,3)};
 const palmier=(x,y,h)=>{for(let i=0;i<h;i++){const q=x+Math.sin(i*.06)*3;f('o',q-2,y-i,6,1);f(i%4?'#8a5f34':'#6a4522',q-1,y-i,4,1)}const tx=x+Math.sin(h*.06)*3+1,ty=y-h;for(let a=0;a<7;a++){const an=a/6*Math.PI+Math.PI,L=17;for(let i=0;i<L;i++){const px=tx+Math.cos(an)*i,py=ty+Math.sin(an)*i*.5+i*i*.045;f('#1e4a1c',px,py+1,3,3);f(a%2?'#4f9a34':'#6fb844',px,py,3,2)}}f('#c8662a',tx-2,ty+2,3,3);f('#c8662a',tx+2,ty+3,3,3)};
 const roseau=(x,y)=>{for(let i=0;i<5;i++){const h=9+r()*10;f('#3f7a2e',x+i*3,y-h,1,h);if(r()<.5){f('#7a4a24',x+i*3-1,y-h-3,3,5)}else f('#6fae48',x+i*3+1,y-h+2,1,5)}};
 const jarre=(x,y)=>{f('o',x-6,y-13,13,14);f('#b8683a',x-5,y-12,11,12);f('#d88a54',x-5,y-12,3,12);f('#7a3a1c',x-5,y-7,11,2);f('o',x-4,y-16,9,3);f('#241208',x-3,y-15,7,2)};
 if(k==='SCORP'){sol('#d8b46a',['#c9a257','#e6c680','#b98f48']);ciel();dune(30,5,'#e8cc88','#f4e0a4',1);// pyramides au loin
  for(const[x,h]of[[92,34],[150,22]])for(let j=0;j<h;j++){f('#cfa65a',x-j,46-h+j,j,1);f('#a87f3e',x,46-h+j,j,1)}dune(44,4,'#dcb870','#eccf8c',3);lisiere('#c9a257','#b98f48');tache('#ccA65c',9);for(let i=0;i<22;i++){const x=40+r()*290,y=80+r()*170;f('#c49a50',x,y,16+r()*18,1);f('#ecd090',x+2,y+1,14,1)}
  paroi(0,'#a8783c','#c8985a','#855a28');paroi(W-1,'#a8783c','#c8985a','#855a28');for(const[x,y]of[[70,214],[300,150]]){f('w',x,y,14,2);for(let i=0;i<4;i++)f('w',x+2+i*3,y-4,1,8);f('w',x+14,y-3,6,6);f('o',x+16,y-1,2,2)}for(const[x,y]of[[60,96],[322,240],[210,240]])for(let i=0;i<7;i++)f('#8a7a3a',x+i,y-Math.abs(3-i)-r()*4,1,5)}
 if(k==='COBRA'){sol('#cdb588',['#c0a676','#d8c398'],500);for(let y=62;y<264;y+=22)for(let x=26+((y/22|0)%2)*17;x<360;x+=34){f('#a68c5c',x,y,34,1);f('#a68c5c',x,y,1,22);f('#dcc8a0',x+1,y+1,32,1)}
  f('#b8935a',0,0,W,57);for(let i=0;i<300;i++)f(r()<.5?'#a88248':'#c8a56c',r()*W,r()*56,3,1);f('#8a6432',0,54,W,3);for(let x=0;x<W;x+=48)if(Math.abs(x+24-192)>30){f('o',x+13,0,22,57);f('#d8bc84',x+14,0,20,56);f('#efd9a8',x+15,0,5,56);f('#a88248',x+29,0,5,56);for(const y of[8,26,44]){f('#c23a2a',x+14,y,20,3);f('#2f6fb0',x+14,y+4,20,2)}}
  const hi=(x,y,n)=>{for(let i=0;i<n;i++){const c=['#c23a2a','#2f6fb0','#3b2414'][(r()*3)|0];f(c,x,y+i*9,5,1);f(c,x+(r()*3|0),y+i*9+2,1,4);if(r()<.5)f(c,x+3,y+i*9+3,3,2)}};for(let x=0;x<W;x+=48){hi(x+2,6,5);hi(x+38,6,5)}
  paroi(0,'#b8935a','#d8bc84','#8a6432');paroi(W-1,'#b8935a','#d8bc84','#8a6432');jarre(52,84);jarre(66,80);jarre(330,86);jarre(48,246);for(const x of[60,320]){f('o',x-1,228,4,14);f('#8a5a2c',x,229,2,12)}}
 if(k==='NIL'){sol('#b8a45c',['#a8944e','#c8b56e','#8aa04a']);ciel();dune(40,4,'#dcb870','#eccf8c',2);for(let y=0;y<34;y++)for(let i=0;i<W/3;i++)if(r()<.75*(1-Math.abs(y-10)/26))f(['#5a8a34','#6fa040','#4a7a2c'][(r()*3)|0],i*3,172+y,3,1);lisiere('#5a8a34','#6fa040');tache('#a08c4a',6);paroi(0,'#6a7a3a','#86984a','#4c5a26');paroi(W-1,'#6a7a3a','#86984a','#4c5a26');for(const[x,h]of[[44,34],[84,40],[262,38],[306,32],[346,40]])palmier(x,60,h);for(let i=0;i<16;i++)roseau(34+i*20+r()*8,NIL_Y+2)}
 if(k==='HIPPO'){sol('#c4b070',['#b49e5c','#d4c284','#9aa850']);ciel();dune(42,3,'#8aa04a','#a4b85c',1);lisiere('#6f9440','#86a84e');tache('#8a7a48',8);tache('#6f8a52',5);paroi(0,'#6a7a3a','#86984a','#4c5a26');for(const[x,h]of[[60,36],[120,30],[262,40]])palmier(x,60,h);for(let i=0;i<9;i++)roseau(276+r()*10,86+i*20)}
 if(k==='LIONS'){sol('#ecd79c',['#dcc484','#f6e6b8','#d0b674']);ciel();f('#2f7fb0',250,36,W,24);f('#4a9cc8',250,38,W,2);for(let x=0;x<262;x++){const t=16+Math.sin(x*.05)*5+Math.sin(x*.13)*3+(x>200?(x-200)*.6:0);f('#b88a50',x,t,1,60-t);f('#d8b074',x,t,1,3);if(x%9<2)f('#8f6634',x,t+6,1,48-t*.6)}lisiere('#d0b674','#dcc484');paroi(0,'#b88a50','#d8b074','#8f6634');for(let i=0;i<20;i++){const x=40+r()*240,y=80+r()*170;f('#d8c088',x,y,14+r()*16,1)}for(const[x,y]of[[200,96],[260,232],[60,120],[180,244]]){f('#f8b8a0',x,y,4,3);f('w',x+1,y,1,1)}for(const[x,y]of[[230,200],[140,88]]){f('#c8662a',x-3,y,8,2);f('#c8662a',x,y-3,2,8)}}
 if(k==='BOSS4'){sol('#c89a5c',['#b88848','#d8ac70','#a87c3e']);f('#9a5a34',0,0,W,57);for(let y=0;y<54;y+=9)for(let x=-((y/9|0)%2)*10;x<W;x+=20){f('#7a4222',x,y,20,1);f('#7a4222',x,y,1,9);f('#b87044',x+1,y+1,18,1)}for(let x=0;x<W;x+=24){f('o',x+2,0,16,8);f('#b87044',x+3,0,14,7)}f('#d8923a',0,48,W,5);f('#ffd98a',0,48,W,1);
  for(const x of[60,120,264,324]){f('o',x-11,8,22,34);f('#2f6fb0',x-10,9,20,32);f('#d8923a',x-10,9,20,2);f('Y',x-5,20,10,10);f('#2f6fb0',x-3,22,6,6);for(let i=0;i<5;i++)f('#d8923a',x-10+i*4,41,3,3)}lisiere('#a87c3e','#b88848');paroi(0,'#9a5a34','#b87044','#6e3a1c');paroi(W-1,'#9a5a34','#b87044','#6e3a1c');
  // piste usée par les roues
  for(const[a,w,c]of[[0,16,'#b88848'],[-7,2,'#96692f'],[7,2,'#96692f']]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.ellipse(192,162,120+a,66+a,0,0,7);g.stroke()}}
 if(k==='GROT4'){g.drawImage(caveRoom(),0,0);g.fillStyle='rgba(30,110,150,.38)';g.fillRect(0,0,W,264);g.fillStyle='#2b2824';g.fillRect(80,16,80,48);for(let i=0;i<120;i++)f(r()<.5?'#3a4a52':'#24343c',80+r()*78,16+r()*46,3,1);for(let i=0;i<9;i++){const x=46+r()*290,y=84+r()*160;g.fillStyle='rgba(110,210,235,.35)';g.beginPath();g.ellipse(x,y,14+r()*14,4+r()*4,0,0,7);g.fill()}for(const[x,y]of[[70,100],[310,230],[320,96]]){f('#c8662a',x-4,y,10,3);f('#c8662a',x,y-4,3,10)}
  f('o',252,86,58,20);f('#6a3e1a',253,87,56,18);for(let i=0;i<5;i++)f('#4a2a12',256+i*11,87,2,18);f('#a0662e',253,87,56,2)}
 f(P['0'],0,264,W,24);return o}
// steppe du départ : l'herbe dorée du chapitre 3, avec des tertres et des pierres levées à l'horizon
function steppe4(){const o=dore(room('plain')),g=o.getContext('2d'),r=rng(77),f=(c,x,y,w=1,h=1)=>{g.fillStyle=c;g.fillRect(x|0,y|0,w,h)};
 for(const[c0,w,h]of[[90,56,26],[280,66,30]])for(let x=-w;x<w;x++){const t=Math.cos(x/w*1.57)*h;f('#2a1508',c0+x,56-t-1,1,1);f(x<0?'#a8b23c':'#7f8c2c',c0+x,56-t,1,t);if(r()<.4)f('#c8cc5a',c0+x,56-t+r()*t,1,2)}
 for(const x of[80,90,100,270,282]){f('#2a1508',x-3,18+(x%3)*2,8,16);f('#c0bcb0',x-2,19+(x%3)*2,6,15);f('#8e8a80',x+2,19+(x%3)*2,2,15)}return o}
