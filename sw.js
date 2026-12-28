// Service worker : fait marcher le quiz sans connexion. Fichier produit par outils/8-application.ps1, ne pas modifier à la main.
const FICHIERS = {
  'index.html': ['5e18494abd5e', 50185],
  'data.js': ['110abaf48a45', 131623],
  'chants.js': ['f6014b403657', 70540],
  'horsligne.js': ['21eda5b56825', 6190],
  'horsligne.css': ['b72bb8fdd9a9', 666],
  'manifest.webmanifest': ['2703abed124a', 628],
  'icones/icone-192.png': ['07700a818593', 4789],
  'icones/icone-512.png': ['374a34607d85', 13664],
  'icones/icone-apple-180.png': ['4b9d728801e9', 3481],
  'icones/icone-masque-512.png': ['21133bce13d2', 9721],
  'paquets/c1.js': ['ea75a1dde368', 800664],
  'paquets/c10.js': ['031c913632d2', 801789],
  'paquets/c11.js': ['c3967123ad90', 824254],
  'paquets/c12.js': ['73c5ae73b846', 857500],
  'paquets/c13.js': ['54f161218041', 859169],
  'paquets/c14.js': ['ae31ff55e4bf', 750180],
  'paquets/c15.js': ['1f53aa67a821', 839469],
  'paquets/c16.js': ['adcc135839c3', 851133],
  'paquets/c17.js': ['a31372a02c69', 738252],
  'paquets/c18.js': ['04a49e75943a', 842246],
  'paquets/c19.js': ['049c7b03147e', 839480],
  'paquets/c2.js': ['916417ecc04b', 843650],
  'paquets/c20.js': ['b0f0fc6f6577', 835895],
  'paquets/c21.js': ['de9221e4453e', 816487],
  'paquets/c22.js': ['f286e4b9aa29', 743797],
  'paquets/c23.js': ['0b04ad946ef6', 859173],
  'paquets/c24.js': ['ea85b8765e4d', 805363],
  'paquets/c25.js': ['fb7b52a439da', 831433],
  'paquets/c26.js': ['cc0f87717091', 664494],
  'paquets/c27.js': ['178b97a459c5', 675306],
  'paquets/c28.js': ['ffd6ab28c5ca', 795397],
  'paquets/c29.js': ['c8b5d68c8c0f', 719945],
  'paquets/c3.js': ['01e62f8cb91f', 859173],
  'paquets/c30.js': ['80692d3f4259', 697481],
  'paquets/c31.js': ['d92778228108', 820355],
  'paquets/c32.js': ['407f10277231', 858076],
  'paquets/c33.js': ['7c57367f6991', 374958],
  'paquets/c4.js': ['4c8453164bd3', 859164],
  'paquets/c5.js': ['493e12684b42', 857518],
  'paquets/c6.js': ['5493b6c9222b', 859178],
  'paquets/c7.js': ['0b09d6a6559b', 856428],
  'paquets/c8.js': ['928d34511002', 852270],
  'paquets/c9.js': ['3da04a77eec3', 855867],
  'paquets/m1.js': ['94b79a38a067', 2391541],
  'paquets/m2.js': ['49aaa7165f4b', 2716225],
  'paquets/m3.js': ['500ebc5eb177', 3856797],
  'paquets/m4.js': ['f002491e0180', 948817],
  'paquets/m5.js': ['dca135d052a4', 960085],
  'paquets/m6.js': ['6d979b2ffd20', 948817],
  'paquets/m7.js': ['451034c9d8e3', 964677],
  'paquets/p1.js': ['21343519b0c4', 479867],
  'paquets/p10.js': ['dda50568d84e', 503050],
  'paquets/p11.js': ['6bd5baee4400', 344485],
  'paquets/p12.js': ['afda5ba0ff78', 412355],
  'paquets/p13.js': ['f93bedd54c1c', 295965],
  'paquets/p14.js': ['b2d93c3e9a9d', 522720],
  'paquets/p15.js': ['606e4543cce6', 497440],
  'paquets/p16.js': ['203742f84092', 410916],
  'paquets/p17.js': ['bfc5dfd60c7a', 588660],
  'paquets/p18.js': ['00ca80c1ee32', 390912],
  'paquets/p19.js': ['e94bd3856137', 632862],
  'paquets/p2.js': ['9f6577e46540', 535255],
  'paquets/p20.js': ['850a4768f43e', 543682],
  'paquets/p21.js': ['6903a98f138b', 506670],
  'paquets/p22.js': ['603ddfa543a4', 386552],
  'paquets/p23.js': ['ebe7a82c0161', 475676],
  'paquets/p24.js': ['856f2f9d4ab2', 657992],
  'paquets/p25.js': ['25661e932a77', 679598],
  'paquets/p26.js': ['4aa7e601199d', 592558],
  'paquets/p27.js': ['548c0814bbb7', 509338],
  'paquets/p28.js': ['b0de4236e7d4', 565812],
  'paquets/p29.js': ['e4ad700996ff', 491674],
  'paquets/p3.js': ['54cbe4ef3dcf', 566417],
  'paquets/p30.js': ['e2d090a61543', 509398],
  'paquets/p31.js': ['239bd02f5efa', 704798],
  'paquets/p32.js': ['687c47969112', 634010],
  'paquets/p33.js': ['3a6084cdd4c7', 703418],
  'paquets/p34.js': ['8bed69cb7a08', 502498],
  'paquets/p35.js': ['99bfb7a332ef', 696960],
  'paquets/p36.js': ['ec2cd115760f', 615518],
  'paquets/p37.js': ['38f86c603b0a', 427634],
  'paquets/p38.js': ['8da6e0946937', 561354],
  'paquets/p39.js': ['f6dd65945161', 653098],
  'paquets/p4.js': ['2db00191f1b6', 466199],
  'paquets/p40.js': ['178a5bb0a57f', 696574],
  'paquets/p41.js': ['599383151404', 481384],
  'paquets/p42.js': ['613a815625d8', 430102],
  'paquets/p43.js': ['516ad1a911c6', 509458],
  'paquets/p44.js': ['95893dae8106', 491308],
  'paquets/p45.js': ['6af72e1d8828', 660112],
  'paquets/p46.js': ['90a75fb3ff9e', 485898],
  'paquets/p47.js': ['d31903405eaf', 640559],
  'paquets/p48.js': ['40184e767cd5', 404444],
  'paquets/p49.js': ['c2e0dbbab2b2', 286372],
  'paquets/p5.js': ['3cb5ef627a7a', 508905],
  'paquets/p50.js': ['2ed74a8c3995', 538732],
  'paquets/p51.js': ['78a2b4e5eb0a', 365418],
  'paquets/p52.js': ['962b260acea4', 597868],
  'paquets/p53.js': ['8f6e099f88bc', 590338],
  'paquets/p54.js': ['fda42599f779', 555462],
  'paquets/p55.js': ['a2e96f258668', 556178],
  'paquets/p56.js': ['47aa9800f66d', 638176],
  'paquets/p57.js': ['212a27d40bc9', 634974],
  'paquets/p58.js': ['f09b1abc6ce1', 674444],
  'paquets/p59.js': ['d13ac18980e3', 631109],
  'paquets/p6.js': ['3ad115e03339', 383188],
  'paquets/p60.js': ['fb4bc16c8643', 590918],
  'paquets/p61.js': ['8cf9869c631b', 600644],
  'paquets/p62.js': ['aff3429ea300', 457718],
  'paquets/p63.js': ['15f8b59fb8c4', 846982],
  'paquets/p64.js': ['fe192df30dea', 757698],
  'paquets/p65.js': ['eb4bebe2f72e', 459688],
  'paquets/p7.js': ['d0e789cfd4a8', 464263],
  'paquets/p8.js': ['184a4d4477d2', 611035],
  'paquets/p9.js': ['05135425131d', 662305]
}; // { chemin : [empreinte, octets] }
const COQUE = 'oiseaux-coque-9e5db123de', PAQUETS = 'oiseaux-paquets', POLICES = 'oiseaux-polices';
const FEUILLE = 'https://fonts.googleapis.com/css2?family=Figtree:ital,wght@0,400;0,600;1,400&family=Gabarito:wght@600;800&display=swap';
const base = new URL('./', self.location).href;
const estPaquet = f => f.startsWith('paquets/');
const cle = f => `${base}${f}?v=${FICHIERS[f][0]}`; // l'empreinte dans l'adresse : jamais un ancien paquet avec une nouvelle liste

