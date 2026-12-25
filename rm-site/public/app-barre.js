/* Barre du bas de l'application TEST NICOLAS (25 décembre 2026, modèle « Center FAB » envoyé par Nicolas).
   Accueil · Recherche · [lecture] · Jeux · Podcasts.
   Le bouton central est le sigle Radio Monaco, sans fond, posé légèrement au-dessus de la barre (la barre se soulève
   sous lui pour le porter) : quand rien ne joue, le sigle rouge complet, M compris — il relance alors la dernière
   radio écoutée ; en lecture, le cadre du sigle prend la couleur de la radio (rouge Monte-Carlo et Paris, orange
   100 % Mix DJ, violet Night Mood) et porte la pause à la place du M ; pendant la connexion, un cercle qui tourne.
   « Il faut absolument que la barre reste sur toutes les pages, en premier plan » (Nicolas, 25 décembre) :
   - dans l'aperçu et la version web, les pages sont des cadres posés dans la fenêtre de l'application : la barre
     s'installe dans cette fenêtre, au-dessus de tout, une fois pour toutes. Elle reste donc sur les pages de
     GoodBarber (Actualités, Recherche, Réglages, Favoris, articles) et sur les lecteurs, et ne se recharge pas
     d'une page à l'autre ;
   - quand la page est seule dans sa fenêtre (application native), la barre se pose dans la page, comme avant.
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
  var SIG = '<svg viewBox="30.47 30.47 140.32 140.32" width="54" height="54" aria-hidden="true">' +
    '<path class="rmb-f" d="M108.43,155.2h31.18c8.61,0,15.59-6.98,15.59-15.59V61.65c0-8.61-6.98-15.59-15.59-15.59H61.65c-8.61,0-15.59,6.98-15.59,15.59v77.95c0,8.61,6.98,15.59,15.59,15.59h31.18v15.59h-31.18c-17.19,0-31.18-13.99-31.18-31.18V61.65c0-17.19,13.99-31.18,31.18-31.18h77.95c17.19,0,31.18,13.99,31.18,31.18v77.95c0,17.19-13.99,31.18-31.18,31.18h-31.18v-15.59Z"/>' +
    '<polygon class="rmb-m" points="139.61 61.65 139.61 139.61 124.02 139.61 124.02 77.24 108.43 77.24 108.43 139.61 92.83 139.61 92.83 77.24 77.24 77.24 77.24 139.61 61.65 139.61 61.65 61.65 139.61 61.65"/>' +
    '<g class="rmb-z"><rect x="81.5" y="78" width="13" height="45" rx="2.6"/><rect x="106.8" y="78" width="13" height="45" rx="2.6"/></g>' +
    '<circle class="rmb-w" cx="100.63" cy="100.63" r="19" fill="none" stroke-width="7" stroke-linecap="round" stroke-dasharray="80 200"/>' +
    '</svg>';
  /* la barre qui se soulève sous le sigle : même blanc que la barre, épaules adoucies */
  var BOSSE = '<svg class="rmb-o" viewBox="0 0 108 22" width="108" height="22" aria-hidden="true"><path d="M0 22C12 22 15 16 19 10C23 3 28 0 36 0H72C80 0 85 3 89 10C93 16 96 22 108 22z"/></svg>';

  var css = '' +
    /* « en premier plan » : rien dans la page ne peut déplacer ni recouvrir la barre (d'où les !important) */
    '.rmb{position:fixed!important;z-index:2147483000!important;left:0!important;right:0!important;bottom:0!important;top:auto!important;width:auto!important;margin:0!important;height:calc(84px + env(safe-area-inset-bottom));display:block!important;opacity:1!important;transform:none!important;animation:none!important;pointer-events:none;font-family:Barlow,system-ui,sans-serif;text-align:left}' +
    '.rmb-b{position:absolute;left:10px;right:10px;top:8px;bottom:calc(10px + env(safe-area-inset-bottom));display:flex;align-items:center;border-radius:26px;background:rgba(255,255,255,.94);' +
    '-webkit-backdrop-filter:blur(24px) saturate(1.4);backdrop-filter:blur(24px) saturate(1.4);box-shadow:0 10px 30px -14px rgba(20,18,24,.35),0 0 0 1px rgba(20,18,24,.04);pointer-events:auto}' +
    '.rmb a{flex:1;display:flex;flex-direction:column;align-items:center;gap:4px;padding:8px 0;color:#9B969F;font-size:11.5px;font-weight:500;text-decoration:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent;transition:color .2s}' +
    '.rmb a.on{color:' + INK + ';font-weight:600}.rmb a.on .rmb-h{fill:currentColor}.rmb a:active{opacity:.6}' +
    '.rmb a svg{display:block}.rmb-gap{flex:0 0 84px}' +
    '.rmb-o{position:absolute;left:50%;top:-14px;margin-left:-54px;display:block;fill:rgba(255,255,255,.96);pointer-events:none}' +
    '.rmb-p{position:absolute;left:50%;top:-6px;width:54px;height:54px;margin-left:-27px;border:0;padding:0;background:none;display:block;cursor:pointer;pointer-events:auto;--c:' + RED + ';' +
    'transition:transform .25s cubic-bezier(.2,.8,.2,1);-webkit-tap-highlight-color:transparent}' +
    '.rmb-p:active{transform:scale(.94)}.rmb-p svg{display:block;overflow:visible}' +
    '.rmb-f,.rmb-m,.rmb-z{fill:var(--c);transition:fill .45s,opacity .3s}.rmb-w{stroke:var(--c);opacity:0;transform-origin:100.63px 100.63px}' +
    '.rmb-z{opacity:0}.rmb-p.on .rmb-m{opacity:0}.rmb-p.on .rmb-z{opacity:1}' +
    '.rmb-p.wait .rmb-m,.rmb-p.wait .rmb-z{opacity:0}.rmb-p.wait .rmb-w{opacity:1;animation:rmbs .8s linear infinite}' +
    '@keyframes rmbs{to{transform:rotate(360deg)}}' +
    /* fenêtre de l'application : les pages de GoodBarber défilent avec elle, on leur garde la même place en bas */
    (HOTE ? 'html.rmb-natif body{padding-bottom:' + PAD + '}' : PADCSS);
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
  bar.innerHTML = BOSSE + '<div class="rmb-b">' + tab(TABS[0]) + tab(TABS[1]) + '<span class="rmb-gap"></span>' + tab(TABS[2]) + tab(TABS[3]) + '</div>' +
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
  if (HOTE) {
    var veille = function () {
      marque();
      var fs = cadres();
      document.documentElement.classList.toggle('rmb-natif', !fs.length);
      /* les pages sur mesure qui ne chargent pas ce fichier (les lecteurs) reçoivent la même place en bas */
      for (var i = 0; i < fs.length; i++) {
        try { var d = fs[i].contentDocument;
          if (d && d.head && d.body && !d.getElementById('rmb-pad')) { var s = d.createElement('style'); s.id = 'rmb-pad'; s.textContent = PADCSS; d.head.appendChild(s); }
        } catch (e) {}
      }
    };
    window.addEventListener('popstate', function () { setTimeout(veille, 60); });
    setInterval(veille, 400); veille();
  }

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
