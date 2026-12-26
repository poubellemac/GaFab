// ===================== MODULE ARSENAL : lances, armes à feu, explosifs, bras alien, armures, compagnons de combat (v13) =====================
// À charger après moteur.js. Tous les tirs de ce module volent dans S.tirs, un seul moteur (tirsStep) et un seul dessin (tirsDraw).
// g = emplacement de l'arme : 'pierre' (arme de loin), 'lance', 'feu' (explosifs), 'bras' (bras alien).
// v = [dégâts, portée (GG), vitesse (1 = 70 px/s), cadence (s)] : valeurs de secours, les vraies sont dans bestiaire/donnees.js et l'armurerie.
// vol : droit (par défaut) ; lob = lancé en cloche jusqu'à la souris ; pose = C4 ; guide = suit l'ennemi ; ciel = tombe du ciel à l'endroit visé ; flamme.
// plombs = projectiles par tir, ev = éventail (radians), perce = traverse les ennemis, zone = rayon d'explosion (GG), feu = brûlure (dégâts/s), feu_duree (s).
const TIRS={
 arquebuse:{g:'pierre',n:'Arquebuse',v:[20,13.6,9,1.1],d:'balle',main:'long',son:'gros'},
 mousquet:{g:'pierre',n:'Mousquet',v:[21,14.3,10,.9],d:'balle',main:'long',son:'gros'},
 fusil_a_culasse:{g:'pierre',n:'F. culasse',v:[23,15,12,.7],d:'balle',main:'long',son:'fusil'},
 fusil_a_repetition:{g:'pierre',n:'F. répét.',v:[28,15.7,13,.45],d:'balle',main:'long',son:'fusil'},
 fusil_d_assaut:{g:'pierre',n:'F. assaut',v:[14,16,13,.13],ev:.05,d:'balle',main:'long',son:'rafale'},
 fusil_a_plasma:{g:'pierre',n:'F. plasma',v:[50,16,11,.4],perce:1,d:'plasma',main:'futur',son:'laser'},
 arbalete_de_poing:{g:'pierre',n:'Arb. poing',v:[12,10,7,.5],d:'carreau',main:'pistolet',son:'corde'},
 pistolet_a_silex:{g:'pierre',n:'Pist.silex',v:[18,9,9,.65],d:'balle',main:'pistolet',son:'gros'},
 revolver:{g:'pierre',n:'Revolver',v:[20,11,11,.4],d:'balle',main:'pistolet',son:'fusil'},
 pistolet_auto:{g:'pierre',n:'Pist. auto',v:[17,12,12,.22],d:'balle',main:'pistolet',son:'rafale'},
 pistolaser:{g:'pierre',n:'Pistolaser',v:[30,14,14,.25],perce:1,d:'laser',c:'#ff4f6a',main:'futur',son:'laser'},
 arbalete_a_repetition:{g:'pierre',n:'Arb. répét',v:[7,12,7,.25],d:'carreau',main:'long',son:'corde'},
 orgue_a_canons:{g:'pierre',n:'Orgue',v:[10,12,9,1.4],plombs:8,ev:.7,d:'balle',main:'tube',son:'gros'},
 gatling:{g:'pierre',n:'Gatling',v:[8,13,11,.12],ev:.1,d:'balle',main:'tube',son:'rafale'},
 mitraillette:{g:'pierre',n:'Mitraill.',v:[10,13,12,.1],ev:.12,d:'balle',main:'long',son:'rafale'},
 mitrailleuse_lourde:{g:'pierre',n:'Mitr. lour',v:[16,16,13,.12],ev:.07,d:'balle',main:'tube',son:'rafale'},
 cocktail_molotov:{g:'pierre',n:'Molotov',v:[20,8,3.5,1.2],vol:'lob',zone:2,feu:10,feu_duree:3,d:'bouteille',son:'lance'},
 lance_flammes:{g:'pierre',n:'L.-flammes',v:[5,4.5,4,.05],vol:'flamme',ev:.25,perce:1,d:'flamme',c:'#ff8a2a',main:'tube',son:'souffle'},
 jet_de_plasma:{g:'pierre',n:'Jet plasma',v:[9,5.5,5,.05],vol:'flamme',ev:.2,perce:1,d:'flamme',c:'#5fd8ff',main:'futur',son:'souffle'},
 tromblon:{g:'pierre',n:'Tromblon',v:[5,5,8,.9],plombs:6,ev:.7,d:'plomb',main:'long',son:'gros'},
 fusil_de_chasse:{g:'pierre',n:'F. chasse',v:[6,7,10,.8],plombs:7,ev:.45,d:'plomb',main:'long',son:'gros'},
 fusil_a_pompe:{g:'pierre',n:'F. pompe',v:[7,7,11,.7],plombs:8,ev:.5,d:'plomb',main:'long',son:'gros'},
 eclateur_a_energie:{g:'pierre',n:'Éclateur',v:[12,8,11,.6],plombs:7,ev:.5,d:'plasma',main:'futur',son:'laser'},
 bolas:{g:'pierre',n:'Bolas',v:[4,8,4,.7],d:'bolas',son:'lance'},
 // lances qui tirent : une seule balle, très forte, longue à recharger
 arbalete_lourde:{g:'lance',n:'Arb.lourde',v:[39,15,8,1.4],d:'carreau',main:'long',son:'corde'},
 arquebuse_a_croc:{g:'lance',n:'Arq. croc',v:[46,15,11,1.4],d:'balle',main:'long',son:'gros'},
 fusil_long_raye:{g:'lance',n:'Long rayé',v:[54,16,14,1.3],d:'balle',main:'long',son:'gros'},
 fusil_a_lunette:{g:'lance',n:'F. lunette',v:[64,24,18,1.2],perce:1,visee:1,d:'balle',main:'long',son:'gros'},
 railgun:{g:'lance',n:'Railgun',v:[76,30,34,1.2],perce:1,visee:1,mur:1,d:'laser',c:'#7fe3ff',main:'futur',son:'rail'},
 // feu et explosifs
 fleche_enflammee:{g:'feu',n:'Fl. enfl.',v:[6,9.5,4.5,.9],feu:2,feu_duree:3,d:'flechefeu',son:'corde'},
 fusee_chinoise:{g:'feu',n:'F. chinois',v:[7,10,4,1.2],zone:1.5,zig:1,d:'fusee',c:'#d8402f',son:'fusee'},
 fusee_congreve:{g:'feu',n:'Congreve',v:[10,11,5,1.2],zone:1.8,d:'fusee',c:'#8a5a33',son:'fusee'},
 roquette:{g:'feu',n:'Roquette',v:[14,12,7,1.1],zone:2,d:'fusee',c:'#5f7a3c',main:'tube',son:'fusee'},
 fusee_v2:{g:'feu',n:'Fusée V2',v:[24,16,1,2.5],vol:'ciel',retard:1,zone:3,d:'v2',son:'fusee'},
 missile:{g:'feu',n:'Missile',v:[22,16,8,1.2],zone:2,d:'fusee',c:'#d5dde2',main:'tube',son:'fusee'},
 missile_guide:{g:'feu',n:'M. guidé',v:[26,24,6,1.2],vol:'guide',zone:2,d:'fusee',c:'#4f8fc0',main:'tube',son:'fusee'},
 missile_hypersonique:{g:'feu',n:'M. hyper.',v:[36,24,20,1.4],zone:2.5,d:'fusee',c:'#ffffff',main:'futur',son:'rail'},
 bombe_atomique:{g:'feu',n:'B. atom.',v:[300,16,1,20],vol:'ciel',retard:1.4,zone:20,d:'bombe',son:'fusee'},
 frappe_orbitale:{g:'feu',n:'Fr. orbit.',v:[400,16,1,15],vol:'ciel',retard:.9,zone:3.5,d:'orbite',son:'laser'},
 dynamite:{g:'feu',n:'Dynamite',v:[18,6.5,3,1.3],vol:'lob',meche:.7,zone:2.5,d:'dynamite',son:'lance'},
 explo_c4:{g:'feu',n:'C4',v:[30,4,3,1],vol:'pose',zone:3,d:'c4',son:'lance'},
 grenade_a_main:{g:'feu',n:'Grenade',v:[22,9,3.8,1.2],vol:'lob',meche:.25,zone:2,d:'grenade',son:'lance'},
 lance_grenades:{g:'feu',n:'L.-gren.',v:[25,13,7,.9],vol:'lob',zone:2,d:'grenade',main:'tube',son:'gros'},
 grenade_a_plasma:{g:'feu',n:'Gr. plasma',v:[34,10,4.5,1.2],vol:'lob',meche:.2,zone:2.5,d:'plasma',son:'lance'},
 // bras alien : le premier est donné par l'histoire (faible et lent), les autres sont très chers
 bras_alien_soude:{g:'bras',n:'Bras alien',v:[4,8,6,3],d:'plasma',c:'#7dff6a',main:'bras',son:'laser'},
 armes_de_cristal:{g:'bras',n:'Cristal',v:[60,12,9,.9],plombs:3,ev:.35,d:'cristal',main:'bras',son:'cristal'},
 armes_aliens:{g:'bras',n:'Arme alien',v:[90,20,6,.9],plombs:2,ev:.6,vol:'guide',d:'plasma',c:'#7dff6a',main:'bras',son:'laser'},
 bras_alien_ameliore:{g:'bras',n:'Bras amél.',v:[130,30,24,.8],perce:1,mur:1,gros:1,d:'laser',c:'#7dff6a',main:'bras',son:'rail'}};
