/* Barre du bas de l'application TEST NICOLAS (25 décembre 2026, modèle « Center FAB » envoyé par Nicolas).
   Accueil · Recherche · [lecture] · Jeux · Podcasts. Le bouton central est le sigle Radio Monaco (25 décembre,
   demande de Nicolas) : quand rien ne joue, le sigle rouge complet, M compris — il relance alors la dernière radio
   écoutée ; en lecture, le cadre du sigle prend la couleur de la radio (rouge Monte-Carlo et Paris, orange
   100 % Mix DJ, violet Night Mood) et porte la pause à la place du M ; pendant la connexion, un cercle qui tourne. Chargée par les pages sur mesure :
   <script src="https://nikoprdn.github.io/RM-test/app-barre.js" data-tab="accueil" defer></script>
   (data-tab : accueil | recherche | jeux | podcasts). Une seule source : corriger ici corrige toutes les pages. */
(function () {
  if (window.__rmBarre) return; window.__rmBarre = 1;
  var me = document.currentScript || document.querySelector('script[src*="app-barre.js"]');
  var ACT = (me && me.getAttribute('data-tab')) || '';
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
  var INK = '#141218';
  var IC = {
    accueil: '<path d="M4 10.5L12 4l8 6.5V19a1.5 1.5 0 01-1.5 1.5H15v-5.5H9v5.5H5.5A1.5 1.5 0 014 19z"/>',
    recherche: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
    jeux: '<rect x="3.5" y="8" width="17" height="12.5" rx="2"/><path d="M3.5 12h17M12 8v12.5M12 8c-1.5-3.5-6-4-6-1.5S10 8 12 8zm0 0c1.5-3.5 6-4 6-1.5S14 8 12 8z"/>',
    podcasts: '<rect x="9" y="3.5" width="6" height="10" rx="3"/><path d="M5.5 11a6.5 6.5 0 0013 0M12 17.5v3"/>'
  };
  /* le sigle officiel (assets/charte/sigle-montecarlo.svg), recadré sur son cadre */
  var RED = '#E4032E';
  var SIG = '<svg viewBox="30.47 30.47 140.32 140.32" width="64" height="64" aria-hidden="true">' +
    '<rect x="46.06" y="46.06" width="109.14" height="109.14" rx="15.59" fill="#fff"/>' +
    '<path class="rmb-f" d="M108.43,155.2h31.18c8.61,0,15.59-6.98,15.59-15.59V61.65c0-8.61-6.98-15.59-15.59-15.59H61.65c-8.61,0-15.59,6.98-15.59,15.59v77.95c0,8.61,6.98,15.59,15.59,15.59h31.18v15.59h-31.18c-17.19,0-31.18-13.99-31.18-31.18V61.65c0-17.19,13.99-31.18,31.18-31.18h77.95c17.19,0,31.18,13.99,31.18,31.18v77.95c0,17.19-13.99,31.18-31.18,31.18h-31.18v-15.59Z"/>' +
    '<polygon class="rmb-m" points="139.61 61.65 139.61 139.61 124.02 139.61 124.02 77.24 108.43 77.24 108.43 139.61 92.83 139.61 92.83 77.24 77.24 77.24 77.24 139.61 61.65 139.61 61.65 61.65 139.61 61.65"/>' +
    '<g class="rmb-z"><rect x="81.5" y="78" width="13" height="45" rx="2.6"/><rect x="106.8" y="78" width="13" height="45" rx="2.6"/></g>' +
    '<circle class="rmb-w" cx="100.63" cy="100.63" r="19" fill="none" stroke-width="7" stroke-linecap="round" stroke-dasharray="80 200"/>' +
    '</svg>';

  var css = '' +
    '.rmb{position:fixed;z-index:30;left:0;right:0;bottom:0;height:calc(84px + env(safe-area-inset-bottom));pointer-events:none;font-family:Barlow,system-ui,sans-serif}' +
    '.rmb-b{position:absolute;left:10px;right:10px;top:8px;bottom:calc(10px + env(safe-area-inset-bottom));display:flex;align-items:center;border-radius:26px;background:rgba(255,255,255,.94);' +
    '-webkit-backdrop-filter:blur(24px) saturate(1.4);backdrop-filter:blur(24px) saturate(1.4);box-shadow:0 10px 30px -14px rgba(20,18,24,.35),0 0 0 1px rgba(20,18,24,.04);pointer-events:auto}' +
    '.rmb a{flex:1;display:flex;flex-direction:column;align-items:center;gap:4px;padding:8px 0;color:#9B969F;font-size:11.5px;font-weight:500;text-decoration:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent;transition:color .2s}' +
    '.rmb a.on{color:' + INK + ';font-weight:600}.rmb a.on .rmb-h{fill:currentColor}.rmb a:active{opacity:.6}' +
    '.rmb a svg{display:block}.rmb-gap{flex:0 0 82px}' +
    '.rmb-p{position:absolute;left:50%;top:-22px;width:64px;height:64px;margin-left:-32px;border:0;padding:0;background:none;display:block;cursor:pointer;pointer-events:auto;--c:' + RED + ';' +
    'filter:drop-shadow(0 8px 12px var(--g,rgba(20,18,24,.28)));transition:filter .45s,transform .25s cubic-bezier(.2,.8,.2,1);-webkit-tap-highlight-color:transparent}' +
    '.rmb-p:active{transform:scale(.94)}.rmb-p svg{display:block;overflow:visible}' +
    '.rmb-f,.rmb-m,.rmb-z{fill:var(--c);transition:fill .45s,opacity .3s}.rmb-w{stroke:var(--c);opacity:0;transform-origin:100.63px 100.63px}' +
    '.rmb-z{opacity:0}.rmb-p.on .rmb-m{opacity:0}.rmb-p.on .rmb-z{opacity:1}' +
    '.rmb-p.wait .rmb-m,.rmb-p.wait .rmb-z{opacity:0}.rmb-p.wait .rmb-w{opacity:1;animation:rmbs .8s linear infinite}' +
    '@keyframes rmbs{to{transform:rotate(360deg)}}' +
    'body{padding-bottom:calc(100px + env(safe-area-inset-bottom))}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  function link(sec) { return 'testnicolas://#!section=' + sec; }
  var bar = document.createElement('nav'); bar.className = 'rmb'; bar.setAttribute('aria-label', 'Navigation');
  function tab(t) {
    var on = t.k === ACT;
    return '<a href="' + link(t.sec) + '" data-slug="' + t.slug + '"' + (on ? ' class="on" aria-current="page"' : '') + '>' +
      '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
      (t.k === 'accueil' ? IC.accueil.replace('<path', '<path class="rmb-h"') : IC[t.k]) + '</svg>' + t.t + '</a>';
  }
  bar.innerHTML = '<div class="rmb-b">' + tab(TABS[0]) + tab(TABS[1]) + '<span class="rmb-gap"></span>' + tab(TABS[2]) + tab(TABS[3]) + '</div>' +
    '<button class="rmb-p" type="button" aria-label="Écouter Radio Monaco">' + SIG + '</button>';
  document.body.appendChild(bar);
  var btn = bar.querySelector('.rmb-p');

  /* le son est partagé avec l'accueil et les lecteurs (H.__rmAudio, H.__rmRadio) */
  var H = window;
  try { if (window.parent && window.parent !== window && window.parent.document) H = window.parent; } catch (e) { H = window; }
  var au = H.__rmAudio;
  if (!au) { au = H.document.createElement('audio'); au.preload = 'none'; au.setAttribute('playsinline', ''); au.style.display = 'none'; H.document.body.appendChild(au); H.__rmAudio = au; }
  var waiting = false;
  function last() { var k = H.__rmRadio || H.__rmSel; try { k = k || localStorage.getItem('rmLast'); } catch (e) {} return RAD[k] ? k : 'montecarlo'; }
  function playing() { return !!(au.src && !au.paused && H.__rmRadio); }
  function paint() {
    var on = playing() || waiting, k = on ? H.__rmRadio : '', r = RAD[k];
    btn.style.setProperty('--c', r ? r.c : RED);
    btn.style.setProperty('--g', r ? r.c + '66' : 'rgba(20,18,24,.28)');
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
  window.addEventListener('pagehide', function () { au.removeEventListener('playing', onPlay); au.removeEventListener('pause', onStop); au.removeEventListener('error', onStop); });
  setInterval(paint, 2000); paint();

  /* les onglets : de vrais liens dans l'application ; dans l'aperçu web, navigation par l'historique de l'aperçu */
  function preview() { try { return window.parent && window.parent !== window && /^\/pview\//.test(window.parent.location.pathname); } catch (e) { return false; } }
  bar.addEventListener('click', function (e) {
    var a = e.target.closest('a'); if (!a) return;
    if (a.classList.contains('on')) { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
    if (!preview()) return;
    e.preventDefault();
    try { var P = window.parent, m = P.location.pathname.match(/^\/pview\/[^\/]+\//);
      P.history.pushState({}, '', (m ? m[0] : '/') + a.getAttribute('data-slug'));
      P.dispatchEvent(new PopStateEvent('popstate', { state: {} })); } catch (err) {}
  });
})();
