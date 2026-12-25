// ===================== MODULE ENNEMIS ARMÉS (v13.1) : les armes sorties de l'arbre, dans les mains des ennemis =====================
// À charger après chapitre1.js. La liste et les valeurs sont dans bestiaire/armes-ennemis.js (réglables dans la page développeur).
// Un ennemi armé s'ajoute à n'importe quelle salle avec mk('e_glaive',x,y), comme un raptor. En attendant leurs chapitres, on les essaie dans l'arène.
// Façons d'attaquer : contact, charge, jet, lob, colle, piege, bouclier. Machines (o.mv) : fixe, bord, vol, roule.
// Toute attaque est annoncée (trait rouge, arc rouge ou cercle rouge au sol) avant de pouvoir blesser.
const EA={};for(const a of(window.GGB_DATA&&GGB_DATA.armes_ennemis)||[])EA[a.id]=a;
const DEUX_PI=Math.PI*2,ecart=(a,b)=>{let d=a-b;while(d>Math.PI)d-=DEUX_PI;while(d<-Math.PI)d+=DEUX_PI;return d};
function mkArme(id,x,y,o={}){const A=EA[id],M=A.o.mv,boss=!!A.o.boss,r=M?(boss?20:16):8;
 const e={type:'arme',id,A,x,y,tx:x,ty:y,r,cy:M?12:8,hp:BP(id,'pv',10),sp:BP(id,'vitesse',.6)*GGS,dmg:BP(id,'degats',1),big:!!M,boss,flash:0,face:1,ai:'walk',aiT:0,cd:.4+Math.random()*.8,emerge:0,ph:Math.random()*6,ang:Math.PI/2,sens:Math.random()<.5?-1:1,cdmg:0,...o};
 if(M==='vol'){e.alt=36;e.cy=44}
 if(M==='bord'){const h=S.hero;e.tx=e.x=h&&h.x>192?80:304;e.ty=FL.y0+12;e.y=40;S.eau=1}
 e.max=e.hp;seen(id);return e}
// ---------- décider, viser, attaquer ----------
const portee=e=>BP(e.id,'portee',5)*24;
AI.arme=function(e,h,dt,dx,dy,d){const A=e.A,o=A.o,M=o.mv,st=A.style,R=portee(e),vis=BP(e.id,'visee',.7);e.cd-=dt;
 if(e.ai==='walk'){e.cdmg=0;e.face=dx<0?-1:1;e.ang=Math.atan2(dy,dx);deplacer(e,h,dt,dx,dy,d,R);
  if(S.pris&&S.pris.e===e){if(d>e.r+10){e.x+=dx/d*e.sp*1.2*dt;e.y+=dy/d*e.sp*1.2*dt}else if(h.z<6)hurtHero(e.dmg);return}
  const pret=e.cd<=0&&(st==='piege'||d<(st==='bouclier'&&!o.tir?R+6:o.tir?190:R)&&(M==='bord'||M==='vol'||!['jet','colle','charge'].includes(st)||los(e,h,st==='charge'?e.r+2:0)||e.cd<-2.5));
  if(pret){e.ai='vise';e.aiT=st==='piege'?.4:vis;e.vis=e.aiT;beep(st==='lob'?200:420,.12,'sine',.03,st==='lob'?120:700)}}
 else if(e.ai==='vise'){// la visée se fige juste avant l'attaque : on peut esquiver
  if(e.aiT>.2){e.ang=Math.atan2(h.y-8-(e.y-(e.alt||0)-8),dx);e.face=dx<0?-1:1}
  if(M==='bord'||M==='vol')deplacer(e,h,dt,dx,dy,d,R);
  if(e.aiT<=0)attaquer(e,h,R)}
 else if(e.ai==='frappe'){// coup de près : l'arc est dangereux pendant tout le coup
  if(!e.touche&&d<R+7&&h.z<12&&Math.abs(ecart(Math.atan2(dy,dx),e.ang))<.95){e.touche=1;hurtHero(e.dmg)}
  if(e.aiT<=0){if(--e.coups>0){e.touche=0;e.ang=Math.atan2(dy,dx);e.x+=Math.cos(e.ang)*8;e.y+=Math.sin(e.ang)*8;e.aiT=.24;beep(500,.06,'triangle',.03,200)}else repos(e,.5)}}
 else if(e.ai==='charge'){e.cdmg=e.dmg;e.x+=e.vx*dt;e.y+=e.vy*dt;e.dist-=Math.hypot(e.vx,e.vy)*dt;const m=e.big?10:2;
  const roc=S.rocks.some(k=>Math.hypot(k.x-e.x,k.y-e.y)<e.r+k.r),mur=e.x<=FL.x0+m||e.x>=FL.x1-m||e.y<=FL.y0+m||e.y>=FL.y1-2;
  if(roc){e.x-=e.vx*dt*2;e.y-=e.vy*dt*2;e.dazed=1.5;shake=.2;beep(60,.4,'square',.05,30);repos(e,1.5)}else if(mur||e.dist<=0)repos(e,.7)}
 else if(e.ai==='rafale'){if(e.aiT<=0){e.aiT=.15;tirEnnemi(e,e.ang);if(--e.coups<=0)repos(e,.4)}if(M==='vol'||M==='bord')deplacer(e,h,dt,dx,dy,d,R)}
 else if(e.ai==='cool'){if(M==='vol'||M==='bord')deplacer(e,h,dt,dx,dy,d,R);if(e.aiT<=0)e.ai='walk'}
 if((!M||M==='roule')&&e.ai!=='charge')avoidRocks(e,h.x,h.y,dt);else if(M==='fixe')pushOut(e,e.r)};
function repos(e,t){e.ai='cool';e.aiT=t;e.cdmg=0;e.cd=BP(e.id,'attaque',2)}
function deplacer(e,h,dt,dx,dy,d,R){const A=e.A,M=A.o.mv,v=e.sp*dt;
 if(M==='fixe'){// presque immobile, mais on la pousse si un rocher cache Gron Gron
  if(A.style==='jet'&&!los(e,h)){e.x+=-dy/d*28*dt*e.sens;e.y+=dx/d*28*dt*e.sens;e.demi=(e.demi||0)-dt;if(e.demi<=0&&(e.x<=FL.x0+10||e.x>=FL.x1-10||e.y<=FL.y0+8||e.y>=FL.y1-2)){e.sens=-e.sens;e.demi=3}}return}
 if(M==='bord'||M==='vol'){e.x+=e.sens*v;if(e.x<FL.x0+18&&e.sens<0||e.x>FL.x1-18&&e.sens>0){e.sens=-e.sens;if(M==='vol')e.cap=clamp(h.y+(Math.random()*60-30),FL.y0+44,FL.y1)}
  if(M==='vol'){e.cap=e.cap||clamp(e.y,FL.y0+44,FL.y1);e.y+=clamp(e.cap-e.y,-30*dt,30*dt);e.face=e.sens}else{e.y=FL.y0+12;e.face=e.sens}return}
 if(S.pris&&S.pris.e===e)return;
 const st=A.style,prs=st==='contact'||st==='bouclier'&&!A.o.tir;
 if(prs){if(d>R*.75){e.x+=dx/d*v;e.y+=dy/d*v}return}
 if(st==='piege'){e.capT=(e.capT||0)-dt;if(e.capT<=0){e.capT=1.6;const a=Math.random()*DEUX_PI,q=45+Math.random()*60;e.cx=clamp(h.x+Math.cos(a)*q,FL.x0+20,FL.x1-20);e.cy2=clamp(h.y+Math.sin(a)*q,FL.y0+20,FL.y1-12)}const ux=e.cx-e.x,uy=e.cy2-e.y,u=Math.hypot(ux,uy)||1;if(u>4){e.x+=ux/u*v;e.y+=uy/u*v}return}
 // à distance : ni trop loin ni trop près, sinon il tourne autour de Gron Gron
 const loin=Math.min(R*.65,150),cache=['jet','colle','charge'].includes(st)&&!los(e,h,st==='charge'?e.r+2:0),s=cache&&d>26||d>loin?1:d<loin*.45?-1:0;if(s){e.x+=dx/d*v*s;e.y+=dy/d*v*s}else{e.x+=-dy/d*v*.5*e.sens;e.y+=dx/d*v*.5*e.sens;if(Math.random()<dt*.4)e.sens=-e.sens}}