// lances qu'on jette et qu'on ramasse (même vol que la lance : spearStep) : [dégâts, portée, vitesse, cadence, nom court, couleur du fer]
const JAVELOTS={sagaie_en_os:[14,10,4,.45,'Sagaie','#efe6cf'],lance_de_bronze:[17,10.8,4,.5,'L. bronze','#e0a04a'],javelot_de_fer:[20,12.5,4.8,.45,'Javelot','#aab4bb'],
 trident:[24,12.2,4.5,.5,'Trident','#d8a63a'],lance_a_feu:[28,12.9,4.5,.6,'L. à feu','#ff8a2a'],hallebarde:[33,11,4,.7,'Hallebarde','#cfd8df']};
for(const k in TIRS){RW[k]=TIRS[k].v;RNAME[k]=TIRS[k].n;if(TIRS[k].g==='pierre')LOIN[k]=k}
for(const k in JAVELOTS)LW[k]=JAVELOTS[k];
ME.bolas=[1.5,0];
const TV=(k,c)=>WP(k,c,TIRS[k]?TIRS[k][c]||0:0);
// ---------- quelle arme est en main ? ----------
const duGenre=(g,choix)=>{if(choix&&TIRS[choix]&&TIRS[choix].g===g&&bought.has(choix))return choix;let r=null;for(const a of bought)if(TIRS[a]&&TIRS[a].g===g)r=a;return r};
const feuId=()=>duGenre('feu',feu);
const brasId=()=>brs==='bras_alien_soude'?brs:duGenre('bras',brs)||'bras_alien_soude';
// l'arme de cet emplacement, si c'est une arme de ce module (chapitres seulement)
function tirId(w){if(!CH||!CH.id)return null;if(w==='feu')return feuId();if(w==='bras')return brasId();const k=w==='pierre'?loinId():w==='lance'?lanceId():null;return TIRS[k]?k:null}
// ---------- tirer ----------
const SONS={gros:()=>beep(110,.22,'sawtooth',.07,40),fusil:()=>beep(190,.12,'sawtooth',.06,60),rafale:()=>beep(240,.05,'square',.03,90),laser:()=>beep(1300,.12,'sawtooth',.03,300),rail:()=>beep(1800,.3,'sawtooth',.05,60),corde:()=>beep(260,.08,'triangle',.06,110),
 lance:()=>beep(420,.1,'triangle',.05,240),fusee:()=>beep(160,.4,'sawtooth',.04,700),souffle:()=>beep(90+Math.random()*40,.06,'sawtooth',.02,60),cristal:()=>beep(1600,.18,'triangle',.05,900)};
