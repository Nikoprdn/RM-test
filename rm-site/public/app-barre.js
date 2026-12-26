/* Barre du bas de l'application TEST NICOLAS.
   Accueil · Recherche · [sigle] · Jeux · Podcasts.
   26 décembre 2026 — « Nous allons changer radicalement. Je veux que l'on prenne les caractéristiques du dernier iOS.
   Je veux que la barre soit en Liquid Glass. Avec le sigle au milieu qui est le centre de tout. » (Nicolas)
   - Le verre : une capsule flottante, translucide, qui laisse passer la couleur de ce qu'elle recouvre (flou léger,
     saturation relevée), avec un reflet sur son bord. Elle s'adapte à la page : claire sur une page claire, sombre
     sur une page sombre (les lecteurs, la fiche d'un jeu), comme le verre d'iOS.
   - Le sigle est une lentille de verre, plus grande que la barre, au centre. La barre s'ouvre autour d'elle : ses
     deux moitiés se terminent en arc, concentriques à la lentille. C'est le bouton de lecture : sigle rouge complet
     quand rien ne joue (il relance la dernière radio écoutée) ; en lecture, le cadre prend la couleur de la radio
     (rouge Monte-Carlo et Paris, orange 100 % Mix DJ, violet Night Mood) et porte la pause à la place du M ;
     pendant la connexion, un cercle qui tourne.
   - Sous la barre, le contenu se floute progressivement (le « bord de défilement » d'iOS).
   - Ce qu'on n'a PAS repris d'iOS 26 : la barre qui se replie au défilement. Critiquée, en partie abandonnée par
     Apple, et contraire à la consigne du 25 décembre : « il faut absolument que la barre reste sur toutes les
     pages, en premier plan ». Pas non plus de pastille qui glisse d'un onglet à l'autre (refusée le 25 décembre) :
     l'onglet actif a sa pastille de verre, posée, sans trajet.
   Où vit la barre :
   - dans l'aperçu et la version web, les pages sont des cadres posés dans la fenêtre de l'application : la barre
     s'installe dans cette fenêtre, au-dessus de tout, une fois pour toutes. Elle reste donc sur les pages de
     GoodBarber (Actualités, Recherche, Réglages, Favoris, articles) et sur les lecteurs ;
   - quand la page est seule dans sa fenêtre (application native), la barre se pose dans la page.
   Chargée par les pages sur mesure :
   <script src="https://nikoprdn.github.io/RM-test/app-barre.js" data-tab="accueil" defer></script>
   (data-tab : accueil | recherche | jeux | podcasts). Une seule source : corriger ici corrige toutes les pages. */
