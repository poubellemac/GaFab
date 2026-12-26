function placeRocks(nn){const n=nn||1+(Math.random()<.5?1:0),R=[];let tries=0;while(R.length<n&&tries++<200){const x=90+Math.random()*204,y=100+Math.random()*120;if(Math.hypot(x-192,y-220)<60)continue;if(R.some(o=>Math.hypot(o.x-x,o.y-y)<80))continue;R.push({x,y,r:12,v:R.length%2})}return R}
function startStage(kind){kind=kind||'jungle';applySkin();S={kind,waves:kind==='carriere'?[2,3,4]:[1,2,3],total:kind==='carriere'?9:6,hero:{x:192,y:228,z:0,vz:0,face:'up',walk:0,cd:0,stop:0,roll:0,rcd:0,air:false,dbl:false,jvx:0,jvy:0},stones:[],spits:[],en:[],items:[],coinsOnFloor:[],parts:[],rocks:kind==='marais'?[]:placeRocks(kind==='carriere'?3:0),wave:0,killed:0,spawnT:1.2,door:false,smoke:[]};
 state='intro';T=0;caption='';enterStage()}
// ---------- ennemis : petits dinos cracheurs ----------
function spawnDino(){let x,y,tx,ty,n=0;do{const s=Math.random()*3|0;
 if(s===0){x=14;y=90+Math.random()*150;tx=44;ty=y}else if(s===1){x=370;y=90+Math.random()*150;tx=340;ty=y}else{x=40+Math.random()*300;if(Math.abs(x-192)<30)x+=60;y=50;tx=x;ty=78}}while(!farFrom(tx,ty)&&++n<15);
 S.en.push({id:'dino_cracheur',x,y,tx,ty,r:6,hp:(CH&&CH.dinoHp)||BP('dino_cracheur',S.kind==='carriere'?'pv_carriere':'pv',S.kind==='carriere'?3:1),sp:20,emerge:.9,flash:0,face:1,ai:'walk',aiT:1.5+Math.random()*1.5,ang:0});puff(x,y,'v',10);beep(120,.15,'sawtooth',.03);seen('dino_cracheur')}
function hurt(e,fx,fy,dmg){e.hp-=dmg||stoneDmg();e.flash=.15;stun(e,e.croc?'crocodile':'dino_cracheur');e.x+=fx*4;e.y+=fy*4;beep(e.hp>0?300:160,.08,'square',.05,60);puff(e.x,e.y-6,'y',e.hp>0?4:12);
 if(e.hp<=0){kill(e.croc?'crocodile':'dino_cracheur');S.en.splice(S.en.indexOf(e),1);S.killed++;S.coinsOnFloor.push({x:e.x,y:e.y,t:0,vz:60,z:0});
  if(S.killed>=S.total&&CH.id){S.door=true;beep(600,.1,'square',.05);say('Salle vidée ! Prends l\'escalier en haut.',3)}else if(S.killed>=S.total){const k=S.kind==='marais'?'lien':S.kind==='carriere'?'pierre':'stick';S.items.push({kind:k,x:clamp(e.x,50,330),y:clamp(e.y,90,240),t:0});say('Le dernier ennemi lâche '+ITEMS[k].a+' ! Ramasse-le pour ouvrir le passage.',4)}else if(!S.en.length)S.spawnT=1}}
// ---------- STAGE SECRET : le nid de l'oiseau géant (vue du dessus) ----------
let nestLayer=null;
function buildNest(){
 SPR.gbird=[0,1].map(f=>{const g=grid(64,48);const R=['J','n','j'];
  ell(g,16,24-(f?4:0),15,8,R);ell(g,48,24-(f?4:0),15,8,R);for(let i=0;i<6;i++){dot(g,4+i*4,28-(f?4:0),'N');dot(g,60-i*4,28-(f?4:0),'N')}
  ell(g,32,26,9,12,R);ell(g,32,12,6,5.5,R);ell(g,32,39,5,5,['N','J','n']);dot(g,29,11,'E');dot(g,35,11,'E');dot(g,29,12,'o');dot(g,35,12,'o');
  for(let y=4;y<8;y++)for(let x=31;x<34;x++)dot(g,x,y,y<6?'O':'Y');ell(g,32,26,4,6,['n','j','Z']);return spr(outline(g))});
 SPR.feather=spr(outline((()=>{const g=grid(10,6);for(let x=1;x<9;x++){dot(g,x,3,'J');if(x>2){dot(g,x,2,'j');dot(g,x,4,'j')}}dot(g,9,3,'n');return g})()));
 SPR.egg=spr(outline((()=>{const g=grid(10,12);ell(g,5,6,4,5,['R','w','w']);dot(g,4,4,'j');dot(g,6,8,'j');return g})()));
 const o=canvasOf(W,H),g=o.getContext('2d'),r=rng(5);const px=(c,x,y,w=1,h=1)=>{g.fillStyle=P[c];g.fillRect(x|0,y|0,w,h)};
 for(let i=0;i<900;i++){const a=r()*6.283,rad=58+r()*34,x=192+Math.cos(a)*rad,y=166+Math.sin(a)*rad*.62,len=6+r()*12,b=a+1.57+(r()-.5);for(let k=0;k<len;k++)px(r()<.5?'t':'T',x+Math.cos(b)*k,y+Math.sin(b)*k*.62)}
 for(let i=0;i<300;i++){const a=r()*6.283,rad=r()*56,x=192+Math.cos(a)*rad,y=166+Math.sin(a)*rad*.62;px(r()<.6?'j':'J',x,y,2,1)}
 for(const[x,y]of[[176,160],[206,168],[190,178]])g.drawImage(SPR.egg,x-5,y-6);
 nestLayer=o}