function tirer(h,k,fx,fy,ang){const t=TIRS[k],now=S.tps||0;S.tirs=S.tirs||[];S.pret=S.pret||{};
 // C4 : le deuxième clic fait tout sauter
 if(t.vol==='pose'){const L=S.tirs.filter(o=>o.k===k&&o.pose);if(L.length){if(now<L[0].arme)return false;L.forEach(o=>o.boum=1);h.cd=.4;return true}}
 if((S.pret[k]||0)>now)return false;
 const cd=wv(RW,k,3),seul=t.g==='feu'||t.g==='bras';// explosifs et bras : ils rechargent à part, l'autre arme reste utilisable
 h.cd=seul?Math.min(cd,.35):cd;S.pret[k]=now+(seul?cd:0);if(!h.air)h.stop=can('marche')?0:Math.min(.2,cd);SONS[t.son]();if(t.main)h.gun={k:t.main,t:Math.max(.2,Math.min(.35,cd)),ang};
 const v=wv(RW,k,2)*70,R=wv(RW,k,1)*24,x=h.x+fx*14,y=h.y-8+fy*12,dm=Math.max(12,Math.hypot(mouse.x-h.x,mouse.y-(h.y-8)));
 if(t.vol==='ciel'){S.tirs.push({k,ciel:1,x:clamp(mouse.x,FL.x0,FL.x1),y:clamp(mouse.y,FL.y0,FL.y1),t:0,dur:t.retard});return true}
 if(t.vol==='lob'||t.vol==='pose'){const d=Math.min(dm,R),x1=clamp(h.x+fx*d,FL.x0,FL.x1),y1=clamp(h.y+fy*d,FL.y0,FL.y1);S.tirs.push({k,lob:1,x:h.x,y:h.y,x0:h.x,y0:h.y,x1,y1,z:10,t:0,dur:Math.max(.18,d/v),rot:0});return true}
 const n=Math.max(1,Math.round(TV(k,'plombs')||1)),ev=t.ev||0;if(['gros','rail'].includes(t.son)){shake=Math.max(shake,.08);if(t.son==='gros')puff(x,y,'R',4)}
 for(let i=0;i<n;i++){const a=ang+(n>1?(i/(n-1)-.5)*ev+(Math.random()-.5)*.06:(Math.random()-.5)*ev);S.tirs.push({k,x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,dist:0,max:R,hits:new Set(),rot:a,age:0})}
 return true}