self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(COQUE);
  await Promise.all(Object.keys(FICHIERS).filter(f => !estPaquet(f)).map(async f => {
    const r = await fetch(cle(f), { cache: 'reload' });
    if (!r.ok) throw new Error(f);
    await c.put(base + f, r);
  }));
  await polices().catch(() => {}); // sans elles, le quiz prend les polices du téléphone
})()));

async function polices() {
  const c = await caches.open(POLICES), r = await fetch(FEUILLE);
  if (!r.ok) return;
  const css = await r.clone().text();
  await c.put(FEUILLE, r);
  const adresses = [...css.matchAll(/\/\* latin \*\/[^}]*?url\((https:[^)]+)\)/g)].map(m => m[1]);
  await Promise.all([...new Set(adresses)].map(async u => { if (!await c.match(u)) { const p = await fetch(u); if (p.ok) await c.put(u, p); } }));
}

self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const n of await caches.keys()) if (n.startsWith('oiseaux-coque-') && n !== COQUE) await caches.delete(n);
  const garder = new Set(Object.keys(FICHIERS).filter(estPaquet).map(cle)), c = await caches.open(PAQUETS);
  for (const r of await c.keys()) if (!garder.has(r.url)) await c.delete(r);
  await self.clients.claim();
})()));

self.addEventListener('fetch', e => {
  const { request } = e, u = new URL(request.url);
  if (request.method !== 'GET') return;
  if (u.origin === 'https://fonts.googleapis.com' || u.origin === 'https://fonts.gstatic.com')
    return e.respondWith((async () => (await caches.match(request.url, { cacheName: POLICES })) ?? fetch(request))());
  if (!u.href.startsWith(base)) return;
  const f = u.href.slice(base.length).replace(/[?#].*$/, '') || 'index.html';
  if (!FICHIERS[f]) return;
  e.respondWith(estPaquet(f) ? paquet(f) : (async () => (await caches.match(base + f, { cacheName: COQUE })) ?? fetch(request))());
});

async function paquet(f) {
  const c = await caches.open(PAQUETS), k = cle(f), garde = await c.match(k);
  if (garde) return garde;
  const r = await fetch(k);
  if (r.ok) await c.put(k, r.clone()).catch(() => {}); // plus de place : on joue quand même en ligne
  return r;
}

self.addEventListener('message', e => {
  if (e.data === 'activer') return self.skipWaiting();
  if (e.data === 'etat') e.waitUntil((async () => {
    const c = await caches.open(PAQUETS), la = new Set((await c.keys()).map(r => r.url)), tous = Object.keys(FICHIERS).filter(estPaquet);
    e.ports[0].postMessage({ total: tous.reduce((s, f) => s + FICHIERS[f][1], 0), manquants: tous.filter(f => !la.has(cle(f))).map(f => [f, FICHIERS[f][1]]) });
  })());
});