const st3={
 start(){if(!nestLayer)buildNest();applySkin();S={stageN:3,hero:{x:192,y:240,z:0,vz:0,face:'up',walk:0,cd:0,stop:0,roll:0,rcd:0,air:false,dbl:false,jvx:0,jvy:0},stones:[],feathers:[],coinsOnFloor:[],parts:[],rocks:[],en:[],items:[],
  boss:{x:192,y:-40,hp:BP('oiseau_geant','pv',12),max:BP('oiseau_geant','pv',12),flash:0,ai:'enter',t:1.5,ang:-1.57,vx:0,vy:0,alt:30},door:false,spear:false};seen('oiseau_geant');state='intro';T=0;caption='';enterStage()},
 update(dt){for(const p of S.parts){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=.9;p.vy*=.9;p.t-=dt}S.parts=S.parts.filter(p=>p.t>0);if(state==='dead')return;
  const h=S.hero;h.cd-=dt;h.stop-=dt;h.rcd-=dt;let vx=0,vy=0;
  if(h.air){vx=h.jvx;vy=h.jvy}else if(h.roll>0){h.roll-=dt;vx=h.rvx;vy=h.rvy}else if(h.stop<=0){const m=moveVec();if(m){h.face=dir4(m[0],m[1]);vx=m[0]*spd();vy=m[1]*spd()}}
  if(vx||vy)h.walk+=dt;h.x+=vx*dt;h.y+=vy*dt;
  if(h.air){h.z+=h.vz*dt;h.vz-=512*dt;if(h.z<=0){h.z=0;h.air=false}}
  const atDoor=S.door&&Math.abs(h.x-192)<16;h.x=clamp(h.x,atDoor&&h.y<FL.y0?178:FL.x0,atDoor&&h.y<FL.y0?206:FL.x1);h.y=clamp(h.y,atDoor?24:FL.y0,FL.y1);
  if(atDoor&&h.y<34){beep(500,.3,'triangle',.05,900);goNext('nid');return}
  if(btnL&&h.cd<=0&&h.roll<=0&&stoneOk()){let dx=mouse.x-h.x,dy=mouse.y-(h.y-10),dl=Math.hypot(dx,dy);if(dl<4)[dx,dy]=DIRS[h.face];const[fx,fy]=viser(dx,dy);h.face=dir4(dx,dy);throwStone(h,{x:h.x,y:h.y-8,vx:fx*stoneSpd(),vy:fy*stoneSpd(),dist:0,b:0,k:rangedId()});h.cd=stoneCd();if(!h.air)h.stop=can('marche')?0:.2;beep(700,.05,'square',.03,400)}
  const b=S.boss;
  for(const s of S.stones){s.x+=s.vx*dt;s.y+=s.vy*dt;s.dist+=Math.hypot(s.vx,s.vy)*dt;
   if(s.x<FL.x0-6||s.x>FL.x1+6){s.vx=-s.vx;s.x=clamp(s.x,FL.x0-6,FL.x1+6);s.b++}if(s.y<FL.y0-8||s.y>FL.y1+6){s.vy=-s.vy;s.y=clamp(s.y,FL.y0-8,FL.y1+6);s.b++}
   if(s.dist>stoneRange()){s.dead=1;continue}
   if(b&&b.hp>0&&b.ai!=='enter'&&Math.hypot(b.x-s.x,b.y-s.y)<20){s.dead=1;hitB(stoneDmg(),s.b>0)}}
  S.stones=S.stones.filter(s=>!s.dead);
  if(btnR&&h.cd<=0&&h.roll<=0&&prMelee)meleeHit(h,()=>b&&b.hp>0&&b.ai!=='enter'?[{x:b.x,y:b.y+6,r:14}]:[],(e,d)=>hitB(d,false),prDmg(),prMelee);
  function hitB(dmg,bounce){const s={x:b.x,y:b.y};b.hp-=dmg;b.flash=.15;puff(s.x,s.y,'j',8);beep(260,.08,'square',.05,120);
    if(bounce){S.coinsOnFloor.push({x:b.x,y:b.y+10,t:0,z:0,vz:80});say('Touché par rebond : pièce bonus !',1.5)}
    if(b.hp<=0){kill('oiseau_geant');shake=.5;beep(90,1,'sawtooth',.06,30);puff(b.x,b.y,'j',30);for(let i=0;i<5;i++)S.coinsOnFloor.push({x:b.x+Math.random()*30-15,y:b.y+Math.random()*20-10,t:0,z:0,vz:60+Math.random()*60});S.spear=true;say('L\'oiseau géant est vaincu ! La lance est dans le nid.',4)}}
  // oiseau géant
  if(b&&b.hp>0){b.flash-=dt;b.t-=dt;const dx=h.x-b.x,dy=h.y-b.y,d=Math.hypot(dx,dy)||1;
   if(b.ai==='enter'){b.y+=60*dt;if(b.t<=0){b.ai='circle';b.t=2.5;say(CH.id?'Le ptérodactyle géant défend son nid !':'L\'oiseau géant défend son nid !',2)}}
   else if(b.ai==='circle'){b.ph=(b.ph||0)+dt*1.2;const tx=192+Math.cos(b.ph)*110,ty=150+Math.sin(b.ph)*60;b.x+=(tx-b.x)*dt*2;b.y+=(ty-b.y)*dt*2;b.ang=Math.atan2(ty-b.y,tx-b.x);
    if(b.t<=0){b.next=!b.next;if(b.next){b.ai='aim';b.t=.9;b.ang=Math.atan2(dy,dx);beep(600,.8,'sine',.03,1200)}else{b.ai='volley';b.t=.6;b.ang=Math.atan2(dy,dx)}}}
   else if(b.ai==='aim'){if(b.t<=0){b.ai='dash';b.t=1.4;b.vx=Math.cos(b.ang)*240;b.vy=Math.sin(b.ang)*240;beep(300,.5,'sawtooth',.05,80)}}
   else if(b.ai==='dash'){b.x+=b.vx*dt;b.y+=b.vy*dt;if(b.x<FL.x0||b.x>FL.x1||b.y<FL.y0||b.y>FL.y1||b.t<=0){b.x=clamp(b.x,FL.x0,FL.x1);b.y=clamp(b.y,FL.y0,FL.y1);b.ai='circle';b.t=2.2;shake=.2}}
   else if(b.ai==='volley'){if(b.t<=0){for(let i=-2;i<=2;i++){const a=Math.atan2(dy,dx)+i*.22;S.feathers.push({x:b.x,y:b.y,vx:Math.cos(a)*95,vy:Math.sin(a)*95,a})}beep(900,.2,'triangle',.05,400);b.ai='circle';b.t=2.4}}
   if(b.ai!=='enter'&&d<20&&h.z<8)hurtHero(1)}
  for(const f of S.feathers){f.x+=f.vx*dt;f.y+=f.vy*dt;if(f.x<FL.x0-10||f.x>FL.x1+10||f.y<FL.y0-10||f.y>FL.y1+10)f.dead=1;else if(Math.hypot(f.x-h.x,f.y-(h.y-6))<8&&h.z<6){f.dead=1;hurtHero(1)}}
  S.feathers=S.feathers.filter(f=>!f.dead);
  aimantPieces(h,dt);for(const c of S.coinsOnFloor){c.t+=dt;if(c.vz||c.z>0){c.z+=c.vz*dt;c.vz-=300*dt;if(c.z<0){c.z=0;c.vz=c.vz<-30?-c.vz*.4:0}}if(Math.hypot(c.x-h.x,c.y-h.y)<coinR()&&h.z<10){c.got=1;gainCoin();beep(988,.06,'square',.04)}}
  S.coinsOnFloor=S.coinsOnFloor.filter(c=>!c.got&&c.t<10);
  if(S.spear&&!S.door&&Math.hypot(h.x-192,h.y-166)<14){S.door=true;hasSpear=true;bought.add('lance');saveGame();beep(600,.1,'square',.05);setTimeout(()=>beep(900,.2,'square',.05),100);say('Gron Gron récupère sa lance ! Le passage du haut est ouvert.',4)}},
 draw(){X.drawImage(room(S.door?'open-ufo':'ufo'),0,0);X.drawImage(nestLayer,0,0);
  if(S.spear&&!S.door){X.save();X.translate(192,166);X.rotate(-.5);weapon(-14,24,true);X.restore();if((T*3|0)%2){X.fillStyle=P.w;X.fillRect(200,154,2,2)}}
  for(const c of S.coinsOnFloor){if(c.t>7&&(c.t*(c.t>9?16:8)|0)%2)continue;shadow(c.x,c.y+3,8,.25);X.drawImage(SPR.coin[(c.t*8|0)%4],c.x-4|0,c.y-6-c.z|0)}
  const h=S.hero;if(state==='dead'){if(T<.6)drawHero(h,(T*20|0)%2)}else drawHero(h,false);
  for(const f of S.feathers){shadow(f.x,f.y+6,8,.2);X.save();X.translate(f.x|0,f.y|0);X.rotate(f.a);X.drawImage(SPR.feather,-5,-3);X.restore()}
  const b=S.boss;if(b&&b.hp>0){shadow(b.x,b.y+30,56,.25);
   if(b.ai==='aim'){X.globalAlpha=.5;X.strokeStyle=P.Y;X.setLineDash([3,4]);X.beginPath();X.moveTo(b.x,b.y);X.lineTo(b.x+Math.cos(b.ang)*300,b.y+Math.sin(b.ang)*300);X.stroke();X.setLineDash([]);X.globalAlpha=1}
   if(!(b.flash>0&&(T*30|0)%2)){X.save();X.translate(b.x|0,b.y|0);X.rotate(b.ang+1.57);X.drawImage(SPR.gbird[(T*(b.ai==='dash'?12:5)|0)%2],-32,-24);X.restore()}
   X.fillStyle=P['0'];X.fillRect(142,14,100,6);X.fillStyle=P.Y;X.fillRect(143,15,b.hp/b.max*98|0,4)}
  swingDraw(h);for(const s of S.stones){shadow(s.x,s.y+5,8,.25);stoneDraw(s,0)}
  for(const p of S.parts){X.fillStyle=P[p.c];X.fillRect(p.x|0,p.y|0,2,2)}},
 hud(){X.fillStyle=P['0'];X.fillRect(0,0,W,11);txt(CH.id?'LE NID':'STAGE SECRET',4,2,'3',8,'left');txt(prW(),W/2-40,2,'w');
  drawCoins(coins,W/2+20,2);drawHearts(W-4);drawVer();
  if(state==='intro'){X.globalAlpha=.88;X.fillStyle=P['0'];X.fillRect(0,96,W,92);X.globalAlpha=1;txt(CH.id?'LE NID':'STAGE SECRET',W/2,106,'3',16);txt(CH.id?'Le nid du ptérodactyle géant':'Le nid de l\'oiseau géant',W/2,128,'w');txt(CH.id?'Il garde son nid... et ses pièces !':'Par le trou du dino... un nid géant !',W/2,144,'2');txt('Bats l\'oiseau pour reprendre ta lance.',W/2,156,'2');if((T*2|0)%2)txt('Cliquer pour commencer',W/2,172,'3')}
  if(state==='dead'&&T>.6){X.globalAlpha=.9;X.fillStyle=P['0'];X.fillRect(0,110,W,56);X.globalAlpha=1;txt('Gron Gron est tombé !',W/2,122,'w');if(T>.8)txt('Cliquer pour recommencer (pièces du stage perdues)',W/2,144,'3')}}};
