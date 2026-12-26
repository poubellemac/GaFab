// ===================== MODULE CHAPITRE 3 : le néolithique (carte en H) =====================
// À charger après chapitre1.js et ennemis.js : même moteur de salles (C1), autre carte, 5 nouveaux ennemis et un boss.
// Cahier qui fait foi : cahier/chapitre3.md. Départ en D1 (en bas à droite), boss en G3 (en haut à gauche).
// Passage secret : un rocher gravé à pousser en D3, qui mène en G1 (et retour).
Object.assign(CARTE3,{
 D1:{n:'Le campement abandonné',k:'CHIENS',ex:{U:'D2'}},
 D2:{n:'Les champs de blé',k:'SANGL',ex:{D:'D1',U:'D3',L:'M2'}},
 D3:{n:'Le pré de l\'aurochs',k:'AUROCHS',ex:{D:'D2'}},
 M2:{n:'Le village pillé',k:'TRIBU',ex:{R:'D2',L:'G2'}},
 G2:{n:'La lisière',k:'MEUTE',ex:{R:'M2',U:'G3',D:'G1'}},
 G1:{n:'Le nid de vipères',k:'VIPER',ex:{U:'G2'}},
 G3:{n:'Le cercle de pierres',k:'BOSS3',ex:{D:'G2',U:'END'}}});
// type : [id bestiaire, rayon, hauteur du centre, PV, vitesse (GG), dégâts, gros ?]
Object.assign(ET,{chien:['chien_errant',7,6,3,.7,1],sanglier:['sanglier',9,7,8,.8,1],aurochs:['aurochs',18,14,25,.8,3,1],pillard:['pillard',9,11,6,.6,1],
 vipere:['vipere',6,3,2,.35,1],trio:['trio_neo',11,11,15,.6,2,1]});
Object.assign(AVOID,{chien:1,pillard:1,vipere:1,trio:1});
CHAPTERS[3]={id:3,name:'Chapitre 3',begin(){c1Begin(3)},next:{}};
OBJ[3]=[['time','Finir en moins de 12 min',s=>s.time<=720],['coins','Ramasser 100 pièces',s=>s.coins>=100],['secret','Trouver le passage secret',s=>s.secret],['anach','Anachronie : arme d\'une autre époque',s=>false]];
document.getElementById('ch3').onclick=()=>startChapter(3);

// ---------- ennemis de chaque salle ----------
Object.assign(SALLE_INIT,{
 CHIENS(){S.waves=[3,4,5];S.wtype='chien'},
 SANGL(){for(const[x,y]of loin3([[90,100],[290,100],[90,220],[200,130],[300,150]]).slice(0,3))S.en.push(mk('sanglier',x,y))},
 AUROCHS(){S.en.push(mk('aurochs',150,110));say('Un aurochs ! Il charge deux fois de suite, puis il souffle.',2.5)},
 TRIBU(){S.waves=[2,3,4];S.wtype='pillard'},
 MEUTE(){const L=loin3([[80,100],[300,100],[80,220],[300,220],[192,110],[192,215]]);S.en.push(mk('ours',...L[0]));L.slice(1,5).forEach(([x,y],i)=>S.en.push(mk('loup',x,y,{n:i})))},
 VIPER(){S.waves=[3,4,5];S.wtype='vipere'},
 BOSS3(){const e=mk('trio',192,104);e.boss=1;const pv=Math.max(1,Math.round(e.hp/3));e.hp=e.max=pv*3;e.m=['guerrier','lanceur','sorcier'].map(role=>({role,hp:pv,max:pv}));e.encaisse=trioTouche;S.en.push(e);say('Trois guerriers d\'une même tribu, l\'un sur l\'autre !',2.5)}});
// places assez loin de Gron Gron (règle absolue : jamais à moins de 2,5 GG)
const loin3=L=>L.filter(([x,y])=>farFrom(x,y));

// ---------- passage secret D3 <-> G1 ----------
const TROU3={D3:{x:300,y:100},G1:{x:70,y:226}};
// appelé à chaque construction de salle : pose le rocher gravé (sur le trou, ou à côté si le passage est ouvert)
function passage3(){const t=TROU3[C1.cur];if(!t)return;S.rocks=S.rocks.filter(k=>Math.hypot(k.x-t.x,k.y-t.y)>52);
 const p=C1.pas&&(C1.pas[C1.cur]||{x:t.x+(t.x<192?-26:26),y:t.y});S.rocks.push({x:p?p.x:t.x,y:p?p.y:t.y,r:12,v:0,grave:1});S.verrou=true}
function passageStep(h,dt){if(C1.ch!==3)return;const t=TROU3[C1.cur];if(!t)return;const k=S.rocks.find(q=>q.grave);
 if(S.glisse){const g=S.glisse;g.t+=dt;const q=Math.min(1,g.t/.6);k.x=lerp(g.x0,g.x1,q);k.y=lerp(g.y0,g.y1,q);if(q>=1){S.glisse=null;C1.pas={[C1.cur]:{x:g.x1,y:g.y1}};S.verrou=true;say('Le rocher cachait un passage !',2.5);beep(500,.15,'triangle',.05,900)}return}
 if(!C1.pas){// pousser le rocher : rester appuyé contre lui une demi-seconde
  const m=S.open&&h.z<6&&moveVec(),dx=k.x-h.x,dy=k.y-h.y,d=Math.hypot(dx,dy)||1;
  if(m&&d<k.r+10&&(m[0]*dx+m[1]*dy)/d>.6){S.pousse=(S.pousse||0)+dt;if(S.pousse>.5){let[ux,uy]=DIRS[dir4(dx,dy)];const x1=clamp(k.x+ux*28,FL.x0+10,FL.x1-10),y1=clamp(k.y+uy*28,FL.y0+4,FL.y1-6);S.glisse={x0:k.x,y0:k.y,x1,y1,t:0};shake=.15;beep(70,.6,'sawtooth',.05,45)}}else S.pousse=0;return}
 const d=Math.hypot(h.x-t.x,h.y-t.y);if(d>24)S.verrou=false;
 if(!S.verrou&&S.open&&d<11&&h.z<6){stats.secret=true;beep(200,.6,'sine',.05,60);if(S.pet&&S.pet.carry)gainCoin(S.pet.val);garderRochers();enterRoom(C1.cur==='D3'?'G1':'D3','P')}}