function attaquer(e,h,R){const A=e.A,o=A.o,st=A.style;
 if(st==='bouclier'&&o.tir){tirEnnemi(e,e.ang);repos(e,.6)}
 else if(st==='contact'||st==='bouclier'){e.ai='frappe';e.aiT=.26;e.coups=o.coups||1;e.touche=0;beep(300,.12,'triangle',.05,90)}
 else if(st==='charge'){const v=Math.max(150,e.sp*3.4);e.ai='charge';e.vx=Math.cos(e.ang)*v;e.vy=Math.sin(e.ang)*v;e.dist=R*1.25;beep(130,.3,'sawtooth',.05,60)}
 else if(st==='jet'){if(o.raf){e.ai='rafale';e.aiT=0;e.coups=o.raf;return}
  if(o.rayon)rayonEnnemi(e,h);else{const n=o.n||1;for(let i=0;i<n;i++)tirEnnemi(e,o.tour?e.ang+i/n*DEUX_PI:e.ang+(i-(n-1)/2)*.2)}repos(e,.5)}
 else if(st==='lob'){const n=o.pluie||1;for(let i=0;i<n;i++){const a=Math.random()*DEUX_PI,q=n>1&&i?20+Math.random()*44:0;lobEnnemi(e,h.x+Math.cos(a)*q,h.y+Math.sin(a)*q,i*.09)}beep(160,.25,'sawtooth',.04,340);repos(e,.5)}
 else if(st==='colle'){tirEnnemi(e,e.ang);repos(e,.5)}
 else if(st==='piege'){S.pieges=S.pieges||[];if(S.pieges.filter(p=>p.e===e).length<BP(e.id,'pieges_max',4))S.pieges.push({e,A,x:e.x,y:e.y+2,arme:1,t:14,d:e.dmg,z:BP(e.id,'zone',0)*24});repos(e,.3)}}
// ---------- projectiles ----------
const VIT_P={fleche:4,lance:3.2,balle:5,boulet:3.5,plasma:3,torpille:2,feu:2.6,rocher:2,caillou:3,baton:2.8,hache:3,disque:3.4};
const PROJ={arc:'fleche',baliste:'lance',lance:'lance',fusil:'balle',canon:'boulet',helico:'balle',tank:'boulet',bombe:'bombe',mortier:'boulet',avion:'bombe',ballon:'bombe',zeppelin:'bombe',sousmarin:'torpille',miroir:'feu',tube:'feu',catapulte:'rocher',poing:'eclair'};
const objetDe=A=>A.o.tir||A.o.p||PROJ[A.dessin]||A.dessin;
const bouche=e=>({x:e.x+Math.cos(e.ang)*(e.r+2),y:e.y-(e.alt||0)-8+Math.sin(e.ang)*(e.r*.6)});
function tirEnnemi(e,ang){const o=e.A.o,k=objetDe(e.A),v=(o.v||VIT_P[k]||3.2)*70,b=bouche(e);if(k==='balle'||k==='boulet'){beep(150,.1,'sawtooth',.04,50);puff(b.x,b.y,'R',2)}else beep(420,.08,'triangle',.04,200);
 (S.ep=S.ep||[]).push({e,A:e.A,k,x:b.x,y:b.y,vx:Math.cos(ang)*v,vy:Math.sin(ang)*v,rot:ang,dist:0,max:portee(e)*1.3,d:e.dmg,z:e.A.style==='jet'?BP(e.id,'zone',0)*24:0,colle:e.A.style==='colle'?BP(e.id,'bloque',1.2):0,r:k==='rocher'?10:e.A.dessin==='filet'?9:4})}
function rayonEnnemi(e,h){const b=bouche(e),fx=Math.cos(e.ang),fy=Math.sin(e.ang),t=(h.x-b.x)*fx+(h.y-8-b.y)*fy,l=Math.abs((h.x-b.x)*fy-(h.y-8-b.y)*fx);(S.rays=S.rays||[]).push({x:b.x,y:b.y,a:e.ang,t:.25,c:e.A.dessin==='miroir'?'#ffe27a':'#ff4f6a'});beep(1300,.15,'sawtooth',.03,300);
 if(t>0&&l<9){hurtHero(e.dmg);if(e.A.o.sol)solEnnemi(h.x,h.y,16,e.A.o.sol)}}
function lobEnnemi(e,x,y,ret){const b=bouche(e),X1=clamp(x,FL.x0,FL.x1),Y1=clamp(y,FL.y0,FL.y1);(S.lobs=S.lobs||[]).push({A:e.A,k:objetDe(e.A),x0:b.x,y0:b.y,x:X1,y:Y1,t:-ret,dur:e.alt?.95:1.05,alt:e.alt?0:46,z:BP(e.id,'zone',1.3)*24,d:e.dmg})}
function solEnnemi(x,y,r,k){(S.sols=S.sols||[]).push({x,y,r,k,t:k==='gaz'?4:2.5,dans:0})}
function boumEnnemi(x,y,r,d,o={}){(S.booms=S.booms||[]).push({x,y,r,t:0,dur:.35,c:o.sol==='gaz'?'#a8c84a':o.p==='plasma'?'#5fd8ff':'#ff8a2a'});shake=Math.max(shake,r>30?.2:.08);beep(r>30?75:120,.3,'sawtooth',.06,30);puff(x,y,'f',6);
 const h=S.hero;if(d>0&&Math.hypot(h.x-x,h.y-y)<r+4)hurtHero(d);if(o.flash)S.eclair=1.4;if(o.sol)solEnnemi(x,y,r*.75,o.sol)}
