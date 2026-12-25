// ---------- PROLOGUE : enchaînement des stages ----------
CHAPTERS[0]={id:0,name:'Prologue',begin(){hasSpear=false;prMelee=null;state='story';T=0;caption='';story.init()},
 next:{jungle:()=>achat360(()=>st2.start()),falaise:()=>startStage('marais'),marais:()=>startStage('carriere'),carriere:()=>st4.start(),secret:()=>{stats.secret=true;st3.start()},nid:()=>st4.start()}};
// ---------- l'histoire animée ----------
const story={t:0,parts:[],
 init(){this.t=0;this.parts=[];const rn=Math.random;this.bflies=Array.from({length:7},(_,i)=>({x:60+rn()*260,y:90+rn()*150,p:rn()*6,c:['P','F','S','w'][i%4]}));this.birds=Array.from({length:4},(_,i)=>({x:-20-i*26,y:6+i*4+rn()*4}));this.flowers=Array.from({length:26},()=>({x:40+rn()*300|0,y:80+rn()*170|0,c:rn()<.5?'P':'F'}));this.fam=[{k:'woman',x:150,y:190},{k:'kid',x:122,y:206},{k:'kid',x:178,y:212}];this.gg={x:250,y:196};this.ship={x:440,y:-60,alt:120};this.spear=null},
 update(dt){const t=this.t+=dt,s=this.ship;T=t;
  const cap=[[0,'Au début, tout va bien. Gron Gron et sa famille cueillent des baies...'],[5,'Soudain, un vaisseau venu du ciel !'],[8.5,'Les aliens enlèvent sa femme et ses deux enfants !'],[12.2,'Gron Gron lance sa lance de toutes ses forces !'],[14,'Touché, le vaisseau fume...'],[16.5,'...et s\'écrase plus loin dans la jungle.'],[19,'Gron Gron part à leur poursuite !']];
  for(let i=cap.length-1;i>=0;i--)if(t>=cap[i][0]){if(caption!==cap[i][1]){say(cap[i][1],99);[()=>0,()=>beep(120,2,'sawtooth',.04,240),()=>beep(300,2.5,'sine',.04,1200),()=>beep(300,.3,'square',.05,900),()=>beep(900,.4,'sawtooth',.05,100),()=>beep(60,1.5,'sawtooth',.06,30),()=>beep(400,.2,'triangle',.05,600)][i]()}break}
  // cueillette : petits va-et-vient
  if(t<5)for(const f of this.fam){f.x+=Math.sin(t*2+f.y)*6*dt}
  // arrivée du vaisseau
  if(t>=5&&t<8.5){const k=(t-5)/3.5;s.x=lerp(440,160,k*1.2);s.y=lerp(-60,96,k*1.2);s.alt=lerp(120,70,k)}
  // rayon d'enlèvement
  if(t>=8.5&&t<12){for(const f of this.fam){const k=clamp((t-9)/2.6,0,1);f.lift=k}}
  if(t>=12.2&&!this.spear)this.spear={x:this.gg.x,y:this.gg.y-20,t:0};
  if(this.spear&&this.spear.t<1){this.spear.t+=dt/1.1;}
  if(t>=13.3){s.hit=true;if(Math.random()<.5)this.parts.push({x:s.x+Math.random()*20-10,y:s.y-s.alt*.1,vx:Math.random()*10-5,vy:-15-Math.random()*15,t:2})}
  if(t>=14&&t<16.5){const k=(t-14)/2.5;s.x=lerp(160,330,k);s.y=lerp(96,10,k);s.alt=lerp(70,40,k);s.wob=Math.sin(t*20)*.2}
  if(t>=16.5&&!s.crash){s.crash=true;shake=.5;for(let i=0;i<20;i++)this.parts.push({x:312+Math.random()*16-8,y:20,vx:Math.random()*30-15,vy:-Math.random()*30,t:1.5})}
  if(t>=16.5&&Math.random()<.4)this.parts.push({x:312+Math.random()*6,y:20,vx:Math.random()*4-2,vy:-8-Math.random()*8,t:3});
  if(t>=19){this.gg.y-=60*dt;this.gg.x+=(192-this.gg.x)*dt*2}
  for(const p of this.parts){p.x+=p.vx*dt;p.y+=p.vy*dt;p.t-=dt}this.parts=this.parts.filter(p=>p.t>0);
  if(t>22){caption='';startStage()}},
 draw(){const t=this.t,s=this.ship;X.drawImage(room(t>=16.5?'open-ufo':'open'),0,0);
  for(const f of this.flowers){X.fillStyle=P.v;X.fillRect(f.x,f.y+2,1,2);X.fillStyle=P[f.c];X.fillRect(f.x-1,f.y,3,1);X.fillRect(f.x,f.y-1,1,3);X.fillStyle=P.Y;X.fillRect(f.x,f.y,1,1)}
  for(const[x,y]of[[100,160],[270,150],[200,236],[300,226]]){shadow(x,y+10,28,.25);X.drawImage(SPR.bush,x-17,y-13)}
  if(t<9){for(const b of this.birds){const bx=(b.x+t*28)%(W+40),fl=(t*6+b.y|0)%2;X.fillStyle=P['0'];X.fillRect(bx|0,b.y,1,1);X.fillRect(bx-2|0,b.y-1+fl,2,1);X.fillRect(bx+1|0,b.y-1+fl,2,1)}}
  // vaisseau : ombre au sol + appareil en l'air
  if(t>=5&&t<16.5){shadow(s.x,s.y+s.alt,56,.25*clamp((140-s.alt)/80,.2,1));
   if(t>=8.5&&t<12){const a=.25+.1*Math.sin(t*15);X.globalAlpha=a;X.fillStyle=P.e;X.beginPath();X.moveTo(s.x-8,s.y+6);X.lineTo(s.x+8,s.y+6);X.lineTo(s.x+30,s.y+s.alt+8);X.lineTo(s.x-30,s.y+s.alt+8);X.fill();X.globalAlpha=1}
   X.save();X.translate(s.x|0,s.y|0);if(s.wob)X.rotate(s.wob);X.drawImage(SPR.ship,-32,-22);X.restore()}
  // famille
  const fr=(T*4|0)%2;
  for(const f of this.fam){if(f.lift>=1)continue;const z=(f.lift||0)*(s.alt-10),y=f.y-z,x=lerp(f.x,s.x,f.lift||0);shadow(x,f.y+8,16,.3*(1-(f.lift||0)));
   if(f.k==='woman')X.drawImage(SPR.woman[fr],x-12|0,y-16|0);else{const hop=t<5?Math.abs(Math.sin(t*5+f.x))*4|0:0;X.drawImage(SPR.kid[fr],x-8|0,y-10-hop|0)}}
  // Gron Gron
  const g=this.gg;shadow(g.x,g.y+8,16);X.drawImage(t>=19?SPR.heroBack[fr]:SPR.hero[t<12?0:fr],g.x-12|0,g.y-16|0);
  if(this.spear&&this.spear.t<1){const k=this.spear.t,sx=lerp(g.x,s.x,k),sy=lerp(g.y-20,s.y,k)-Math.sin(k*3.14)*30;X.save();X.translate(sx|0,sy|0);X.rotate(Math.atan2(s.y-(g.y-20),s.x-g.x));weapon(-12,22,true);X.restore()}
  else if(t<12.2){X.save();X.translate(g.x+10|0,g.y+2|0);X.rotate(-Math.PI/2+.25);weapon(-2,22,true);X.restore()}
  for(const p of this.parts){X.fillStyle=P[p.t>1.2?'Q':'c'];X.fillRect(p.x|0,p.y|0,2,2)}
  const calm=clamp(1-(t-4.5)/1.5,0,1);
  if(calm>0){for(const b of this.bflies){const bx=b.x+Math.sin(t*.7+b.p)*30,by=b.y+Math.sin(t*1.3+b.p*2)*14-(1-calm)*40,w=(t*10+b.p|0)%2;X.globalAlpha=calm;X.fillStyle=P[b.c];X.fillRect(bx-1-w|0,by|0,1+w,2);X.fillRect(bx+1|0,by|0,1+w,2);X.fillStyle=P.o;X.fillRect(bx|0,by|0,1,2)}
   X.globalAlpha=.10*calm;X.fillStyle=P.Y;for(let i=0;i<5;i++){const x0=-120+i*95+Math.sin(t*.4+i)*8;X.beginPath();X.moveTo(x0,0);X.lineTo(x0+30,0);X.lineTo(x0+190,H);X.lineTo(x0+130,H);X.fill()}
   X.globalAlpha=.6*calm;for(let i=0;i<14;i++){const k=(t*.08+i/14)%1;X.fillStyle=P.w;X.fillRect((i*53+Math.sin(t+i)*10)%W|0,60+k*200|0,1,1)}X.globalAlpha=1}
  if(t>=5&&t<19){X.globalAlpha=clamp((t-5)/1.5,0,1)*.22*clamp((19-t)/1.5,0,1);X.fillStyle='#101830';X.fillRect(0,0,W,H);X.globalAlpha=1}
  if(t>=16.5&&t<17){X.globalAlpha=1-(t-16.5)*2;X.fillStyle=P.e;X.fillRect(0,0,W,H);X.globalAlpha=1}
  txt('Cliquer ou Espace : passer',W-6,H-34,'w',8,'right')}};