// ---------- projectiles et zones de ralentissement ----------
function trait(e,ang,genre,v,dmg){(S.traits=S.traits||[]).push({x:e.x+Math.cos(ang)*12,y:e.y-9+Math.sin(ang)*8,vx:Math.cos(ang)*v,vy:Math.sin(ang)*v,ang,genre,dmg,dist:0})}
function neoStep(h,dt){
 for(const s of S.traits||[]){s.x+=s.vx*dt;s.y+=s.vy*dt;s.dist+=Math.hypot(s.vx,s.vy)*dt;
  if(Math.hypot(h.x-s.x,h.y-6-s.y)<10&&h.z<10){s.dead=1;hurtHero(s.dmg)}
  else if(s.x<FL.x0-6||s.x>FL.x1+6||s.y<FL.y0-10||s.y>FL.y1+4||s.dist>330||S.rocks.some(k=>Math.hypot(k.x-s.x,k.y-s.y)<k.r)){s.dead=1;puff(s.x,s.y,s.genre==='sagaie'?'j':'r',4)}}
 if(S.traits)S.traits=S.traits.filter(s=>!s.dead);
 // zone du sorcier : elle se dessine d'abord (0,7 s), puis Gron Gron y marche deux fois moins vite. Un saut passe au-dessus.
 const f=1-clamp(BP('trio_neo','ralenti',50),0,95)/100;let lent=S.venin>0;/* piqûre de scorpion, rugissement (chapitre 4) */
 for(const z of S.zones||[]){z.t+=dt;if(z.t>.7&&h.z<6&&Math.hypot(h.x-z.x,(h.y-z.y)*1.4)<z.r)lent=true}
 if(S.zones)S.zones=S.zones.filter(z=>z.t<z.dur);
 if(lent&&S.av){const mx=h.x-S.av.x,my=h.y-S.av.y;if(Math.hypot(mx,my)<14){h.x=S.av.x+mx*f;h.y=S.av.y+my*f}}
 S.lent=lent;S.av={x:h.x,y:h.y};
 for(const p of S.soins||[]){p.t-=dt;p.y-=14*dt}if(S.soins)S.soins=S.soins.filter(p=>p.t>0);
 passageStep(h,dt)}
for(const k in CARTE3)ROOM_UP[CARTE3[k].k]=neoStep;

// ---------- comportement des ennemis ----------
// charge en ligne droite (sanglier, aurochs) : vise, fonce jusqu'au mur ; un rocher l'assomme. o.nb charges de suite, puis il souffle.
function charge3(e,dt,dx,dy,o){e.cdmg=e.ai==='charge'?e.dmg:0;
 if(e.ai==='walk'){e.x+=e.sp*.4*Math.cos(e.ph)*dt;e.y+=e.sp*.4*Math.sin(e.ph)*dt;e.face=Math.cos(e.ph)<0?-1:1;if(e.aiT<=0){e.ai='crouch';e.aiT=o.visee;e.nb=0}}
 else if(e.ai==='crouch'){e.face=dx<0?-1:1;if(e.aiT>.2)e.ang=Math.atan2(dy,dx);if(e.aiT<=0){e.ai='charge';e.aiT=2.5;beep(130,.35,'sawtooth',.05,60)}}
 else if(e.ai==='charge'){const v=e.sp*o.v,ux=Math.cos(e.ang),uy=Math.sin(e.ang);e.x+=ux*v*dt;e.y+=uy*v*dt;e.face=ux<0?-1:1;
  const k=S.rocks.find(k=>Math.hypot(k.x-e.x,k.y-e.y)<e.r+k.r+1);
  if(k){const l=Math.hypot(e.x-k.x,e.y-k.y)||1;e.x=k.x+(e.x-k.x)/l*(e.r+k.r+3);e.y=k.y+(e.y-k.y)/l*(e.r+k.r+3);e.ai='stun';e.aiT=e.dazed=o.etourdi;shake=.2;beep(60,.4,'square',.06,30)}
  else if(e.aiT<=0||e.x<=FL.x0+9||e.x>=FL.x1-9||e.y<=FL.y0+7||e.y>=FL.y1-1){e.nb++;if(e.nb<o.nb){e.ai='crouch';e.aiT=o.visee*.7}else{e.ai='stun';e.aiT=o.repos}}}
 else if(e.aiT<=0){e.ai='walk';e.aiT=.4+Math.random()*.6;e.ph=Math.random()*6.28}}
