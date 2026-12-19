// ===================== MODULE CHAPITRE 1 =====================
// Mêmes salles que le prologue, sans la falaise : jungle -> nid -> vaisseau.
// Autres créatures : raptors, ptérodactyle géant, aliens verts (mêmes dessins, autres couleurs).
// Seules les capacités achetées dans l'arbre sont actives (voir can() dans le moteur).
CHAPTERS[1]={id:1,name:'Chapitre 1',
 begin(){hasSpear=bought.has('lance');startStage()},
 next:{jungle:()=>st3.start(),nid:()=>st4.start(),default:()=>st4.start()},
 skin:{
  dino:{x:'#3a1606',y:'#a0521c',z:'#e0943e',Z:'#f6e0b0'},
  spit:{y:'#a0521c',z:'#e0943e',Z:'#f6e0b0'},
  gbird:{J:'#3a4a5a',n:'#5d7286',j:'#9cb0c2',N:'#1c2630',O:'#a83818',Y:'#e8682a'},
  grey:{a:'#0e2416',b:'#2c6a3c',c:'#56a866',d:'#98d89e',e:'#dcffe0'},
  alien:{a:'#0e2416',b:'#2c6a3c',c:'#56a866',d:'#98d89e',e:'#dcffe0'},
  alienCut:{a:'#0e2416',b:'#2c6a3c',c:'#56a866',d:'#98d89e',e:'#dcffe0'}}};
