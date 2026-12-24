// ===================== BESTIAIRE GRON GRON : CÔTÉ JEU =====================
// Fichier à part (demande de Gaël, 21/12). Charger APRÈS bestiaire/donnees.js.
// GGB.p(id,'pv')      -> réglage d'un ennemi ou d'une arme (ex. GGB.p('arme_lance','degats')) (réglage de la page dev s'il existe, sinon donnees.js)
// GGB.vu(id)          -> l'ennemi (ou le compagnon) a été croisé
// GGB.tue(id)         -> +1 tué (compte aussi comme croisé)
// GGB.ouvrir(cible?,compteurs?) -> affiche le bestiaire joueur (par-dessus la page, ou dans l'élément cible)
// GGB.raz()           -> remet les compteurs à zéro
// Gardé dans le navigateur : ggb_compteurs {id:{vu:1,tues:n}}, ggb_reglages {id:{champ:valeur}}.
(function(){
const D=window.GGB_DATA||{ennemis:[],compagnons:[],frise:[],epoques:{}};
const lire=k=>{try{return JSON.parse(localStorage.getItem(k))||{}}catch(e){return{}}};
const ecrire=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
let C=lire('ggb_compteurs');
let R=lire('ggb_reglages');
const relire=()=>{R=lire('ggb_reglages')}; // après un passage dans l'armurerie
const par={};for(const e of[...D.ennemis,...(D.armes||[]),...(D.compagnons||[]),...(D.frise||[])])par[e.id]=e;

function p(id,k){const r=R[id];if(r&&r[k]!==undefined&&r[k]!=='')return +r[k];const e=par[id];if(!e)return undefined;
 if(e[k]!==undefined)return e[k];return e.extra?e.extra[k]:undefined}
function vu(id){if(!id)return;const c=C[id]||(C[id]={tues:0});if(!c.vu){c.vu=1;ecrire('ggb_compteurs',C)}}
function tue(id){if(!id)return;const c=C[id]||(C[id]={tues:0});c.vu=1;c.tues=(c.tues||0)+1;ecrire('ggb_compteurs',C)}
function raz(){C={};ecrire('ggb_compteurs',C)}

// icône : dessin du jeu si disponible (ex. 'SPR.dino', 'raptorFrames()'), sinon l'emoji
function icone(e){
 if(e.sprite){try{let s=Function('return '+e.sprite)();if(Array.isArray(s))s=s[0];
  if(s&&s.width){const c=document.createElement('canvas'),z=Math.max(1,Math.round(44/Math.max(s.width,s.height)));
   c.width=s.width*z;c.height=s.height*z;const g=c.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(s,0,0,c.width,c.height);
   c.className='ggb-ic';return c}}catch(err){}}
 const sp=document.createElement('span');sp.className='ggb-ic';sp.textContent=e.icone||'❔';return sp}

const CSS=`.ggb-fond{position:fixed;inset:0;background:rgba(5,20,5,.92);z-index:50;overflow:auto;padding:16px}
.ggb{max-width:1100px;margin:0 auto;font:10px/1.6 "Press Start 2P",monospace;color:#c8e890}
.ggb h2{font-size:16px;color:#9bbc0f;margin:0 0 6px}.ggb h3{font-size:11px;color:#9bbc0f;margin:18px 0 8px}
.ggb-haut{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between;margin-bottom:6px}
.ggb button{font:10px "Press Start 2P",monospace;min-height:36px;padding:6px 10px;border:3px solid #081f08;border-radius:6px;background:#306230;color:#c8e890;cursor:pointer}
.ggb-grille{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:8px}
.ggb-case{background:#1b2a1b;border:3px solid #081f08;border-radius:8px;padding:8px 6px;text-align:center;min-height:110px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;gap:4px}
.ggb-case.boss{border-color:#8a2e18}
.ggb canvas.ggb-ic,.ggb .ggb-ic{font-size:30px;line-height:44px;max-height:44px;image-rendering:pixelated;background:transparent;cursor:default}
.ggb-nom{font-size:8px;line-height:1.4;word-break:break-word}.ggb-n{color:#9bbc0f}
.ggb-case.cache{background:#2a2a2a;border-color:#1a1a1a;color:#666}
.ggb-q{font-size:26px;line-height:44px;height:44px;color:#555}
.ggb small{opacity:.7;font-size:8px}`;

function ouvrir(cible,force){
 C=lire('ggb_compteurs');const CC=force||C;
 if(!document.getElementById('ggb-css')){const st=document.createElement('style');st.id='ggb-css';st.textContent=CSS;document.head.appendChild(st)}
 let fond=null,racine;
 if(cible){racine=cible;racine.innerHTML=''}else{fond=document.createElement('div');fond.className='ggb-fond';document.body.appendChild(fond);racine=fond;
  const esc=ev=>{if(ev.key==='Escape'){fermer()}};const fermer=()=>{fond.remove();removeEventListener('keydown',esc,true)};addEventListener('keydown',esc,true);fond._fermer=fermer}
 const b=document.createElement('div');b.className='ggb';racine.appendChild(b);
 const vus=[...D.ennemis,...D.frise].filter(e=>CC[e.id]&&CC[e.id].vu).length,tot=D.ennemis.length+D.frise.length;
 const h=document.createElement('div');h.className='ggb-haut';
 const t=document.createElement('h2');t.textContent='Bestiaire';h.appendChild(t);
 const cpt=document.createElement('span');cpt.textContent=vus+' / '+tot+' créatures croisées';h.appendChild(cpt);
 if(fond){const x=document.createElement('button');x.textContent='Fermer (Échap)';x.addEventListener('click',()=>fond._fermer());h.appendChild(x)}
 b.appendChild(h);
 const section=(titre,liste,estComp)=>{if(!liste.length)return;const s=document.createElement('h3');s.textContent=titre;b.appendChild(s);
  const g=document.createElement('div');g.className='ggb-grille';b.appendChild(g);
  for(const e of liste){const c=CC[e.id]||{},d=document.createElement('div');d.className='ggb-case'+(e.boss?' boss':'')+(c.vu?'':' cache');
   if(c.vu)d.appendChild(icone(e));else{const q=document.createElement('div');q.className='ggb-q';q.textContent='?';d.appendChild(q)}const n=document.createElement('div');n.className='ggb-nom';n.textContent=c.vu?e.nom:'???';d.appendChild(n);
   const k=document.createElement('div');k.className='ggb-n';k.textContent=estComp?(c.vu?'Trouvé':'—'):(c.vu?'Tués : '+(c.tues||0):'—');d.appendChild(k);
   g.appendChild(d)}};
 for(const ch of D.chapitres||[])section(ch,D.ennemis.filter(e=>e.chapitre===ch),false);
 section('Compagnons',D.compagnons||[],true);
 const ep=D.epoques||{},ordre=Object.keys(ep);
 for(const k of ordre)section('À venir : '+ep[k],D.frise.filter(e=>e.epoques[0]===k),false);
 const pied=document.createElement('small');pied.textContent='Compteurs gardés dans ce navigateur. Données v'+(D.version||'?')+'.';b.appendChild(pied);
}
window.GGB={p,relire,vu,tue,raz,ouvrir,get compteurs(){return C},data:D};
})();