// ---------- effets ----------
function brule(e,dps,t){const b=e.ref||e;b.brT=Math.max(b.brT||0,t);b.brD=Math.max(b.brT>0&&b.brD||0,dps);if(!(b.brC>0))b.brC=1}
function feuDe(e,k){const d=TV(k,'feu')||WP(k,'feu',k==='lance_a_feu'?4:0);if(d>0)brule(e,d,WP(k,'feu_duree',TIRS[k]?TIRS[k].feu_duree||3:3))}
function toucher(e,k,d,fx,fy,hit){coupArme=k;hit(e,d,fx,fy);coupArme=null}
function boum(x,y,k,targets,hit,d,z){const t=TIRS[k]||{},r=(z||TV(k,'zone'))*24,atom=k==='bombe_atomique';d=d||wv(RW,k,0);(S.booms=S.booms||[]).push({x,y,r:Math.min(r,atom?400:r),t:0,dur:atom?1:.4,c:t.d==='plasma'?'#5fd8ff':t.d==='orbite'?'#b48cff':'#ff8a2a'});
 shake=Math.max(shake,atom?.8:.2);beep(atom?45:80,atom?1.4:.35,'sawtooth',.08,25);puff(x,y,'f',10);if(atom)S.eclair=1;
 for(const e of targets()){const b=e.ref||e;if(b.hp<=0)continue;const dx=e.x-x,dy=e.y-y,l=Math.hypot(dx,dy)||1;if(l<r+e.r)toucher(e,k,d,dx/l,dy/l,hit)}
 if(TV(k,'feu')>0&&t.vol==='lob')(S.feux=S.feux||[]).push({x,y,r,k,t:TV(k,'feu_duree'),c:0})}
// ---------- vol et touches ----------
function tirsStep(dt,h,targets,hit){const s0=S;S.tps=(S.tps||0)+dt;if(h.gun&&(h.gun.t-=dt)<=0)h.gun=null;
 for(const o of S.tirs||[]){const t=TIRS[o.k];if(o.dead)continue;
  if(o.ciel){o.t+=dt;if(o.t>=o.dur){o.dead=1;boum(o.x,o.y,o.k,targets,hit)}continue}
  if(o.lob){o.t+=dt;const q=Math.min(1,o.t/o.dur);if(!o.pose){o.x=lerp(o.x0,o.x1,q);o.y=lerp(o.y0,o.y1,q);o.z=(1-q)*10+Math.sin(q*Math.PI)*Math.min(34,8+o.dur*40);o.rot+=dt*11}
   if(q>=1&&!o.sol){o.sol=1;o.z=0;o.rot=0;if(t.vol==='pose'){o.pose=1;o.arme=S.tps+.15;say('C4 posé : clique encore pour le faire sauter.',2)}}
   if(o.boum||o.sol&&!o.pose&&o.t>=o.dur+(t.meche||0)){o.dead=1;boum(o.x,o.y,o.k,targets,hit)}continue}
  o.age+=dt;let sp=Math.hypot(o.vx,o.vy)||1;
  if(t.vol==='guide'){let m=null,md=1e9;for(const e of targets()){if(e.pot)continue;const d=Math.hypot(e.x-o.x,e.y-6-o.y);if((e.ref||e).hp>0&&!o.hits.has(e.ref||e)&&d<md){md=d;m=e}}
   if(m){let da=Math.atan2(m.y-(m.cy||6)-o.y,m.x-o.x)-Math.atan2(o.vy,o.vx);while(da>Math.PI)da-=6.283;while(da<-Math.PI)da+=6.283;const a=Math.atan2(o.vy,o.vx)+clamp(da,-7*dt,7*dt);o.vx=Math.cos(a)*sp;o.vy=Math.sin(a)*sp}}
  if(t.zig){const a=Math.atan2(o.vy,o.vx)+Math.sin(o.age*22)*1.6*dt*4;o.vx=Math.cos(a)*sp;o.vy=Math.sin(a)*sp}
  if(t.vol!=='flamme')o.rot=t.d==='bolas'?o.rot+dt*14:Math.atan2(o.vy,o.vx);
  // petits pas : une balle rapide ne saute pas par-dessus un ennemi
  const pas=Math.max(1,Math.ceil(sp*dt/7)),fin=()=>{o.dead=1;if(TV(o.k,'zone')>0)boum(o.x,o.y,o.k,targets,hit);else puff(o.x,o.y,t.vol==='flamme'?'f':'j',t.vol==='flamme'?0:2)};
  for(let i=0;i<pas&&!o.dead;i++){o.x+=o.vx*dt/pas;o.y+=o.vy*dt/pas;o.dist+=sp*dt/pas;
   if(o.dist>=o.max||o.x<FL.x0-8||o.x>FL.x1+8||o.y<FL.y0-12||o.y>FL.y1+8||!t.mur&&(S.rocks||[]).some(k=>Math.hypot(k.x-o.x,k.y-o.y)<k.r)){fin();break}
   for(const e of targets()){const b=e.ref||e;if(b.hp<=0||o.hits.has(b)||Math.hypot(e.x-o.x,e.y-(e.cy||6)-o.y)>=e.r+(t.gros?9:t.vol==='flamme'?7:4))continue;
    if(TV(o.k,'zone')>0){fin();break}
    o.hits.add(b);feuDe(e,o.k);toucher(e,o.k,wv(RW,o.k,0),o.vx/sp*(t.vol==='flamme'?.2:1),o.vy/sp*(t.vol==='flamme'?.2:1),hit);if(!t.perce){o.dead=1;break}}}}
 // flaques de feu : des dégâts chaque demi-seconde à ceux qui marchent dedans
 for(const f of S.feux||[]){f.t-=dt;f.c-=dt;if(f.c<=0){f.c=.5;for(const e of targets())if((e.ref||e).hp>0&&Math.hypot(e.x-f.x,e.y-f.y)<f.r+e.r*.5){coupArme='poison';hit(e,TV(f.k,'feu')/2,0,0);coupArme=null}}}
 // ennemis en feu
 for(const e of[...S.en,...(S.boss?[S.boss]:[])])if(e.brT>0&&e.hp>0){e.brT-=dt;e.brC-=dt;if(e.brC<=0){e.brC=1;coupArme='poison';hit(e,e.brD,0,0);coupArme=null}}
 for(const b of S.booms||[])b.t+=dt;if(S.eclair>0)S.eclair-=dt*1.2;
 for(const c of['tirs','feux','booms'])if(s0[c])s0[c]=s0[c].filter(o=>c==='tirs'?!o.dead:c==='feux'?o.t>0:o.t<o.dur);
 petAttaque(dt,h,targets,hit)}