// Gron Gron est pris (filet, lasso, crochet…) : il ne bouge plus pendant un moment ; la roulade le libère
function prendre(e,t,tire){if(S.inv>0)return;S.pris={e,t,tire};S.hero.stop=Math.max(S.hero.stop,t);say('Attrapé ! La roulade (deux fois la même direction) libère.',1.6);beep(180,.25,'square',.05,90)}
// ---------- une image : tout ce qui vole, tombe ou reste au sol ----------
function ennemisStep(dt,h){
 if(S.pris){const p=S.pris;p.t-=dt;if(h.roll>0||p.t<=0||p.e.hp<=0){if(h.roll>0)h.stop=0;S.pris=null}else if(p.tire){const dx=p.e.x-h.x,dy=p.e.y-h.y,d=Math.hypot(dx,dy)||1;if(d>p.e.r+12){h.x+=dx/d*95*dt;h.y+=dy/d*95*dt;pushOut(h,7)}}}
 for(const p of S.ep||[]){const v=Math.hypot(p.vx,p.vy);p.x+=p.vx*dt;p.y+=p.vy*dt;p.dist+=v*dt;p.rot=['hache','baton','disque','filet','rocher','caillou'].includes(p.k)?p.rot+dt*12:Math.atan2(p.vy,p.vx);
  const fin=()=>{p.dead=1;if(p.z)boumEnnemi(p.x,p.y+6,p.z,p.d,p.A.o);else puff(p.x,p.y,'r',3)};
  if(h.z<12&&Math.hypot(h.x-p.x,h.y-7-p.y)<p.r+7&&!(h.roll>0&&can('rimm'))){if(p.colle){p.dead=1;prendre(p.e,p.colle,p.A.o.tire)}else if(p.z)fin();else{p.dead=1;hurtHero(p.d)}if(p.A.o.sol)solEnnemi(h.x,h.y,14,p.A.o.sol);continue}
  if(p.dist>p.max||p.x<FL.x0-10||p.x>FL.x1+10||p.y<30||p.y>FL.y1+10||S.rocks.some(k=>p.y>FL.y0-6&&Math.hypot(k.x-p.x,k.y-p.y-8)<k.r+p.r*.3))fin()}
 for(const l of S.lobs||[]){l.t+=dt;if(l.t>=l.dur){l.dead=1;boumEnnemi(l.x,l.y,l.z,l.d,l.A.o)}}
 for(const r of S.rays||[])r.t-=dt;
 for(const f of S.sols||[]){f.t-=dt;const in_=h.z<6&&Math.hypot(h.x-f.x,(h.y-f.y)*1.4)<f.r;f.dans=in_?f.dans+dt:0;if(in_&&f.dans>(f.k==='gaz'?.7:.12))hurtHero(1)}
 for(const p of S.pieges||[]){p.t-=dt;if(p.arme>0){p.arme-=dt;continue}const o=p.A.o,d=Math.hypot(h.x-p.x,h.y-p.y),k=p.A.dessin;
  if(o.gravite&&d<72&&d>4&&h.roll<=0){h.x+=(p.x-h.x)/d*42*dt;h.y+=(p.y-h.y)/d*42*dt}
  if(h.z>=6||d>=(k==='barbele'?15:11))continue;
  if(k==='mine'){p.dead=1;boumEnnemi(p.x,p.y,p.z||32,p.d,o)}
  else if(k==='fosse'){p.dead=1;hurtHero(p.d);h.stop=Math.max(h.stop,.9);say('Une fosse !',1)}
  else{hurtHero(p.d);h.stop=Math.max(h.stop,.12);if(k==='pointes')p.dead=1}}
 const vif=(k,f)=>{if(S[k])S[k]=S[k].filter(f)};vif('ep',p=>!p.dead);vif('lobs',l=>!l.dead);vif('rays',r=>r.t>0);vif('sols',f=>f.t>0);vif('pieges',p=>!p.dead&&p.t>0&&!(S.open&&AR.on));
}
// un coup de Gron Gron est-il arrêté ? (bouclier de face ; machine volante hors de portée des armes de contact)
function pare(e,fx,fy){if(e.type!=='arme')return false;if(e.alt&&coupArme&&MW[coupArme])return true;
 if(e.A.style!=='bouclier'||e.ai==='frappe'||e.ai==='cool'||e.dazed>0||!(fx||fy)||coupArme&&TIRS[coupArme]&&TIRS[coupArme].zone)return false;
 if(fx*Math.cos(e.ang)+fy*Math.sin(e.ang)>-.4)return false;beep(900,.05,'square',.04,600);puff(e.x+Math.cos(e.ang)*8,e.y-8+Math.sin(e.ang)*6,'d',3);return true}
// pièces d'un ennemi avancé : le moins de pièces possible, en or, en argent puis en bronze
function lacher(x,y,total){const L=[];for(const[q,k]of monnaie(total))if(total>0)for(let i=0;i<q;i++)L.push(k);
 for(const k of L)S.coinsOnFloor.push({x:clamp(x+(L.length>1?Math.random()*36-18:0),FL.x0+4,FL.x1-4),y:clamp(y+(L.length>1?Math.random()*22-11:0),FL.y0+4,FL.y1-4),t:0,vz:60+Math.random()*50,z:0,k,val:{coin:1,coinArg:10,coinOr:100}[k]})}
// ===================== DESSINS =====================
// Tenue par époque : [tunique, coiffe, sorte de coiffe, peau]. Coiffes : rien, bandeau, casque, plumes, turban, chapeau, tricorne, robot, alien
const PEAU='#e9a877',HABITS={paleo:['#b0702c','#3b2414','rien'],meso:['#8a6a3a','#3b2414','bandeau'],neo:['#c09a5a','#3b2414','bandeau'],chalco:['#9a8a5a','#6a4a2a','bandeau'],bronze:['#a8622a','#d8923a','casque'],egypte:['#f0ead0','#2f6fb0','turban','#b9724a'],
 fer:['#4a7a4a','#c8a050','casque'],antiq:['#a83828','#c8a050','casque'],grece:['#e8e0d0','#d8923a','plumes'],alexandre:['#7a4a9a','#d8a63a','plumes'],cesar:['#b02a28','#aab4bb','plumes'],aztec:['#d8a03a','#3a9a6a','plumes','#b9724a'],
 ma:['#5a6a8a','#aab4bb','casque'],charlemagne:['#3f6a9a','#8c99a4','casque'],vikings:['#7a5a3a','#aab4bb','casque'],mongols:['#8a4a2a','#4a3020','turban'],japon:['#3a3a6a','#8a2020','casque'],croisades:['#e8e0d0','#d8d0b8','turban','#c98a5a'],chine:['#b03a2a','#d8a63a','chapeau'],centans:['#3a5aa0','#8c99a4','casque'],
 modernes:['#6a3a8a','#3a2a4a','tricorne'],leonard:['#8a2a4a','#5a2030','chapeau'],pirates:['#d8d0c0','#b02a28','bandeau'],revus:['#2a4a8a','#2a2a3a','tricorne'],revfr:['#e8e4d8','#c02a30','bandeau'],napoleon:['#2a3f8a','#1c1e26','tricorne'],secession:['#4a5f8a','#33456a','chapeau'],steam:['#7a5a3a','#3a2a20','chapeau'],
 guerres:['#7a7a50','#5f6b45','casque'],atom:['#4b5060','#2b2f3a','chapeau'],num:['#33405a','#9aa8b3','robot','#c9d3da'],futur:['#8c93a6','#7dff6a','alien','#9fe07a']};