// un projectile peut-il passer entre l'ennemi et Gron Gron ? (à hauteur de tir, avec une marge autour des rochers)
const ligneLibre=(e,h)=>{const x0=e.x,y0=e.y-9,vx=h.x-x0,vy=h.y-6-y0,L=vx*vx+vy*vy||1;return !S.rocks.some(k=>{const t=clamp(((k.x-x0)*vx+(k.y-y0)*vy)/L,0,1);return Math.hypot(k.x-x0-vx*t,k.y-y0-vy*t)<k.r+4})};
const versHero=(e,dx,dy,d,v,dt)=>{e.x+=dx/d*v*dt;e.y+=dy/d*v*dt};
Object.assign(AI,{
 // chien errant : il tourne autour de Gron Gron, puis bondit
 chien(e,h,dt,dx,dy,d){e.face=dx<0?-1:1;if(!e.sens)e.sens=Math.random()<.5?-1:1;
  if(e.ai==='walk'){versHero(e,dx,dy,d,e.sp,dt);if(d<62){e.ai='tourne';e.aiT=.8+Math.random()}}
  else if(e.ai==='tourne'){e.x+=(-dy/d*e.sens+dx/d*(d-58)*.03)*e.sp*dt;e.y+=(dx/d*e.sens+dy/d*(d-58)*.03)*e.sp*dt;if(d>95)e.ai='walk';else if(e.aiT<=0){e.ai='crouch';e.aiT=.4;e.ang=Math.atan2(dy,dx)}}
  else if(e.ai==='crouch'){if(e.aiT<=0){e.ai='bond';e.aiT=.42;beep(380,.1,'square',.04,200)}}
  else if(e.ai==='bond'){e.x+=Math.cos(e.ang)*185*dt;e.y+=Math.sin(e.ang)*185*dt;if(e.aiT<=0){e.ai='recule';e.aiT=.6}}
  else{versHero(e,dx,dy,d,-e.sp*.6,dt);if(e.aiT<=0){e.ai='walk';e.sens=-e.sens}}},
 sanglier(e,h,dt,dx,dy,d){charge3(e,dt,dx,dy,{visee:BP('sanglier','visee',.7),v:3,nb:1,repos:.7,etourdi:BP('sanglier','etourdi',1.2)})},
 aurochs(e,h,dt,dx,dy,d){charge3(e,dt,dx,dy,{visee:BP('aurochs','visee',.9),v:3.2,nb:BP('aurochs','charges',2),repos:1.4,etourdi:BP('aurochs','etourdi',2)})},
 // pillard : un sur deux a une massue, l'autre une fronde et garde ses distances
 pillard(e,h,dt,dx,dy,d){e.face=dx<0?-1:1;e.fr=undefined;const tir=e.n%2;
  if(e.ai==='walk'){if(tir){const voit=ligneLibre(e,h);versHero(e,dx,dy,d,!voit||d>130?e.sp:d<85?-e.sp:0,dt);/* un rocher le gêne : il avance et le contourne */if(voit&&e.aiT<=0&&d<190){e.ai='crouch';e.aiT=BP(e.id,'visee',.7)}}
   else{versHero(e,dx,dy,d,e.sp,dt);if(d<32){e.ai='crouch';e.aiT=.4;e.ang=Math.atan2(dy,dx)}}}
  else if(e.ai==='crouch'){if(tir)e.ang=Math.atan2(dy,dx);if(e.aiT<=0){e.ai='frappe';e.aiT=.25;if(tir){trait(e,e.ang,e.type==='marin'?'fleche':'caillou',150,e.dmg);beep(500,.1,'triangle',.05,260)}
    else{beep(200,.12,'triangle',.06,80);if(d<36&&h.z<8&&(dx*Math.cos(e.ang)+dy*Math.sin(e.ang))/d>.3)hurtHero(e.dmg)}}}
  else if(e.ai==='frappe'){e.fr=2;if(e.aiT<=0){e.ai=tir?'walk':'repos';e.aiT=tir?1.3+Math.random()*.6:.8}}
  else{versHero(e,dx,dy,d,-e.sp*.5,dt);if(e.aiT<=0)e.ai='walk'}},
 // vipère : lente, presque cachée dans l'herbe ; elle se tend, puis mord d'un bond
 vipere(e,h,dt,dx,dy,d){e.face=dx<0?-1:1;
  if(e.ai==='walk'){const w=Math.sin(T*4+e.ph)*.8;e.x+=(dx/d-dy/d*w)*e.sp*dt;e.y+=(dy/d+dx/d*w)*e.sp*dt;if(d<46){e.ai='crouch';e.aiT=.5;e.ang=Math.atan2(dy,dx);beep(2400,.3,'sawtooth',.012,1800)}}
  else if(e.ai==='crouch'){if(e.aiT<=0){e.ai='bond';e.aiT=.24}}
  else if(e.ai==='bond'){e.x+=Math.cos(e.ang)*200*dt;e.y+=Math.sin(e.ang)*200*dt;if(e.aiT<=0){e.ai='repos';e.aiT=.9}}
  else if(e.aiT<=0)e.ai='walk'},
 // ---------- boss : guerrier, lanceur et sorcier empilés ----------
 // e.m = la pile, de bas en haut. Celui du bas agit, puis grimpe tout en haut ; le suivant se retrouve en bas et agit à son tour.
 trio(e,h,dt,dx,dy,d){const b=e.m[0];if(!b)return;e.inv=Math.max(0,(e.inv||0)-dt);e.cdmg=1;if(e.ai!=='act'&&e.ai!=='aim')e.face=dx<0?-1:1;
  if(e.ai==='walk'){if(e.role!==b){e.role=b;e.aiT=b.role==='guerrier'?1.6:.5}
   if(b.role==='guerrier'||d>120)versHero(e,dx,dy,d,e.sp,dt);if(e.aiT<=0||b.role==='guerrier'&&d<44){e.ai='aim';e.aiT=b.role==='guerrier'?.5:BP('trio_neo','visee',.7);e.ang=Math.atan2(dy,dx);e.face=dx<0?-1:1}}
  else if(e.ai==='aim'){if(b.role==='lanceur'&&e.aiT>.2)e.ang=Math.atan2(dy,dx);if(e.aiT<=0){e.ai='act';e.aiT=.4;trioAgit(e,b,h,dx,dy,d)}}
  else if(e.ai==='act'){if(e.aiT<=0){if(e.m.length>1){e.m.push(e.m.shift());trioLache(e);e.ai='climb';e.aiT=.7;beep(260,.25,'triangle',.04,520)}else{e.ai='souffle';e.aiT=.9}}}
  else if(e.aiT<=0){e.ai='walk';e.role=null}}});