// ---------- dessin ----------
function tirDraw(o){const t=TIRS[o.k],f=(c,x,y,w,h)=>{X.fillStyle=P[c]||c;X.fillRect(x,y,w,h)};
 if(o.ciel){const q=o.t/o.dur,R=Math.min(TV(o.k,'zone')*24,150);X.globalAlpha=.35+.3*Math.sin(o.t*20);X.strokeStyle=P.B;X.lineWidth=2;X.beginPath();X.ellipse(o.x,o.y,R*(1.3-q*.3),R*(1.3-q*.3)*.6,0,0,7);X.stroke();X.globalAlpha=1;
  if(t.d==='orbite'){X.globalAlpha=.25+q*.6;f('#b48cff',o.x-2-q*5,0,4+q*10,o.y);f('w',o.x-1,0,2,o.y);X.globalAlpha=1;return}
  const y=lerp(-50,o.y-14,q*q);X.save();X.translate(o.x|0,y|0);if(t.d==='v2'){f('o',-6,-18,12,30);f('#5f7a3c',-5,-17,10,24);f('w',-5,-6,10,4);f('o',-3,12,6,5);f('o',-9,-20,4,10);f('o',5,-20,4,10);f('Y',-3,-26,6,8)}
  else{f('o',-10,-14,20,28);f('#3d4a35',-9,-13,18,26);f('Y',-9,-2,18,4);f('o',-12,-20,24,7);f('#5b6b50',-11,-19,22,5)}X.restore();return}
 if(t.vol==='flamme'){const q=o.dist/o.max,r=3+q*9;X.globalAlpha=.75*(1-q*.8);X.fillStyle=t.c;X.beginPath();X.arc(o.x,o.y,r,0,7);X.fill();X.fillStyle='#fff3b0';X.beginPath();X.arc(o.x,o.y,r*.45,0,7);X.fill();X.globalAlpha=1;return}
 if(t.d!=='laser')shadow(o.x,o.y+(o.lob?2:9),o.lob?10:7,.25);
 X.save();X.translate(o.x|0,o.y-(o.z||0)|0);X.rotate(o.rot||0);const d=t.d;
 if(d==='laser'){const L=t.gros?46:t.mur?60:18,w=t.gros?8:4;X.globalAlpha=.4;f(t.c,-L,-w,L+4,w*2);X.globalAlpha=1;f(t.c,-L*.8,-w/2,L*.8+4,w);f('w',-L*.6,-1,L*.6+4,2)}
 else if(d==='balle'){f('#ffe9a0',-12,-1,8,2);f('o',-4,-2,8,4);f('#d9b45a',-3,-1,6,2)}
 else if(d==='plomb'){f('o',-2,-2,4,4);f('#c9d3da',-1,-1,2,2)}
 else if(d==='plasma'){const c=t.c||'#5fd8ff';X.globalAlpha=.4;X.fillStyle=c;X.beginPath();X.arc(0,0,8,0,7);X.fill();X.globalAlpha=1;X.beginPath();X.arc(0,0,5,0,7);X.fill();X.fillStyle='#fff';X.beginPath();X.arc(0,0,2.5,0,7);X.fill()}
 else if(d==='cristal'){X.lineJoin='round';X.beginPath();for(const q of[[11,0],[2,4],[-8,2],[-8,-2],[2,-4]])X.lineTo(q[0],q[1]);X.closePath();X.lineWidth=2;X.strokeStyle=P.o;X.stroke();X.fillStyle='#d9a2ff';X.fill();f('w',-3,-2,8,1)}
 else if(d==='carreau')arrowShape('arbalete');
 else if(d==='flechefeu'){arrowShape('arc');const j=Math.random()*3;f('f',2-j,-4,8,8);f('Y',4,-2,5,4)}
 else if(d==='bolas'){for(let i=0;i<3;i++){X.save();X.rotate(i*2.09);f('t',0,0,8,1);f('o',7,-3,6,6);f('r',8,-2,4,4);X.restore()}}
 else if(d==='fusee'){const j=4+Math.random()*7;f('f',-10-j,-2,j,4);f('Y',-10-j*.6,-1,j*.6,2);f('o',-10,-4,19,8);f(t.c,-9,-3,14,6);f('B',5,-3,3,6);f('o',9,-2,2,4);f('o',-11,-6,5,3);f('o',-11,3,5,3)}
 else if(d==='bouteille'){f('o',-4,-6,8,12);f('#4f8f4a',-3,-5,6,10);f('o',-2,-11,4,6);f('#4f8f4a',-1,-10,2,4);f('f',-2,-15,4,5);f('Y',-1,-14,2,3)}
 else if(d==='dynamite'){for(const y of[-5,-1,3]){f('o',-7,y-1,14,5);f('#d8402f',-6,y,12,3)}f('o',-1,-6,3,13);f('w',7,-2,4,1);if((T*16|0)%2)f('Y',10,-4,4,4)}
 else if(d==='c4'){f('o',-7,-5,14,10);f('#d9cfa8',-6,-4,12,8);f('o',-3,-4,1,8);f('o',2,-4,1,8);f((T*5|0)%2?'B':'#5a1010',-1,-2,3,3)}
 else if(d==='grenade'){f('o',-5,-4,10,10);f('#4d6b3a',-4,-3,8,8);f('#6f9455',-3,-2,3,3);f('o',-2,-8,5,5);f('#aab4bb',-1,-7,3,3)}
 X.restore()}