// ---------- alien gris (boss) ----------
function alien(armCut){const g=grid(48),R=['b','c','d'];
 ell(g,24,32,7,9,R);
 for(const[x0,y0,x1,y1,cut]of[[18,26,11,39,armCut],[30,26,37,39,0]]){if(cut)continue;for(let i=0;i<=10;i++){const x=x0+(x1-x0)*i/10,y=y0+(y1-y0)*i/10;ell(g,x,y,1.8,1.8,R)}ell(g,x1,y1+1,2.4,2.2,R)}
 for(const x of[20.5,27.5]){for(let y=38;y<46;y++){dot(g,x,y,'c');dot(g,x+1,y,'b')}dot(g,x-1,46,'b');dot(g,x,46,'c');dot(g,x+1,46,'b')}
 ell(g,24,22,3,3,R);ell(g,24,13,13,11.5,R);
 for(const[cx,sgn]of[[18,1],[30,-1]])for(let y=0;y<48;y++)for(let x=0;x<48;x++){const nx=(x+.5-cx)/4.6,ny=(y+.5-15)/2.6,rot=nx*.9+ny*.4*sgn;if(nx*nx+ny*ny<=1)g[y][x]='a'}
 dot(g,16,14,'G');dot(g,28,14,'G');dot(g,24,21,'b');
 return spr(outline(g,'a'))}
// ---------- STAGE DEVANT LE VAISSEAU (vue du dessus) ----------
const greyRows4=["...oooooo...","..occddcco..",".ocddddddco.",".oaaddddaao.",".oaGaccaGao.","..obccccbo..","...obbbbo...","..obccccbo..",".ocb.oo.bco.",".oo.obbo.oo.","....ob.bo...","....oo.oo..."];
const shipRoomCache={};
function shipRoom(kind){if(shipRoomCache[kind])return shipRoomCache[kind];const o=canvasOf(W,H),g=o.getContext('2d');g.drawImage(room('plain'),0,0);
 if(kind!=='sky'){const px=(c,x,y,w=1,h=1)=>{g.fillStyle=P[c];g.fillRect(x|0,y|0,w,h)};
  px('b',24,0,336,56);for(let x=24;x<360;x+=42){px('a',x,0,1,56);for(let y=5;y<56;y+=12){px('d',x+3,y);px('d',x+38,y)}}px('c',24,0,336,2);px('a',24,53,336,3);
  for(const cx of[96,288])for(let y=-10;y<=10;y++)for(let x=-10;x<=10;x++){const d=x*x+y*y;if(d<=100)px(d>64?'c':(x+y<-5?'e':'a'),cx+x,28+y)}
  if(kind==='open'){px('a',162,6,60,50);px('e',168,12,48,44);px('d',174,18,36,38)}else{px('c',162,6,60,50);px('b',165,9,54,47);px('a',191,9,2,47);px('d',170,30,6,2);px('d',208,30,6,2)}}
 return shipRoomCache[kind]=o}