function trioAgit(e,b,h,dx,dy,d){
 if(b.role==='guerrier'){beep(420,.15,'triangle',.06,180);const c=(dx*Math.cos(e.ang)+dy*Math.sin(e.ang))/d;if(d<e.r+BP('trio_neo','portee_epee',1.6)*24&&c>.3&&h.z<8)hurtHero(BP('trio_neo','epee',2))}
 else if(b.role==='lanceur'){beep(300,.2,'sawtooth',.05,900);trait(e,e.ang,'sagaie',190,BP('trio_neo','lance',2))}
 else{// sorcier : il soigne le plus blessé une fois sur deux ; seul, il ne peut plus soigner
  const bl=e.m.filter(q=>q.hp<q.max).sort((p,q)=>p.hp-q.hp)[0];
  if(bl&&e.m.length>1&&!e.dejaSoin){e.dejaSoin=true;const n=Math.min(BP('trio_neo','soin',1),bl.max-bl.hp);bl.hp+=n;e.hp+=n;(S.soins=S.soins||[]).push({x:e.x,y:e.y-20-e.m.indexOf(bl)*18,t:1});beep(700,.3,'sine',.05,1300);say('Le sorcier soigne les siens !',1.5)}
  else{e.dejaSoin=false;(S.zones=S.zones||[]).push({x:h.x,y:h.y,r:BP('trio_neo','zone',2)*24,t:0,dur:BP('trio_neo','zone_duree',6)});beep(180,.5,'sine',.06,90)}}}
// ce qui est planté dans celui qui grimpe ou qui tombe retombe au sol : lance et flèches se ramassent
function trioLache(e){const x=clamp(e.x-e.face*16,FL.x0,FL.x1),y=clamp(e.y+4,FL.y0,FL.y1),L=S.lances||[];for(const sp of L)if(sp.stuck===e){sp.stuck=null;sp.x=x;sp.y=y}for(const a of S.arrows||[])if(a.stuck===e){a.stuck=null;a.fly=false;a.x=x;a.y=y}}
// chaque touche retire 1 PV à celui du bas, quelle que soit l'arme (décision de Gaël) ; puis 1 s de répit (il clignote) :
// sans ce répit, une arme rapide tue la pile avant qu'elle ait joué un seul tour
function trioTouche(e){if(!e.m.length)return 0;if(e.inv>0){beep(900,.04,'square',.02,600);return 0}e.inv=BP('trio_neo','repit',1);const b=e.m[0];b.hp--;
 if(b.hp<=0){e.m.shift();trioLache(e);C1.rs[C1.cur].corpses.push({type:b.role,x:e.x-e.face*14,y:e.y+2,face:e.face,couche:1});shake=.3;beep(110,.5,'sawtooth',.06,40);e.ai='chute';e.aiT=.6;e.role=null;
  if(e.m.length)say({guerrier:'Le guerrier',lanceur:'Le lanceur',sorcier:'Le sorcier'}[b.role]+' est tombé ! Il en reste '+e.m.length+'.',2)}
 return 1}

// ---------- dessins des ennemis ----------
// un humain du néolithique, tourné vers la droite. f : 0 et 1 marche, 2 bras levé
function humain3(f,o){const g=grid(26,28),L=f===1?[[8,1],[14,-1]]:[[8,0],[14,0]];
 if(!o.robe)for(const[x,d]of L)for(let y=21;y<27;y++){dot(g,x+(y>24?d:0),y,'K');dot(g,x+1+(y>24?d:0),y,'k');dot(g,x+2+(y>24?d:0),y,'k')}
 ell(g,12.5,17.5,6,o.robe?7:5.5,o.t);if(o.robe)for(let y=19;y<27;y++)for(let x=6-(y>23?1:0);x<20;x++)dot(g,x,y,x<9?o.t[2]:x>16?o.t[0]:o.t[1]);
 for(let x=8;x<18;x++)dot(g,x,19,o.c);
 ell(g,13,8,5.8,5.6,['K','k','k']);for(let y=2;y<9;y++)for(let x=6;x<20;x++)if(((x-13)/6.4)**2+((y-8)/6.4)**2<1&&(y<5||x<9))dot(g,x,y,(x*3+y)%5?o.h:'H');
 dot(g,14,8,'o');dot(g,17,8,'o');if(o.barbe)for(let x=12;x<19;x++)for(let y=11;y<14;y++)if(!(y===11&&x>14&&x<17))dot(g,x,y,o.h);
 if(f===2){for(let i=0;i<6;i++){dot(g,18+i,15-i*.5,'k');dot(g,18+i,16-i*.5,'K')}}else for(let y=14;y<20;y++){dot(g,18,y,'k');dot(g,19,y,'K')}
 for(let y=14;y<19;y++)dot(g,6,y,'K');o.plus&&o.plus(g,f);return spr(outline(g))}
