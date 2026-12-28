// Service worker : fait marcher le quiz sans connexion. Fichier produit par outils/8-application.ps1, ne pas modifier à la main.
const FICHIERS = {
  'index.html': ['77722cf81f20', 51149],
  'data.js': ['c9c0856a5faa', 333469],
  'chants.js': ['f6014b403657', 70540],
  'horsligne.js': ['21eda5b56825', 6190],
  'horsligne.css': ['b72bb8fdd9a9', 666],
  'manifest.webmanifest': ['9512cc19321b', 623],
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
  'paquets/p100.js': ['bbdd853c45ed', 458269],
  'paquets/p101.js': ['8164c876b80b', 419293],
  'paquets/p102.js': ['702ae490d4c6', 459449],
  'paquets/p103.js': ['4505501abbff', 757933],
  'paquets/p104.js': ['d4a2ebb92139', 630225],
  'paquets/p105.js': ['1ce7937cdc09', 492975],
  'paquets/p106.js': ['ce59da640233', 622897],
  'paquets/p107.js': ['3aafec68fb32', 590617],
  'paquets/p108.js': ['8368f6138273', 819361],
  'paquets/p109.js': ['876dfe61e8c4', 417903],
  'paquets/p11.js': ['6bd5baee4400', 344485],
  'paquets/p110.js': ['0b8ba9cdc2e1', 234093],
  'paquets/p111.js': ['5bc03e2ba6fe', 538285],
  'paquets/p112.js': ['4589b02ac854', 586849],
  'paquets/p113.js': ['ed87369e4b14', 591925],
  'paquets/p114.js': ['98fbcddb7dea', 850525],
  'paquets/p115.js': ['b79144311bee', 794209],
  'paquets/p116.js': ['5b5ad565131a', 705565],
  'paquets/p117.js': ['6cbdf8bcccef', 591705],
  'paquets/p118.js': ['6fb0fc9bc1f4', 600313],
  'paquets/p119.js': ['bc04f3a9f9db', 648457],
  'paquets/p12.js': ['afda5ba0ff78', 412355],
  'paquets/p120.js': ['3b8d7849a503', 512069],
  'paquets/p121.js': ['26190eedb589', 655893],
  'paquets/p122.js': ['9d91965b49fe', 545241],
  'paquets/p123.js': ['400f876df12d', 473985],
  'paquets/p124.js': ['3c1debc8864a', 447369],
  'paquets/p125.js': ['4af70f485178', 402813],
  'paquets/p126.js': ['2aca504e4d05', 521613],
  'paquets/p127.js': ['93c8534c287c', 560477],
  'paquets/p128.js': ['fb57df4bba5b', 590817],
  'paquets/p129.js': ['c2ca27433d71', 623361],
  'paquets/p13.js': ['f93bedd54c1c', 295965],
  'paquets/p130.js': ['2397f47372df', 582314],
  'paquets/p131.js': ['fdcbc19d1492', 621849],
  'paquets/p132.js': ['96fb1f7ca11d', 466637],
  'paquets/p133.js': ['44338fa9c5e3', 819164],
  'paquets/p134.js': ['dc1504cb5cb7', 447281],
  'paquets/p135.js': ['714c95372e0a', 692613],
  'paquets/p136.js': ['d0bbc0f1839f', 575341],
  'paquets/p137.js': ['ab352592c6fd', 676605],
  'paquets/p138.js': ['f3c54c1c7066', 619505],
  'paquets/p139.js': ['d536c56212b5', 330069],
  'paquets/p14.js': ['b2d93c3e9a9d', 522720],
  'paquets/p140.js': ['64939a2a9347', 718657],
  'paquets/p141.js': ['c2f8c4a45e70', 460089],
  'paquets/p142.js': ['808dde0d5e26', 701761],
  'paquets/p143.js': ['c4037e252d03', 582669],
  'paquets/p144.js': ['ff6a3f2dc822', 796089],
  'paquets/p145.js': ['ea97b5334813', 511937],
  'paquets/p146.js': ['07074145032c', 535585],
  'paquets/p147.js': ['6e08588a1f6e', 576509],
  'paquets/p148.js': ['9b233e6232ed', 337909],
  'paquets/p149.js': ['5b257398d9c7', 409389],
  'paquets/p15.js': ['606e4543cce6', 497440],
  'paquets/p150.js': ['bcedec805aa1', 331697],
  'paquets/p151.js': ['a3842e639186', 344725],
  'paquets/p152.js': ['ac68f5eb45a6', 267121],
  'paquets/p153.js': ['ce7d66bd8249', 359373],
  'paquets/p154.js': ['be4b7db7c255', 409942],
  'paquets/p155.js': ['c5f8ca6917d5', 468130],
  'paquets/p156.js': ['7055757c00cd', 497697],
  'paquets/p157.js': ['a0fcba6ba113', 457629],
  'paquets/p158.js': ['31bda31119e0', 640474],
  'paquets/p159.js': ['7d16179d1e71', 512291],
  'paquets/p16.js': ['203742f84092', 410916],
  'paquets/p160.js': ['72e1d92f2853', 587977],
  'paquets/p161.js': ['737c58d44742', 407563],
  'paquets/p162.js': ['1d8e64a10504', 591665],
  'paquets/p163.js': ['8c99a80204af', 386085],
  'paquets/p164.js': ['69ccf6ee0cf1', 479673],
  'paquets/p165.js': ['23bd9ccdd134', 377621],
  'paquets/p166.js': ['573994fd1c86', 284568],
  'paquets/p167.js': ['844121138bbf', 441193],
  'paquets/p168.js': ['30da7fff14d3', 465241],
  'paquets/p169.js': ['676edf7f181b', 513101],
  'paquets/p17.js': ['bfc5dfd60c7a', 588660],
  'paquets/p170.js': ['86b0f8b4745e', 603925],
  'paquets/p171.js': ['4a00807a278a', 563309],
  'paquets/p172.js': ['f6b2e220340a', 574725],
  'paquets/p173.js': ['df21acff2688', 561117],
  'paquets/p174.js': ['c33b02d0b6dc', 424685],
  'paquets/p175.js': ['878742b938b1', 741009],
  'paquets/p176.js': ['64936c72b7bf', 788257],
  'paquets/p177.js': ['1e41ac67eb03', 693401],
  'paquets/p178.js': ['5ce632629beb', 727829],
  'paquets/p179.js': ['a735c52fa9a8', 602177],
  'paquets/p18.js': ['00ca80c1ee32', 390912],
  'paquets/p180.js': ['176896f4bcdf', 780237],
  'paquets/p181.js': ['8b585f540bdd', 741196],
  'paquets/p182.js': ['f5e5759e3694', 457330],
  'paquets/p183.js': ['72adf280edfa', 610769],
  'paquets/p184.js': ['3d004a53ef28', 567409],
  'paquets/p185.js': ['bc1495eee53d', 459469],
  'paquets/p186.js': ['0bb2bdb48398', 533449],
  'paquets/p187.js': ['2ae72ea42ed6', 401121],
  'paquets/p188.js': ['8fe1039262d2', 529105],
  'paquets/p189.js': ['ceef42a0eef1', 449829],
  'paquets/p19.js': ['e94bd3856137', 632862],
  'paquets/p190.js': ['48b692dff38d', 214147],
  'paquets/p191.js': ['1145bbc0b400', 693644],
  'paquets/p192.js': ['c1c5a782b3fe', 1173763],
  'paquets/p193.js': ['3c3ca702d72c', 910981],
  'paquets/p194.js': ['996450a68b81', 566433],
  'paquets/p195.js': ['7daba5bede34', 307049],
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
  'paquets/p66.js': ['5cd52f6d4987', 494360],
  'paquets/p67.js': ['35e2c836e68a', 511492],
  'paquets/p68.js': ['2a8fa7a6384a', 418575],
  'paquets/p69.js': ['4d9f13742aa4', 380516],
  'paquets/p7.js': ['d0e789cfd4a8', 464263],
  'paquets/p70.js': ['3f617822b44c', 551248],
  'paquets/p71.js': ['be56ba7cc98c', 523452],
  'paquets/p72.js': ['39412a8ba925', 462900],
  'paquets/p73.js': ['099bda564f95', 565304],
  'paquets/p74.js': ['cd7ded12ff59', 619496],
  'paquets/p75.js': ['6a19909a0893', 479151],
  'paquets/p76.js': ['97aeaef47394', 581972],
  'paquets/p77.js': ['333c5fa65dd8', 521360],
  'paquets/p78.js': ['e644c577b625', 594672],
  'paquets/p79.js': ['6dc259fb0e70', 449024],
  'paquets/p8.js': ['184a4d4477d2', 611035],
  'paquets/p80.js': ['5c9db55e0b83', 645064],
  'paquets/p81.js': ['d56ac22946bb', 608135],
  'paquets/p82.js': ['c7fd584b1e20', 786504],
  'paquets/p83.js': ['a5257b50d643', 654692],
  'paquets/p84.js': ['5752a18ce41b', 538692],
  'paquets/p85.js': ['9f498553a2d5', 401960],
  'paquets/p86.js': ['2d37ace45d24', 471332],
  'paquets/p87.js': ['9332cfe852e8', 435836],
  'paquets/p88.js': ['e3cd66c447d7', 387048],
  'paquets/p89.js': ['124101adb42e', 506516],
  'paquets/p9.js': ['05135425131d', 662305],
  'paquets/p90.js': ['45b01df1e693', 625087],
  'paquets/p91.js': ['f7fbb92dbd20', 450016],
  'paquets/p92.js': ['df1792cecd7a', 399580],
  'paquets/p93.js': ['d1d93acca05f', 629312],
  'paquets/p94.js': ['a27a55dcec6f', 370613],
  'paquets/p95.js': ['04dff92b10cc', 390208],
  'paquets/p96.js': ['27b6d34c24be', 563308],
  'paquets/p97.js': ['1965aa863e9b', 540156],
  'paquets/p98.js': ['c7ae1e083f1b', 743907],
  'paquets/p99.js': ['68f842953956', 355490]
}; // { chemin : [empreinte, octets] }
const COQUE = 'oiseaux-coque-046ad6c7b9', PAQUETS = 'oiseaux-paquets', POLICES = 'oiseaux-polices';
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