const st4={
 start(){if(!SPR.alien){SPR.alien=alien(0);SPR.alienCut=alien(1);SPR.grey=spr(greyRows4,{o:'a'})}
  applySkin();S={stageN:4,hero:{x:192,y:236,z:0,vz:0,face:'up',walk:0,cd:0,stop:0,roll:0,rcd:0,air:false,dbl:false,jvx:0,jvy:0},stones:[],lasers:[],coinsOnFloor:[],parts:[],rocks:[],en:[],items:[],
   spearInHand:hasSpear,spearObj:null,wave:0,killed:0,spawnT:1.4,doorT:0,boss:null,phase:'waves'};state='intro';T=0;caption='';enterStage()},
 spawnGreys(n){for(let i=0;i<n;i++)S.en.push({id:'petit_gris',x:192+(i-(n-1)/2)*12,y:34,tx:192+(i-(n-1)/2)*60,ty:86,r:6,hp:BP('petit_gris','pv',5),sp:20,emerge:1+i*.2,flash:0,ai:'walk',aiT:2+Math.random()*1.5,ang:0});S.doorT=1.8;beep(90,.4,'sawtooth',.04,60);seen('petit_gris')},
 hitEnemy(e,dmg,vx,vy,bounced){e.hp-=dmg;e.flash=.15;if(e!==S.boss)stun(e,'petit_gris');puff(e.x,e.y-6,'c',e.hp>0?4:12);beep(e.hp>0?300:160,.08,'square',.05,60);
  if(bounced){S.coinsOnFloor.push({x:e.x+8,y:e.y,t:0,z:0,vz:80});say('Touché par rebond : pièce bonus !',1.5)}
  if(e===S.boss){if(e.hp<=0){kill('grand_gris');if(CH.id)chapterDone();else startCut4(false)}return}
  if(e.hp<=0){kill('petit_gris');S.en.splice(S.en.indexOf(e),1);S.killed++;S.coinsOnFloor.push({x:e.x,y:e.y,t:0,z:0,vz:60})}},
 update(dt){for(const p of S.parts){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=.9;p.vy*=.9;p.t-=dt}S.parts=S.parts.filter(p=>p.t>0);if(state==='dead')return;
  const h=S.hero;h.cd-=dt;h.stop-=dt;h.rcd-=dt;S.doorT-=dt;let vx=0,vy=0;
  if(h.air){vx=h.jvx;vy=h.jvy}else if(h.roll>0){h.roll-=dt;vx=h.rvx;vy=h.rvy}else if(h.stop<=0){const m=moveVec();if(m){h.face=dir4(m[0],m[1]);vx=m[0]*spd();vy=m[1]*spd()}}
  if(vx||vy)h.walk+=dt;h.x=clamp(h.x+vx*dt,FL.x0,FL.x1);h.y=clamp(h.y+vy*dt,FL.y0,FL.y1);
  if(h.air){h.z+=h.vz*dt;h.vz-=512*dt;if(h.z<=0){h.z=0;h.air=false}}
  const aim=()=>{let dx=mouse.x-h.x,dy=mouse.y-(h.y-10),dl=Math.hypot(dx,dy);if(dl<4){[dx,dy]=DIRS[h.face];dl=1}h.face=dir4(dx,dy);return viser(dx,dy)};
  const tg4=()=>[...S.en.filter(e=>!e.emerge),...(S.boss&&S.boss.hp>0&&!S.boss.emerge?[S.boss]:[])],h4=(e,d,fx,fy)=>this.hitEnemy(e,d,fx,fy,false);
  if(CH.id){chFire(h,tg4,h4);spearStep(dt,h,tg4,h4)}
  else if(btnL&&h.cd<=0&&h.roll<=0&&stoneOk()){const[fx,fy]=aim();throwStone(h,{x:h.x,y:h.y-8,vx:fx*stoneSpd(),vy:fy*stoneSpd(),dist:0,b:0,k:rangedId()});h.cd=stoneCd();if(!h.air)h.stop=can('marche')?0:.2;beep(700,.05,'square',.03,400)}
  if(!CH.id&&btnR&&!hasSpear&&prMelee&&h.cd<=0&&h.roll<=0)meleeHit(h,tg4,h4,prDmg(),prMelee);
  if(!CH.id&&btnR&&S.spearInHand&&h.cd<=0&&h.roll<=0){const[fx,fy]=aim();S.spearInHand=false;S.spearObj={x:h.x,y:h.y-8,vx:fx*230,vy:fy*230,dist:0,fly:true,ang:Math.atan2(fy,fx)};h.cd=.5;if(!h.air)h.stop=.3;beep(300,.2,'sawtooth',.05,900)}
  const targets=()=>[...S.en.filter(e=>!e.emerge),...(S.boss&&S.boss.hp>0&&!S.boss.emerge?[S.boss]:[])];
  for(const s of S.stones){s.x+=s.vx*dt;s.y+=s.vy*dt;s.dist+=Math.hypot(s.vx,s.vy)*dt;
   if(s.x<FL.x0-6||s.x>FL.x1+6){s.vx=-s.vx;s.x=clamp(s.x,FL.x0-6,FL.x1+6);s.b++}if(s.y<FL.y0-8||s.y>FL.y1+6){s.vy=-s.vy;s.y=clamp(s.y,FL.y0-8,FL.y1+6);s.b++}
   if(s.dist>stoneRange()){s.dead=1;continue}
   for(const e of targets())if(Math.hypot(e.x-s.x,e.y-(e===S.boss?18:6)-s.y)<e.r+3){s.dead=1;this.hitEnemy(e,stoneDmg(),s.vx,s.vy,s.b>0);break}}
  S.stones=S.stones.filter(s=>!s.dead);
  // lance-javelot : portée 1/2 salle, se plante, à ramasser
  const sp=CH.id?null:S.spearObj;if(sp){if(sp.fly){sp.x+=sp.vx*dt;sp.y+=sp.vy*dt;sp.dist+=230*dt;let stop=sp.dist>=W/2||sp.x<FL.x0-4||sp.x>FL.x1+4||sp.y<FL.y0-6||sp.y>FL.y1+4;
    for(const e of targets())if(Math.hypot(e.x-sp.x,e.y-(e===S.boss?18:6)-sp.y)<e.r+4){coupArme=lanceId();this.hitEnemy(e,lanceDmg(),sp.vx,sp.vy,false);coupArme=null;stop=true;break}
    if(stop){sp.fly=false;sp.x=clamp(sp.x,FL.x0,FL.x1);sp.y=clamp(sp.y,FL.y0,FL.y1);puff(sp.x,sp.y,'j',5);beep(140,.1,'square',.05)}}
   else if(touche(h,sp.x,sp.y,angleSol(sp),-22,26)){S.spearObj=null;S.spearInHand=true;beep(600,.08,'square',.05)}}
  // vagues de petits gris (sortent par la porte)
  if(S.phase==='waves'){if(S.wave===0){S.spawnT-=dt;if(S.spawnT<=0){S.wave=1;this.spawnGreys(3)}}
   else if(S.wave===1&&S.killed>=2&&S.en.length<=1){S.wave=2;this.spawnGreys(3);say('D\'autres petits gris arrivent !',2)}
   else if(S.wave===2&&S.killed>=6&&CH.id){S.phase='done';say('Les petits gris sont vaincus !',2);setTimeout(()=>{if(S.phase==='done')chapterDone()},1500)}
   else if(S.wave===2&&S.killed>=6&&!CH.id&&hasSpear){S.phase='boss';S.boss={x:192,y:30,ty:100,r:16,hp:20,sp:14,emerge:1.6,flash:0,ai:'walk',aiT:2,ang:0};startCut4(true);return}// prologue : plus de combat de boss
   else if(S.wave===2&&S.killed>=6){S.phase='boss';S.doorT=3;S.boss={x:192,y:30,ty:100,r:16,hp:BP('grand_gris','pv',20),max:BP('grand_gris','pv',20),big:1,cy:18,sp:14,emerge:1.6,flash:0,ai:'walk',aiT:2,ang:0};seen('grand_gris');
    if(!CH.id&&(S.spearInHand||S.spearObj)){startCut4(true);return}this.spawnGreys(2);say('Le chef des aliens sort du vaisseau !',2);beep(70,.8,'sawtooth',.05,40)}}
  // petits gris : marchent, visent 1 s, tirent un laser (portée 1/2 salle)
  const laser=(x,y,ang,len,w)=>{S.lasers.push({x,y,ang,len,w,t:.3});const vx=Math.cos(ang),vy=Math.sin(ang),px=h.x-x,py=h.y-8-y,al=px*vx+py*vy,pe=Math.abs(px*vy-py*vx);if(al>0&&al<len&&pe<w/2+5&&h.z<6)hurtHero(len>=500?100:1)};
  for(const e of S.en){e.flash-=dt;if(e.emerge>0){e.emerge-=dt;e.x+=(e.tx-e.x)*Math.min(1,dt*3);e.y+=(e.ty-e.y)*Math.min(1,dt*3);if(e.emerge<=0){e.emerge=0;e.calm=APP(e)}continue}if(e.calm>0){e.calm-=dt;continue}
   const x0=e.x,y0=e.y,dx=h.x-e.x,dy=h.y-e.y,d=Math.hypot(dx,dy)||1;e.aiT-=dt;
   if(e.ai==='walk'){e.x+=dx/d*e.sp*dt;e.y+=dy/d*e.sp*dt;if(e.aiT<=0){e.ai='aim';e.aiT=1;e.ang=Math.atan2(h.y-8-(e.y-6),h.x-e.x);beep(500,1,'sine',.02,1100)}}
   else if(e.ai==='aim'&&e.aiT<=0){laser(e.x,e.y-6,e.ang,W/2,4);e.ai='walk';e.aiT=2.5+Math.random()*1.5;beep(1400,.2,'sawtooth',.04,300)}
   slowFix(e,x0,y0,dt);for(const o of S.en)if(o!==e){const ox=e.x-o.x,oy=e.y-o.y,od=Math.hypot(ox,oy)||1;if(od<14){e.x+=ox/od*20*dt;e.y+=oy/od*20*dt}}
   e.x=clamp(e.x,FL.x0,FL.x1);e.y=clamp(e.y,FL.y0,FL.y1);if(d<e.r+8&&h.z<6)hurtHero(1)}
  // boss (sans la lance)
  const b=S.boss;if(b&&b.hp>0&&S.phase==='boss'){b.flash-=dt;
   if(b.emerge>0){b.emerge-=dt;b.y+=(b.ty-b.y)*Math.min(1,dt*1.5);if(b.emerge<0)b.emerge=0}
   else{b.aiT-=dt;const dx=h.x-b.x,dy=h.y-b.y,d=Math.hypot(dx,dy)||1;
    if(b.ai==='walk'){if(d>50){b.x+=dx/d*b.sp*dt;b.y+=dy/d*b.sp*dt}b.x=clamp(b.x,FL.x0+10,FL.x1-10);b.y=clamp(b.y,FL.y0+10,FL.y1-10);if(d<b.r+8&&h.z<6)hurtHero(1);
     if(b.aiT<=0){b.ai='charge';b.aiT=1.5;b.ang=Math.atan2(h.y-8-(b.y-14),h.x-b.x);beep(200,1.5,'sine',.03,900)}}
    else if(b.ai==='charge'&&b.aiT<=0){laser(b.x+Math.cos(b.ang)*18,b.y-14+Math.sin(b.ang)*18,b.ang,500,10);shake=.3;b.ai='walk';b.aiT=1.6+Math.random();beep(1200,.35,'sawtooth',.06,100)}}}
  for(const l of S.lasers)l.t-=dt;S.lasers=S.lasers.filter(l=>l.t>0);
  aimantPieces(h,dt);for(const c of S.coinsOnFloor){c.t+=dt;if(c.vz||c.z>0){c.z+=c.vz*dt;c.vz-=300*dt;if(c.z<0){c.z=0;c.vz=c.vz<-30?-c.vz*.4:0}}if(Math.hypot(c.x-h.x,c.y-h.y)<coinR()&&h.z<10){c.got=1;gainCoin();beep(988,.06,'square',.04)}}
  S.coinsOnFloor=S.coinsOnFloor.filter(c=>!c.got&&c.t<10)},
 draw(){X.drawImage(CH.room?CH.room(S.doorT>0):shipRoom(S.doorT>0?'open':'closed'),0,0);
  for(const c of S.coinsOnFloor){if(c.t>7&&(c.t*(c.t>9?16:8)|0)%2)continue;shadow(c.x,c.y+3,8,.25);X.drawImage(SPR.coin[(c.t*8|0)%4],c.x-4|0,c.y-6-c.z|0)}
  const sp=S.spearObj;if(sp&&!sp.fly&&!CH.id){X.save();X.translate(sp.x|0,sp.y|0);X.rotate(sp.ang);X.globalAlpha=.3;X.fillStyle='#000';X.fillRect(-16,2,24,2);X.globalAlpha=1;X.rotate(-.9*Math.sign(Math.cos(sp.ang)||1));weapon(-22,18,true);X.restore();if((T*3|0)%2){X.fillStyle=P.w;X.fillRect(sp.x+3|0,sp.y-14|0,1,1)}}
  const L=[];for(const e of S.en)L.push({y:e.y,e,d:()=>{shadow(e.x,e.y+1,12,.3);if(e.flash>0&&(T*30|0)%2)return;X.drawImage(SPR.grey,e.x-6|0,e.y-12|0);
   if(e.ai==='aim'){const k=1-e.aiT;X.globalAlpha=.25+.4*k;X.strokeStyle=P.e;X.setLineDash([2,3]);X.beginPath();X.moveTo(e.x,e.y-6);X.lineTo(e.x+Math.cos(e.ang)*W/2,e.y-6+Math.sin(e.ang)*W/2);X.stroke();X.setLineDash([]);X.fillStyle=P.e;X.beginPath();X.arc(e.x,e.y-6,1+k*3,0,7);X.fill();X.globalAlpha=1}}});
  const b=S.boss;if(b&&b.hp>0&&S.phase==='boss')L.push({y:b.y,d:()=>{shadow(b.x,b.y+4,28,.3);if(!(b.flash>0&&(T*30|0)%2))X.drawImage(SPR.alien,b.x-24|0,b.y-44|0);
   if(b.ai==='charge'){const k=1-b.aiT/1.5,gx=b.x+Math.cos(b.ang)*18,gy=b.y-14+Math.sin(b.ang)*18;X.globalAlpha=.4*k;X.strokeStyle=P.e;X.setLineDash([2,4]);X.beginPath();X.moveTo(gx,gy);X.lineTo(gx+Math.cos(b.ang)*500,gy+Math.sin(b.ang)*500);X.stroke();X.setLineDash([]);X.globalAlpha=.4+.6*k;X.fillStyle=P.e;X.beginPath();X.arc(gx,gy,2+k*6,0,7);X.fill();X.globalAlpha=1}}});
  const h=S.hero;L.push({y:h.y+.5,d:()=>{if(state==='dead'){if(T<.6)drawHero(h,(T*20|0)%2)}else drawHero(h,false)}});
  L.sort((a,c)=>a.y-c.y).forEach(calmDraw);
  for(const l of S.lasers){X.save();X.translate(l.x,l.y);X.rotate(l.ang);X.globalAlpha=Math.min(1,l.t/.15);X.fillStyle=P.d;X.fillRect(0,-l.w/2,l.len,l.w);X.fillStyle=P.e;X.fillRect(0,-l.w/4,l.len,l.w/2);X.restore();X.globalAlpha=1}
  if(sp&&sp.fly&&!CH.id){X.save();X.translate(sp.x|0,sp.y|0);X.rotate(sp.ang);weapon(-20,20,true);X.restore()}
  if(CH.id)spearDraw();swingDraw(h);
  for(const s of S.stones){shadow(s.x,s.y+5,8,.25);stoneDraw(s,0)}
  for(const p of S.parts){X.fillStyle=P[p.c];X.fillRect(p.x|0,p.y|0,2,2)}
  if(b&&b.hp>0&&S.phase==='boss'&&!b.emerge){X.fillStyle=P['0'];X.fillRect(142,14,100,6);X.fillStyle=P.d;X.fillRect(143,15,b.hp/b.max*98|0,4)}},
 hud(){X.fillStyle=P['0'];X.fillRect(0,0,W,11);if(CH.id)chHud('CH1-3');else{txt('LE VAISSEAU',4,2,'3',8,'left');txt(S.spearInHand?'Pierre+Lance':(S.spearObj?'Lance au sol':prW()),W/2-44,2,'w');
  drawCoins(coins,W/2+20,2);drawHearts(W-4)}drawVer();
  if(state==='intro'){X.globalAlpha=.88;X.fillStyle=P['0'];X.fillRect(0,96,W,92);X.globalAlpha=1;txt(CH.id?'CHAPITRE 1 – STAGE 3':'DEVANT LE VAISSEAU',W/2,106,'3',16);txt(CH.id?(CH.roomName||'Devant le vaisseau'):hasSpear?'Avec la lance':'Avec la massue',W/2,128,'w');txt(hasSpear?'Clic droit : lancer la lance (à ramasser ensuite).':'Petits gris, puis le grand gris !',W/2,146,'2');if((T*2|0)%2)txt('Cliquer pour commencer',W/2,170,'3')}
  if(state==='dead'&&T>.6){X.globalAlpha=.9;X.fillStyle=P['0'];X.fillRect(0,110,W,56);X.globalAlpha=1;txt('Gron Gron est tombé !',W/2,122,'w');if(T>.8)txt('Cliquer pour recommencer (pièces du stage perdues)',W/2,144,'3')}}};