// ---------- STAGE 2 : la falaise, vue de côté ----------
const heroSideTop=["........oooooo..........","......oohhHhhhoo........",".....ohhhhhhhhhho.......","....ohhHhhhhkkkkho......","....ohhhhhhkkkoEko......","....ohhhhhhkkkkkKko.....","....ohhhhhhkkkkkkkoo....","....ohhhhhhhkkhhhho.....",".....ohhhhhhhhhhhho.....","......ohhhhhhhhhho......",".......ohhhhhhhho.......","......offffffkkkko......","......offsfffkkLLko.....","......offffsfkkLLko.....","......ofsffffkkoLLo.....","......offffsfffo........","......ofsfffsffo........","......oofsffsfoo........"];
const sideLegsA=[".......okKo.okKo........",".......okKo.okKo........",".......okKo.okKo........",".......okKo.okKo........",".......okkko.okkko......",".......ooooo.ooooo......"];
const sideLegsB=[".......okKo...okKo......","......okKo.....okKo.....","......okKo.....okKo.....",".....okKo.......okKo....",".....okkko......okkko...",".....ooooo......ooooo..."];
const sideJump=[".......okKo.okKo........","......okKo..okKo........","......okkko.okkko.......","......ooooo.ooooo.......","........................","........................"];
function buildSide(){const o={L:'k',R:'k'};SPR.side=[spr(fix(heroSideTop.concat(sideLegsA)),o),spr(fix(heroSideTop.concat(sideLegsB)),o),spr(fix(heroSideTop.concat(sideJump)),o)];
 SPR.bird=[0,1].map(f=>{const g=grid(18,14);ell(g,8,8,5.5,3.2,['J','n','j']);ell(g,13,6,2.8,2.6,['J','n','j']);dot(g,1,7,'J');dot(g,2,7,'n');dot(g,1,8,'J');dot(g,16,6,'Y');dot(g,17,6,'O');dot(g,14,5,'E');
  if(f)ell(g,7,3.5,4.5,2.2,['n','j','Q']);else ell(g,7,12,4.5,2.2,['J','n','j']);return spr(outline(g))});
 SPR.dhead=[0,1].map(f=>{const g=grid(26,20);ell(g,13,8,9,6,['x','y','z']);if(f){ell(g,13,15,8,3,['x','y','z']);for(let i=0;i<5;i++){dot(g,7+i*3,11,'w');dot(g,8+i*3,13,'w')}}else ell(g,13,12,8,3,['x','y','z']);dot(g,9,6,'Y');dot(g,17,6,'Y');dot(g,9,5,'o');dot(g,17,5,'o');return spr(outline(g))});
}
const PLAT=[[0,150,256],[250,330,256],[110,230,214],[0,120,172],[260,384,172],[150,270,130],[240,315,88],[0,100,46],[185,260,46]];
const HOLES=[{x:170,y:214,off:3},{x:215,y:130,off:8}];
let sideBg=null;
function drawSideBg(){const o=canvasOf(W,H),g=o.getContext('2d'),r=rng(23);const px=(c,x,y,w=1,h=1)=>{g.fillStyle=P[c];g.fillRect(x|0,y|0,w,h)};
 const blob=(cx,cy,rx,ry,ramp)=>{for(let y=-ry;y<=ry;y++)for(let x=-rx;x<=rx;x++){const nx=x/rx,ny=y/ry;if(nx*nx+ny*ny<=1){const d=nx*.5+ny*.8;px(d<-.4?ramp[2]:d>.45?ramp[0]:ramp[1],cx+x,cy+y)}}};
 px('S',0,0,W,H);for(let i=0;i<10;i++)px('L',r()*W,4+r()*30,20+r()*40,2);
 // paroi rocheuse
 px('r',0,26,W,246)
 for(let i=0;i<70;i++){const x=r()*W,y=30+r()*236,w=14+r()*30,h=8+r()*14;blob(x,y,w/2|0,h/2|0,['u','r','R'])}
 for(let i=0;i<120;i++){const x=10+r()*364,y=30+r()*236;px('u',x,y,1+r()*4|0,1)}
 for(let i=0;i<14;i++){let x=14+r()*356,y=26+r()*40;for(let k=0;k<40+r()*60;k++){x+=r()*2-1;y+=1;px('u',x,y)}}
 for(let i=0;i<10;i++){const x=10+r()*364;let y=30+r()*140;const len=30+r()*70;for(let k=0;k<len;k++,y++){const xx=x+Math.sin(y*.3)*1.2;px('1',xx,y);if(r()<.3)px(r()<.5?'v':'V',xx+1,y,2,1)}}
 for(let i=0;i<24;i++)blob(10+r()*364,28+r()*6,6+r()*6|0,3+r()*2|0,['1','v','V']);
 // gouffre en bas
 for(let y=262;y<H;y++){g.globalAlpha=Math.min(1,(y-262)/20);px('0',0,y,W,1)}g.globalAlpha=1;
 for(let i=0;i<20;i++)blob(r()*W,284+r()*6,10+r()*8|0,5,['0','1','v']);
 // OVNI au loin, en haut à droite
 g.save();g.translate(350,14);g.rotate(-.35);g.drawImage(SPR.shipSmall,-11,-6);g.restore();
 // rebords
 for(const[x0,x1,y]of PLAT){g.globalAlpha=.35;px('0',x0+2,y+8,x1-x0,6);g.globalAlpha=1;px('o',x0-1,y-1,x1-x0+2,10);px('r',x0,y,x1-x0,8);px('R',x0,y,x1-x0,2);px('u',x0,y+6,x1-x0,2);for(let x=x0;x<x1;x+=2+(r()*4|0)){px('Q',x,y-2,1,2);px('g',x+1,y-1,1,1)}for(let x=x0+3;x<x1-3;x+=7)px('u',x,y+3,2,1)}
 // trous à dino
 for(const h of HOLES){for(let yy=-9;yy<=9;yy++)for(let xx=-12;xx<=12;xx++){const d=(xx/12)**2+(yy/9)**2;if(d<=1)px(d>.7?'u':'0',h.x+xx,h.y-14+yy)}}
 // sortie en haut
 for(const ax of[60,192,324]){px('Y',ax-1,6,3,12);for(let k=0;k<5;k++)px('Y',ax-k,6+k,2*k+1,1)}
 sideBg=o}