const trois=o=>[0,1,2].map(f=>humain3(f,o));
const DESSINS3={
 chien:()=>frames(2,f=>{const g=grid(22,15),R=['T','t','j'];ell(g,9,7.5,6.5,3.2,R);ell(g,17,5.5,3.4,3,R);dot(g,15,2,'T');dot(g,15,3,'T');dot(g,18,2,'T');for(let i=0;i<3;i++)dot(g,20+(i>1?0:i),6+(i>1?1:0),'t');dot(g,21,6,'o');dot(g,18,5,'o');
  for(let i=0;i<5;i++)dot(g,2-i*.3,6-i,'t');for(const[x,o]of[[4,0],[7,1],[12,0],[15,1]])for(let y=10;y<14;y++)dot(g,x+(f&&o?1:0),y,'T');return spr(outline(g))}),
 sanglier:()=>frames(2,f=>{const g=grid(28,20),R=['o','h','H'];ell(g,12,10,9.5,6,R);ell(g,21,11,5,4.2,R);for(let i=0;i<14;i++)dot(g,4+i,4+(i%2)-(i>3&&i<11?1:0),'N');for(let y=10;y<14;y++){dot(g,25,y,'K');dot(g,26,y,'K')}dot(g,24,14,'w');dot(g,25,13,'w');dot(g,25,12,'w');dot(g,22,9,'B');dot(g,18,6,'h');dot(g,19,5,'h');
  for(const[x,o]of[[6,0],[9,1],[15,0],[18,1]])for(let y=15;y<19;y++){dot(g,x+(f&&o?1:0),y,'N');dot(g,x+1+(f&&o?1:0),y,'N')}return spr(outline(g))}),
 aurochs:()=>frames(2,f=>{const g=grid(52,38),R=['o','h','n'];ell(g,20,18,17,10,R);ell(g,30,14,9,9,R);ell(g,41,17,6.5,6,R);ell(g,46,20,3.5,3,['n','j','j']);dot(g,48,19,'o');dot(g,43,15,'w');dot(g,44,15,'B');for(let i=0;i<26;i++)dot(g,8+i,9+((i*5)%3)*.5,'j');
  for(let i=0;i<9;i++){const x=39+i*.9,y=11-Math.sin(i*.3)*7;dot(g,x,y,'w');dot(g,x,y+1,'R');dot(g,x-4+i*.1,y+1,'R')}
  for(const[x,o]of[[8,0],[13,1],[28,0],[33,1]])for(let y=26;y<36;y++){const q=x+(f&&o?2:0);dot(g,q,y,'o');dot(g,q+1,y,'h');dot(g,q+2,y,'h')}for(let i=0;i<11;i++)dot(g,3-i*.2,14+i,'h');dot(g,1,25,'o');dot(g,2,25,'o');return spr(outline(g))}),
 vipere:()=>frames(2,f=>{const g=grid(24,11);for(let x=1;x<19;x++){const y=6+Math.sin(x*.75+f*1.6)*2.3;dot(g,x,y,'y');dot(g,x,y+1,x%4<2?'o':'z');dot(g,x,y+2,'x')}ell(g,20,5.5,2.8,2.2,['x','y','z']);dot(g,21,5,'Y');dot(g,23,6,'B');return spr(outline(g))}),
 pillard:()=>trois({t:['N','n','J'],c:'j',h:'h',barbe:1,plus:(g,f)=>{for(let x=8;x<18;x++)if(x%3)dot(g,x,7,'B')}}),
 guerrier:()=>trois({t:['T','t','f'],c:'o',h:'h',barbe:1,plus:(g,f)=>{for(let x=7;x<20;x++)dot(g,x,5,'B');ell(g,6,18,4.2,4.8,['N','n','j']);dot(g,6,18,'w')}}),
 lanceur:()=>trois({t:['y','z','V'],c:'n',h:'H',plus:(g,f)=>{for(let i=0;i<5;i++){dot(g,9-i*.5,3-i*.6,'w');dot(g,8-i*.5,4-i*.6,'B')}for(const x of[12,16])dot(g,x,10,'w')}}),
 sorcier:()=>trois({t:['a','b','c'],c:'Y',h:'d',barbe:1,robe:1,plus:(g,f)=>{for(const s of[-1,1])for(let i=0;i<5;i++){dot(g,13+s*(3+i),3-i*.7,'j');if(i===2)dot(g,13+s*(6+i),0,'j')}for(let x=8;x<19;x+=3)dot(g,x,23,'S')}})};