(function () {
  var me = document.currentScript || document.querySelector('script[src*="app-barre.js"]');
  var SRC = (me && me.src) || 'https://nikoprdn.github.io/RM-test/app-barre.js';
  var HOTE = !!(me && me.getAttribute('data-host'));           /* on tourne dans la fenêtre de l'application */
  var ACT = (me && me.getAttribute('data-tab')) || '';
  var PAD = 'calc(108px + env(safe-area-inset-bottom))';       /* la place à garder libre en bas de chaque page */
  /* ce que la barre demande aux pages : de la place en bas. !important, parce que GoodBarber remet à zéro le bas du
     body des pages sur mesure (body:not([data-gb-no-inset])). L'accueil garde en plus sa propre marge (.pg) : son
     body a une hauteur fixe, c'est elle qui compte. La fiche d'un jeu garde son bouton au-dessus de la barre. */
  var PADCSS = 'body{padding-bottom:' + PAD + '!important}#md .ft{padding-bottom:calc(116px + env(safe-area-inset-bottom))}';

  var H = window;
  if (!HOTE) { try { if (window.parent && window.parent !== window && window.parent.document) H = window.parent; } catch (e) { H = window; } }

  /* ——— Page posée dans la fenêtre de l'application : on lui garde sa place, et la barre vit au-dessus ——— */
  if (H !== window) {
    if (!document.getElementById('rmb-pad')) { var ps = document.createElement('style'); ps.id = 'rmb-pad'; ps.textContent = PADCSS; document.head.appendChild(ps); }
    if (!H.__rmBarreHote) {
      H.__rmBarreHote = 1;
      var sc = H.document.createElement('script'); sc.src = SRC; sc.setAttribute('data-host', '1'); H.document.head.appendChild(sc);
    }
    return;
  }

  if (window.__rmBarre) return; window.__rmBarre = 1;
  /* sections GoodBarber de TEST NICOLAS : identifiant et adresse dans l'aperçu */
  var TABS = [
    { k: 'accueil', t: 'Accueil', sec: 79622242, slug: 'accueil' },
    { k: 'recherche', t: 'Recherche', sec: 79503694, slug: 'recherche' },
    { k: 'jeux', t: 'Jeux', sec: 79620298, slug: 'jeux' },
    { k: 'podcasts', t: 'Podcasts', sec: 79503683, slug: 'podcasts-2' }
  ];
  var RAD = {
    montecarlo: { n: 'Monte-Carlo', c: '#E4032E', st: 'https://radiomonaco.ice.infomaniak.ch/radiomonaco-128.mp3' },
    paris: { n: 'Paris', c: '#E4032E', st: 'https://radiomonacoparis.ice.infomaniak.ch/radiomonacoparis-320.aac' },
    mixdj: { n: '100 % Mix DJ', c: '#F59C00', st: 'https://mixdj.ice.infomaniak.ch/mixdj-128.aac' },
    nightmood: { n: 'Night Mood', c: '#8A5AA1', st: 'https://nightmood.ice.infomaniak.ch/nightmood-128.aac' }
  };
  var INK = '#141218', RED = '#E4032E';
  var IC = {
    accueil: '<path d="M4 10.5L12 4l8 6.5V19a1.5 1.5 0 01-1.5 1.5H15v-5.5H9v5.5H5.5A1.5 1.5 0 014 19z"/>',
    recherche: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
    jeux: '<rect x="3.5" y="8" width="17" height="12.5" rx="2"/><path d="M3.5 12h17M12 8v12.5M12 8c-1.5-3.5-6-4-6-1.5S10 8 12 8zm0 0c1.5-3.5 6-4 6-1.5S14 8 12 8z"/>',
    podcasts: '<rect x="9" y="3.5" width="6" height="10" rx="3"/><path d="M5.5 11a6.5 6.5 0 0013 0M12 17.5v3"/>'
  };
  /* le sigle officiel (assets/charte/sigle-montecarlo.svg), recadré sur son cadre */
  var SIG = '<svg viewBox="30.47 30.47 140.32 140.32" width="42" height="42" aria-hidden="true">' +
    '<path class="rmb-f" d="M108.43,155.2h31.18c8.61,0,15.59-6.98,15.59-15.59V61.65c0-8.61-6.98-15.59-15.59-15.59H61.65c-8.61,0-15.59,6.98-15.59,15.59v77.95c0,8.61,6.98,15.59,15.59,15.59h31.18v15.59h-31.18c-17.19,0-31.18-13.99-31.18-31.18V61.65c0-17.19,13.99-31.18,31.18-31.18h77.95c17.19,0,31.18,13.99,31.18,31.18v77.95c0,17.19-13.99,31.18-31.18,31.18h-31.18v-15.59Z"/>' +
    '<polygon class="rmb-m" points="139.61 61.65 139.61 139.61 124.02 139.61 124.02 77.24 108.43 77.24 108.43 139.61 92.83 139.61 92.83 77.24 77.24 77.24 77.24 139.61 61.65 139.61 61.65 61.65 139.61 61.65"/>' +
    '<g class="rmb-z"><rect x="81.5" y="78" width="13" height="45" rx="2.6"/><rect x="106.8" y="78" width="13" height="45" rx="2.6"/></g>' +
    '<circle class="rmb-w" cx="100.63" cy="100.63" r="19" fill="none" stroke-width="7" stroke-linecap="round" stroke-dasharray="80 200"/>' +
    '</svg>';
  var css = '' +
    /* « en premier plan » : rien dans la page ne peut déplacer ni recouvrir la barre (d'où les !important).
       Les variables sont le verre clair ; .sombre les remplace quand la page dessous est sombre. */
    '.rmb{position:fixed!important;z-index:2147483000!important;left:0!important;right:0!important;bottom:0!important;top:auto!important;width:auto!important;margin:0!important;height:calc(86px + env(safe-area-inset-bottom));display:block!important;opacity:1!important;transform:none!important;animation:none!important;pointer-events:none;font-family:Barlow,system-ui,sans-serif;text-align:left;' +
    '--v1:rgba(255,255,255,.5);--v2:rgba(255,255,255,.3);--l1:rgba(255,255,255,.66);--l2:rgba(255,255,255,.14);--rf:rgba(255,255,255,.95);--bd:rgba(255,255,255,.5);--cr:rgba(20,18,24,.13);--fl:rgba(20,18,24,.09);--t:rgba(20,18,24,.62);--ta:' + INK + ';--pz:rgba(20,18,24,.08);--om:rgba(20,18,24,.3)}' +
    '.rmb.sombre{--v1:rgba(58,55,66,.5);--v2:rgba(30,28,35,.42);--l1:rgba(86,82,96,.6);--l2:rgba(40,38,46,.46);--rf:rgba(255,255,255,.34);--bd:rgba(255,255,255,.13);--cr:rgba(0,0,0,.3);--fl:rgba(0,0,0,.35);--t:rgba(255,255,255,.64);--ta:#fff;--pz:rgba(255,255,255,.13);--om:rgba(0,0,0,.55)}' +
    /* le bord de défilement : le contenu se floute peu à peu en passant sous la barre */
    '.rmb-e{position:absolute;left:0;right:0;bottom:0;top:-20px;-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);-webkit-mask-image:linear-gradient(180deg,transparent,#000 64%);mask-image:linear-gradient(180deg,transparent,#000 64%)}' +
    /* la capsule : son ombre (à part, le masque du verre la couperait), puis le verre, ouvert au centre */
    '.rmb-s,.rmb-b,.rmb-c{position:absolute;left:12px;right:12px;top:13px;height:60px;border-radius:30px}' +
    '.rmb-s{box-shadow:0 16px 32px -12px var(--om),0 2px 7px rgba(20,18,24,.08),0 0 0 .5px var(--fl);transition:box-shadow .35s}' +
    '.rmb-b{display:flex;align-items:stretch;pointer-events:auto;background:linear-gradient(180deg,var(--v1),var(--v2));' +
    '-webkit-backdrop-filter:blur(14px) saturate(1.8);backdrop-filter:blur(14px) saturate(1.8);' +
    'box-shadow:inset 0 1px 0 var(--rf),inset 0 0 0 1px var(--bd),inset 0 14px 16px -13px var(--rf),inset 0 -14px 16px -13px var(--cr),inset 0 0 14px rgba(255,255,255,.12);' +
    '-webkit-mask-image:radial-gradient(circle at 50% 50%,transparent 41px,#000 41.6px);mask-image:radial-gradient(circle at 50% 50%,transparent 41px,#000 41.6px);transition:background .35s,box-shadow .35s}' +
    /* le reflet le long de l'ouverture, là où la barre épouse la lentille */
    '.rmb-c{overflow:hidden;pointer-events:none}.rmb-c::before{content:"";position:absolute;left:50%;top:50%;width:85px;height:85px;margin:-42.5px 0 0 -42.5px;box-sizing:border-box;border-radius:50%;border:1px solid var(--bd);transition:border-color .35s}' +
    '.rmb a{position:relative;z-index:0;flex:1;min-width:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;color:var(--t);font-size:11px;font-weight:500;line-height:1.15;text-decoration:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent;transition:color .3s}' +
    '.rmb a svg{display:block}.rmb a:active{opacity:.6}' +
    /* l'onglet actif : une pastille de verre posée sous l'icône, sans trajet d'un onglet à l'autre */
    '.rmb a::before{content:"";position:absolute;z-index:-1;inset:5px 4px;border-radius:25px;background:var(--pz);box-shadow:inset 0 1px 0 var(--bd);opacity:0;transition:opacity .25s}' +
    '.rmb a.on{color:var(--ta);font-weight:600}.rmb a.on::before{opacity:1}.rmb a.on .rmb-h{fill:currentColor}' +
    '.rmb-gap{flex:0 0 84px}' +
    /* la lentille : le sigle, au centre de tout */
    '.rmb-p{position:absolute;left:50%;top:6px;width:74px;height:74px;margin-left:-37px;border:0;padding:0;border-radius:50%;display:grid;place-items:center;cursor:pointer;pointer-events:auto;--c:' + RED + ';' +
    'background:radial-gradient(125% 125% at 30% 12%,var(--l1),var(--l2) 60%);-webkit-backdrop-filter:blur(10px) saturate(2);backdrop-filter:blur(10px) saturate(2);' +
    'box-shadow:inset 0 1.5px 0 var(--rf),inset 0 0 0 1px var(--bd),inset 0 16px 18px -14px var(--rf),inset -6px -14px 18px -10px var(--cr),inset 0 0 14px rgba(255,255,255,.14),0 16px 30px -10px var(--om),0 3px 9px rgba(20,18,24,.12),0 0 0 .5px var(--fl);' +
    'transition:transform .25s cubic-bezier(.2,.8,.2,1),background .35s,box-shadow .35s;-webkit-tap-highlight-color:transparent}' +
    '.rmb-p:active{transform:scale(.95)}.rmb-p svg{display:block;overflow:visible}' +
    '.rmb-f,.rmb-m,.rmb-z{fill:var(--c);transition:fill .45s,opacity .3s}.rmb-w{stroke:var(--c);opacity:0;transform-origin:100.63px 100.63px}' +
    '.rmb-z{opacity:0}.rmb-p.on .rmb-m{opacity:0}.rmb-p.on .rmb-z{opacity:1}' +
    '.rmb-p.wait .rmb-m,.rmb-p.wait .rmb-z{opacity:0}.rmb-p.wait .rmb-w{opacity:1;animation:rmbs .8s linear infinite}' +
    '@keyframes rmbs{to{transform:rotate(360deg)}}' +
    '@media (max-width:350px){.rmb a{font-size:10px;letter-spacing:-.01em}.rmb-s,.rmb-b,.rmb-c{left:8px;right:8px}}' +
    /* réglage « Réduire la transparence » du téléphone : un verre presque plein */
    '@media (prefers-reduced-transparency:reduce){.rmb{--v1:rgba(255,255,255,.95);--v2:rgba(255,255,255,.92);--l1:#fff;--l2:rgba(255,255,255,.94)}.rmb.sombre{--v1:rgba(44,42,50,.96);--v2:rgba(30,28,35,.95);--l1:rgba(70,66,78,.97);--l2:rgba(40,38,46,.96)}.rmb-e{display:none}}' +
    /* fenêtre de l'application : les pages de GoodBarber défilent avec elle, on leur garde la même place en bas,
       dans la couleur de la page (--rmb-fond) pour que le verre ne révèle pas une bande d'une autre teinte */
    (HOTE ? 'html.rmb-natif body{padding-bottom:' + PAD + ';background-color:var(--rmb-fond)!important}' : PADCSS);   /* !important : GoodBarber pose sa couleur en ligne sur le body */
  /* la couleur de fond de la fenêtre de l'application, relevée avant que la barre ne s'en mêle */
  var FOND0 = '';
  try { FOND0 = getComputedStyle(document.body).backgroundColor; document.documentElement.style.setProperty('--rmb-fond', FOND0); } catch (e) {}
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  /* où l'on est, dans la fenêtre de l'application : l'adresse de la page donne l'onglet */
  var PV = location.pathname.match(/^\/pview\/[^\/]+\//), BASE = HOTE ? (PV ? PV[0] : '/') : '';
  function slug() { var p = location.pathname; return (p.indexOf(BASE) === 0 ? p.slice(BASE.length) : p).split('/')[0]; }
  function onglet() {
    if (!HOTE) return ACT;
    var s = slug(); if (!s) return 'accueil';
    for (var i = 0; i < TABS.length; i++) if (TABS[i].slug === s) return TABS[i].k;
    return '';
  }

  function link(sec) { return 'testnicolas://#!section=' + sec; }
  var bar = document.createElement('nav'); bar.className = 'rmb'; bar.setAttribute('aria-label', 'Navigation');
  function tab(t) {
    return '<a href="' + link(t.sec) + '" data-k="' + t.k + '" data-slug="' + t.slug + '">' +
      '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
      (t.k === 'accueil' ? IC.accueil.replace('<path', '<path class="rmb-h"') : IC[t.k]) + '</svg>' + t.t + '</a>';
  }
  bar.innerHTML = '<i class="rmb-e"></i><i class="rmb-s"></i>' +
    '<div class="rmb-b">' + tab(TABS[0]) + tab(TABS[1]) + '<span class="rmb-gap"></span>' + tab(TABS[2]) + tab(TABS[3]) + '</div><i class="rmb-c"></i>' +
    '<button class="rmb-p" type="button" aria-label="Écouter Radio Monaco">' + SIG + '</button>';
  document.body.appendChild(bar);
  var btn = bar.querySelector('.rmb-p'), liens = bar.querySelectorAll('a'), vu = null;
  function marque() {
    var k = onglet(); if (k === vu) return; vu = k;
    for (var i = 0; i < liens.length; i++) {
      var on = liens[i].getAttribute('data-k') === k; liens[i].classList.toggle('on', on);
      if (on) liens[i].setAttribute('aria-current', 'page'); else liens[i].removeAttribute('aria-current');
    }
  }
  marque();

  /* le son est partagé avec l'accueil et les lecteurs (__rmAudio, __rmRadio, dans cette fenêtre) */
  var au = H.__rmAudio;
  if (!au) { au = H.document.createElement('audio'); au.preload = 'none'; au.setAttribute('playsinline', ''); au.style.display = 'none'; H.document.body.appendChild(au); H.__rmAudio = au; }
  var waiting = false;
  function last() { var k = H.__rmRadio || H.__rmSel; try { k = k || localStorage.getItem('rmLast'); } catch (e) {} return RAD[k] ? k : 'montecarlo'; }
  function playing() { return !!(au.src && !au.paused && H.__rmRadio); }
  function paint() {
    var on = playing() || waiting, k = on ? H.__rmRadio : '', r = RAD[k];
    btn.style.setProperty('--c', r ? r.c : RED);
    btn.classList.toggle('wait', waiting);
    btn.classList.toggle('on', on && !waiting);
    btn.setAttribute('aria-label', on ? 'Pause ' + (r ? 'Radio Monaco ' + r.n : '') : 'Écouter Radio Monaco ' + RAD[last()].n);
    if (k) { try { localStorage.setItem('rmLast', k); } catch (e) {} }
  }
  btn.addEventListener('click', function (e) {
    if (e && e.isTrusted === false) return;   /* GoodBarber simule des clics : seul un vrai toucher compte */
    if (playing() || waiting) { au.pause(); waiting = false; paint(); return; }
    var k = last(), r = RAD[k];
    H.__rmRadio = k; H.__rmSel = k; waiting = true; paint();
    au.src = r.st + '?r=' + Date.now();
    au.play().catch(function () { setTimeout(function () { au.play().catch(function () { H.__rmRadio = ''; waiting = false; paint(); }); }, 500); });
  });
  function onPlay() { waiting = false; paint(); }
  function onStop() { waiting = false; paint(); }
  au.addEventListener('playing', onPlay); au.addEventListener('pause', onStop); au.addEventListener('error', onStop);
  if (!HOTE) window.addEventListener('pagehide', function () { au.removeEventListener('playing', onPlay); au.removeEventListener('pause', onStop); au.removeEventListener('error', onStop); });
  setInterval(paint, 2000); paint();

  /* la page affichée dans la fenêtre de l'application, quand c'est une page sur mesure (un cadre) */
  function cadres() { return document.querySelectorAll('#frame-container iframe, gb-iframe-container iframe'); }

  /* ——— Le verre s'adapte à ce qu'il recouvre ——— */
  /* luminance d'une couleur opaque (0 noir, 1 blanc) ; null si elle est transparente */
  function lum(c) {
    var m = /rgba?\(([^)]+)\)/.exec(c || ''); if (!m) return null;
    var p = m[1].split(/[\s,\/]+/).map(parseFloat);
    if (p.length > 3 && p[3] < .55) return null;
    return (0.2126 * p[0] + 0.7152 * p[1] + 0.0722 * p[2]) / 255;
  }
  /* la surface sous un point : le premier fond opaque en remontant depuis l'élément touché
     (large : seulement une surface de page, pas une carte) */
  function surface(doc, x, y, large) {
    var w = doc.defaultView, el = doc.elementFromPoint(x, y), n = 0;
    while (el && n++ < 60) {
      var c = w.getComputedStyle(el).backgroundColor;
      if (lum(c) !== null && (!large || el.getBoundingClientRect().width >= w.innerWidth * .9)) return { c: c, el: el };
      el = el.parentElement;
    }
    return null;
  }
  /* clair sur une page claire, sombre sur une page sombre : on regarde la page juste au-dessus de la barre */
  function teinte() {
    var s = null, fs = HOTE ? cadres() : [], x = window.innerWidth * .3, y = bar.getBoundingClientRect().top - 6;
    try {
      if (fs.length) { var r = fs[0].getBoundingClientRect(); s = surface(fs[0].contentDocument, x - r.left, y - r.top); }
      else s = surface(document, x, y);
    } catch (e) {}
    if (s) bar.classList.toggle('sombre', lum(s.c) < .4);
  }
  /* pages de GoodBarber : la place gardée sous la page prend la couleur de la page qui la précède */
  function fondNatif() {
    var s = null;
    try { s = surface(document, window.innerWidth * .5, window.innerHeight - bar.offsetHeight - 26, true); } catch (e) {}
    document.documentElement.style.setProperty('--rmb-fond', s && s.el !== document.body && s.el !== document.documentElement ? s.c : FOND0);
  }
  function veille() {
    if (HOTE) {
      marque();
      var fs = cadres();
      document.documentElement.classList.toggle('rmb-natif', !fs.length);
      if (!fs.length) fondNatif();
      /* les pages sur mesure qui ne chargent pas ce fichier reçoivent la même place en bas */
      for (var i = 0; i < fs.length; i++) {
        try { var d = fs[i].contentDocument;
          if (d && d.head && d.body && !d.getElementById('rmb-pad')) { var s = d.createElement('style'); s.id = 'rmb-pad'; s.textContent = PADCSS; d.head.appendChild(s); }
        } catch (e) {}
      }
    }
    teinte();
  }
  if (HOTE) window.addEventListener('popstate', function () { setTimeout(veille, 60); });
  setInterval(veille, 400); veille();

  /* les onglets : dans la fenêtre de l'application, navigation par son historique ; dans une page seule, de vrais liens */
  bar.addEventListener('click', function (e) {
    var a = e.target.closest('a'); if (!a) return;
    if (a.classList.contains('on')) {
      e.preventDefault();
      var fs = HOTE ? cadres() : [];
      try { (fs.length ? fs[0].contentWindow : window).scrollTo({ top: 0, behavior: 'smooth' }); } catch (err) {}
      return;
    }
    if (!HOTE) return;
    e.preventDefault();
    try { history.pushState({}, '', BASE + a.getAttribute('data-slug'));
      window.dispatchEvent(new PopStateEvent('popstate', { state: {} })); } catch (err) {}
  });
})();