// tête de dino tuée : 1 pièce ; seule la tête du bas ouvre le passage secret (en passant sur son trou avant qu'une nouvelle tête sorte)
function headKill(o){o.bite=0;o.t=10;o.dead=true;kill('tete_dino');S.coinsOnFloor.push({x:o.x,y:o.y-14,vy:-80,t:0});puff(o.x,o.y-14,'y',14);beep(500,.2,'square',.05,120);say('Touché ! La tête de dino est morte.',1.5)}
const st2={
 start(){if(!SPR.side)buildSide();drawSideBg();S={stageN:2,hero:{x:50,y:256,vx:0,vy:0,ground:true,dbl:false,face:1,walk:0,cd:0,stop:0,roll:0,rcd:0,drop:0},stones:[],birds:[],coinsOnFloor:[],parts:[],holes:HOLES.map(h=>({...h,t:h.off,bite:0})),birdT:2};state='intro';T=0;caption='';enterStage()},
 key(k){const h=S.hero;if(k===' '||k==='z'||k==='w'||k==='arrowup')this.jump();
  if(k==='s'||k==='arrowdown'){if(h.ground&&h.y<256){h.drop=.2;h.ground=false;h.y+=2}}
  const d=KEYDIR[k];if(d==='left'||d==='right'){const now=performance.now();if(lastTap[d]&&now-lastTap[d]<250)this.roll(d==='left'?-1:1);lastTap[d]=now}},
 jump(){const h=S.hero;if(h.roll>0)return;if(h.ground){h.vy=-262;h.ground=false;h.dbl=false;beep(330,.12,'square',.04,520)}else if(!h.dbl&&can('dbl')){h.dbl=true;h.vy=Math.min(h.vy,-170);beep(440,.12,'square',.04,700);puff(h.x,h.y,'R',5)}},
 roll(dir){const h=S.hero;if(!h.ground||h.rcd>0||!can('roulade'))return;h.roll=.25;h.rcd=.55;h.face=dir;beep(160,.15,'triangle',.05,90)},
 update(dt){for(const p of S.parts){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=.9;p.vy*=.9;p.t-=dt}S.parts=S.parts.filter(p=>p.t>0);if(state==='dead')return;
  const h=S.hero;h.cd-=dt;h.stop-=dt;h.rcd-=dt;h.drop-=dt;
  let mx=0;for(const k in keys){const d=KEYDIR[k];if(d==='left')mx=-1;if(d==='right')mx=1}
  if(h.roll>0){h.roll-=dt;h.vx=h.face*190}else if(h.stop>0&&h.ground)h.vx=0;else{h.vx=mx*spd()*1.03;if(mx)h.face=mx}
  if(h.vx)h.walk+=dt;
  const oy=h.y;h.vy+=600*dt;if(h.vy>400)h.vy=400;h.x+=h.vx*dt;h.y+=h.vy*dt;h.x=clamp(h.x,10,374);
  h.ground=false;if(h.vy>=0&&h.drop<=0)for(const[x0,x1,y]of PLAT){if(h.x>x0-6&&h.x<x1+6&&oy<=y+.5&&h.y>=y){h.y=y;h.vy=0;h.ground=true;h.dbl=false;break}}
  if(h.y>H+20){die();return}
  // sortie tout en haut
  if(h.y<22){beep(500,.3,'triangle',.05,900);goNext('falaise');return}
  // tir vers la souris (en croix tant que le 360° n'est pas acheté)
  if(btnL&&h.cd<=0&&h.roll<=0&&stoneOk()){let dx=mouse.x-h.x,dy=mouse.y-(h.y-14),dl=Math.hypot(dx,dy);if(dl<4){dx=h.face;dy=0}const[fx,fy]=viser(dx,dy);h.face=dx<0?-1:1;throwStone(h,{x:h.x,y:h.y-14,vx:fx*stoneSpd(),vy:fy*stoneSpd(),dist:0,b:0,k:rangedId()});h.cd=stoneCd();h.stop=can('marche')?0:.2;beep(700,.05,'square',.03,400)}
  for(const s of S.stones){const px=s.x,py=s.y;s.x+=s.vx*dt;s.y+=s.vy*dt;s.dist+=Math.hypot(s.vx,s.vy)*dt;
   if(s.x<6||s.x>378){s.vx=-s.vx;s.x=clamp(s.x,6,378);s.b++;beep(900,.03,'square',.02)}
   if(s.y<14){s.vy=-s.vy;s.y=14;s.b++}
   for(const o of S.holes)if(o.bite>0&&Math.abs(s.x-o.x)<13&&Math.abs(s.y-(o.y-14))<11){s.dead=1;headKill(o)}
   if(s.dead)continue;
   if(s.dist>stoneRange()||s.y>H){s.dead=1;puff(s.x,s.y,'r',3);continue}
   for(const b of S.birds)if(Math.hypot(b.x-s.x,b.y-s.y)<9){s.dead=1;b.hp-=stoneDmg();b.flash=.15;stun(b,'oiseau_falaise');puff(b.x,b.y,'j',10);beep(160,.08,'square',.05,60);
    if(b.hp<=0){kill('oiseau_falaise');b.dead=1;S.coinsOnFloor.push({x:b.x,y:b.y,vy:-60,t:0});if(s.b>0){S.coinsOnFloor.push({x:b.x+8,y:b.y,vy:-90,t:0,bonus:1});say('Touché par rebond : pièce bonus !',1.5)}}break}}
  S.stones=S.stones.filter(s=>!s.dead);
  // coup de bâton / massue (clic droit), en arc devant Gron Gron
  if(btnR&&h.cd<=0&&h.roll<=0&&prMelee){let dx=mouse.x-h.x,dy=mouse.y-(h.y-14),dl=Math.hypot(dx,dy)||1;const fx=dx/dl,fy=dy/dl,ang=Math.atan2(fy,fx);h.face=fx<0?-1:1;h.swing={t:.2,d:.2,ang,kind:prMelee};h.cd=wv(MW,prMelee==='massue'?'massue':'baton',3);h.thr0=performance.now();h.tang=ang;h.stop=.2;beep(200,.12,'triangle',.06,80);
   const ok=(x,y,r)=>{const ex=x-h.x,ey=y-(h.y-14);return Math.hypot(ex,ey)<MASSUE_R+r&&ex*fx+ey*fy>=-2};
   for(const b of S.birds)if(!b.dead&&ok(b.x,b.y,6)){b.hp-=prDmg();b.flash=.15;stun(b,'oiseau_falaise');puff(b.x,b.y,'j',8);beep(160,.08,'square',.05,60);if(b.hp<=0){kill('oiseau_falaise');b.dead=1;S.coinsOnFloor.push({x:b.x,y:b.y,vy:-60,t:0})}}
   for(const o of S.holes)if(o.bite>0&&ok(o.x,o.y-14,10))headKill(o)}
  // oiseaux
  S.birdT-=dt;if(S.birdT<=0&&S.birds.length<3){const side=1;S.birds.push({x:side<0?-12:W+12,y:40+Math.random()*170,dir:-side,hp:1,flash:0,ai:'cruise',t:1.5+Math.random()*1.5,vx:0,vy:0,ph:Math.random()*6});S.birdT=3+Math.random()*1.5;beep(1200,.15,'triangle',.03,1600);seen('oiseau_falaise')}
  for(const b of S.birds){b.flash-=dt;b.t-=dt;const x0=b.x,y0=b.y;
   if(b.ai==='cruise'){b.x+=b.dir*55*dt;b.y+=Math.sin(T*3+b.ph)*20*dt;if(b.t<=0&&b.x>0&&b.x<W){b.ai='dive';b.t=1.3;const dx=h.x-b.x,dy=h.y-14-b.y,d=Math.hypot(dx,dy)||1;b.vx=dx/d*115;b.vy=dy/d*115;b.dir=dx<0?-1:1;beep(900,.2,'sawtooth',.03,500)}}
   else if(b.ai==='dive'){b.x+=b.vx*dt;b.y+=b.vy*dt;if(b.t<=0){b.ai='cruise';b.t=2+Math.random()*2}}
   slowFix(b,x0,y0,dt);if(b.x<-30||b.x>W+30||b.y<-30||b.y>H)b.dead=1;
   if(Math.hypot(b.x-h.x,b.y-(h.y-14))<12)hurtHero(1)}
  S.birds=S.birds.filter(b=>!b.dead);
  // trous à dino : signal 2 s, puis croc à cet endroit
  for(const o of S.holes){o.t-=dt;if(o.dead&&o===S.holes[0]&&o.t>0&&h.ground&&Math.abs(h.y-o.y)<2&&Math.abs(h.x-o.x)<9){beep(200,.6,'sine',.05,60);goNext('secret');return}if(o.t<=0&&!o.bite){o.dead=false;o.bite=.6;beep(120,.25,'sawtooth',.06,60);shake=.15;seen('tete_dino')}if(o.bite>0){o.bite-=dt;if(Math.abs(h.x-o.x)<16&&h.y<=o.y+1&&h.y>o.y-30)hurtHero(1);if(o.bite<=0){o.bite=0;o.t=10}}}
  // pièces : tombent, se posent sur les rebords, 10 s de vie
  for(const c of S.coinsOnFloor){c.t+=dt;if(!c.rest){const py=c.y;c.vy+=500*dt;c.y+=c.vy*dt;for(const[x0,x1,y]of PLAT)if(c.vy>0&&c.x>x0&&c.x<x1&&py<=y&&c.y>=y){c.y=y;c.vy=c.vy>60?-c.vy*.35:0;if(!c.vy)c.rest=1}}
   if(Math.hypot(c.x-h.x,c.y-(h.y-10))<coinR()+2){c.got=1;gainCoin();beep(988,.06,'square',.04);setTimeout(()=>beep(1318,.1,'square',.04),60)}}
  premierePiece();S.coinsOnFloor=S.coinsOnFloor.filter(c=>!c.got&&c.t<10&&c.y<H+10)},
 draw(){X.drawImage(sideBg,0,0);
  for(let i=0;i<6;i++){const k=((T*.25+i/6)%1);X.globalAlpha=.6*(1-k);X.fillStyle=P.c;X.fillRect(348+Math.sin(T+i)*3+k*8|0,14-k*14|0,3+k*4|0,3+k*3|0)}X.globalAlpha=1;
  if((T*2|0)%2)txt('SORTIE',27,14,'w',8);
  for(const o of S.holes){const warn=!o.bite&&o.t<2;if(warn&&(T*8|0)%2){X.fillStyle=P.Y;X.fillRect(o.x-6,o.y-16,3,2);X.fillRect(o.x+4,o.y-16,3,2);X.globalAlpha=.25;X.fillStyle=P.Y;X.fillRect(o.x-16,o.y-30,32,30);X.globalAlpha=1}
   if(o.bite>0){const k=1-o.bite/.6,sc=k<.3?k/.3:1;const img=SPR.dhead[k>.35&&k<.7?0:1];X.save();X.translate(o.x,o.y-14);X.scale(sc,sc);X.drawImage(img,-13,-10);X.restore()}}
  for(const c of S.coinsOnFloor){if(c.t>7&&(c.t*(c.t>9?16:8)|0)%2)continue;X.drawImage(SPR.coin[(c.t*8|0)%4],c.x-4|0,c.y-8|0)}
  for(const b of S.birds){if(b.flash>0&&(T*30|0)%2)continue;X.save();X.translate(b.x|0,b.y|0);if(b.dir<0)X.scale(-1,1);X.drawImage(SPR.bird[(T*8|0)%2],-9,-7);X.restore()}
  const h=S.hero;if(h.swing){const o={x:h.x,y:h.y-4,swing:h.swing};swingDraw(o);if(!o.swing)h.swing=null}
  if(!(state==='dead'&&(T>.6||(T*20|0)%2))&&!(S.inv>0&&(T*16|0)%2)){const img=!h.ground?SPR.side[2]:SPR.side[(h.vx&&h.walk%0.3<.15)?1:0];X.save();X.translate(h.x|0,(h.y-12)|0);if(h.roll>0)X.rotate(Math.round((1-h.roll/.25)*4)*Math.PI/2*h.face);if(h.face<0)X.scale(-1,1);X.drawImage(img,-12,-12);drawArm(h,2,-2,h.face<0);X.restore()}
  for(const s of S.stones){X.fillStyle=P.o;X.fillRect(s.x-2|0,s.y-2|0,4,4);X.fillStyle=P.R;X.fillRect(s.x-1|0,s.y-1|0,2,2)}
  for(const p of S.parts){X.fillStyle=P[p.c];X.fillRect(p.x|0,p.y|0,2,2)}},
 hud(){X.fillStyle=P['0'];X.fillRect(0,0,W,11);txt('PROLOGUE 2',4,2,'3',8,'left');txt(prW(),W/2-40,2,'w');
  drawCoins(coins,W/2+20,2);drawHearts(W-4);drawVer();
  if(state==='intro'){X.globalAlpha=.88;X.fillStyle=P['0'];X.fillRect(0,96,W,92);X.globalAlpha=1;txt('PROLOGUE – STAGE 2',W/2,106,'3',16);txt('La falaise',W/2,128,'w');txt('Grimpe jusqu\'à la sortie, tout en haut...',W/2,144,'2');txt('Z / Espace : sauter. S : descendre.',W/2,156,'2');if((T*2|0)%2)txt('Cliquer pour commencer',W/2,172,'3')}
  if(state==='dead'&&T>.6){X.globalAlpha=.9;X.fillStyle=P['0'];X.fillRect(0,110,W,56);X.globalAlpha=1;txt('Gron Gron est tombé !',W/2,122,'w');if(T>.8)txt('Cliquer pour recommencer (pièces du stage perdues)',W/2,144,'3')}}};