for(const k in DESSINS3)Object.defineProperty(ART,k,{configurable:true,get(){const v=DESSINS3[k]();Object.defineProperty(ART,k,{value:v});return v}});
const F3=(c,x,y,w,h)=>{X.fillStyle=P[c]||c;X.fillRect(x|0,y|0,w,h)};
// arme en main, dessinée par-dessus. k = 0 au repos, 1 quand le geste est fini
function arme3(genre,x,y,ang,k){X.save();X.translate(x|0,y|0);X.rotate(ang);
 if(genre==='epee'){F3('o',0,-2,8,4);F3('#7a4a24',1,-1,6,2);F3('o',7,-5,4,10);F3('#d8a63a',8,-4,2,8);F3('o',10,-3,22,6);F3('#e0a04a',10,-2,20,4);F3('#ffe0a0',10,-2,18,1)}
 else if(genre==='sagaie')weapon(-12,26,true);
 else if(genre==='massue'){F3('o',0,-2,14,4);F3('t',1,-1,12,2);F3('o',12,-5,11,10);F3('T',13,-4,9,8);F3('t',14,-4,3,3)}
 else if(genre==='fronde'){F3('t',0,0,14,1);F3('o',12,-3,6,6);F3('r',13,-2,4,4)}
 else{F3('o',-14,-2,30,4);F3('n',-13,-1,28,2);X.fillStyle=P.o;X.beginPath();X.arc(18,0,6,0,7);X.fill();X.fillStyle=k>0?'#8fe8ff':'#4aa8c8';X.beginPath();X.arc(18,0,5,0,7);X.fill();F3('w',16,-2,2,2)}
 X.restore()}
// geste : angle de l'arme selon l'état ; elle suit la visée pendant l'attaque
function geste3(e,genre,ai){const g=e.face<0;if(ai==='aim'||ai==='crouch')return genre==='sagaie'?e.ang:genre==='baton'?-Math.PI/2:e.ang+(g?1.9:-1.9);
 if(ai==='act'||ai==='frappe'){const k=1-clamp(e.aiT/(ai==='act'?.4:.25),0,1);return genre==='sagaie'?e.ang:genre==='baton'?-Math.PI/2+Math.sin(k*9)*.3:e.ang+(g?1.9-3.4*Math.min(1,k*2):-1.9+3.4*Math.min(1,k*2))}
 return genre==='baton'?-Math.PI/2:genre==='sagaie'?-Math.PI/2+(g?-.25:.25):g?-Math.PI/2-.5:-Math.PI/2+.5}
function humainDraw(type,fr,x,y,face){const im=art(type)[fr];X.save();X.translate(x|0,y|0);if(face<0)X.scale(-1,1);X.drawImage(im,-13,-25);X.restore()}
Object.assign(DESSIN_ENNEMI,{
 pillard(e,hit){shadow(e.x,e.y+1,16,.3);if(hit)return;const tir=e.n%2;humainDraw('pillard',e.ai==='frappe'?2:e.ai==='walk'?(T*5|0)%2:0,e.x,e.y,e.face);
  if(!(tir&&e.ai==='frappe'))arme3(tir?'fronde':'massue',e.x+e.face*7,e.y-9,tir&&e.ai==='crouch'?T*18:geste3(e,'massue',e.ai),0);if(e.ai==='crouch'&&(T*8|0)%2)txt('!',e.x,e.y-37,'Y',8)},
 vipere(e,hit){const up=e.ai==='crouch'?10:e.ai==='bond'?8:5;shadow(e.x,e.y+1,16,.3);if(hit)return;X.save();X.translate(e.x|0,e.y-up|0);if(e.face<0)X.scale(-1,1);if(e.ai==='crouch')X.rotate(-.25);X.drawImage(art('vipere')[(T*5|0)%2],-12,-8);X.restore();if(e.ai==='crouch'&&(T*8|0)%2)txt('!',e.x,e.y-28,'Y',8)},
 trio(e,hit){const n=e.m.length,ARM={guerrier:'epee',lanceur:'sagaie',sorcier:'baton'};shadow(e.x,e.y+1,24,.35);
  const k=e.ai==='climb'?1-clamp(e.aiT/.7,0,1):e.ai==='chute'?1-clamp(e.aiT/.35,0,1):1,q=k*k*(3-2*k);
  const rel=i=>{const top=e.ai==='climb'&&i===n-1&&n>1;if(top)return{x:e.x-e.face*Math.sin(q*Math.PI)*22,y:e.y-(n-1)*18*q};return{x:e.x+Math.sin(T*3+i)*(i?1:0),y:e.y-18*(e.ai==='climb'||e.ai==='chute'?i+1-q:i)}};
  // on dessine de haut en bas : la tête de chacun passe devant les jambes de celui qu'il porte
  for(let i=n-1;i>=0;i--){const m=e.m[i],p=rel(i),bas=i===0;if(bas&&(hit||e.inv>0&&(T*12|0)%2))continue;const act=bas&&(e.ai==='act'||e.ai==='aim');
   humainDraw(m.role,act&&e.ai==='act'?2:bas&&e.ai==='walk'?(T*5|0)%2:0,p.x,p.y,e.face);
   if(!(bas&&e.ai==='act'&&m.role==='lanceur'))arme3(ARM[m.role],p.x+e.face*8,p.y-9,geste3(e,ARM[m.role],bas?e.ai:'walk'),act?1:0);
}
  if(e.ai==='act'&&e.m[0].role==='guerrier'){X.globalAlpha=.4;X.strokeStyle=P.w;X.lineWidth=4;X.beginPath();X.arc(e.x,e.y-9,30,e.ang-1.2,e.ang+1.2);X.stroke();X.globalAlpha=1}
  if(e.ai==='aim'){if(e.m[0].role==='lanceur'){X.globalAlpha=.45;X.strokeStyle=P.B;X.lineWidth=2;X.setLineDash([5,5]);X.beginPath();X.moveTo(e.x,e.y-9);X.lineTo(e.x+Math.cos(e.ang)*220,e.y-9+Math.sin(e.ang)*220);X.stroke();X.setLineDash([]);X.lineWidth=1;X.globalAlpha=1}if((T*8|0)%2)txt('!',e.x+e.face*16,e.y-30,'Y',8)}
  // vie de chacun : 5 petites cases à côté de lui ; seul celui du bas est en rouge vif (c'est lui qu'on peut toucher)
  for(let i=0;i<n;i++){const p=rel(i),m=e.m[i],x=e.x-e.face*20-(e.face>0?m.max*4:0),y=p.y-14;X.globalAlpha=i?.65:1;F3('0',x-1,y-1,m.max*4+1,5);for(let j=0;j<m.max;j++)F3(j<m.hp?(i?'#a85a68':'B'):'u',x+j*4,y,3,3);X.globalAlpha=1}}});