// q = petit pinceau : couleur, x, y, largeur, hauteur
const pinceau=g=>(c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(x|0,y|0,w,h)};
function porteur(g,ep,pas,dos){const q=pinceau(g),[t,k,sorte,peau]=HABITS[ep]||HABITS.ma,p=peau||PEAU,o='#1a1208';
 q(o,-6,-3,5,5);q(o,1,-3,5,5);q(p,-5,pas?-3:-2,3,3);q(p,2,pas?-2:-3,3,3);
 q(o,-7,-12,14,10);q(t,-6,-11,12,8);q('rgba(0,0,0,.22)',-6,-5,12,2);q('rgba(255,255,255,.2)',-6,-11,12,1);q(o,-6,-7,12,1);
 q(o,-6,-21,12,10);q(p,-5,-20,10,8);if(!dos){q(o,-3,-16,2,2);q(o,2,-16,2,2)}
 if(sorte==='rien'){q(k,-6,-22,12,4);q(k,-6,-19,2,5);q(k,4,-19,2,5)}
 else if(sorte==='bandeau'){q('#3b2414',-5,-22,10,3);q(k,-6,-19,12,2)}
 else if(sorte==='casque'||sorte==='plumes'){q(o,-7,-23,14,6);q(k,-6,-22,12,4);q('rgba(255,255,255,.35)',-4,-22,4,1);if(sorte==='plumes'){q(o,-2,-28,5,6);q('#d02848',-1,-27,3,5)}else q(k,-1,-18,2,3)}
 else if(sorte==='turban'){q(o,-7,-23,14,6);q(k,-6,-22,12,4);q(k,5,-18,2,7)}
 else if(sorte==='chapeau'){q(o,-9,-20,18,3);q(k,-8,-20,16,2);q(o,-5,-24,10,5);q(k,-4,-23,8,3)}
 else if(sorte==='tricorne'){q(o,-9,-22,18,4);q(k,-8,-22,16,3);q(k,-5,-24,10,2);q('#d8a63a',-8,-20,16,1)}
 else if(sorte==='robot'){q(k,-5,-20,10,8);q('#ff4f3a',-4,-17,8,2);q(o,-1,-24,2,3);q('#ff4f3a',-1,-25,2,2)}
 else{q(p,-6,-23,12,6);q(o,-4,-18,3,4);q(o,1,-18,3,4);q(k,-1,-26,2,3)}}
// arme tenue : dessinée vers la droite, la main est à l'origine
const FER='#cdd2de',BOIS='#a0662e',NOIR='#1a1208',BRONZE='#d8923a';
function armeTenue(g,A){const q=pinceau(g),n=A.niv,m=n<2?'#c0bcb0':n<3?BRONZE:FER,barre=(x,y,w,h,c)=>{q(NOIR,x-1,y-1,w+2,h+2);q(c,x,y,w,h)};
 switch(A.dessin){
 case'dague':barre(0,-1,3,2,BOIS);barre(3,-1,8,3,m);break;
 case'epee':barre(-1,-1,3,2,BOIS);barre(2,-3,2,6,'#d8a63a');barre(4,-1,A.arme==='Espadon'?19:13,3,m);q('#fff',5,-1,9,1);break;
 case'courbe':barre(-1,-1,4,2,BOIS);barre(3,-1,6,3,m);barre(8,-3,6,3,m);barre(13,-5,3,3,m);break;
 case'hache':barre(0,-1,15,2,BOIS);barre(10,-6,5,7,m);if(A.arme==='Faux de guerre')barre(14,-3,8,3,m);break;
 case'masse':if(A.arme==='Nunchaku'){barre(0,-1,7,2,BOIS);barre(9,1,7,2,BOIS);q('#8c93a6',7,0,2,1)}else{barre(0,-1,5,2,BOIS);barre(5,-3,11,6,BOIS);for(let i=0;i<3;i++){q('#2a2a3a',6+i*4,-5,2,3);q('#2a2a3a',6+i*4,3,2,3)}}break;
 case'lance':barre(-7,-1,22,2,A.niv>7?'#5fd8ff':BOIS);barre(15,-2,6,4,A.niv>7?'#fff':m);if(A.arme==='Naginata')barre(17,-4,6,3,m);break;
 case'fusil':if(A.arme==='Pistolet à silencieux'){barre(0,-2,6,3,'#4b5060');barre(6,-2,6,2,'#8c93a6');q('#2b2f3a',1,1,2,4)}else{barre(-3,-1,7,4,A.niv>7?'#d5dde2':BOIS);barre(4,-1,13,2,A.niv>7?'#ff4f6a':'#8c93a6');if(A.arme==='Baïonnette')barre(17,-1,6,2,FER)}break;
 case'tube':barre(0,-3,14,6,BRONZE);q('#ec9a2e',14,-2,3,4);break;
 case'arc':g.strokeStyle=NOIR;g.lineWidth=3;g.beginPath();g.arc(1,0,9,-1.2,1.2);g.stroke();g.strokeStyle=BOIS;g.lineWidth=2;g.stroke();q('#e8e0d0',4,-8,1,16);break;
 case'miroir':q(NOIR,1,-9,8,18);q(BRONZE,2,-8,6,16);q('#fff3b0',4,-6,3,12);break;
 case'poing':barre(0,-3,6,6,A.niv>7?'#5fd8ff':n<2?'#8e8a80':m);if(A.arme==='Griffes de tigre')for(let i=-2;i<3;i+=2)q(FER,6,i,5,1);break;
 case'crochet':q('#8a6a3a',0,0,10,1);barre(9,-3,2,6,m);barre(11,-3,3,2,m);barre(11,1,3,2,m);break;
 case'corde':g.strokeStyle='#c8a060';g.lineWidth=2;g.beginPath();g.ellipse(9,-2,6,4,0,0,7);g.stroke();break;
 case'filet':filetForme(g,8,0,7);break;
 case'bouclier':if(A.o.tir){g.save();g.translate(3,3);armeTenue(g,{dessin:'fusil',niv:4,arme:'',o:{}});g.restore()}break;
 case'caillou':case'baton':case'disque':case'bombe':case'rocher':g.save();g.translate(5,-1);objetVol(g,A.dessin==='bombe'?'bombe':A.dessin,A);g.restore();break;
 default:g.save();g.translate(6,2);g.scale(.7,.7);piegeForme(g,A);g.restore()}}
function filetForme(g,x,y,r){g.strokeStyle='#e8dcc0';g.lineWidth=1;g.beginPath();g.arc(x,y,r,0,7);for(let i=-r+3;i<r;i+=4){const k=Math.sqrt(r*r-i*i);g.moveTo(x+i,y-k);g.lineTo(x+i,y+k);g.moveTo(x-k,y+i);g.lineTo(x+k,y+i)}g.stroke()}
function piegeForme(g,A){const q=pinceau(g);switch(A.dessin){
 case'fosse':g.fillStyle='#1a1208';g.beginPath();g.ellipse(0,0,12,7,0,0,7);g.fill();g.fillStyle='#3a2a1a';g.beginPath();g.ellipse(0,-1,10,5,0,0,7);g.fill();for(const x of[-6,-1,4])q('#c8a060',x,-4,2,5);break;
 case'pointes':for(const[x,y]of[[-7,-2],[1,-5],[4,2],[-3,3]]){q(NOIR,x-1,y-3,4,6);q(FER,x,y-3,1,5);q(FER,x-1,y+1,4,1)}break;
 case'barbele':g.strokeStyle='#4b5060';g.lineWidth=1;for(let i=-12;i<12;i+=5){g.beginPath();g.arc(i+3,0,5,0,7);g.stroke();q(FER,i+2,-6,2,2);q(FER,i+5,3,2,2)}q('#6a4a2a',-14,-7,2,12);q('#6a4a2a',13,-7,2,12);break;
 default:{const c=A.o.gravite?'#8a5ad8':A.niv<6?'#6a4a2a':'#4b5060';g.fillStyle=NOIR;g.beginPath();g.ellipse(0,0,9,6,0,0,7);g.fill();g.fillStyle=c;g.beginPath();g.ellipse(0,-1,7,4.5,0,0,7);g.fill();if(A.arme==='Mine marine')for(const x of[-8,-3,3,8])q('#8c93a6',x-1,-7,2,3);q((T*4|0)%2?'#ff4f3a':'#5a1010',-1,-3,3,3)}}}