// ---------- cinématique finale ----------
let C4=null;
function startCut4(withSpear){state='cut';T=0;caption='';const h=S.hero,b=S.boss;C4={spear:withSpear,hx:h.x,hy:h.y,ax:b.x,ay:b.emerge>0?60:b.y};S.en=[];S.stones=[];S.lasers=[];S.parts=[];S.spearObj=null;beep(80,1,'sawtooth',.05,30)}
function cutSteps(){return C4.spear?[[0,'Le chef des aliens sort du vaisseau...'],[1.5,'Gron Gron lance sa lance et lui tranche le bras !'],[3.4,'L\'alien riposte et lui coupe le bras !'],[5.2,'L\'alien est téléporté dans son vaisseau...'],[6.6,'...qui s\'envole dans le ciel.'],[8.6,'Gron Gron s\'écroule près du bras de l\'alien.'],[10.2,'Le bras se soude à lui. Gron Gron devient immortel !']]
 :[[0,'L\'alien gris est à genoux...'],[1.5,'L\'alien tranche le bras de Gron Gron !'],[3.4,'Gron Gron riposte d\'un coup de massue et lui coupe le bras !'],[5.2,'L\'alien est téléporté dans son vaisseau...'],[6.6,'...qui s\'envole dans le ciel.'],[8.6,'Gron Gron s\'écroule près du bras de l\'alien.'],[10.2,'Le bras se soude à lui. Gron Gron devient immortel !']]}