// arme tenue : un petit dessin dans la main pendant le tir
function gunDraw(h){const u=h.gun;if(!u)return;const f=(c,x,y,w,hh)=>{X.fillStyle=P[c]||c;X.fillRect(x,y,w,hh)};X.save();X.translate(h.x|0,h.y-10|0);X.rotate(u.ang);if(Math.cos(u.ang)<0)X.scale(1,-1);
 if(u.k==='long'){f('o',2,-3,24,6);f('t',3,-2,10,4);f('#8c99a4',13,-2,12,2);f('o',3,2,5,4)}
 else if(u.k==='pistolet'){f('o',5,-3,14,5);f('#8c99a4',6,-2,12,3);f('o',5,1,5,6);f('t',6,2,3,4)}
 else if(u.k==='tube'){f('o',2,-5,24,10);f('#5f6b74',3,-4,22,8);f('#9aa8b3',3,-4,22,2);f('o',24,-3,3,6)}
 else if(u.k==='futur'){f('o',3,-4,21,8);f('#d5dde2',4,-3,14,6);f('#5fd8ff',9,-1,12,2);f('o',5,3,5,4)}
 else{f('o',1,-5,19,10);f('#5f8f4a',2,-4,17,8);f('#9fe07a',2,-4,17,2);X.fillStyle='#7dff6a';X.beginPath();X.arc(19,0,4,0,7);X.fill()}
 X.restore()}
function tirsDraw(){const h=S.hero;
 // viseur des fusils à lunette et du railgun
 if(CH&&CH.id)for(const i of[0,1]){const k=tirId(slotW(i));if(k&&TIRS[k].visee&&state==='play'){const a=Math.atan2(mouse.y-(h.y-8),mouse.x-h.x);X.globalAlpha=.3;X.strokeStyle='#ff4040';X.lineWidth=1;X.beginPath();X.moveTo(h.x+Math.cos(a)*24,h.y-8+Math.sin(a)*24);X.lineTo(h.x+Math.cos(a)*400,h.y-8+Math.sin(a)*400);X.stroke();X.globalAlpha=1}}
 for(const q of S.feux||[])for(let i=0;i<16;i++){const a=i*2.4,r=q.r*Math.sqrt((i+.5)/16),x=q.x+Math.cos(a)*r,y=q.y+Math.sin(a)*r*.7,j=Math.sin(T*14+i)*3+6;X.globalAlpha=Math.min(1,q.t*2)*.85;X.fillStyle=P.f;X.fillRect(x-3|0,y-j|0,6,j+2|0);X.fillStyle=P.Y;X.fillRect(x-1|0,y-j*.5|0,3,j*.5+2|0);X.globalAlpha=1}
 for(const e of S.en)if(e.brT>0){for(let i=0;i<3;i++){const j=Math.random()*5;X.fillStyle=i?P.f:P.Y;X.fillRect(e.x-6+i*5|0,e.y-(e.cy||6)-j-4|0,3,5)}}
 for(const o of S.tirs||[])tirDraw(o);gunDraw(h);
 for(const b of S.booms||[]){const q=b.t/b.dur;X.globalAlpha=.75*(1-q);X.fillStyle=b.c;X.beginPath();X.arc(b.x,b.y,b.r*(.4+q*.6),0,7);X.fill();X.fillStyle='#fff3b0';X.beginPath();X.arc(b.x,b.y,b.r*.5*(1-q*.5),0,7);X.fill();X.globalAlpha=1}
 if(S.eclair>0){X.globalAlpha=Math.min(1,S.eclair);X.fillStyle='#fff';X.fillRect(0,0,W,H);X.globalAlpha=1}}