// ---------- VARIANTES DE LA JUNGLE : le marais (stage 3) et la carrière (stage 4) du prologue ----------
const STG={jungle:[1,'La clairière'],marais:[3,'Le marais'],carriere:[4,'La carrière']};
const ITEMS={stick:{a:'un bâton',got:'Bâton obtenu ! Clic droit : coup de bâton. Le passage est ouvert, en haut.'},lien:{a:'un lien',got:'Lien obtenu ! Le passage est ouvert, en haut.'},pierre:{a:'une pierre taillée',got:'LA MASSUE EST LÀ ! Clic droit : 3 dégâts. Le passage est ouvert.'}};
function itemSpr(k){if(k==='stick')return SPR.stick;if(SPR['it_'+k])return SPR['it_'+k];const g=grid(14);
 if(k==='lien'){for(let a=0;a<6.3;a+=.15){dot(g,7+Math.cos(a)*5,7+Math.sin(a)*3.5,'t');dot(g,7+Math.cos(a)*3,7+Math.sin(a)*2,'T')}dot(g,12,9,'t');dot(g,13,10,'t')}
 else{ell(g,7,8,5,4,['u','r','R']);for(let i=0;i<4;i++)dot(g,4+i,5-i*.5,'R');dot(g,8,9,'u');dot(g,6,10,'u')}
 return SPR['it_'+k]=spr(outline(g))}