function objetVol(g,k,A){const q=pinceau(g);switch(k){
 case'fleche':q(NOIR,-9,-1,16,3);q(BOIS,-8,0,13,1);q(FER,5,-1,4,3);q('#f4f0dc',-9,-2,3,5);break;
 case'lance':q(NOIR,-13,-2,24,4);q(BOIS,-12,-1,18,2);q(A.niv<2?'#efe6cf':FER,6,-2,7,4);break;
 case'balle':q('#ffe9a0',-9,-1,6,2);q(NOIR,-3,-2,7,4);q('#d9b45a',-2,-1,5,2);break;
 case'boulet':g.fillStyle=NOIR;g.beginPath();g.arc(0,0,5,0,7);g.fill();q('#6a7080',-2,-3,2,2);break;
 case'plasma':g.fillStyle='rgba(95,216,255,.4)';g.beginPath();g.arc(0,0,9,0,7);g.fill();g.fillStyle='#5fd8ff';g.beginPath();g.arc(0,0,6,0,7);g.fill();q('#fff',-2,-2,4,4);break;
 case'eclair':q('#5fd8ff',-7,-2,6,2);q('#fff',-2,-1,5,2);q('#5fd8ff',2,0,6,2);break;
 case'torpille':q(NOIR,-11,-4,21,8);q('#8c93a6',-10,-3,17,6);q('#d02848',7,-3,3,6);q('#fff',-15,-2,4,1);q('#fff',-16,1,5,1);break;
 case'feu':g.fillStyle='#ec9a2e';g.beginPath();g.arc(0,0,6,0,7);g.fill();g.fillStyle='#ffd84a';g.beginPath();g.arc(-1,0,3,0,7);g.fill();break;
 case'rocher':g.fillStyle=NOIR;g.beginPath();g.arc(0,0,10,0,7);g.fill();g.fillStyle='#8e8a80';g.beginPath();g.arc(0,0,9,0,7);g.fill();q('#c0bcb0',-5,-5,4,3);q('#5a5650',2,2,4,2);break;
 case'baton':q(NOIR,-7,-2,14,4);q(BOIS,-6,-1,12,2);break;
 case'hache':q(NOIR,-7,-2,14,4);q(BOIS,-6,-1,11,2);q(NOIR,1,-6,6,8);q(FER,2,-5,4,6);break;
 case'disque':g.strokeStyle=NOIR;g.lineWidth=4;g.beginPath();g.arc(0,0,5,0,7);g.stroke();g.strokeStyle='#d8a63a';g.lineWidth=2;g.stroke();break;
 case'filet':filetForme(g,0,0,10);break;
 case'corde':g.strokeStyle='#c8a060';g.lineWidth=2;g.beginPath();g.ellipse(0,0,7,5,0,0,7);g.stroke();break;
 case'crochet':q(FER,-2,-4,3,8);q(FER,1,-4,4,2);q(FER,1,2,4,2);break;
 case'bombe':g.fillStyle=NOIR;g.beginPath();g.arc(0,0,6,0,7);g.fill();g.fillStyle=A.o.sol==='gaz'?'#7a9a3a':A.o.flash?'#e8e8f0':A.niv<6?'#5a3a2a':'#5f6b45';g.beginPath();g.arc(0,0,5,0,7);g.fill();q('#ffd84a',2,-8,3,3);break;
 default:q(NOIR,-3,-3,7,6);q('#c0bcb0',-2,-2,5,4)}}
