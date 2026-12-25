/* Barre du bas de l'application TEST NICOLAS (25 décembre 2026, modèle « Center FAB » envoyé par Nicolas).
   Accueil · Recherche · [lecture] · Jeux · Podcasts. Le bouton central prend la couleur de la radio en écoute
   (rouge Monte-Carlo et Paris, orange 100 % Mix DJ, violet Night Mood), noir quand rien ne joue ; il relance alors
   la dernière radio écoutée. Chargée par les pages sur mesure :
   <script src="https://nikoprdn.github.io/RM-test/app-barre.js" data-tab="accueil" defer></script>
   (data-tab : accueil | recherche | jeux | podcasts). Une seule source : corriger ici corrige toutes les pages. */
(function () {
  if (window.__rmBarre) return; window.__rmBarre = 1;
  /* les mouvements communs (toucher, onde, arrivée, départ) */
  if (!window.__rmMotion) { var mo = document.createElement('script'); mo.src = 'https://nikoprdn.github.io/RM-test/app-motion.js'; document.head.appendChild(mo); }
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
  var PLAY = '<svg width="24" height="24" viewBox="0 0 24 24" fill="#fff"><path d="M8 5.5v13l10.5-6.5z"/></svg>';
  var PAUSE = '<svg width="22" height="22" viewBox="0 0 24 24" fill="#fff"><rect x="6.5" y="5" width="4" height="14" rx="1.2"/><rect x="13.5" y="5" width="4" height="14" rx="1.2"/></svg>';

  var css = '' +
    '.rmb{position:fixed;z-index:30;left:0;right:0;bottom:0;height:calc(84px + env(safe-area-inset-bottom));pointer-events:none;font-family:Barlow,system-ui,sans-serif}' +
    '.rmb-b{position:absolute;left:10px;right:10px;top:8px;bottom:calc(10px + env(safe-area-inset-bottom));display:flex;align-items:center;border-radius:26px;background:rgba(255,255,255,.94);' +
    '-webkit-backdrop-filter:blur(24px) saturate(1.4);backdrop-filter:blur(24px) saturate(1.4);box-shadow:0 10px 30px -14px rgba(20,18,24,.35),0 0 0 1px rgba(20,18,24,.04);pointer-events:auto}' +
    '.rmb a{flex:1;display:flex;flex-direction:column;align-items:center;gap:4px;padding:8px 0;color:#9B969F;font-size:11.5px;font-weight:500;text-decoration:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent;transition:color .2s}' +
    '.rmb a{position:relative;z-index:1}.rmb a.on{color:' + INK + ';font-weight:600}.rmb a.on .rmb-h{fill:currentColor}' +
    /* la pastille de l'onglet actif : elle glisse depuis l'onglet qu'on vient de quitter */
    '.rmb-i{position:absolute;z-index:0;top:7px;bottom:7px;width:64px;margin-left:-32px;border-radius:18px;background:rgba(20,18,24,.06);' +
    'transition:left .65s cubic-bezier(.34,1.4,.64,1),width .65s cubic-bezier(.34,1.4,.64,1)}' +
    /* l'icône touchée saute légèrement */
    '.rmb a.rmb-j svg{animation:rmbJ .55s cubic-bezier(.34,1.56,.64,1)}@keyframes rmbJ{0%{transform:scale(.8)}50%{transform:translateY(-3px) scale(1.12)}100%{transform:none}}' +
    '.rmb a svg{display:block}.rmb-gap{flex:0 0 82px}' +
    '.rmb-p{position:absolute;left:50%;top:-24px;width:66px;height:66px;margin-left:-33px;border-radius:50%;border:0;padding:0;background:var(--c,' + INK + ');display:grid;place-items:center;cursor:pointer;pointer-events:auto;' +
    'box-shadow:0 10px 22px -8px var(--g,rgba(20,18,24,.5));transition:background .45s,box-shadow .45s,transform .25s cubic-bezier(.2,.8,.2,1);-webkit-tap-highlight-color:transparent}' +
    '.rmb-p svg{display:block;position:relative;z-index:1;transition:transform .45s cubic-bezier(.34,1.56,.64,1),opacity .2s}' +
    '.rmb-p.swap svg{transform:scale(.4) rotate(-90deg);opacity:0}' +
    /* en écoute : un halo lent dans la couleur de la radio, comme une respiration (seulement si le son joue vraiment) */
    '.rmb-p:before{content:"";position:absolute;inset:-6px;border-radius:50%;background:var(--c);opacity:0;z-index:0;transition:opacity .4s}' +
    '.rmb-p.on:before{animation:rmbH 2.6s ease-in-out infinite}@keyframes rmbH{0%,100%{transform:scale(.92);opacity:0}50%{transform:scale(1.08);opacity:.18}}' +
    /* en attente du son : un arc tourne autour du bouton, l'icône reste */
    '.rmb-p:after{content:"";position:absolute;inset:-5px;border-radius:50%;border:2.5px solid transparent;opacity:0;transition:opacity .3s}' +
    '.rmb-p.wait:after{border-top-color:var(--c);border-right-color:var(--c);opacity:1;animation:rmbs .9s linear infinite}' +
    '@keyframes rmbs{to{transform:rotate(360deg)}}' +
    'body{padding-bottom:calc(100px + env(safe-area-inset-bottom))}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  function link(sec) { return 'testnicolas://#!section=' + sec; }
  var bar = document.createElement('nav'); bar.className = 'rmb'; bar.setAttribute('aria-label', 'Navigation');
  function tab(t) {
    var on = t.k === ACT;
    return '<a href="' + link(t.sec) + '" data-k="' + t.k + '" data-slug="' + t.slug + '"' + (on ? ' class="on" aria-current="page"' : '') + '>' +
      '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
      (t.k === 'accueil' ? IC.accueil.replace('<path', '<path class="rmb-h"') : IC[t.k]) + '</svg>' + t.t + '</a>';
  }
  bar.innerHTML = '<div class="rmb-b"><span class="rmb-i"></span>' + tab(TABS[0]) + tab(TABS[1]) + '<span class="rmb-gap"></span>' + tab(TABS[2]) + tab(TABS[3]) + '</div>' +
    '<button class="rmb-p" type="button" aria-label="Écouter Radio Monaco">' + PLAY + '</button>';
  document.body.appendChild(bar);
  var btn = bar.querySelector('.rmb-p');
  var pill = bar.querySelector('.rmb-i'), links = [].slice.call(bar.querySelectorAll('a'));
  function pillTo(a, now) {
    if (!a) { pill.style.opacity = 0; return; }
    var br = bar.querySelector('.rmb-b').getBoundingClientRect(), r = a.getBoundingClientRect();
    if (now) { pill.style.transition = 'none'; }
    pill.style.left = (r.left - br.left + r.width / 2) + 'px'; pill.style.opacity = 1;
    if (now) { void pill.offsetWidth; pill.style.transition = ''; }
  }
  var onA = bar.querySelector('a.on'), from = null;
  try { var fv = JSON.parse(localStorage.getItem('rmTabFrom') || 'null'); localStorage.removeItem('rmTabFrom'); if (fv && Date.now() - fv.t < 6000) from = fv.k; } catch (e) {}   /* chaque section a sa propre vue : on passe par le stockage, valable quelques secondes */
  var fromA = links.filter(function (a) { return a.getAttribute('data-k') === from; })[0];
  requestAnimationFrame(function () {
    pillTo(fromA && fromA !== onA ? fromA : onA, true);
    setTimeout(function () { pillTo(onA); }, 60);
  });
  window.addEventListener('resize', function () { pillTo(bar.querySelector('a.on'), true); });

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
    btn.style.setProperty('--c', r ? r.c : INK);
    btn.style.setProperty('--g', r ? r.c + 'aa' : 'rgba(20,18,24,.5)');
    btn.classList.toggle('wait', waiting);
    btn.classList.toggle('on', playing());
    var want = on ? 'pause' : 'play';
    if (btn.getAttribute('data-ic') !== want) {
      var first = !btn.getAttribute('data-ic'); btn.setAttribute('data-ic', want);
      if (first) btn.innerHTML = on ? PAUSE : PLAY;
      else { btn.classList.add('swap'); setTimeout(function () { btn.innerHTML = want === 'pause' ? PAUSE : PLAY; void btn.offsetWidth; btn.classList.remove('swap'); }, 160); }
    }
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
    a.classList.remove('rmb-j'); void a.offsetWidth; a.classList.add('rmb-j');
    if (a.classList.contains('on')) { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
    try { localStorage.setItem('rmTabFrom', JSON.stringify({ k: ACT, t: Date.now() })); } catch (err) {}
    pillTo(a);
    if (!preview()) return;
    e.preventDefault();
    try { var P = window.parent, m = P.location.pathname.match(/^\/pview\/[^\/]+\//);
      P.history.pushState({}, '', (m ? m[0] : '/') + a.getAttribute('data-slug'));
      P.dispatchEvent(new PopStateEvent('popstate', { state: {} })); } catch (err) {}
  });
})();