// trait de visée des chargeurs
function visee3(e){if((e.type!=='sanglier'&&e.type!=='aurochs')||e.ai!=='crouch'||!(T*8|0)%2||e.ang===undefined)return;X.globalAlpha=.4;X.strokeStyle=P.B;X.lineWidth=2;X.setLineDash([5,5]);X.beginPath();X.moveTo(e.x,e.y-8);X.lineTo(e.x+Math.cos(e.ang)*170,e.y-8+Math.sin(e.ang)*170);X.stroke();X.setLineDash([]);X.lineWidth=1;X.globalAlpha=1}
function graveDraw(k){shadow(k.x,k.y+8,28,.3);X.drawImage(SPR.rock[0],k.x-15|0,k.y-14|0);X.strokeStyle='#3b2f28';X.lineWidth=1;X.beginPath();for(let a=0;a<11;a+=.4)X.lineTo(k.x+Math.cos(a)*(a*.6),k.y-3+Math.sin(a)*(a*.5));X.stroke()}

// ---------- calques : sous et sur les personnages ----------
C1.sous=function(){if(C1.ch!==3)return;const t=TROU3[C1.cur];
 if(t&&(C1.pas||S.glisse)){X.fillStyle=P['0'];X.beginPath();X.ellipse(t.x,t.y+3,13,7,0,0,7);X.fill();X.fillStyle='#3a2c20';X.beginPath();X.ellipse(t.x,t.y+2,11,5,0,0,7);X.fill();X.fillStyle=P['0'];X.beginPath();X.ellipse(t.x,t.y+4,9,4,0,0,7);X.fill()}
 for(const z of S.zones||[]){const on=z.t>.7,fin=Math.min(1,(z.dur-z.t)*2),q=Math.min(1,z.t/.7);X.globalAlpha=(on?.38:.18)*fin;X.fillStyle='#6a4ad8';X.beginPath();X.ellipse(z.x,z.y,z.r*q,z.r*q/1.4,0,0,7);X.fill();X.globalAlpha=.8*fin;X.strokeStyle=on?'#c9a8ff':'#8fe8ff';X.lineWidth=2;X.setLineDash(on?[]:[4,4]);X.beginPath();X.ellipse(z.x,z.y,z.r*q,z.r*q/1.4,0,0,7);X.stroke();X.setLineDash([]);X.lineWidth=1;
  if(on)for(let i=0;i<6;i++){const a=T*.8+i*1.05;F3('#e8d8ff',z.x+Math.cos(a)*z.r*.65,z.y+Math.sin(a)*z.r*.46,2,2)}X.globalAlpha=1}};
C1.sur=function(){if(!(C1.ch>=3))return;for(const e of S.en)visee3(e);
 for(const s of S.traits||[]){shadow(s.x,s.y+10,10,.25);if(s.genre==='sagaie'){X.save();X.translate(s.x|0,s.y|0);X.rotate(s.ang);weapon(-14,20,true);X.restore()}else if(s.genre==='fleche'){X.save();X.translate(s.x|0,s.y|0);X.rotate(s.ang);arrowShape('arc');X.restore()}else if(s.genre==='venin'){F3('o',s.x-3,s.y-3,7,7);F3('#7dff6a',s.x-2,s.y-2,5,5);F3('w',s.x-1,s.y-2,2,1);F3('#4fae3a',s.x-2-s.vx*.04,s.y-1-s.vy*.04,3,3)}else if(s.genre==='plume'){X.save();X.translate(s.x|0,s.y|0);X.rotate(s.ang);plumeShape();X.restore()}else{F3('o',s.x-3,s.y-3,6,6);F3('r',s.x-2,s.y-2,4,4);F3('w',s.x-2,s.y-2,1,1)}}
 for(const p of S.soins||[]){X.globalAlpha=Math.min(1,p.t*2);F3('o',p.x-5,p.y-2,11,5);F3('o',p.x-2,p.y-5,5,11);F3('#7dff6a',p.x-4,p.y-1,9,3);F3('#7dff6a',p.x-1,p.y-4,3,9);X.globalAlpha=1}
 if(S.lent&&state==='play')txt('ralenti',S.hero.x,S.hero.y-30,'S',8)};