// machines, montures et engins : dessinés vers la droite, posés sur y = 0 ; a = 0 ou 1 (animation)
function engin(g,A,a){const q=pinceau(g),o=NOIR,b=(c,x,y,w,h)=>{q(o,x-1,y-1,w+2,h+2);q(c,x,y,w,h)},roue=(x,r,c=BOIS)=>{g.fillStyle=o;g.beginPath();g.arc(x,-r,r,0,7);g.fill();g.fillStyle=c;g.beginPath();g.arc(x,-r,r-2,0,7);g.fill();q(o,x-(a?r-2:0),-r-(a?0:r-2),a?r*2-4:1,a?1:r*2-4)},
 rond=(c,x,y,rx,ry)=>{g.fillStyle=o;g.beginPath();g.ellipse(x,y,rx+1,ry+1,0,0,7);g.fill();g.fillStyle=c;g.beginPath();g.ellipse(x,y,rx,ry,0,0,7);g.fill()},homme=(x,y,s=.8)=>{g.save();g.translate(x,y);g.scale(s,s);porteur(g,A.ep,a);g.restore()},
 cheval=(x,c)=>{b(c,x-13,-17,24,10);b(c,x+8,-26,6,12);b(c,x+11,-26,9,6);for(const[u,v]of[[-12,a],[-6,1-a],[4,a],[9,1-a]])b(c,x+u,-8,3,v?7:5);b('#3b2414',x-17,-17,3,9);q('#3b2414',x+7,-27,2,10);q(o,x+15,-24,1,2)};
 switch(A.dessin){
 case'cavalier':cheval(0,A.ep==='croisades'?'#c9a070':'#8a5a34');homme(-2,-14,.85);if(A.style==='charge'){g.save();g.translate(3,-22);armeTenue(g,{...A,dessin:A.arme.startsWith('Sabre')?'courbe':'lance'});g.restore()}else{g.save();g.translate(5,-24);armeTenue(g,{dessin:'arc',niv:4});g.restore()}break;
 case'char':cheval(12,'#a87a4a');b('#c8a050',-26,-17,16,9);homme(-18,-13,.8);roue(-18,7);break;
 case'elephant':rond('#8e8a92',-2,-24,20,15);rond('#9a96a0',18,-30,9,10);for(const[x,v]of[[-17,a],[-8,1-a],[4,a],[11,1-a]])b('#7a7680',x,-12,6,v?11:9);b('#8e8a92',24,-26,4,17);b('#fff8e8',20,-19,10,2);rond('#7a7680',13,-30,5,8);q(o,21,-33,2,2);b('#b02a28',-13,-46,20,8);homme(-3,-40,.75);break;
 case'catapulte':b('#6a4a2a',-20,-9,38,4);roue(-13,6);roue(11,6);b('#6a4a2a',-3,-26,4,18);g.save();g.translate(-1,-22);g.rotate(a?-.9:-.25);b(BOIS,-20,-1,26,3);b('#6a4a2a',-24,-4,7,6);g.restore();if(A.arme==='Trébuchet')b('#5a5650',2,-24,9,10);homme(22,0,.75);break;
 case'baliste':b('#6a4a2a',-12,-13,22,4);roue(-8,5);roue(6,5);b(BOIS,-10,-19,26,3);g.strokeStyle=o;g.lineWidth=4;g.beginPath();g.moveTo(8,-28);g.quadraticCurveTo(18,-18,8,-8);g.stroke();g.strokeStyle='#c8a050';g.lineWidth=2;g.stroke();if(A.arme==='Hwacha'){b('#a8622a',-10,-30,18,14);for(let i=0;i<9;i++)q(o,-8+(i%3)*6,-28+(i/3|0)*4,2,2)}homme(-18,0,.75);break;
 case'canon':if(A.arme==='Canon antiaérien'){b('#5f6b45',-10,-8,20,7);g.save();g.translate(0,-10);g.rotate(-.7);b('#8c93a6',0,-3,24,3);b('#8c93a6',0,2,24,3);g.restore();homme(-15,0,.75)}else if(A.niv>7){b('#8c93a6',-13,-9,24,8);b('#d5dde2',-8,-18,18,8);b('#5fd8ff',10,-17,10,6);homme(-18,0,.75)}else{const c=A.niv<5?'#5a5650':A.arme==='Canon Parrott'?'#3a3f4a':BRONZE;b('#6a4a2a',-16,-9,22,4);b(c,-9,-18,26,8);b(c,15,-19,3,10);if(A.arme==='Canon à rouages'){rond('#d8a63a',-6,-20,5,5);rond('#c8a050',2,-22,3,3)}roue(-3,7);homme(-18,0,.75)}break;
 case'tortue':g.fillStyle=o;g.beginPath();g.moveTo(-22,-6);g.lineTo(0,-34);g.lineTo(22,-6);g.fill();g.fillStyle='#b98a4a';g.beginPath();g.moveTo(-19,-8);g.lineTo(0,-31);g.lineTo(19,-8);g.fill();q('#6a4a2a',-1,-30,2,22);b('#8a6a3a',-22,-8,44,5);for(let i=0;i<5;i++)b(BRONZE,-20+i*9,-7,4,3);roue(-12,3);roue(12,3);break;
 case'mortier':b('#4b5060',-9,-5,20,4);g.save();g.translate(0,-6);g.rotate(-1);b('#5f6b45',-2,-4,20,8);g.restore();homme(-15,0,.75);break;
 case'tank':b('#3f4a30',-22,-10,44,9);for(let i=0;i<5;i++)rond('#8c93a6',-17+i*8.5+(a?1:0),-5,3,3);b('#5f6b45',-20,-17,38,7);b('#6f7f50',-10,-25,20,8);b('#5f6b45',10,-23,18,3);b('#4b5060',-3,-28,7,3);break;
 case'pirogue':homme(-6,-4,.8);homme(9,-4,.8);b('#8a5a34',-24,-9,48,7);b('#a0662e',-26,-13,5,6);b('#a0662e',22,-13,5,6);break;
 case'bateau':{const fer=A.niv>5,c=fer?'#4b5060':'#8a5a34';b(c,-28,-13,56,10);b(c,22,-17,9,6);if(fer){b('#5f6675',-10,-22,20,9);b('#2b2f3a',8,-20,14,3);b('#2b2f3a',-18,-26,5,13)}else{b('#6a4a2a',-2,-42,3,30);b('#f4f0dc',-14,-39,27,17);if(A.ep==='pirates'){q(o,-4,-36,8,6);q(o,-3,-30,6,3);q('#f4f0dc',-3,-34,2,2);q('#f4f0dc',1,-34,2,2);b('#f4f0dc',15,-34,11,12)}else q('#b02a28',-14,-32,27,3);for(let i=0;i<5;i++)A.ep==='pirates'?q(o,-20+i*9,-10,4,3):b(BOIS,-20+i*9+(a?2:0),-5,2,9)}break}
 case'sousmarin':rond('#4b5060',0,-8,28,8);b('#5f6675',-6,-22,13,9);b('#8c93a6',1,-29,2,7);q('#8c93a6',1,-29,6,2);if(A.niv===7&&A.o.boss)for(let i=0;i<3;i++)q('#ffd84a',10+i*5,-11,3,3);break;
 case'ballon':rond('#e8dcc0',0,-34,15,17);q('#b02a28',-5,-50,4,32);q('#2a4a8a',3,-50,4,32);q('#6a4a2a',-6,-18,1,9);q('#6a4a2a',5,-18,1,9);b(BOIS,-7,-10,14,8);break;
 case'zeppelin':rond('#8c93a6',0,-22,36,12);q('#cdd2de',-24,-29,44,2);q('#6a7080',-34,-22,68,1);b('#6a7080',-38,-32,8,8);b('#6a7080',-38,-18,8,8);b('#4b5060',-8,-9,18,6);q('#ffd84a',-5,-7,3,2);q('#ffd84a',2,-7,3,2);break;
 case'avion':{const f=A.o.furtif,c=f?'#2b2f3a':A.arme==='Napalm'?'#5f7a3c':'#7a7a50';if(f){g.fillStyle=o;g.beginPath();g.moveTo(24,-10);g.lineTo(-20,-24);g.lineTo(-10,-10);g.lineTo(-20,4);g.fill();g.fillStyle=c;g.beginPath();g.moveTo(20,-10);g.lineTo(-16,-21);g.lineTo(-7,-10);g.lineTo(-16,1);g.fill();q('#5fd8ff',6,-11,5,2)}else{b(c,-22,-13,40,7);b(c,-24,-22,6,11);b(c,-6,-9,14,12);b(c,-4,-20,10,8);b('#9cd8f0',4,-16,7,4);q('#fff',-2,-3,5,5);q('#d02848',-1,-2,3,3);if(A.niv===7&&A.ep==='guerres')q('#cdd2de',19,a?-17:-12,2,a?15:5)}break}
 case'helico':b('#5f6b45',-12,-18,24,13);b('#9cd8f0',4,-16,8,7);b('#5f6b45',-30,-15,18,4);b('#5f6b45',-32,-21,4,9);q(o,-1,-23,3,5);q('#8c93a6',a?-28:-14,-24,a?58:30,2);b('#4b5060',-10,-3,22,2);break;
 default:homme(0,0,1)}}
// bouclier porté devant, du côté où l'ennemi regarde
function bouclierForme(g,A){const q=pinceau(g),n=A.arme;if(n==='Bouclier en peau'){g.fillStyle=NOIR;g.beginPath();g.ellipse(0,0,5,10,0,0,7);g.fill();g.fillStyle='#b0702c';g.beginPath();g.ellipse(0,0,4,9,0,0,7);g.fill();q('#6a3e1a',-1,-5,2,10)}
 else if(A.niv>7){q(NOIR,-3,-13,7,24);q('rgba(156,216,240,.85)',-2,-12,5,22);q('#fff',-1,-10,1,10)}
 else if(n==='Pavois'||n==='Formation en tortue'||n==='Bouclier, casque'){q(NOIR,-3,-12,8,22);q(n==='Pavois'?'#3a5aa0':'#b02a28',-2,-11,6,20);q('#d8a63a',0,-4,2,6)}
 else{g.fillStyle=NOIR;g.beginPath();g.ellipse(0,0,6,10,0,0,7);g.fill();g.fillStyle='#4a7a4a';g.beginPath();g.ellipse(0,0,5,9,0,0,7);g.fill();q('#c8a050',-2,-2,4,4)}}