const groundCache={};
function groundLayer(k){if(groundCache[k])return groundCache[k];const o=canvasOf(W,H),g=o.getContext('2d'),r=rng(k==='marais'?11:12);
 if(k==='marais'){for(const[x,y,rx,ry]of[[90,120,34,14],[300,170,40,16],[160,215,30,11],[250,96,26,10]]){g.fillStyle='#2d5e5a';g.beginPath();g.ellipse(x,y,rx+3,ry+3,0,0,7);g.fill();g.fillStyle='#3f8a86';g.beginPath();g.ellipse(x,y,rx,ry,0,0,7);g.fill();g.fillStyle='#9cd8f0';for(let i=0;i<4;i++)g.fillRect(x-rx/2+r()*rx|0,y-ry/2+r()*ry|0,4,1)
   g.fillStyle='#4a7e2e';for(let i=0;i<5;i++){const a=r()*6.28,px=x+Math.cos(a)*(rx+2),py=y+Math.sin(a)*(ry+2);g.fillRect(px|0,py-6|0,1,6);g.fillStyle='#6e5432';g.fillRect(px|0,py-8|0,1,2);g.fillStyle='#4a7e2e'}}}
 else{g.globalAlpha=.45;g.fillStyle='#8e8a80';g.fillRect(FL.x0-6,FL.y0-4,FL.x1-FL.x0+12,FL.y1-FL.y0+14);g.globalAlpha=1;for(let i=0;i<260;i++){g.fillStyle=r()<.5?'#5a5650':'#c0bcb0';g.fillRect(FL.x0+r()*(FL.x1-FL.x0)|0,FL.y0+r()*(FL.y1-FL.y0)|0,2,1)}}
 return groundCache[k]=o}
// crocodiles du marais : plongent (invisibles et intouchables), des bulles montrent où ils vont
function crocFrames(){if(SPR.croc)return SPR.croc;const R=['1','q','g'];
 return SPR.croc=[0,1].map(f=>{const g=grid(26,12);for(let x=0;x<6;x++){dot(g,x,6,'q');if(x>1)dot(g,x,7,'1')}ell(g,12,6,8,3.2,R);ell(g,21,6.5,4.5,2,R);dot(g,25,6,'q');dot(g,25,7,'q');
  dot(g,18,3,'Y');dot(g,19,3,'o');dot(g,22,8,'w');dot(g,24,8,'w');for(const x of[7,10,13,16])dot(g,x,3,'1');
  const L=f?[[8,9],[7,10],[15,9],[16,10]]:[[8,9],[9,10],[15,9],[14,10]];for(const[x,y]of L)dot(g,x,y,'q');return spr(outline(g))})}
function spawnCroc(){crocFrames();const s=Math.random()*2|0;let x=s?60:324,y=110+Math.random()*110;if(!farFrom(x,y))x=x===60?324:60;
 seen('crocodile');S.en.push({id:'crocodile',croc:1,x,y,tx:x,ty:y,r:8,hp:BP('crocodile','pv',3),sp:22,emerge:.9,flash:0,face:1,ai:'walk',aiT:2+Math.random()*2,dive:0,bub:0});puff(x,y,'S',10);beep(110,.2,'sine',.04,60)}
function crocStep(e,h,dt,dx,dy,d){
 if(e.dive>0){e.dive-=dt;e.x+=dx/d*e.sp*1.1*dt;e.y+=dy/d*e.sp*1.1*dt;e.bub-=dt;if(e.bub<=0){e.bub=.12;S.parts.push({x:e.x+Math.random()*8-4,y:e.y-2,vx:0,vy:-10,t:.5,c:'L'})}
  if(e.dive<=0){e.dive=0;e.calm=APP(e);puff(e.x,e.y-4,'S',8);beep(200,.15,'sine',.04,400);e.aiT=2+Math.random()*1.5}}
 else{e.x+=dx/d*e.sp*dt;e.y+=dy/d*e.sp*dt;if(e.aiT<=0){e.dive=2.5;puff(e.x,e.y-4,'S',8);beep(300,.2,'sine',.04,120)}}
 e.x=clamp(e.x,FL.x0,FL.x1);e.y=clamp(e.y,FL.y0,FL.y1);pushOut(e,e.r);if(!e.dive&&d<e.r+8&&h.z<6)hurtHero(1)}