// lance jetée ou plantée : le fer change selon la lance
function javelotDraw(x0,len,k=lanceId()){const j=JAVELOTS[k];weapon(x0,len,true);if(!j)return;const e=x0+len,f=(c,x,y,w,h)=>{X.fillStyle=P[c]||c;X.fillRect(x,y,w,h)};
 if(k==='trident'){f('o',e-3,-7,3,14);for(const y of[-7,-1,5]){f('o',e-1,y-1,11,4);f(j[5],e,y,9,2)}}
 else if(k==='hallebarde'){f('o',e-5,-9,9,14);f(j[5],e-4,-8,7,9);f('o',e+2,-2,9,4);f(j[5],e+3,-1,7,2)}
 else{f('o',e-3,-4,12,8);f(j[5],e-2,-3,7,6);f(j[5],e+5,-1,3,2);if(k==='lance_a_feu'){const r=Math.random()*4;f('f',e+3,-5,5+r,9);f('Y',e+3,-2,4+r,4)}}}
// recharge des explosifs et du bras alien : petite barre sous le nom des armes
function rechargeHud(){let n=0;for(const i of[0,1]){const w=slotW(i);if(w!=='feu'&&w!=='bras')continue;const k=tirId(w);if(!k)continue;const cd=wv(RW,k,3),r=clamp(1-((S.pret&&S.pret[k]||0)-(S.tps||0))/cd,0,1),x=264,y=13+n*12;n++;
 X.fillStyle=P['0'];X.fillRect(x,y,116,11);txt(w==='feu'?'Feu':'Bras',x+3,y+2,'w',8,'left');X.fillStyle=P.u;X.fillRect(x+42,y+3,70,5);X.fillStyle=r>=1?P['3']:P.f;X.fillRect(x+42,y+3,70*r,5)}}
// ---------- ARMURES BONUS (idée de Gaël) : trouvées dans le jeu, 1 ou 2 cœurs temporaires en plus ----------
// Une par chapitre, dans une salle tirée au sort. Les cœurs bleus prennent les coups en premier ; ils disparaissent à la mort et à la fin du chapitre.
// une par chapitre, avec un nom de l'époque (Gaël, 25/12), cachée dans un pot (pots.js) : [nom, cœurs bleus, ombre, couleur, clair]
const ARMURES=[['Peau de bête',1,'#5a3a1c','#a8703a','#d8a868'],['Fourrure épaisse',1,'#8a8f98','#d5dbe2','#ffffff'],['Tunique de cuir',2,'#6a3a1c','#b8763c','#e0a868'],['Cuirasse de bronze',2,'#8a4a14','#d8923a','#ffd27a'],
 ['Cotte de mailles',2,'#4b6b7e','#6f93a8','#b9d3e0'],['Armure de plaques',2,'#5a6a78','#a8b6c2','#eef4f8'],['Gilet pare-balles',2,'#2a3a2c','#4f6a4c','#86a07c'],['Exosquelette',2,'#2a4a6a','#4f9ad0','#aee6ff']];
const armureDuChapitre=()=>ARMURES[Math.min(ARMURES.length,Math.max(1,CH&&CH.id||1))-1];
function armureDraw(x,y){const f=(c,a,b,w,h)=>{X.fillStyle=P[c]||c;X.fillRect(x+a|0,y+b|0,w,h)},[,,s,m,l]=armureDuChapitre();f('o',-8,-9,16,17);f('o',-11,-8,22,7);f(m,-7,-8,14,15);f(m,-10,-7,20,5);f(l,-7,-8,14,2);for(let i=0;i<3;i++)f(s,-6,-3+i*4,12,1);f('o',-2,-9,4,3)}
function armureCoeur(x,y){const f=(a,b,w,h)=>X.fillRect(x+a,y+b,w,h);X.fillStyle=P.o;f(0,1,7,3);f(1,0,2,6);f(4,0,2,6);f(2,5,3,2);X.fillStyle='#6fc3ff';f(1,1,2,3);f(4,1,2,3);f(2,2,3,4)}
// ---------- COMPAGNONS DE COMBAT ----------
// Achetés l'un après l'autre dans l'arbre du compagnon ; le dernier acheté suit Gron Gron. Tous ramassent les pièces, et en plus ils attaquent.
// d = dégâts, cd = temps entre deux attaques (s), r = distance à laquelle il voit un ennemi (px)
const COMPAGNONS={
 p_chien:{nom:'Chien de guerre',d:2,cd:1.4,r:110,mord:1},p_faucon:{nom:'Faucon',d:4,cd:1.3,r:190,mord:1,vol:1},p_pigeon:{nom:'Pigeon voyageur',d:4,cd:1.3,r:190,mord:1,vol:1},
 p_avion:{nom:'Avion télécommandé',d:8,cd:2.5,r:200,bombe:1.3,vol:1},p_drone:{nom:'Drone armé',d:8,cd:.8,r:220,tir:1,vol:1},p_kamikaze:{nom:'Drone kamikaze',d:35,cd:5,r:240,saute:2,vol:1},p_nano:{nom:'Nanorobots',d:6,cd:.4,r:150,tir:1,vol:1,soin:1}};
