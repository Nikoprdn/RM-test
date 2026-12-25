/* Mouvements de l'application TEST NICOLAS (25 décembre 2026) — « une application de 2026 » : chaque toucher répond,
   avec du volume. Chargé par app-barre.js (Accueil, Jeux, Podcasts) et par les lecteurs.
   1. Le toucher : ce qu'on presse s'enfonce aussitôt, puis remonte avec un léger rebond (ressort).
   2. L'onde : sur les boutons de lecture, un anneau de la couleur de la radio part du bouton.
   3. L'arrivée sur une page : les blocs montent, se précisent (flou qui se dissipe) et se posent, l'un après l'autre.
   4. Le départ : au toucher d'un lien vers une autre section, la page recule d'un cran pendant que l'application l'ouvre.
   Tout s'éteint si l'iPhone demande de réduire les animations. */
(function () {
  if (window.__rmMotion) return; window.__rmMotion = 1;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var SPRING = 'cubic-bezier(.34,1.56,.64,1)';          /* ressort : dépasse un peu, puis se pose */
  var SOFT = 'cubic-bezier(.22,1,.36,1)';               /* sortie douce, longue traîne */
  var PRESS = [
    '.r', '.pl', '.tk', '.ed a', '.mb', '.mbp',          /* accueil */
    '.rmb a', '.rmb-p',                                   /* barre du bas */
    '.nx', '.go', '.x', /* jeux */
    '.card', '.ep', '.row', '.pill', '.chip', '.th a', 'a.c', '.sh-pl', '.np', /* podcasts */
    '[data-press]'
  ].join(',');
  var RIPPLE = '.pl,.rmb-p,.mbp,.go,[data-ripple]';

  var css = '' +
    /* le toucher */
    '.rm-p{transition:transform .5s ' + SPRING + ',box-shadow .5s ' + SOFT + ',filter .3s;will-change:transform}' +
    '.rm-p.rm-dn{transform:scale(var(--rm-s,.965))!important;transition:transform .09s ease-out,box-shadow .12s ease-out,filter .12s;filter:brightness(.97)}' +
    /* l'onde */
    '.rm-w{position:absolute;pointer-events:none;border-radius:50%;transform:translate(-50%,-50%) scale(.2);opacity:.55;' +
    'box-shadow:0 0 0 2px var(--rm-wc,currentColor);animation:rmW .75s ' + SOFT + ' forwards;z-index:0}' +
    '@keyframes rmW{to{transform:translate(-50%,-50%) scale(1.9);opacity:0}}' +
    /* l'arrivée */
    '@keyframes rmIn{from{opacity:0;transform:translateY(22px) scale(.985);filter:blur(6px)}60%{filter:blur(0)}to{opacity:1;transform:none;filter:none}}' +
    '.rm-in{animation:rmIn .9s ' + SOFT + ' both!important;animation-delay:calc(var(--i,0) * 55ms + 40ms)!important}' +
    /* le départ */
    'html.rm-out body>*:not(.rmb):not(script){transition:transform .28s ' + SOFT + ',opacity .28s ease,filter .28s;transform:scale(.975) translateY(6px);opacity:.55;filter:blur(1.5px)}' +
    '@media (prefers-reduced-motion:reduce){.rm-p,.rm-p.rm-dn{transition:none!important;transform:none!important}.rm-w{display:none}.rm-in{animation:none!important}html.rm-out body>*{transform:none!important;filter:none!important}}';
  var st = document.createElement('style'); st.textContent = css; (document.head || document.documentElement).appendChild(st);

  function buzz() { try { if (navigator.vibrate) navigator.vibrate(8); } catch (e) {} }   /* Android ; l'iPhone n'expose pas la vibration au web */

  var cur = null;
  function down(e) {
    if (reduce) return;
    var el = e.target.closest && e.target.closest(PRESS); if (!el) return;
    /* une ligne ou une carte s'enfonce peu ; un bouton rond, davantage */
    var r = el.getBoundingClientRect(), big = r.width > 160;
    el.style.setProperty('--rm-s', big ? '.972' : r.width < 70 ? '.86' : '.93');
    el.classList.add('rm-p', 'rm-dn'); cur = el;
    if (el.matches(RIPPLE)) wave(el, r);
  }
  function up() { if (!cur) return; var el = cur; cur = null; requestAnimationFrame(function () { el.classList.remove('rm-dn'); }); }
  function wave(el, r) {
    var cs = getComputedStyle(el), c = cs.getPropertyValue('--c').trim() || cs.backgroundColor;
    if (/255, 255, 255|#fff\b/i.test(c)) c = cs.getPropertyValue('--c').trim() || 'rgba(255,255,255,.8)';
    var host = el.offsetParent || el.parentNode, hr = host.getBoundingClientRect();
    var w = document.createElement('span'); w.className = 'rm-w';
    var d = Math.max(r.width, r.height);
    w.style.cssText = 'width:' + d + 'px;height:' + d + 'px;left:' + (r.left - hr.left + r.width / 2 + (host.scrollLeft || 0)) + 'px;top:' + (r.top - hr.top + r.height / 2 + (host.scrollTop || 0)) + 'px;--rm-wc:' + c;
    if (getComputedStyle(host).position === 'static') host.style.position = 'relative';
    host.appendChild(w); setTimeout(function () { w.remove(); }, 800);
    buzz();
  }
  document.addEventListener('pointerdown', down, { passive: true });
  ['pointerup', 'pointercancel', 'pointerleave', 'dragstart'].forEach(function (t) { document.addEventListener(t, up, { passive: true }); });
  document.addEventListener('scroll', up, { passive: true, capture: true });

  /* le départ : un lien vers une autre section (testnicolas://) fait reculer la page ; elle revient si on reste */
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="testnicolas:"]'); if (!a || reduce || a.classList.contains('on')) return;
    document.documentElement.classList.add('rm-out');
    setTimeout(function () { document.documentElement.classList.remove('rm-out'); }, 900);
  }, true);
  window.addEventListener('pageshow', function () { document.documentElement.classList.remove('rm-out'); });
})();