function armeDraw(e){const A=e.A,o=A.o,M=o.mv,y=e.y-(e.alt||0)+(M==='vol'?Math.sin(T*3+e.ph)*2:0),hit=e.flash>0&&(T*30|0)%2,vise=e.ai==='vise'&&e.calm===undefined||e.ai==='vise'&&!(e.calm>0);
 shadow(e.x,e.y+1,M?(e.boss?46:34):14,e.alt?.4:.3);
 if(vise)annonce(e);
 if(!hit){X.save();X.translate(e.x|0,y|0);if(o.furtif&&e.ai!=='vise')X.globalAlpha*=.3;
  const mont=M;if(mont){if(e.face<0)X.scale(-1,1);if(e.boss)X.scale(1.25,1.25);engin(X,A,(T*(M==='roule'?7:M==='fixe'?0:9)|0)%2||(M==='fixe'&&e.ai==='vise'?1:0))}
  else{const n=A.arme==='Formation en tortue'?3:1,marche=e.ai==='walk'&&!(e.calm>0)?(T*6+e.ph|0)%2:0;
   for(let i=n-1;i>=0;i--){X.save();X.translate(n>1?(i-1)*9:0,n>1?-(i%2)*4:0);if(e.face<0)X.scale(-1,1);porteur(X,A.ep,marche,Math.sin(e.ang)<-.7);X.restore()}
   // l'arme suit la visée ; elle se lève pendant la préparation, puis balaie
   let a=e.ang;if(A.style==='contact'||A.style==='bouclier'&&!o.tir){if(e.ai==='vise')a-=1.5*e.face;else if(e.ai==='frappe')a+=(1.1-2.6*clamp(e.aiT/.26,0,1))*e.face}
   if(A.dessin!=='bouclier'||o.tir){X.save();X.translate(Math.cos(a)*7|0,-9+Math.sin(a)*4|0);X.rotate(a);if(Math.cos(a)<0)X.scale(1,-1);armeTenue(X,A);X.restore()}
   if(A.style==='bouclier'){const bas=e.ai==='frappe'||e.ai==='cool';X.save();X.translate(Math.cos(e.ang)*(bas?3:11)|0,-8+Math.sin(e.ang)*6+(bas?4:0)|0);if(Math.cos(e.ang)<0)X.scale(-1,1);bouclierForme(X,A);X.restore();if(!o.tir&&bas){X.save();X.translate(Math.cos(a)*7|0,-9+Math.sin(a)*4|0);X.rotate(a);armeTenue(X,{dessin:A.niv<3?'lance':'epee',niv:A.niv,arme:'',o:{}});X.restore()}}}
  X.restore()}
 if(e.ai==='vise'&&!(e.calm>0)&&(T*8|0)%2)txt('!',e.x,y-(M?46:34),'Y',8);
 if(e.big&&e.hp>0){const w=e.boss?56:36,yy=y-(e.boss?62:M==='vol'?46:42)|0;X.fillStyle=P['0'];X.fillRect(e.x-w/2|0,yy,w,4);X.fillStyle=P.B;X.fillRect(e.x-w/2+1|0,yy+1,(w-2)*e.hp/e.max|0,2)}}
// l'annonce de l'attaque
function annonce(e){const A=e.A,st=A.style,b=bouche(e),R=portee(e),k=e.vis?1-e.aiT/e.vis:1;X.save();X.globalAlpha=.25+.35*k;X.strokeStyle=X.fillStyle=P.B;
 if(st==='contact'||st==='bouclier'&&!A.o.tir){X.globalAlpha=.12+.2*k;X.beginPath();X.moveTo(e.x,e.y-6);X.arc(e.x,e.y-6,R+7,e.ang-.95,e.ang+.95);X.fill()}
 else if(['charge','jet','colle','bouclier'].includes(st)){X.lineWidth=st==='charge'?3:2;X.setLineDash([5,5]);const n=A.o.tour?A.o.n:1;for(let i=0;i<n;i++){const a=e.ang+i/n*DEUX_PI,L=st==='charge'?R*1.25:Math.min(R,220);X.beginPath();X.moveTo(b.x,b.y);X.lineTo(b.x+Math.cos(a)*L,b.y+Math.sin(a)*L);X.stroke()}}
 X.restore()}
function ennemisSol(){// sous les personnages : eau, flammes, gaz, pièges, cercles d'arrivée
 if(S.eau){X.fillStyle='#3f8fc0';X.fillRect(0,58,W,24);X.fillStyle='#8fd0f0';for(let i=0;i<14;i++)X.fillRect(((i*31+T*12)%(W+20))-10|0,62+(i*7)%18,9,1);X.fillStyle='#e8dcc0';X.fillRect(0,82,W,3)}
 for(const p of S.pieges||[]){X.save();X.translate(p.x|0,p.y|0);X.globalAlpha=p.arme>0?((T*10|0)%2?.4:.9):p.t<2&&(T*8|0)%2?.4:1;piegeForme(X,p.A);X.restore();if(p.A.o.gravite){X.globalAlpha=.25;X.strokeStyle='#8a5ad8';X.beginPath();X.arc(p.x,p.y,72-(T*40%60),0,7);X.stroke();X.globalAlpha=1}}
 for(const f of S.sols||[]){const g=f.k==='gaz';for(let i=0;i<(g?8:10);i++){const a=i*2.4+T*(g?.5:0),r=f.r*Math.sqrt((i+.5)/(g?8:10))*.9,x=f.x+Math.cos(a)*r,y=f.y+Math.sin(a)*r*.7;X.globalAlpha=Math.min(1,f.t)*(g?.4:.85);if(g){X.fillStyle='#a8c84a';X.beginPath();X.arc(x,y-4,8,0,7);X.fill()}else{const h=5+((T*12+i*3|0)%4);X.fillStyle='#ec9a2e';X.fillRect(x-2|0,y-h|0,5,h);X.fillStyle='#ffd84a';X.fillRect(x-1|0,y-h/2|0,3,h/2)}}X.globalAlpha=1}
 for(const l of S.lobs||[]){if(l.t<0)continue;const k=l.t/l.dur;X.globalAlpha=.2+.25*k;X.fillStyle=P.B;X.beginPath();X.ellipse(l.x,l.y,l.z,l.z*.8,0,0,7);X.fill();X.globalAlpha=.8;X.strokeStyle=P.B;X.lineWidth=2;X.beginPath();X.ellipse(l.x,l.y,l.z*k,l.z*.8*k,0,0,7);X.stroke();X.globalAlpha=1;X.lineWidth=1}}