function updCut4(dt){const st=cutSteps();for(let i=st.length-1;i>=0;i--)if(T>=st[i][0]){if(caption!==st[i][1]){say(st[i][1],99);if(i===1||i===2){shake=.3;beep(i===1?300:900,.3,'sawtooth',.06,i===1?900:100)}if(i===3)beep(200,1.2,'sine',.05,1600);if(i===4)beep(60,1.8,'sawtooth',.06,30);if(i===6)beep(300,1.6,'sine',.05,1200)}break}
 if(T>6.6&&T<8.6)shake=.1;if(T>13.5){state='ready';T=0;caption=''}}
function drawCut4(){const t=T,c=C4,hx=lerp(c.hx,192,t),hy=lerp(c.hy,200,t),ax=192,ay=lerp(c.ay,112,t/1.2);
 X.drawImage(shipRoom(t>6.6?'sky':(t>5.2?'open':'closed')),0,0);
 if(t>6.6&&t<9){const up=(t-6.6)**2*16;X.save();X.translate(0,-up);X.drawImage(shipRoom('closed'),24,0,336,56,24,0,336,56);for(let i=0;i<30;i++){X.fillStyle=P[['e','d','Y','O'][i%4]];X.fillRect(40+Math.random()*300,56+Math.random()*12,2,2+Math.random()*6)}X.restore()}
 const throwAt=c.spear?1.5:3.4,cutAt=c.spear?3.4:1.5;
 // alien
 if(t<5.2||(t<6&&(t*20|0)%2)){shadow(ax,ay+4,28,.3);X.drawImage(t>throwAt+.6?SPR.alienCut:SPR.alien,ax-24|0,ay-44|0);
  if(t>cutAt&&t<cutAt+.5){X.fillStyle=P.e;X.save();X.translate(ax,ay-14);X.rotate(lerp(-.6,2.2,(t-cutAt)/.4));X.fillRect(0,-1,46,3);X.restore()}}
 if(t>5.2&&t<6.2)for(let i=0;i<5;i++){X.fillStyle=P[i%2?'e':'d'];X.fillRect(ax-16+i*8,0,2,ay+4)}
 // projectile de Gron Gron
 if(t>throwAt&&t<throwAt+.6){const k=(t-throwAt)/.6,sx=hx,sy=lerp(hy-12,ay-20,k);if(c.spear){X.save();X.translate(sx|0,sy|0);X.rotate(-1.57);weapon(-20,20,true);X.restore()}else{X.fillStyle=P.o;X.fillRect(sx-2,sy-2,5,5);X.fillStyle=P.R;X.fillRect(sx-1,sy-1,3,3)}}
 // bras de Gron Gron qui vole
 if(t>cutAt+.2){const k=clamp((t-cutAt-.2)/.6,0,1),x=lerp(hx-8,hx-34,k),y=hy-6-Math.sin(k*3.14)*24+k*12;X.fillStyle=P.o;X.fillRect(x-1,y-1,4,9);X.fillStyle=P.k;X.fillRect(x,y,2,7)}
 // bras de l'alien qui tombe près de Gron Gron, puis se soude
 const armX=hx+16,armY=hy+6;if(t>throwAt+.6&&t<10.8){const k=clamp((t-throwAt-.6)/.7,0,1);let x=lerp(ax-14,armX,k),y=lerp(ay-14,armY,k)-Math.sin(k*3.14)*26;if(t>10.2)x=lerp(armX,hx+2,(t-10.2)/.6);
  X.fillStyle=P.b;X.fillRect(x-1,y-1,12,5);X.fillStyle=P.c;X.fillRect(x,y,10,3);X.fillStyle=P.d;X.fillRect(x+10,y-1,3,5)}
 // Gron Gron
 const img=(t<cutAt+.2?SPR.hero:(t<10.8?SPR.heroCut:SPR.heroAlien))[0];shadow(hx,hy+7,20,.3);
 if(t>8.6&&t<11.6){X.save();X.translate(hx|0,hy|0);X.rotate(Math.PI/2);X.drawImage(img,-12,-12);X.restore()}else X.drawImage(img,hx-12|0,hy-16|0);
 if(t>10.2&&t<13.5){const a=(Math.sin(t*12)+1)/2;X.globalAlpha=.25+a*.35;X.fillStyle=P.e;X.beginPath();X.arc(hx,hy-4,14+a*5,0,7);X.fill();X.globalAlpha=1}}

