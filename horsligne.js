// Installation, jeu sans connexion, mises à jour et bouton Retour du téléphone. Le quiz marche aussi sans ce fichier.
window.horsLigne = (() => {
  const CLE = 'quiz-oiseaux-horsligne', mo = o => Math.ceil(o / 1048576);
  const lire = () => { try { return localStorage.getItem(CLE) === 'oui'; } catch { return false; } };
  const noter = () => { try { localStorage.setItem(CLE, 'oui'); } catch { /* sans gravité */ } };
  const cree = (balise, texte, props) => Object.assign(document.createElement(balise), { textContent: texte ?? '', ...props });
  const installee = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  const iphone = /iPhone|iPad/.test(navigator.userAgent) && !installee();

  const panneau = cree('section', '', { className: 'horsligne', hidden: true });
  const texte = cree('p', '', {}), jauge = cree('progress', '', { max: 1, value: 0, hidden: true });
  const garder = cree('button', '', { type: 'button', className: 'second', id: 'hors-ligne' });
  const installer = cree('button', '', { type: 'button', className: 'second', id: 'installer', hidden: true });
  const titre = cree('h2'), boutons = cree('div', '', { className: 'boutons' });
  texte.setAttribute('role', 'status');
  boutons.append(garder, installer); panneau.append(titre, texte, jauge, boutons);

  let jeu = null, invite = null, arret = null, etat = null, panne = false;

  function montrer() {
    if (!etat) return;
    const L = window.L, Mo = L('Mo', 'MB'); // L(français, anglais) : définie par le quiz, qui prévient d'un changement de langue
    titre.textContent = L('Sans connexion', 'Offline');
    installer.textContent = L("Installer l'application", 'Install the app');
    jauge.setAttribute('aria-label', L('Téléchargement', 'Download'));
    const reste = etat.manquants.reduce((s, [, o]) => s + o, 0), fait = etat.total - reste, tout = !etat.manquants.length;
    panneau.hidden = false;
    jauge.hidden = !arret; jauge.value = fait / etat.total;
    garder.hidden = tout;
    garder.textContent = arret ? L('Arrêter', 'Stop') : `${fait && lire() ? L('Reprendre', 'Resume') : L('Télécharger', 'Download')} (${mo(reste)} ${Mo})`;
    texte.textContent = arret ? L(`Téléchargement : ${mo(fait)} Mo sur ${mo(etat.total)}.`, `Downloading: ${mo(fait)} MB of ${mo(etat.total)}.`)
      : tout ? L('Toutes les photos et tous les sons sont sur cet appareil. Vous pouvez jouer sans connexion.', 'All the photos and sounds are on this device. You can play offline.')
      : panne ? L('Le téléchargement s’est arrêté. Vérifiez la connexion et la place libre, puis reprenez.', 'The download stopped. Check your connection and free space, then resume.')
      : L('Téléchargez toutes les photos et tous les sons pour jouer partout, même sans réseau.', 'Download all the photos and sounds to play anywhere, even without a network.');
    if (iphone && !arret) texte.textContent += L(' Pour ajouter le quiz à l’écran d’accueil : Partager, puis « Sur l’écran d’accueil ».', ' To add the quiz to your home screen: Share, then “Add to Home Screen”.');
    installer.hidden = !invite;
  }
  const demander = async () => {
    const sw = navigator.serviceWorker.controller ?? (await navigator.serviceWorker.ready).active;
    return new Promise(ok => { const c = new MessageChannel(); c.port1.onmessage = e => ok(e.data); sw.postMessage('etat', [c.port2]); });
  };
  async function actualiser() { etat = await demander(); montrer(); }

  async function telecharger() {
    if (arret) { arret.abort(); return; }
    noter(); panne = false; arret = new AbortController();
    const { signal } = arret;
    navigator.storage?.persist?.().catch(() => {}); // demande au téléphone de ne pas effacer les fichiers
    await actualiser();
    const file = [...etat.manquants];
    const suivant = async () => {
      for (let p; !signal.aborted && (p = file.shift());) {
        const r = await fetch(p[0], { signal });
        if (!r.ok) throw new Error(p[0]);
        await r.arrayBuffer();
        etat.manquants = etat.manquants.filter(m => m[0] !== p[0]); montrer();
      }
    };
    try { await Promise.all([suivant(), suivant(), suivant()]); }
    catch { if (!signal.aborted) { panne = true; arret.abort(); } }
    arret = null; await actualiser();
    if (etat.manquants.length && !signal.aborted) { panne = true; montrer(); } // reçus mais pas gardés : plus de place
  }
  garder.onclick = telecharger;
  addEventListener('langue', montrer);

  addEventListener('beforeinstallprompt', e => { e.preventDefault(); invite = e; montrer(); });
  addEventListener('appinstalled', () => { invite = null; montrer(); });
  installer.onclick = async () => { const i = invite; invite = null; montrer(); await i.prompt(); };

  // Une nouvelle version s'installe en arrière-plan ; on ne recharge jamais la page pendant une partie.
  let attente = null, recharge = false, dernier = Date.now();
  const majPossible = () => { if (attente && jeu?.vue() === 'accueil' && !arret) { recharge = true; attente.postMessage('activer'); attente = null; } };
  async function demarrer() {
    if (!('serviceWorker' in navigator)) return;
    navigator.serviceWorker.addEventListener('controllerchange', () => { if (recharge) location.reload(); });
    const reg = await navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' });
    const guetter = sw => sw?.addEventListener('statechange', () => { if (sw.state === 'installed' && navigator.serviceWorker.controller) { attente = sw; majPossible(); } });
    if (reg.waiting && navigator.serviceWorker.controller) { attente = reg.waiting; majPossible(); }
    guetter(reg.installing); reg.addEventListener('updatefound', () => guetter(reg.installing));
    document.addEventListener('visibilitychange', () => { if (!document.hidden && Date.now() - dernier > 3600e3) { dernier = Date.now(); reg.update().catch(() => {}); } });
    await navigator.serviceWorker.ready; await actualiser();
    // Après une mise à jour, on complète seul ce qui manque, sauf en données mobiles.
    const reseau = navigator.connection;
    if (lire() && etat.manquants.length && navigator.onLine && !reseau?.saveData && reseau?.type !== 'cellular') telecharger();
  }

  // Bouton Retour : il ramène à l'accueil au lieu de fermer l'application.
  addEventListener('popstate', () => { if (jeu && jeu.vue() !== 'accueil') jeu.aller('accueil'); });
  function vue(v) {
    if (v !== 'accueil' && !history.state?.quiz) history.pushState({ quiz: 1 }, '');
    else if (v === 'accueil' && history.state?.quiz) history.back();
    if (v === 'accueil') { majPossible(); if (etat && !arret) actualiser().catch(() => {}); }
  }
  return { panneau, vue, brancher(j) { jeu = j; if (jeu.vue() === 'accueil' && history.state?.quiz) history.replaceState(null, ''); demarrer().catch(() => {}); } };
})();