function drawCroc(e){if(e.dive>0)return;shadow(e.x,e.y+1,18,.3);if(e.flash>0&&(T*30|0)%2)return;X.save();X.translate(e.x|0,e.y|0);if(e.face<0)X.scale(-1,1);X.drawImage(crocFrames()[(T*4|0)%2],-13,-11);X.restore()}
// ---------- STAGE JUNGLE (stage 1 du prologue et des chapitres) ----------
const jungle={
 update(dt){
 for(const p of S.parts){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=.9;p.vy*=.9;p.t-=dt}S.parts=S.parts.filter(p=>p.t>0);
 if(state==='dead')return;
 if(S.craftT>0){S.craftT-=dt;return}
 const h=S.hero;h.cd-=dt;h.stop-=dt;h.rcd-=dt;
 // déplacement
 let vx=0,vy=0;
 if(h.air){vx=h.jvx;vy=h.jvy}
 else if(h.roll>0){h.roll-=dt;vx=h.rvx;vy=h.rvy}
 else if(h.stop<=0){const m=moveVec();if(m){h.face=dir4(m[0],m[1]);vx=m[0]*spd();vy=m[1]*spd()}}
 if(vx||vy)h.walk+=dt;
 const x0=h.x,y0=h.y;h.x+=vx*dt;h.y+=vy*dt;
 if(h.air){h.z+=h.vz*dt;h.vz-=512*dt;if(h.z<=0){h.z=0;h.air=false;h.vz=0;puff(h.x,h.y,'q',4)}}
 const atDoor=S.door&&Math.abs(h.x-192)<16;
 h.x=clamp(h.x,atDoor&&h.y<FL.y0?178:FL.x0,atDoor&&h.y<FL.y0?206:FL.x1);h.y=clamp(h.y,atDoor?24:FL.y0,FL.y1);
 if(h.z<6){S.murs=o=>{const d=S.door&&Math.abs(o.x-192)<16;o.x=clamp(o.x,d&&o.y<FL.y0?178:FL.x0,d&&o.y<FL.y0?206:FL.x1);o.y=clamp(o.y,d?24:FL.y0,FL.y1)};resoud(h);contourne(h,vx,vy,x0,y0,dt)}
 if(atDoor&&h.y<34){beep(500,.3,'triangle',.05,900);goNext(S.kind);return}
 if(S.clearT){S.clearT-=dt;if(S.clearT<=0){beep(500,.3,'triangle',.05,900);goNext('jungle');return}}
 const tg=()=>S.en.filter(e=>!e.emerge&&!e.dive);
 if(CH.id){chFire(h,tg,(e,d,fx,fy)=>hurt(e,fx,fy,d));spearStep(dt,h,tg,(e,d,fx,fy)=>hurt(e,fx,fy,d))}
 // tir : pierre, arrêt de 0,2 s
 else if(btnL&&h.cd<=0&&h.roll<=0&&stoneOk()){let dx=mouse.x-h.x,dy=mouse.y-(h.y-10),dl=Math.hypot(dx,dy);if(dl<4){[dx,dy]=DIRS[h.face];dl=1}const[fx,fy]=viser(dx,dy);h.face=dir4(fx,fy);
  throwStone(h,{x:h.x+fx*8,y:h.y+fy*6,z:Math.max(8,h.z+8),vx:fx*stoneSpd(),vy:fy*stoneSpd(),dist:0,b:0,k:rangedId()});h.cd=stoneCd();if(!h.air)h.stop=can('marche')?0:.2;beep(700,.05,'square',.03,400)}
 if(!CH.id&&btnR&&h.cd<=0&&h.roll<=0&&prMelee)meleeHit(h,tg,(e,d,fx,fy)=>hurt(e,fx,fy,d),prDmg(),prMelee);
 for(const s of S.stones){const st=Math.hypot(s.vx,s.vy)*dt;s.x+=s.vx*dt;s.y+=s.vy*dt;s.dist+=st;
  if(s.x<FL.x0-6||s.x>FL.x1+6){s.vx=-s.vx;s.x=clamp(s.x,FL.x0-6,FL.x1+6);s.b++;beep(900,.03,'square',.02)}
  if(s.y<FL.y0-8||s.y>FL.y1+6){s.vy=-s.vy;s.y=clamp(s.y,FL.y0-8,FL.y1+6);s.b++;beep(900,.03,'square',.02)}
  for(const k of S.rocks){const dx=s.x-k.x,dy=s.y-k.y,d=Math.hypot(dx,dy);if(d<k.r+2){const nx=dx/d,ny=dy/d,dp=s.vx*nx+s.vy*ny;if(dp<0){s.vx-=2*dp*nx;s.vy-=2*dp*ny;s.b++;beep(900,.03,'square',.02)}s.x=k.x+nx*(k.r+2);s.y=k.y+ny*(k.r+2)}}
  if(s.dist>stoneRange()){s.dead=1;puff(s.x,s.y,'r',3);continue}
  for(const e of S.en)if(!e.emerge&&!e.dive&&Math.hypot(e.x-s.x,e.y-6-s.y)<e.r+3){s.dead=1;if(s.b>0){S.coinsOnFloor.push({x:e.x+8,y:e.y,t:0,vz:80,z:0,bonus:1});say('Touché par rebond : pièce bonus !',1.5)}hurt(e,s.vx/160,s.vy/160);break}}
 S.stones=S.stones.filter(s=>!s.dead);
 // vagues : 1, puis 2, puis 3
 if(S.wave<S.waves.length&&S.en.length===0&&S.killed<S.total){S.spawnT-=dt;if(S.spawnT<=0){const n=S.waves[S.wave];S.wave++;say('Vague '+S.wave+' / '+S.waves.length,1.5);for(let i=0;i<n;i++)(S.kind==='marais'?spawnCroc:spawnDino)()}}
 // dinos
 for(const e of S.en){e.flash-=dt;if(e.emerge>0){e.emerge-=dt;e.x+=(e.tx-e.x)*Math.min(1,dt*3);e.y+=(e.ty-e.y)*Math.min(1,dt*3);if(e.emerge<=0){e.emerge=0;e.calm=APP(e)}continue}if(e.calm>0){e.calm-=dt;continue}
  const x0=e.x,y0=e.y,dx=h.x-e.x,dy=h.y-e.y,d=Math.hypot(dx,dy)||1;e.face=dx<0?-1:1;e.aiT-=dt;
  if(e.croc){crocStep(e,h,dt,dx,dy,d);slowFix(e,x0,y0,dt);continue}
  if(e.ai==='walk'){e.x+=dx/d*e.sp*dt;e.y+=dy/d*e.sp*dt;if(e.aiT<=0&&d<170){e.ai='aim';e.aiT=.6;e.ang=Math.atan2(h.y-6-(e.y-8),h.x-e.x);beep(250,.3,'sine',.03,500)}}
  else if(e.ai==='aim'&&e.aiT<=0){S.spits.push({x:e.x+e.face*6,y:e.y-8,vx:Math.cos(e.ang)*80,vy:Math.sin(e.ang)*80});e.ai='walk';e.aiT=2.5+Math.random();beep(180,.12,'square',.04,90)}
  slowFix(e,x0,y0,dt);for(const o of S.en)if(o!==e){const ox=e.x-o.x,oy=e.y-o.y,od=Math.hypot(ox,oy)||1;if(od<14){e.x+=ox/od*20*dt;e.y+=oy/od*20*dt}}
  e.x=clamp(e.x,FL.x0,FL.x1);e.y=clamp(e.y,FL.y0,FL.y1);pushOut(e,e.r);
  if(d<e.r+8&&h.z<6)hurtHero(1)}
 for(const p of S.spits){p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.x<FL.x0-8||p.x>FL.x1+8||p.y<FL.y0-14||p.y>FL.y1+4||S.rocks.some(k=>Math.hypot(p.x-k.x,p.y+8-k.y)<k.r+2)){p.dead=1;puff(p.x,p.y,'z',4);continue}
  if(Math.hypot(p.x-h.x,p.y-(h.y-8))<9&&h.z<6){p.dead=1;hurtHero(1)}}
 S.spits=S.spits.filter(p=>!p.dead);
 // pièces
 aimantPieces(h,dt);for(const c of S.coinsOnFloor){c.t+=dt;if(c.vz||c.z>0){c.z+=c.vz*dt;c.vz-=300*dt;if(c.z<0){c.z=0;c.vz=c.vz<-30?-c.vz*.4:0}}
  if(Math.hypot(c.x-h.x,c.y-h.y)<coinR()&&h.z<10){c.got=1;gainCoin();beep(988,.06,'square',.04);setTimeout(()=>beep(1318,.1,'square',.04),60)}}
 S.coinsOnFloor=S.coinsOnFloor.filter(c=>!c.got&&c.t<10);
 for(const it of S.items){it.t+=dt;if(Math.hypot(it.x-h.x,it.y-h.y)<12){it.got=1;S.door=true;if(it.kind==='stick')prMelee=prMelee||'baton';if(it.kind==='pierre'){prMelee='massue';bought.add('massue');S.craftT=3.2}beep(600,.1,'square',.05);setTimeout(()=>beep(900,.15,'square',.05),100);if(it.kind==='pierre')setTimeout(()=>beep(1200,.3,'square',.05),250);say(ITEMS[it.kind].got,4)}}
 S.items=S.items.filter(i=>!i.got);
 },
 draw(){
 X.drawImage(room(S.door?'open-ufo':'ufo'),0,0);if(S.kind!=='jungle')X.drawImage(groundLayer(S.kind),0,0);
 // fumée de l'OVNI au loin
 for(let i=0;i<6;i++){const k=((T*.25+i/6)%1);X.globalAlpha=.6*(1-k);X.fillStyle=P.c;X.fillRect(310+Math.sin(T+i)*3+k*8|0,22-k*22|0,3+k*4|0,3+k*3|0)}X.globalAlpha=1;
 // objets au sol
 for(const it of S.items){const y=it.y-Math.abs(Math.sin(it.t*4))*3;shadow(it.x,it.y+5,12);X.drawImage(itemSpr(it.kind),it.x-7|0,y-10|0);if((it.t*3|0)%2){X.fillStyle=P.w;X.fillRect(it.x+5|0,y-12|0,1,1)}}
 for(const c of S.coinsOnFloor){if(c.t>7&&(c.t*(c.t>9?16:8)|0)%2)continue;shadow(c.x,c.y+3,8,.25);X.drawImage(SPR.coin[(c.t*8|0)%4],c.x-4|0,c.y-6-c.z|0)}
 // tout ce qui a une profondeur, trié par y
 const L=[];for(const k of S.rocks)L.push({y:k.y+6,d:()=>{shadow(k.x,k.y+8,28,.3);X.drawImage(SPR.rock[k.v],k.x-15|0,k.y-14|0)}});
 for(const e of S.en)L.push({y:e.y,e,d:()=>{if(e.croc){drawCroc(e);return}shadow(e.x,e.y+1,12,.3);if(e.flash>0&&(T*30|0)%2)return;const img=e.ai==='aim'?SPR.dino[2]:SPR.dino[(T*5|0)%2];X.save();X.translate(e.x|0,e.y|0);if(e.face<0)X.scale(-1,1);X.drawImage(img,-8,-15);X.restore();if(e.ai==='aim'&&(T*12|0)%2){X.fillStyle=P.Z;X.fillRect(e.x+e.face*8|0,e.y-12|0,2,2)}}});
 const h=S.hero;L.push({y:h.y+.5,d:()=>{if(state==='dead'){if(T<.6)drawHero(h,(T*20|0)%2)}else drawHero(h,false)}});
 L.sort((a,b)=>a.y-b.y).forEach(calmDraw);
 for(const p of S.spits){shadow(p.x,p.y+9,8,.25);X.drawImage(SPR.spit,p.x-4|0,p.y-4|0)}
 spearDraw();swingDraw(h);
 for(const s of S.stones){shadow(s.x,s.y+5,8,.25);stoneDraw(s,s.z/2)}
 for(const p of S.parts){X.fillStyle=P[p.c];X.fillRect(p.x|0,p.y|0,2,2)}
 X.restore();
 // HUD
 X.fillStyle=P['0'];X.fillRect(0,0,W,11);if(CH.id)chHud('CH1-'+(CH.st||1));else{txt('PROLOGUE '+STG[S.kind][0],4,2,'3',8,'left');txt(prW(),W/2-40,2,'w');
 drawCoins(coins,W/2+20,2);drawHearts(W-4)}drawVer();
 if(state==='intro'){X.globalAlpha=.88;X.fillStyle=P['0'];X.fillRect(0,100,W,76);X.globalAlpha=1;txt(CH.id?'CHAPITRE 1 – STAGE '+(CH.st||1):'PROLOGUE – STAGE '+STG[S.kind][0],W/2,112,'3',16);txt(CH.id&&CH.st===2?'Les raptors coriaces (3 PV)':STG[S.kind][1],W/2,136,'w');if((T*2|0)%2)txt('Cliquer pour commencer',W/2,156,'2')}
 if(state==='dead'&&T>.6){X.globalAlpha=.9;X.fillStyle=P['0'];X.fillRect(0,110,W,56);X.globalAlpha=1;txt('Gron Gron est tombé !',W/2,122,'w');if(T>.8)txt('Cliquer pour recommencer (pièces du stage perdues)',W/2,144,'3')}
 if(S.craftT>0)drawCraft(S.craftT);
 drawCaption()}};