const petForme=()=>{let r=null;for(const k in COMPAGNONS)if(bought.has(k))r=k;return r};
const petNom=()=>{const k=petForme();return k?COMPAGNONS[k].nom:petLion()?'Bébé lion':'Bébé tigre à dents de sabre'};
function petAttaque(dt,h,targets,hit){const p=S.pet,k=petForme();if(!p||!k)return;const c=COMPAGNONS[k],C=(n,d)=>BP(k,n,d);p.at=(p.at||0)-dt;if(p.ko>0){p.ko-=dt;return}
 const sus=[...targets()].filter(e=>!e.pot&&(e.ref||e).hp>0&&!((e.ref||e).calm>0));let m=null,md=C('vue',c.r/24)*24;for(const e of sus){const d=Math.hypot(e.x-p.x,e.y-p.y);if(d<md){md=d;m=e}}
 if(p.cible){// il court (ou vole) vers l'ennemi, frappe et revient
  const e=p.cible,b=e.ref||e,dx=e.x-p.x,dy=e.y-4-p.y,l=Math.hypot(dx,dy)||1;p.ct-=dt;if(b.hp<=0||p.ct<=0||!sus.some(q=>(q.ref||q)===b)){p.cible=null;return}
  const v=c.vol?230:170;p.x+=dx/l*Math.min(l,v*dt);p.y+=dy/l*Math.min(l,v*dt);p.face=dx<0?-1:1;p.walk=(p.walk||0)+dt;
  if(l<e.r+8){p.cible=null;p.at=C('cadence',c.cd);if(c.saute||c.bombe){boum(p.x,p.y,k,targets,hit,C('degats',c.d),C('zone',c.saute||c.bombe));if(c.saute){p.ko=2.5;p.x=h.x;p.y=h.y}}else toucher(e,k,C('degats',c.d),dx/l,dy/l,hit)}return}
 if(!m||p.at>0)return;
 if(c.tir){p.at=C('cadence',c.cd);const a=Math.atan2(m.y-(m.cy||6)-(p.y-12),m.x-p.x);(S.ptirs=S.ptirs||[]).push({x0:p.x,y0:p.y-12,x1:m.x,y1:m.y-(m.cy||6),t:.12,n:k==='p_nano'});toucher(m,k,C('degats',c.d),Math.cos(a)*.3,Math.sin(a)*.3,hit);beep(900,.05,'square',.02,400)}
 else if(!p.spear&&!p.item){p.cible=m;p.ct=2;if(p.t&&p.t.pet)p.t.pet=0;if(p.mode==='fetch')p.mode=p.carry?'back':'follow'}}
const PETIMG={};
function petFormeSpr(k){return PETIMG[k]||(PETIMG[k]=[0,1].map(f=>{const o=canvasOf(20,16),g=o.getContext('2d'),r=(c,x,y,w,h)=>{g.fillStyle=P[c]||c;g.fillRect(x,y,w,h)};
 if(k==='p_chien'){r('o',2,4,12,7);r('#6b4a2e',3,5,10,5);r('o',12,1,7,7);r('#6b4a2e',13,2,5,5);r('#3a2818',12,1,2,4);r('w',16,3,1,1);r('o',18,4,1,2);r('#c23a2a',12,7,3,2);r('o',0,2,3,3);for(const x of f?[4,11]:[5,9]){r('o',x-1,10,4,5);r('#6b4a2e',x,10,2,4)}}
 else if(k==='p_faucon'||k==='p_pigeon'){const c=k==='p_faucon'?'#8a5a33':'#9fb0bd',d=k==='p_faucon'?'#5a3a20':'#6f8494';r('o',4,6,11,6);r(c,5,7,9,4);r('o',13,4,5,5);r(c,14,5,3,3);r('Y',17,6,2,2);r('o',15,5,1,1);r('o',1,8,4,3);r(d,2,9,3,1);if(f){r('o',6,0,6,7);r(d,7,1,4,6)}else{r('o',6,9,6,6);r(d,7,9,4,5)}}
 else if(k==='p_avion'){r('o',1,6,16,5);r('#d8402f',2,7,14,3);r('o',6,2,4,13);r('#f2c230',7,3,2,11);r('o',1,3,3,6);r('#f2c230',2,4,1,4);r('#cfd8df',17,f?3:6,2,f?10:4)}
 else if(k==='p_nano'){for(let i=0;i<9;i++){const x=3+(i%3)*5+(i*f)%3,y=2+(i/3|0)*5+(i+f)%3;r('o',x-1,y-1,4,4);r(i%2?'#5fd8ff':'#c9d3da',x,y,2,2)}}
 else{r('o',5,5,10,6);r(k==='p_kamikaze'?'#d8402f':'#5b6770',6,6,8,4);r(k==='p_kamikaze'?'Y':'B',12,7,2,2);r('o',2,4,5,2);r('o',13,4,5,2);r('#cfd8df',f?0:2,2,f?8:4,2);r('#cfd8df',f?12:14,2,f?8:4,2);r('o',8,10,4,3)}
 return o}))}
function ptirsDraw(){for(const q of S.ptirs||[]){q.t-=1/60;X.globalAlpha=Math.max(0,q.t/.12);X.strokeStyle=q.n?'#5fd8ff':'#ff5050';X.lineWidth=2;X.beginPath();X.moveTo(q.x0,q.y0);X.lineTo(q.x1,q.y1);X.stroke();X.globalAlpha=1}if(S.ptirs)S.ptirs=S.ptirs.filter(q=>q.t>0)}