function ennemisAir(){// au-dessus des personnages
 for(const p of S.ep||[]){if(p.colle){const b=bouche(p.e);X.strokeStyle='#c8a060';X.lineWidth=1;X.beginPath();X.moveTo(b.x,b.y);X.lineTo(p.x,p.y);X.stroke()}shadow(p.x,p.y+8,8,.25);X.save();X.translate(p.x|0,p.y|0);X.rotate(p.rot);objetVol(X,p.k,p.A);X.restore()}
 for(const l of S.lobs||[]){if(l.t<0)continue;const k=l.t/l.dur;X.save();X.translate(lerp(l.x0,l.x,k)|0,lerp(l.y0,l.y-4,k)-Math.sin(k*Math.PI)*l.alt|0);X.rotate(l.k==='fleche'?Math.atan2(l.y-l.y0-Math.cos(k*Math.PI)*l.alt*3,l.x-l.x0):T*6);objetVol(X,l.k,l.A);X.restore()}
 for(const r of S.rays||[]){X.globalAlpha=r.t/.25;X.strokeStyle=r.c;X.lineWidth=6;X.beginPath();X.moveTo(r.x,r.y);X.lineTo(r.x+Math.cos(r.a)*420,r.y+Math.sin(r.a)*420);X.stroke();X.strokeStyle='#fff';X.lineWidth=2;X.stroke();X.globalAlpha=1;X.lineWidth=1}
 if(S.pris){const h=S.hero,e=S.pris.e;X.strokeStyle='#c8a060';X.lineWidth=2;X.beginPath();X.moveTo(e.x,e.y-(e.alt||0)-9);X.lineTo(h.x,h.y-8);X.stroke();X.lineWidth=1;filetForme(X,h.x,h.y-8,13)}}
// icône du bestiaire
function armeIcone(id){const A=EA[id],M=A.o.mv,c=canvasOf(M?80:40,M?60:32),g=c.getContext('2d');g.translate(M?40:16,M?54:28);if(M)engin(g,A,0);else{porteur(g,A.ep,0);if(A.style==='bouclier'){g.translate(10,-8);bouclierForme(g,A)}else{g.translate(7,-9);armeTenue(g,A)}}return c}
// ===================== L'ARÈNE : essayer les ennemis armés =====================
// Rien n'y est gagné ni perdu : la partie (pièces, achats, armes) est relue dans la sauvegarde en sortant.
const AR={on:false,niv:1,pretees:true,cible:null};
ET.arene=['?',8,8,10,.6,1];
const ROOMS3={AR:{n:'L\'arène',k:'AR',ex:{}}};
// armes prêtées, du niveau des ennemis : [arme de loin, arme de contact, achats en plus]
const PRET={1:['couteaux','massue_dents'],2:['fronde','epee_de_bronze'],3:['arc','epee_viking'],4:['arbalete','epee_de_chevalier'],5:['mousquet','epee_de_chevalier'],6:['fusil_a_repetition','marteau_de_guerre'],7:['mitrailleuse_lourde','tronconneuse'],8:['fusil_a_plasma','lame_laser']};
const TOUJOURS=['couteaux','k2','k3','k4','f2','f3','q2','q3','q4','q5','massue','diag','roulade','lance'];
function armerArene(){loadGame();coins=0;if(!AR.pretees)return;const[l,m]=PRET[AR.niv];bought=new Set([...bought].filter(a=>['coeur1','coeur2','coeurS','coeurChar'].includes(a)||/^v\d$/.test(a)));for(const a of[...TOUJOURS,l,m==='massue_dents'?'dents':m])bought.add(a);equip=['pierre','massue'];loin=l;mel=m==='massue_dents'?'dents':m;lan=feu=brs=null}
function quitterArene(){if(!AR.on)return;AR.on=false;C1.ch=1;coins=0;loadGame();S={};armure=0}
CHAPTERS.arene={id:'arene',name:'Arène',begin(){AR.on=true;state='arene'},next:{}};
function lancerArene(cible){AR.cible=cible;if(cible)AR.niv=EA[cible].niv;CH=CHAPTERS.arene;AR.on=true;armerArene();stats={coins:0,kills:0,deaths:0,secret:false,comp:false,t0:performance.now(),time:0};C1.ch='A';C1.rs={};C1.armSalle=null;C1.seed=Math.random()*1e6|0;hearts=maxHearts();armure=3;state='play';enterRoom('AR','S');say(cible?EA[cible].qui+' : '+EA[cible].arme:'Niveau '+AR.niv+' : '+GGB_DATA.niveaux[AR.niv-1],2.5)}
function salleArene(){armure=3;hearts=maxHearts();if(AR.cible){const o=EA[AR.cible].o;S.waves=o.boss?[1]:o.mv?[1,2]:[1,2,3];S.wtype=()=>AR.cible}
 else{const L=GGB_DATA.armes_ennemis.filter(a=>a.niv===AR.niv),n=L.filter(a=>!a.o.boss),b=L.filter(a=>a.o.boss),t=L=>L[Math.random()*L.length|0].id;S.waves=b.length?[2,3,4,1]:[2,3,4];S.wtype=()=>S.wave===4?t(b):t(n)}}
const AN=26,arN=i=>({x:8+i*46,y:28,w:43,h:15}),arC=i=>({x:6+(i%2)*188,y:64+(i>>1)*14,w:184,h:13}),AB=[{x:6,y:250,w:120,h:20},{x:132,y:250,w:120,h:20},{x:258,y:250,w:120,h:20}];
SCREENS.arene={
 draw(){X.fillStyle='#14200f';X.fillRect(0,0,W,H);txt('Arène des ennemis armés',W/2,6,'3',8);txt('Clique sur un ennemi pour l\'affronter',W/2,17,'w',8);
  for(let i=0;i<8;i++){const b=arN(i),s=AR.niv===i+1;X.fillStyle=s?P['3']:inBox(b)?P['2']:P.J;X.fillRect(b.x,b.y,b.w,b.h);txt(String(i+1),b.x+b.w/2,b.y+4,s?'0':'w',8)}
  txt(GGB_DATA.niveaux[AR.niv-1],W/2,49,'2',8);
  arListe().forEach((a,i)=>{const b=arC(i),s=inBox(b);X.fillStyle=s?P['3']:'#22341a';X.fillRect(b.x,b.y,b.w,b.h);txt(a.arme.slice(0,22),b.x+4,b.y+3,s?'0':a.o.boss?'f':'w',8,'left')});
  button(AB[0],'Tout le niveau');button(AB[1],AR.pretees?'Armes prêtées':'Mes armes');button(AB[2],'< Retour');txt('Orange : boss. Rien n\'est gagné ni perdu ici.',W/2,275,'2',8)},
 click(){for(let i=0;i<8;i++)if(inBox(arN(i))){AR.niv=i+1;beep(600,.05,'square',.03);return}
  const i=arListe().findIndex((a,i)=>inBox(arC(i)));if(i>=0){lancerArene(arListe()[i].id);return}
  if(inBox(AB[0]))lancerArene(null);else if(inBox(AB[1])){AR.pretees=!AR.pretees;beep(600,.05,'square',.03)}else if(inBox(AB[2])){quitterArene();CH=CHAPTERS[0];state='title';T=0}}};
const arListe=()=>GGB_DATA.armes_ennemis.filter(a=>a.niv===AR.niv);
function ouvrirArene(){caption='';if(!EA||!Object.keys(EA).length){say('La liste des ennemis armés manque.',2);return}CH=CHAPTERS.arene;AR.on=true;state='arene';T=0}
document.getElementById('arene').onclick=ouvrirArene;
// tout autre bouton du menu fait d'abord sortir de l'arène : la vraie partie est relue avant de continuer
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.groups button');if(AR.on&&b&&!['arene','snd','aim','roll','timer','best','dev','frise'].includes(b.id)){quitterArene();state='title'}},true);