// fabrication de la massue : bâton + lien + pierre taillée
const prW=()=>'Pierre'+(prMelee?'+'+(prMelee==='massue'?'Massue':'Bâton'):'');
function drawCraft(t){const k=clamp((3.2-t)/1.4,0,1);X.globalAlpha=.85;X.fillStyle=P['0'];X.fillRect(0,70,W,130);X.globalAlpha=1;txt('FABRICATION',W/2,80,'3',16);
 [['stick',-90],['lien',0],['pierre',90]].forEach(([it,dx],i)=>{if(k<1){const x=W/2+dx*(1-k),y=140+(i===1?-20:0)*(1-k);X.drawImage(itemSpr(it),x-7|0,y-7|0)}});
 if(k>=1){X.save();X.translate(W/2,146);X.rotate(-.6);X.scale(2,2);X.fillStyle=P.o;X.fillRect(-12,-2,22,4);X.fillStyle=P.t;X.fillRect(-11,-1,20,2);X.fillStyle=P.o;X.fillRect(6,-5,10,10);X.fillStyle=P.T;X.fillRect(7,-4,8,8);X.fillStyle=P.r;X.fillRect(8,-4,4,3);X.restore();
  if((T*8|0)%2){X.fillStyle=P.w;X.fillRect(W/2+20,122,2,2);X.fillRect(W/2-24,160,2,2)}txt('Bâton + lien + pierre taillée = LA MASSUE !',W/2,176,'w')}else txt('Bâton + lien + pierre taillée...',W/2,176,'2')}