// ---------- décors ----------
// herbe d'été : les verts tirent vers le doré
function dore(src){const o=canvasOf(src.width,src.height),g=o.getContext('2d');g.drawImage(src,0,0);const im=g.getImageData(0,0,o.width,o.height),d=im.data;for(let i=0;i<d.length;i+=4)if(d[i+3]&&d[i+1]>d[i]+6&&d[i+1]>d[i+2]){d[i]=Math.min(255,d[i]*1.3+20);d[i+1]=Math.min(255,d[i+1]*1.03+6);d[i+2]=d[i+2]*.8}g.putImageData(im,0,0);return o}
let herbe3C=null;const herbe3=()=>herbe3C||(herbe3C=dore(grassLayer()));
function fond3(id){const o=dore(room('plain')),g=o.getContext('2d'),r=rng(id.charCodeAt(0)*13+id.charCodeAt(1)),f=(c,x,y,w=1,h=1)=>{g.fillStyle=P[c]||c;g.fillRect(x|0,y|0,w,h)},k=CARTE3[id].k;
 const cadre=()=>{for(let i=0;i<90;i++)f(r()<.5?'q':'Q',r()*W,54+r()*5,2,2)};
 // maison longue : murs de torchis, toit de chaume
 const maison=(x,y,w,feu)=>{f('o',x-1,y+17,w+2,20);f('#b98f5e',x,y+18,w,18);for(let i=0;i<w*2;i++)f(r()<.5?'#a67c4c':'#cba574',x+r()*w,y+18+r()*18,2,1);for(let i=6;i<w-4;i+=12)f('N',x+i,y+18,2,18);f('o',x+w/2-6,y+22,12,15);f('#1d130b',x+w/2-5,y+23,10,14);
  for(let j=0;j<20;j++){const e=j*.35;f('o',x-7+(20-j)*.5-1,y+j,w+14-(20-j)+2,1);for(let i=x-7+(20-j)*.5;i<x+w+7-(20-j)*.5;i+=2)f(['#c79a3c','#dcb757','#a87c2c'][(r()*3)|0],i,y+j,2,1)}
  if(feu)for(let i=0;i<16;i++){const q=r()*w,l=3+r()*9;f('f',x+q,y+4-l,4,l+4);f('Y',x+q+1,y+5-l*.6,2,l*.6)}};
 const ble=(x,y,w,h)=>{f('#8a6a2c',x,y,w,h);for(let j=y+3;j<y+h;j+=4)for(let i=x;i<x+w;i+=2){f(r()<.5?'#e0b640':'#c99a2c',i,j-3-(r()*2|0),1,5);if(r()<.4)f('#f6dc7a',i,j-5,1,2)}};
 const cloture=(x,y,n)=>{for(let i=0;i<n;i++){f('o',x+i*12-1,y-9,5,13);f('n',x+i*12,y-8,3,11)}f('o',x,y-6,n*12-8,3);f('j',x,y-5,n*12-8,1)};
 const menhir=(x,y,w,h)=>{for(let j=0;j<h;j++){const q=j<w*.45?Math.sqrt(1-(1-j/(w*.45))**2):1,ww=w*q*(1-.12*(1-j/h));f('o',x-ww/2-1,y-h+j,ww+2,1);f('r',x-ww/2,y-h+j,ww,1);f('R',x-ww/2,y-h+j,ww*.3,1);f('u',x+ww*.22,y-h+j,ww*.28,1)}for(let i=0;i<h/3;i++)f('u',x-w*.3+r()*w*.5,y-h*.85+r()*h*.8,2,1);f('q',x-w/2-2,y-1,w+4,2)};
 const foyer=(x,y,vif)=>{for(let a=0;a<6.28;a+=.7)f('o',x+Math.cos(a)*11-3,y+Math.sin(a)*6-3,7,6),f('r',x+Math.cos(a)*11-2,y+Math.sin(a)*6-2,5,4);f('#2a1a10',x-8,y-3,16,7);f('N',x-6,y-1,12,2);if(vif){f('f',x-4,y-9,8,9);f('Y',x-2,y-5,4,5)}};
 const pot=(x,y)=>{f('o',x-4,y-7,9,8);f('#b8683a',x-3,y-6,7,6);f('#7a3a1c',x-3,y-4,7,1);f('o',x-3,y-9,7,2)};
 if(k==='CHIENS'){maison(40,16,66);maison(262,14,70);cadre();foyer(120,150);pot(142,146);pot(150,152);for(const[x,y]of[[100,140],[112,166]])f('w',x,y,6,2)}
 if(k==='SANGL'){cadre();ble(70,84,92,42);ble(214,182,104,44);cloture(70,136,7);maison(250,14,64)}
 if(k==='AUROCHS'){cadre();cloture(44,72,11);cloture(230,72,4);for(let i=0;i<9;i++)f('#7a5a30',60+r()*240,120+r()*110,7,2)}
 if(k==='TRIBU'){maison(24,16,74,1);maison(118,12,60);maison(212,14,68,1);maison(304,18,58);cadre();foyer(192,160,1);pot(230,110);pot(238,115);pot(120,214);for(let i=0;i<7;i++)f('#1d130b',60+r()*260,90+r()*140,9,2)}
 if(k==='MEUTE'){cadre();for(let i=0;i<5;i++){const x=70+r()*240,y=90+r()*140;f('o',x-7,y-5,15,9);f('n',x-6,y-4,13,7);f('j',x-4,y-3,9,3)}}
 if(k==='VIPER'){cadre();menhir(120,58,20,34);menhir(150,58,16,24)}
 if(k==='BOSS3'){for(const[x,w,h]of[[46,24,44],[84,20,36],[122,24,46],[262,24,46],[300,20,36],[338,24,44]])menhir(x,60,w,h);cadre();
  g.strokeStyle='#8a6a42';g.lineWidth=5;g.beginPath();g.ellipse(192,160,104,60,0,0,7);g.stroke();g.strokeStyle='#a98a5c';g.lineWidth=2;g.beginPath();g.ellipse(192,160,104,60,0,0,7);g.stroke();foyer(192,160)}
 return o}
