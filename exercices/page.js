// Page d'exercices. Les questions sont dans exercices.json, pas ici.
// Ouverte dans Tasker, la page lance la tâche « PN Liberer » quand le nombre de bonnes réponses est atteint.
'use strict';
const SITE = 'https://poubellemac.github.io/GaFab/exercices/exercices.json';
const $ = id => document.getElementById(id);
const hasard = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const parmi = l => l[Math.floor(Math.random() * l.length)];

const memoire = {
  lire(c, d) { try { const v = localStorage.getItem('exo_' + c); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
  ecrire(c, v) { try { localStorage.setItem('exo_' + c, JSON.stringify(v)); } catch (e) { /* pas de mémoire : tant pis */ } }
};

let donnees = null, exo = null, saisie = '', bonnes = 0, etat = 'saisie', essaiAccent = false;
let vues = [];                                   // dernières questions, pour ne pas les reposer
const niveau = memoire.lire('niveau', { maths: 1, conjugaison: 1 });
const serie = { maths: 0, conjugaison: 0 };      // > 0 : réussites de suite ; < 0 : erreurs de suite

// ---------- Tasker ----------
function tasker(tache, param) {
  if (typeof tk === 'undefined') return false;
  // Tasker exige les 9 paramètres, même vides.
  tk.performTask(tache, 10, String(param), '', '', false, false, '', false);
  return true;
}

// ---------- Questions ----------
function calcul(n) {
  let a, b;
  const type = parmi(n === 1 ? ['+', '-', '×'] : ['+', '-', '×', '÷']);
  if (type === '+') { a = hasard(12, [0, 80, 700, 6000][n]); b = hasard(11, [0, 60, 300, 3000][n]); return { q: `${a} + ${b} = ?`, r: [String(a + b)] }; }
  if (type === '-') { a = hasard([0, 30, 200, 2000][n], [0, 99, 900, 9000][n]); b = hasard(11, a - 5); return { q: `${a} − ${b} = ?`, r: [String(a - b)] }; }
  if (type === '×') { a = n === 3 ? hasard(12, 49) : hasard(n === 1 ? 2 : 6, 9); b = hasard(3, 9); return { q: `${a} × ${b} = ?`, r: [String(a * b)] }; }
  b = hasard(3, 9); a = hasard(3, n === 3 ? 25 : 9);
  return { q: `${a * b} ÷ ${b} = ?`, r: [String(a)] };
}

const PRONOMS = [['je'], ['tu'], ['il', 'elle', 'on'], ['nous'], ['vous'], ['ils', 'elles']];
function conjugaison(n) {
  const liste = donnees.conjugaison.filter(c => c.niveau <= n && c.niveau >= n - 1);
  const c = parmi(liste.length ? liste : donnees.conjugaison), i = hasard(0, 5), forme = c.formes[i];
  const pronom = i === 0 && /^[aeiouyéêèh]/i.test(forme) ? "j'" : parmi(PRONOMS[i]);
  return { q: `Conjugue « ${c.verbe} » : ${c.temps}`, avant: pronom, r: [forme], aide: `${pronom}${pronom === "j'" ? '' : ' '}${forme}` };
}

function probleme(n) {
  const liste = donnees.problemes.filter(p => p.niveau <= n && p.niveau >= n - 1);
  return liste.length ? parmi(liste) : calcul(n);
}

function nouvelle() {
  const matiere = bonnes % 2 ? 'conjugaison' : 'maths';
  for (let essai = 0; essai < 30; essai++) {
    let e;
    // S'il y a des devoirs du moment, une question sur deux vient de là.
    if (donnees.devoirs.length && Math.random() < 0.5) {
      const d = parmi(donnees.devoirs);
      e = { ...parmi(d.questions), matiere: 'devoirs', titre: d.titre };
    } else if (matiere === 'maths') {
      const n = niveau.maths;
      e = { ...(Math.random() < 0.65 ? calcul(n) : probleme(n)), matiere, titre: 'Maths' };
    } else e = { ...conjugaison(niveau.conjugaison), matiere, titre: 'Conjugaison' };
    exo = e;
    if (!vues.includes(cle(e))) break;
  }
  vues = [...vues, cle(exo)].slice(-15);
  saisie = ''; etat = 'saisie'; essaiAccent = false;
  $('retour').innerHTML = '';
  afficher();
}
const cle = e => `${e.q}|${e.avant || ''}`;

// ---------- Correction ----------
const propre = t => t.toLowerCase().replace(/[’`]/g, "'").replace(/\s+/g, ' ').trim();
const chiffres = t => /^[\d\s.,]+$/.test(t) ? t.replace(/\s/g, '').replace('.', ',') : t;
const sansAccent = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '');

function ligne(classe, texte) { const p = document.createElement('p'); p.className = classe; p.textContent = texte; $('retour').append(p); }

function valider() {
  if (etat === 'suite') return bonnes >= donnees.reglages.bonnesReponses ? gagner() : nouvelle();
  if (!saisie.trim()) return;
  let r = chiffres(propre(saisie));
  // « il chante » vaut « chante » : le pronom est déjà affiché.
  if (exo.avant && r.startsWith(exo.avant)) r = r.slice(exo.avant.length).trim();
  const attendues = exo.r.map(x => chiffres(propre(x)));
  $('retour').innerHTML = '';
  if (attendues.includes(r)) {
    bonnes++; noter(true); etat = 'suite'; ligne('bon', 'Bonne réponse !');
  } else if (!essaiAccent && attendues.some(x => sansAccent(x) === sansAccent(r))) {
    essaiAccent = true; ligne('presque', 'Presque ! Regarde bien les accents.'); return;
  } else {
    noter(false); etat = 'suite';
    ligne('faux', 'Ce n’est pas ça. La bonne réponse : ' + exo.r[0]);
    if (exo.aide) ligne('', exo.aide);
  }
  afficher();
}

function noter(juste) {
  const m = exo.matiere;
  if (!(m in serie)) return;
  serie[m] = juste ? Math.max(serie[m], 0) + 1 : Math.min(serie[m], 0) - 1;
  if (serie[m] >= 5 && niveau[m] < 3) { niveau[m]++; serie[m] = 0; }
  if (serie[m] <= -2 && niveau[m] > 1) { niveau[m]--; serie[m] = 0; }
  memoire.ecrire('niveau', niveau);
}

function gagner() {
  const min = donnees.reglages.minutes;
  $('exo').hidden = true; $('clavier').hidden = true; $('fin').hidden = false;
  let dansTasker = false, erreur = '';
  try { dansTasker = tasker('PN Liberer', min); } catch (e) { erreur = String(e); }
  $('refaire').hidden = dansTasker;
  $('texteFin').textContent = erreur ? 'Le téléphone ne s’est pas débloqué. Appelle un adulte. (' + erreur + ')'
    : dansTasker ? `Tu as ${min} minutes de temps libre.`
    : `Sur le téléphone, tu aurais ${min} minutes de temps libre.`;
}

// ---------- Affichage et clavier ----------
const LETTRES = ['azertyuiop', 'qsdfghjklm', 'wxcvbn', 'éèêàùçîôû'];
function touche(texte, action, classe = '') {
  const b = document.createElement('button');
  b.className = 't ' + classe; b.textContent = texte; b.onclick = action; return b;
}
const ecrire = c => () => { if (etat === 'saisie' && saisie.length < 30) { saisie += c; afficherReponse(); } };
const effacer = () => { if (etat === 'saisie') { saisie = saisie.slice(0, -1); afficherReponse(); } };

function clavier() {
  const f = $('clavier'); f.innerHTML = '';
  if (etat === 'saisie') {
    const nombre = exo.r.every(x => /^[\d\s.,]+$/.test(x));
    f.className = nombre ? 'num' : '';
    const rangs = nombre ? ['123', '456', '789'] : LETTRES;
    rangs.forEach((r, i) => {
      const d = document.createElement('div'); d.className = 'rang';
      [...r].forEach(c => d.append(touche(c, ecrire(c))));
      if (!nombre && i === 2) d.append(touche("'", ecrire("'")), touche('⌫', effacer, 'large'));
      f.append(d);
    });
    const bas = document.createElement('div'); bas.className = 'rang';
    if (nombre) bas.append(touche(',', ecrire(',')), touche('0', ecrire('0')), touche('⌫', effacer));
    else bas.append(touche('-', ecrire('-')), touche('espace', ecrire(' '), 'espace'));
    f.append(bas);
  }
  const v = document.createElement('button');
  v.className = 'principal'; v.id = 'valider'; v.onclick = valider;
  v.textContent = etat === 'saisie' ? 'Valider' : 'Continuer';
  f.append(v);
}

function afficherReponse() {
  const r = $('reponse'); r.innerHTML = '';
  if (exo.avant) { const s = document.createElement('span'); s.className = 'avant'; s.textContent = exo.avant; r.append(s); }
  const t = document.createElement('span'); t.style.whiteSpace = 'pre-wrap'; t.textContent = saisie; r.append(t);
  if (etat === 'saisie') { const c = document.createElement('span'); c.className = 'curseur'; r.append(c); }
  const v = $('valider'); if (v) v.disabled = etat === 'saisie' && !saisie.trim();
}

function afficher() {
  const but = donnees.reglages.bonnesReponses;
  $('points').innerHTML = Array.from({ length: but }, (_, i) => `<i class="${i < bonnes ? 'ok' : ''}"></i>`).join('');
  const reste = but - bonnes;
  $('compte').textContent = reste > 0 ? `Encore ${reste} bonne${reste > 1 ? 's' : ''} réponse${reste > 1 ? 's' : ''}` : 'C’est fini !';
  $('matiere').textContent = exo.titre; $('question').textContent = exo.q;
  clavier(); afficherReponse();
}

// Clavier d'ordinateur, pour essayer la page
addEventListener('keydown', e => {
  if (!exo || !$('fin').hidden || e.ctrlKey || e.metaKey) return;
  if (e.key === 'Enter') { e.preventDefault(); valider(); }
  else if (e.key === 'Backspace') effacer();
  else if (e.key.length === 1) { e.preventDefault(); ecrire(e.key)(); }
});

// ---------- Démarrage ----------
const valable = d => d && d.reglages && d.reglages.bonnesReponses > 0 && d.reglages.minutes > 0
  && Array.isArray(d.devoirs) && Array.isArray(d.problemes) && Array.isArray(d.conjugaison) && d.conjugaison.length > 0;

async function charger() {
  const local = location.protocol === 'file:';
  try {
    const c = new AbortController(), t = setTimeout(() => c.abort(), 6000);
    const r = await fetch((local ? SITE : 'exercices.json') + '?t=' + Date.now(), { signal: c.signal, cache: 'no-store' });
    const d = await r.json(); clearTimeout(t);
    if (r.ok && valable(d)) { memoire.ecrire('donnees', d); return d; }
  } catch (e) { /* pas de réseau : on prend la dernière copie */ }
  const copie = memoire.lire('donnees', null);
  // Sans réseau ni copie : du calcul seulement, la page ne reste jamais vide.
  return valable(copie) ? copie : { reglages: { bonnesReponses: 6, minutes: 15 }, devoirs: [], problemes: [], conjugaison: [{ niveau: 1, verbe: 'chanter', temps: 'présent', formes: ['chante', 'chantes', 'chante', 'chantons', 'chantez', 'chantent'] }] };
}

function demarrer() { bonnes = 0; $('fin').hidden = true; $('exo').hidden = false; $('clavier').hidden = false; nouvelle(); }
$('refaire').onclick = demarrer;
if (typeof tk !== 'undefined') { $('adulte').hidden = false; $('adulte').onclick = () => tasker('PN Adulte', ''); }
charger().then(d => { donnees = d; demarrer(); });
