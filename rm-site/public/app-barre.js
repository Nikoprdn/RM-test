/* Barre du bas de l'application TEST NICOLAS.
   Accueil · Podcasts · [sigle] · Actualités · Jeux.
   (Jusqu'au 28 décembre : Accueil · Recherche · [sigle] · Jeux · Podcasts. Ce jour-là, Nicolas retient l'accueil
   sans son sommaire — « si nous avons les boutons en bas, nous n'avons plus besoin du menu » — et Actualités prend
   la place de Recherche dans la barre : c'est la seule entrée vers les actualités.)
   26 décembre 2026 — « Nous allons changer radicalement. Je veux que l'on prenne les caractéristiques du dernier iOS.
   Je veux que la barre soit en Liquid Glass. Avec le sigle au milieu qui est le centre de tout. » (Nicolas)
   - Le verre : une capsule flottante, translucide, qui laisse passer la couleur de ce qu'elle recouvre (flou léger,
     saturation relevée), avec un reflet sur son bord. Elle s'adapte à la page : claire sur une page claire, sombre
     sur une page sombre (les lecteurs, la fiche d'un jeu), comme le verre d'iOS.
   - Le sigle est une lentille de verre, plus grande que la barre, au centre. La barre s'ouvre autour d'elle : ses
     deux moitiés épousent sa forme. C'est le bouton de lecture : sigle rouge complet
     quand rien ne joue (il relance la dernière radio écoutée) ; en lecture, le cadre prend la couleur de la radio
     (rouge Monte-Carlo et Paris, orange 100 % Mix DJ, violet Night Mood) et porte la pause à la place du M ;
     pendant la connexion, un cercle qui tourne.
   - Sous la barre, le contenu se floute progressivement (le « bord de défilement » d'iOS).
   - Ce qu'on n'a PAS repris d'iOS 26 : la barre qui se replie au défilement. Critiquée, en partie abandonnée par
     Apple, et contraire à la consigne du 25 décembre : « il faut absolument que la barre reste sur toutes les
     pages, en premier plan ».
   - Même jour, après avoir vu la barre : « Il faut que le choix des onglets se fasse en glissant, et affiche la page
     de manière smooth avec une belle transition » et « la forme du bouton central : la même forme que le sigle ».
     Donc : la pastille de verre de l'onglet actif glisse d'un onglet à l'autre (demandée cette fois par Nicolas ;
     celle du 25 décembre avait été retirée avec le reste des animations), par ses deux bords, sans rebond, et
     passe derrière le sigle ; on peut aussi la faire glisser au doigt le long de la barre et lâcher sur un onglet.
     La lentille centrale est un carré arrondi, concentrique au sigle, et l'ouverture de la barre suit la même forme.
   - 28 décembre : « Je n'ai pas quand je navigue un côté doux. Les pages se coupent les unes les autres. Pouvons-nous
     avoir un défilement ou un enchaînement plus doux ? » La première transition (la page s'efface, un blanc, la
     suivante apparaît) coupait encore, et ne valait que pour les onglets. Désormais les pages défilent : l'ancienne
     reste à l'écran jusqu'à ce que la nouvelle soit prête, puis l'une pousse l'autre, sans blanc entre les deux —
     d'un onglet à l'autre dans le sens du trajet, comme une bande ; en entrant dans une page (un lecteur, un
     article) elle vient par la droite par-dessus la précédente, et repart par la droite au retour. Cela vaut pour
     les onglets, pour les liens de nos pages et pour le retour en arrière. Technique : les transitions de vue du
     navigateur (document.startViewTransition), la barre restant fixe au-dessus. Sans elles (vieux navigateur), on
     garde le fondu d'avant.
   Où vit la barre :
   - dans l'aperçu et la version web, les pages sont des cadres posés dans la fenêtre de l'application : la barre
     s'installe dans cette fenêtre, au-dessus de tout, une fois pour toutes. Elle reste donc sur les pages de
     GoodBarber (Recherche, Réglages, Favoris) si l'on y arrive depuis une de nos pages, et sur les lecteurs ;
   - quand la page est seule dans sa fenêtre (application native), la barre se pose dans la page.
   29 décembre, 12 h 46 — « Je n'ai toujours pas la barre en bas sur toutes les pages. Je te rappelle que c'est notre
   seul et unique lieu de navigation. » La barre ne s'installe dans la fenêtre de l'application que lorsqu'une de nos
   pages la charge : en ouvrant ou en rechargeant l'application directement sur une page de GoodBarber (Actualités,
   un article), aucune de nos pages ne passait, donc pas de barre — et plus aucun moyen de naviguer. La règle depuis :
   TOUTES les pages reliées à la barre sont les nôtres, et chacune charge ce fichier. Actualités est donc devenue une
   page sur mesure (app/actualites.html, section 79849865), articles compris. Ne jamais relier la barre, ni une de
   nos pages, à une page de GoodBarber.
   Essayé le même jour, sans succès : faire charger ce fichier par l'application elle-même, sur toutes ses pages, depuis
   Paramètres › Balise HEAD du back-office (<script src=".../app-barre.js?hote=1" data-host="1" defer></script>).
   GoodBarber n'enregistre pas la modification du champ, même pour une balise sans effet (application en période
   d'essai, en StandBy). Le fichier sait pourtant être chargé ainsi : il se reconnaît dans la fenêtre de l'application
   à data-host, à « ?hote=1 » ou à la présence de gb-root, et attend que l'application ait monté sa page.
   Chargée par les pages sur mesure :
   <script src="https://nikoprdn.github.io/RM-test/app-barre.js" data-tab="accueil" defer></script>
   (data-tab : accueil | podcasts | actualites | jeux). Une seule source : corriger ici corrige toutes les pages. */
(function () {
  var me = document.currentScript || document.querySelector('script[src*="app-barre.js"]');
  var SRC = (me && me.src) || 'https://nikoprdn.github.io/RM-test/app-barre.js';
  var HOTE = !!(me && me.getAttribute('data-host')) || /[?&]hote\b/.test(SRC) || !!document.querySelector('gb-root');   /* on tourne dans la fenêtre de l'application */
  var ACT = (me && me.getAttribute('data-tab')) || '';
  var PAD = 'calc(108px + env(safe-area-inset-bottom))';       /* la place à garder libre en bas de chaque page */
  /* ce que la barre demande aux pages : de la place en bas. !important, parce que GoodBarber remet à zéro le bas du
     body des pages sur mesure (body:not([data-gb-no-inset])). L'accueil garde en plus sa propre marge (.pg) : son
     body a une hauteur fixe, c'est elle qui compte. La fiche d'un jeu garde son bouton au-dessus de la barre. */
  var PADCSS = 'body{padding-bottom:' + PAD + '!important}#md .ft{padding-bottom:calc(116px + env(safe-area-inset-bottom))}';

  /* La fenêtre de l'application, c'est celle de GoodBarber (version web, aperçu) et aucune autre. Jusqu'au 29 décembre,
     toute fenêtre parente lisible faisait l'affaire : la page Podcasts, qui n'était pas une section « Custom code » mais
     une liste refaite dans le studio d'extensions de GoodBarber, vit dans le cadre d'une enveloppe — la barre allait
     s'installer dans cette enveloppe, où ses onglets ne mènent nulle part (et jusque dans le studio du back-office).
     « Sur mobile, je n'ai pas la barre dans l'onglet podcast. » (Nicolas, 29 décembre, 13 h 59). Désormais on remonte
     les fenêtres parentes jusqu'à trouver l'application ; à défaut, la page garde sa barre pour elle. */
  function estAppli(w) { try { var d = w.document; return !!(d && d.querySelector('gb-root,gb-app,#main-outlet-container')); } catch (e) { return false; } }
  var H = window;
  if (!HOTE) { try { for (var w = window, n = 0; w.parent && w.parent !== w && n < 6; n++) { w = w.parent; if (estAppli(w)) { H = w; break; } } } catch (e) { H = window; } }

  /* ——— Page posée dans la fenêtre de l'application : on lui garde sa place, et la barre vit au-dessus ——— */
  if (H !== window) {
    if (!document.getElementById('rmb-pad')) { var ps = document.createElement('style'); ps.id = 'rmb-pad'; ps.textContent = PADCSS; document.head.appendChild(ps); }
    if (!H.__rmBarreHote) {
      H.__rmBarreHote = 1;
      var sc = H.document.createElement('script'); sc.src = SRC; sc.setAttribute('data-host', '1'); H.document.head.appendChild(sc);
    }
    /* Un lien vers une section (<a href="testnicolas://#!section=…">) : c'est GoodBarber qui l'ouvre, en écoutant le
       clic sur la fenêtre de cette page. On retient le clic avant lui, la fenêtre de l'application prend l'image de
       la page en place, puis on rejoue le clic : les pages défilent au lieu de se couper. */
    if (!window.__rmbLiens) {
      window.__rmbLiens = 1;
      window.addEventListener('click', function (e) {
        if (window.__rmbRejoue || e.isTrusted === false || e.button || e.metaKey || e.ctrlKey || e.shiftKey) return;
        var a = e.target && e.target.closest ? e.target.closest('a[href^="testnicolas:"]') : null, f = null;
        if (!a) return;
        try { f = H.__rmbEnchaine; } catch (err) {}
        if (typeof f !== 'function') return;                       /* pas de défilement possible : GoodBarber fait comme d'habitude */
        e.preventDefault(); e.stopImmediatePropagation();
        f(function () { window.__rmbRejoue = 1; try { a.click(); } finally { window.__rmbRejoue = 0; } }, a.getAttribute('data-slug') || '');
      }, true);
    }
    return;
  }

  if (window.__rmBarre) return; window.__rmBarre = 1;
  if (HOTE) window.__rmBarreHote = 1;                            /* les pages sur mesure n'ont plus à l'installer */
  function demarre() {
  /* sections GoodBarber de TEST NICOLAS : identifiant et adresse dans l'aperçu */
  var TABS = [
    { k: 'accueil', t: 'Accueil', sec: 79622242, slug: 'accueil' },
    { k: 'podcasts', t: 'Podcasts', sec: 79850141, slug: 'podcasts' },   /* section Custom code depuis le 29 décembre ; l'ancienne (79503683, « podcasts-2 », liste refaite dans le studio d'extensions) reste en place, sans lien */
    { k: 'actualites', t: 'Actualités', sec: 79849865, slug: 'actualites-1' },   /* notre page depuis le 29 décembre ; l'ancienne section de GoodBarber (79601016, « actualites ») reste en place, sans lien */
    { k: 'jeux', t: 'Jeux', sec: 79620298, slug: 'jeux' }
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
    actualites: '<path d="M4.5 5h11.5v13.5a1.5 1.5 0 001.5 1.5H6a1.5 1.5 0 01-1.5-1.5z"/><path d="M16 9.5h3.5v9a1.5 1.5 0 01-3 0"/><path d="M7.5 9h5.5M7.5 12.5h5.5M7.5 16h3"/>',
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
  /* l'ouverture de la barre autour du sigle : un carré arrondi de 77 px (la lentille de 68 px + 4,5 px de jour) */
  var TROU = 'url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2777%27 height=%2777%27%3E%3Crect width=%2777%27 height=%2777%27 rx=%2726.5%27/%3E%3C/svg%3E")';
  var css = '' +
    /* « en premier plan » : rien dans la page ne peut déplacer ni recouvrir la barre (d'où les !important).
       Les variables sont le verre clair ; .sombre les remplace quand la page dessous est sombre. */
    '.rmb{position:fixed!important;z-index:2147483000!important;left:0!important;right:0!important;bottom:0!important;top:auto!important;width:auto!important;margin:0!important;height:calc(86px + env(safe-area-inset-bottom));display:block!important;opacity:1!important;transform:none!important;animation:none!important;pointer-events:none;font-family:Barlow,system-ui,sans-serif;text-align:left;' +
    '--v1:rgba(255,255,255,.5);--v2:rgba(255,255,255,.3);--l1:rgba(255,255,255,.66);--l2:rgba(255,255,255,.14);--rf:rgba(255,255,255,.95);--bd:rgba(255,255,255,.5);--cr:rgba(20,18,24,.13);--fl:rgba(20,18,24,.09);--t:rgba(20,18,24,.62);--ta:' + INK + ';--pz:rgba(20,18,24,.08);--pg:rgba(255,255,255,.6);--dn:rgba(250,249,246,.9);--om:rgba(20,18,24,.3)}' +
    '.rmb.sombre{--v1:rgba(58,55,66,.5);--v2:rgba(30,28,35,.42);--l1:rgba(86,82,96,.6);--l2:rgba(40,38,46,.46);--rf:rgba(255,255,255,.34);--bd:rgba(255,255,255,.13);--cr:rgba(0,0,0,.3);--fl:rgba(0,0,0,.35);--t:rgba(255,255,255,.64);--ta:#fff;--pz:rgba(255,255,255,.13);--pg:rgba(255,255,255,.22);--dn:rgba(40,38,46,.9);--om:rgba(0,0,0,.55)}' +
    /* le bord de défilement : le contenu se floute peu à peu en passant sous la barre */
    '.rmb-e{position:absolute;left:0;right:0;bottom:0;top:-20px;-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);-webkit-mask-image:linear-gradient(180deg,transparent,#000 64%);mask-image:linear-gradient(180deg,transparent,#000 64%)}' +
    /* la capsule : son ombre (à part, le masque du verre la couperait), puis le verre, ouvert au centre */
    '.rmb-s,.rmb-b,.rmb-c{position:absolute;left:12px;right:12px;top:13px;height:60px;border-radius:30px}' +
    '.rmb-s{box-shadow:0 16px 32px -12px var(--om),0 2px 7px rgba(20,18,24,.08),0 0 0 .5px var(--fl);transition:box-shadow .35s}' +
    '.rmb-b{display:flex;align-items:stretch;pointer-events:auto;background:linear-gradient(180deg,var(--v1),var(--v2));' +
    '-webkit-backdrop-filter:blur(14px) saturate(1.8);backdrop-filter:blur(14px) saturate(1.8);' +
    'box-shadow:inset 0 1px 0 var(--rf),inset 0 0 0 1px var(--bd),inset 0 14px 16px -13px var(--rf),inset 0 -14px 16px -13px var(--cr),inset 0 0 14px rgba(255,255,255,.12);' +
    /* l'ouverture : un carré arrondi, la forme du sigle, retiré du verre */
    '-webkit-mask-image:' + TROU + ',linear-gradient(#000,#000);-webkit-mask-size:77px 77px,100% 100%;-webkit-mask-position:50% 50%,0 0;-webkit-mask-repeat:no-repeat;-webkit-mask-composite:xor;' +
    'mask-image:' + TROU + ',linear-gradient(#000,#000);mask-size:77px 77px,100% 100%;mask-position:50% 50%,0 0;mask-repeat:no-repeat;mask-composite:exclude;transition:background .35s,box-shadow .35s' + (HOTE ? ';touch-action:none' : '') + '}' +
    /* le reflet le long de l'ouverture, là où la barre épouse la lentille */
    '.rmb-c{overflow:hidden;pointer-events:none}.rmb-c::before{content:"";position:absolute;left:50%;top:50%;width:79px;height:79px;margin:-39.5px 0 0 -39.5px;box-sizing:border-box;border-radius:27.5px;border:1px solid var(--bd);transition:border-color .35s}' +
    /* pendant un passage de page, le verre se densifie : l'image que le navigateur prend alors de la barre n'a pas
       le flou de ce qui est derrière, et un verre presque plein ne le laisse pas voir. Il redevient verre ensuite. */
    '.rmb-b::before,.rmb-p::before{content:"";position:absolute;z-index:-1;inset:0;border-radius:inherit;background:var(--dn);opacity:0;transition:opacity .45s ease-out;pointer-events:none}' +
    '.rmb.dense .rmb-b::before,.rmb.dense .rmb-p::before{opacity:1;transition-duration:.05s}' +
    '.rmb a{position:relative;z-index:1;flex:1;min-width:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;color:var(--t);font-size:11px;font-weight:500;line-height:1.15;text-decoration:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent;transition:color .3s}' +
    '.rmb a svg{display:block}.rmb a:active{opacity:.6}.rmb.glisse a:active{opacity:1}.rmb a,.rmb-p{-webkit-user-select:none;user-select:none;-webkit-user-drag:none}' +
    /* l'onglet actif : une pastille de verre, qui glisse d'un onglet à l'autre (posée par pose(), plus bas) ;
       tenue au doigt, elle devient une petite lentille */
    '.rmb-g{position:absolute;z-index:0;top:5px;bottom:5px;left:4px;border-radius:27px;background:var(--pz);box-shadow:inset 0 1px 0 var(--bd);opacity:0;pointer-events:none}' +
    '.rmb.glisse .rmb-g{top:3px;bottom:3px;background:var(--pg);box-shadow:inset 0 1px 0 var(--rf),inset 0 0 0 1px var(--bd),0 5px 14px -6px var(--om)}' +
    '.rmb a.on{color:var(--ta);font-weight:600}.rmb a.on .rmb-h{fill:currentColor}' +
    '.rmb.glisse a{color:var(--t);font-weight:500}.rmb.glisse a .rmb-h{fill:none}.rmb.glisse a.vise{color:var(--ta);font-weight:600}.rmb.glisse a.vise .rmb-h{fill:currentColor}' +
    '.rmb-gap{flex:0 0 77px}' +
    /* la lentille : le sigle, au centre de tout. Même forme que lui : un carré arrondi, concentrique
       (rayon du sigle 9,3 px + 13 px de marge) */
    '.rmb-p{position:absolute;left:50%;top:9px;width:68px;height:68px;margin-left:-34px;border:0;padding:0;border-radius:22px;display:grid;place-items:center;cursor:pointer;pointer-events:auto;--c:' + RED + ';' +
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
    (HOTE ? 'html.rmb-natif body{padding-bottom:' + PAD + ';background-color:var(--rmb-fond)!important}' +
      /* l'accueil sans la zone de titre (29 décembre : « Je me demande si ça sert à quelque chose de garder le petit
         logo en début de page. Tu peux l'enlever. »). GoodBarber n'a pas de réglage pour la retirer : on la masque,
         et la page prend sa rangée (nav-top, la ligne de grille que GoodBarber emploie pour ses en-têtes transparents) */
      'html.rmb-sanstete .tbgl-header{display:none!important}html.rmb-sanstete .tbgl-main{grid-row-start:nav-top!important;box-sizing:border-box;padding-top:env(safe-area-inset-top)}' +
      /* changement d'onglet : la page sort, puis la suivante entre, en fondu et d'un léger pas dans le sens du trajet */
      'html.rmb-sort .tbgl-main,html.rmb-attend .tbgl-main{opacity:0;transform:translate3d(var(--rmb-dx,0),0,0)}html.rmb-sort .tbgl-header,html.rmb-attend .tbgl-header{opacity:0}' +
      'html.rmb-sort .tbgl-main,html.rmb-sort .tbgl-header{transition:opacity .16s ease-in,transform .16s ease-in}html.rmb-attend .tbgl-main,html.rmb-attend .tbgl-header{transition:none}' +
      'html.rmb-entre .tbgl-main,html.rmb-entre .tbgl-header{transition:opacity .42s ease-out,transform .52s cubic-bezier(.2,.75,.25,1)}' +
      /* les pages qui défilent (transitions de vue). La barre a son propre calque, fixe, au-dessus ; tout le reste
         de l'écran est la page : l'ancienne image et la nouvelle se poussent. d, g : d'un onglet à l'autre (bande) ;
         av : on entre dans une page (elle vient par la droite, par-dessus) ; ar : on en revient ; f : simple fondu. */
      /* GoodBarber retire la page elle-même des transitions (« :root{view-transition-name:none} » dans sa feuille) : sans la
         ligne qui suit, seules la barre et la zone de titre se fondaient et la page changeait d'un coup. C'est ce qui s'est
         passé du 28 au 29 décembre — le glissement n'avait été regardé que sur le banc d'essai, où cette règle n'existe pas.
         Vérifier dans l'aperçu réel que « old(root) » et « new(root) » figurent bien parmi les animations en cours. */
      'html.rmb-vt{view-transition-name:root!important}' +
      'html.rmb-vt .rmb{view-transition-name:rmb-barre}' +
      '@keyframes rmb-ad{from{opacity:0;transform:translateX(26px)}}@keyframes rmb-ag{from{opacity:0;transform:translateX(-26px)}}@keyframes rmb-af{from{opacity:0}}' +
      'html.rmb-a-av .tbgl-main{animation:rmb-ad .44s cubic-bezier(.3,.72,.14,1) both}html.rmb-a-ar .tbgl-main{animation:rmb-ag .44s cubic-bezier(.3,.72,.14,1) both}html.rmb-a-f .tbgl-main{animation:rmb-af .36s ease-out both}' +
      'html.rmb-a-av .tbgl-header,html.rmb-a-ar .tbgl-header,html.rmb-a-f .tbgl-header{animation:rmb-af .36s ease-out both}' +
      '::view-transition-group(rmb-barre){animation-duration:.44s}::view-transition-old(root),::view-transition-new(root){animation-duration:.32s}' +
      /* 29 décembre (« travailler encore mieux les transitions », « très agréable à utiliser ») : la zone de titre a sa propre
         couche, elle ne glisse plus avec la page — elle reste en place et son contenu se fond, comme la barre du haut d'iOS ;
         le passage part plus tôt (50 ms au lieu de 100) et dure 0,44 s au lieu de 0,52 */
      'html.rmb-vt .tbgl-header{view-transition-name:rmb-tete}::view-transition-group(rmb-tete){animation-duration:.3s}::view-transition-old(rmb-tete),::view-transition-new(rmb-tete){animation-duration:.26s}' +
      '@keyframes rmb-sg{to{transform:translateX(-100%)}}@keyframes rmb-sd{to{transform:translateX(100%)}}@keyframes rmb-ed{from{transform:translateX(100%)}}@keyframes rmb-eg{from{transform:translateX(-100%)}}' +
      '@keyframes rmb-rec{to{transform:translateX(-24%);filter:brightness(.84)}}@keyframes rmb-rev{from{transform:translateX(-24%);filter:brightness(.84)}}' +
      'html.rmb-s-d::view-transition-old(root),html.rmb-s-d::view-transition-new(root),html.rmb-s-g::view-transition-old(root),html.rmb-s-g::view-transition-new(root),' +
      'html.rmb-s-av::view-transition-old(root),html.rmb-s-av::view-transition-new(root),html.rmb-s-ar::view-transition-old(root),html.rmb-s-ar::view-transition-new(root)' +
      '{mix-blend-mode:normal;animation-duration:.44s;animation-timing-function:cubic-bezier(.3,.72,.14,1);animation-fill-mode:both}' +
      'html.rmb-s-d::view-transition-old(root){animation-name:rmb-sg}html.rmb-s-d::view-transition-new(root){animation-name:rmb-ed}' +
      'html.rmb-s-g::view-transition-old(root){animation-name:rmb-sd}html.rmb-s-g::view-transition-new(root){animation-name:rmb-eg}' +
      'html.rmb-s-av::view-transition-old(root){animation-name:rmb-rec}html.rmb-s-av::view-transition-new(root){animation-name:rmb-ed;box-shadow:-18px 0 40px -18px rgba(20,18,24,.35)}' +
      'html.rmb-s-ar::view-transition-old(root){animation-name:rmb-sd;z-index:1;box-shadow:-18px 0 40px -18px rgba(20,18,24,.35)}html.rmb-s-ar::view-transition-new(root){animation-name:rmb-rev}'
      : PADCSS);   /* !important : GoodBarber pose sa couleur en ligne sur le body */
  /* la couleur de fond de la fenêtre de l'application, relevée avant que la barre ne s'en mêle */
  var FOND0 = '';
  try { FOND0 = getComputedStyle(document.body).backgroundColor; document.documentElement.style.setProperty('--rmb-fond', FOND0); } catch (e) {}
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  /* où l'on est, dans la fenêtre de l'application : l'adresse de la page donne l'onglet */
  var PV = location.pathname.match(/^\/pview\/[^\/]+\//), BASE = HOTE ? (PV ? PV[0] : '/') : '';
  function slug() { var p = location.pathname; return (p.indexOf(BASE) === 0 ? p.slice(BASE.length) : p).split('/')[0]; }
  function accueilIci() { var s = slug(); return s === '' || s === 'accueil'; }
  function onglet() {
    if (!HOTE) return ACT;
    var s = slug(); if (!s) return 'accueil';
    for (var i = 0; i < TABS.length; i++) if (TABS[i].slug === s) return TABS[i].k;
    return '';
  }

  function link(sec) { return 'testnicolas://#!section=' + sec; }
  var bar = document.createElement('nav'); bar.className = 'rmb'; bar.setAttribute('aria-label', 'Navigation');
  function tab(t) {
    return '<a href="' + link(t.sec) + '" data-k="' + t.k + '" data-slug="' + t.slug + '" draggable="false">' +
      '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
      (t.k === 'accueil' ? IC.accueil.replace('<path', '<path class="rmb-h"') : IC[t.k]) + '</svg>' + t.t + '</a>';
  }
  bar.innerHTML = '<i class="rmb-e"></i><i class="rmb-s"></i>' +
    '<div class="rmb-b"><i class="rmb-g"></i>' + tab(TABS[0]) + tab(TABS[1]) + '<span class="rmb-gap"></span>' + tab(TABS[2]) + tab(TABS[3]) + '</div><i class="rmb-c"></i>' +
    '<button class="rmb-p" type="button" aria-label="Écouter Radio Monaco">' + SIG + '</button>';
  document.body.appendChild(bar);
  var btn = bar.querySelector('.rmb-p'), liens = bar.querySelectorAll('a'), barB = bar.querySelector('.rmb-b'), g = bar.querySelector('.rmb-g'), vu = null;
  var DOUX = !(window.matchMedia && window.matchMedia('(prefers-reduced-motion:reduce)').matches), E = 'cubic-bezier(.3,.65,.2,1)';
  var cible = '', cibleT = 0, fin = 0;      /* l'onglet qu'on vient de choisir, le temps que la page suive ; fin d'un glissé */
  function lien(k) { for (var i = 0; i < liens.length; i++) if (liens[i].getAttribute('data-k') === k) return liens[i]; return null; }
  function rang(k) { for (var i = 0; i < TABS.length; i++) if (TABS[i].k === k) return i; return -1; }
  /* la pastille de l'onglet actif. Elle glisse par ses deux bords : celui qui mène devance celui qui suit (comme le
     trait du menu du site), elle s'étire en route puis se repose — sans rebond. net : posée sans trajet. */
  function pose(k, net) {
    var a = lien(k);
    if (!a) { g.style.transition = 'opacity .25s'; g.style.opacity = 0; return; }
    var L = a.offsetLeft + 4, R = barB.clientWidth - a.offsetLeft - a.offsetWidth + 4, d = parseFloat(g.style.left), cache = g.style.opacity !== '1';
    if (net || !DOUX || isNaN(d)) g.style.transition = 'none';
    else if (cache) g.style.transition = 'opacity .25s';
    else g.style.transition = (L >= d ? 'right .34s ' + E + ',left .54s ' + E : 'left .34s ' + E + ',right .54s ' + E) + ',top .2s,bottom .2s,opacity .25s';
    g.style.left = L + 'px'; g.style.right = R + 'px'; g.style.opacity = 1;
  }
  function marque(force) {
    if (cible && (onglet() === cible || Date.now() > cibleT)) cible = '';
    var k = cible || onglet(); if (k === vu && !force) return; vu = k;
    for (var i = 0; i < liens.length; i++) {
      var on = liens[i].getAttribute('data-k') === k; liens[i].classList.toggle('on', on);
      if (on) liens[i].setAttribute('aria-current', 'page'); else liens[i].removeAttribute('aria-current');
    }
    pose(k, force === 'net');
  }
  marque('net');
  window.addEventListener('resize', function () { marque('net'); });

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
  /* l'aperçu du back-office (/manage/preview/) : le téléphone simulé est souvent plus haut que la fenêtre, et sa barre
     tombait sous le bord — il fallait faire défiler la page de GoodBarber pour la voir, et la molette emportait tout le
     téléphone. On le réduit pour qu'il tienne en entier (29 décembre : « la barre du bas est la véritable barre de
     navigation. Il faut qu'elle reste en premier plan de toutes les pages. Le scroll passe derrière et n'a aucune
     incidence sur la barre »). Dans l'application elle-même, la barre est fixée à l'écran : rien à ajuster. */
  function ajuste() {
    try {
      var W = window.parent; if (W === window || W.location.pathname.indexOf('/manage/preview') !== 0) return;
      var c = W.document.getElementById('container-preview'); if (!c) return;
      var z0 = parseFloat(c.style.zoom) || 1, r = c.getBoundingClientRect();
      var z = Math.max(.5, Math.min(1, (W.innerHeight - r.top - 14) / (r.height / z0)));
      z = Math.floor(z * 100) / 100;
      if (z < z0 - .005 || z > z0 + .03) c.style.zoom = z < 1 ? z : '';       /* on ne retouche que pour une vraie différence */
    } catch (e) {}
  }
  function veille() {
    if (HOTE) ajuste();
    if (HOTE) {
      marque(); if (!enVue) ici = lieu(location.pathname);
      var fs = cadres();
      document.documentElement.classList.toggle('rmb-natif', !fs.length);
      document.documentElement.classList.toggle('rmb-sanstete', accueilIci());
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

  /* ——— Les onglets ——— */
  function remonte() {
    var fs = HOTE ? cadres() : [];
    try { (fs.length ? fs[0].contentWindow : window).scrollTo({ top: 0, behavior: 'smooth' }); } catch (err) {}
  }
  /* ——— L'enchaînement des pages (fenêtre de l'application) ——— */
  /* où mène une adresse : t, le rang de l'onglet (-1 si ce n'en est pas un) ; n, la profondeur */
  function lieu(chemin) {
    var r = (chemin.indexOf(BASE) === 0 ? chemin.slice(BASE.length) : chemin).replace(/\/+$/, ''), seg = r ? r.split('/') : [], t = -1;
    if (!seg.length) t = 0;
    else if (seg.length === 1) for (var i = 0; i < TABS.length; i++) if (TABS[i].slug === seg[0]) t = i;
    return { p: r, t: t, n: seg.length || 1 };
  }
  /* le sens du passage de a vers b. d, g : d'un onglet à l'autre ; av : on entre ; ar : on revient ; f : fondu */
  function sens(a, b, retour) {
    if (a.p === b.p || (a.t >= 0 && a.t === b.t)) return 'f';
    if (a.t >= 0 && b.t >= 0) return b.t > a.t ? 'd' : 'g';
    if (b.t >= 0) return 'ar';
    if (a.t >= 0) return 'av';
    if (b.n !== a.n) return b.n > a.n ? 'av' : 'ar';
    return retour ? 'ar' : 'av';
  }
  var ici = HOTE ? lieu(location.pathname) : null;
  var VUES = HOTE && DOUX && typeof document.startViewTransition === 'function';
  var enVue = null, lacheVue = null, tour = 0, serie = 0;
  /* la page en place, pour reconnaître ensuite que la suivante l'a remplacée : le composant que l'application
     pose sous #main-outlet-container (elle le remplace à chaque changement de page) */
  function composant() { var o = document.getElementById('main-outlet-container'); return o ? o.lastElementChild : document.querySelector('.tbgl-main-content'); }
  function releve() {
    var o = { doc: null, comp: composant(), chemin: location.pathname };
    try { var f = cadres()[0]; o.doc = f ? f.contentDocument : null; } catch (e) {}
    o.enfant = o.comp ? o.comp.firstElementChild : null;
    return o;
  }
  /* la page suivante est-elle là ? Le composant a changé, et, si c'est une page sur mesure, son cadre est chargé.
     On n'attend pas indéfiniment : 1,1 s au plus, et moins encore si rien ne bouge (un retour qui ne mène nulle part). */
  function guette(av, alors) {
    var t0 = Date.now(), n = ++tour;
    (function essai() {
      var ok = false, dt = Date.now() - t0, bouge = location.pathname !== av.chemin;
      try {
        var c = composant(), f = cadres()[0], d = f ? f.contentDocument : null;
        ok = !!c && (c !== av.comp || c.firstElementChild !== av.enfant) &&
          (!f || !d || (d !== av.doc && d.readyState !== 'loading' && !!d.body && d.body.children.length > 0));
      } catch (e) { ok = true; }
      if ((ok && dt > 60) || dt > 1100 || (!bouge && dt > 320) || n !== tour) alors(); else setTimeout(essai, 30);
    })();
  }
  /* fait : ce qui change la page (l'historique, puis l'application qui suit). s : le sens. */
  function enchaine(fait, s, dejaLa) {
    var R = document.documentElement, av = releve(), parti = false, moi = ++serie;
    if (dejaLa) av.chemin = '';                                    /* l'adresse a déjà changé : ne pas conclure que rien ne bouge */
    function part() { if (parti) return; parti = true; try { fait(); } catch (e) {} }
    function range() { R.classList.remove('rmb-vt', 'rmb-s-d', 'rmb-s-g', 'rmb-s-av', 'rmb-s-ar', 'rmb-s-f'); bar.classList.remove('dense'); ici = lieu(location.pathname); }
    if (lacheVue) { try { lacheVue(); } catch (e) {} }             /* un passage était en cours : on l'abrège */
    range(); R.classList.add('rmb-vt', 'rmb-s-' + s); bar.classList.add('dense');
    setTimeout(part, 700);                                         /* quoi qu'il arrive, la page change */
    setTimeout(function () {                                       /* le temps que le verre se densifie */
      var v;
      try {
        v = document.startViewTransition(function () {
          part();
          return new Promise(function (suite) {
            var une = false, finAttente = function () {
              if (une) return; une = true; lacheVue = null;
              if (location.pathname === av.chemin) { R.classList.remove('rmb-s-d', 'rmb-s-g', 'rmb-s-av', 'rmb-s-ar'); R.classList.add('rmb-s-f'); }   /* rien n'a bougé : pas de défilement à vide */
              try { veille(); } catch (e) {}
              suite();
            };
            lacheVue = finAttente; guette(av, finAttente);
          });
        });
      } catch (e) { part(); if (moi === serie) { enVue = null; range(); } return; }
      enVue = v;
      var fini = function () { if (moi === serie) { enVue = null; range(); } };      /* un passage plus récent garde ses réglages */
      if (v.ready && v.ready.catch) v.ready.catch(function () {});
      v.finished.then(fini, fini);
    }, 50);
  }
  /* sans transitions de vue : le fondu d'avant (la page sort, la suivante attend d'être prête, puis entre) */
  function passe(pousse, dir) {
    var R = document.documentElement, av = releve();
    function etat(c) { R.classList.remove('rmb-sort', 'rmb-attend', 'rmb-entre'); if (c) R.classList.add(c); }
    if (!DOUX) { etat(''); pousse(); return; }
    R.style.setProperty('--rmb-dx', (-dir * 14) + 'px'); etat('rmb-sort');
    setTimeout(function () {
      R.style.setProperty('--rmb-dx', (dir * 22) + 'px'); etat('rmb-attend'); pousse();
      var n = tour + 1;
      guette(av, function () { void document.body.offsetWidth; etat('rmb-entre'); setTimeout(function () { if (tour === n) etat(''); }, 580); });
    }, 170);
  }
  function va(k, touche) {
    var a = lien(k); if (!a) return;
    if (k === (cible || onglet())) { marque(true); if (touche) remonte(); return; }
    var de = lieu(location.pathname), vers = lieu(BASE + a.getAttribute('data-slug')), slug = a.getAttribute('data-slug');
    var pousse = function () {
      try { history.pushState({}, '', BASE + slug); var ev = new PopStateEvent('popstate', { state: {} }); ev.rmb = 1; window.dispatchEvent(ev); } catch (e) {}   /* rmb : le nôtre */
    };
    cible = k; cibleT = Date.now() + 2500; marque();
    if (VUES) enchaine(pousse, sens(de, vers, false));
    else passe(pousse, de.t < 0 ? 0 : (vers.t > de.t ? 1 : -1));
  }
  if (VUES) {
    /* Les liens de nos pages changent l'adresse, puis préviennent l'application en lui envoyant un « popstate ».
       On retient cet envoi le temps de prendre l'image de la page en place, puis on le fait nous-mêmes.
       (Écouter l'événement ne suffirait pas : l'application l'écoute avant nous et change la page aussitôt.) */
    var envoi = window.dispatchEvent;
    window.dispatchEvent = function (ev) {
      try {
        if (ev && ev.type === 'popstate' && !ev.rmb && !enVue) {
          var vers = lieu(location.pathname), de = ici || vers;
          if (vers.p !== de.p) {
            var etat = ev.state;
            enchaine(function () { var e2 = new PopStateEvent('popstate', { state: etat }); e2.rmb = 1; envoi.call(window, e2); }, sens(de, vers, false), true);
            return true;
          }
        }
      } catch (e) {}
      return envoi.apply(window, arguments);
    };
    /* Ce que GoodBarber ouvre de lui-même : sa flèche de retour, et les liens de ses pages (un article depuis une
       liste). L'application change la page dans la foulée du clic, sans rien qui se laisse retenir — sauf le clic
       lui-même : on le retient, on prend l'image de la page en place, puis on le rejoue. */
    var rejoue = false;
    document.addEventListener('click', function (e) {
      if (rejoue || enVue || e.isTrusted === false || e.button || e.metaKey || e.ctrlKey || e.shiftKey) return;
      var t = e.target; if (!t || !t.closest || t.closest('.rmb')) return;
      var dos = t.closest('gb-navbar-back-button'), a = dos ? null : t.closest('a[href]'), s = 'ar';
      if (!dos) {
        if (!a || (a.target && a.target !== '_self') || t.closest('button,[role=button],input,select,textarea,label')) return;
        var u; try { u = new URL(a.href, location.href); } catch (err) { return; }
        if (u.origin !== location.origin || u.pathname.indexOf(BASE) !== 0) return;
        var vers = lieu(u.pathname), de = lieu(location.pathname);
        if (vers.p === de.p) return;
        s = sens(de, vers, false);
      }
      var el = dos ? (t.closest('button') || dos) : a;
      e.preventDefault(); e.stopImmediatePropagation();
      enchaine(function () { rejoue = true; try { el.click(); } finally { rejoue = false; } }, s);
    }, true);
    /* l'entrée offerte à nos pages (voir plus haut : leurs liens vers une section) */
    window.__rmbEnchaine = function (fait, slug) {
      var de = lieu(location.pathname), s = 'av';
      if (slug) { var vers = lieu(BASE + slug); if (vers.p === de.p) { fait(); return; } s = sens(de, vers, false); }
      enchaine(fait, s);
    };
    /* le retour en arrière demandé par un script (history.back) */
    var recule = history.back, saute = history.go;
    history.back = function () { if (enVue) return recule.call(history); enchaine(function () { recule.call(history); }, 'ar'); };
    history.go = function (n) { if (n !== -1 || enVue) return saute.apply(history, arguments); enchaine(function () { saute.call(history, -1); }, 'ar'); };
    /* les changements de page que l'application fait d'elle-même (ouvrir un article depuis une liste) ne se
       laissent pas précéder : on adoucit au moins l'arrivée de la nouvelle page. */
    var sortie = document.getElementById('main-outlet-container'), tArr = 0;
    if (sortie && window.MutationObserver) new MutationObserver(function (ms) {
      var R = document.documentElement, ajout = false;
      R.classList.toggle('rmb-sanstete', accueilIci());                        /* la zone de titre suit la page, sans attendre */
      if (enVue || R.classList.contains('rmb-vt')) return;                     /* un défilement s'en charge déjà */
      for (var i = 0; i < ms.length; i++) if (ms[i].addedNodes.length) ajout = true;
      var vers = lieu(location.pathname), de = ici || vers;
      if (!ajout || vers.p === de.p) return;
      var s = sens(de, vers, false); ici = vers;
      R.classList.remove('rmb-a-av', 'rmb-a-ar', 'rmb-a-f'); void R.offsetWidth;
      R.classList.add('rmb-a-' + (s === 'ar' || s === 'g' ? 'ar' : s === 'f' ? 'f' : 'av'));
      clearTimeout(tArr); tArr = setTimeout(function () { R.classList.remove('rmb-a-av', 'rmb-a-ar', 'rmb-a-f'); }, 500);
    }).observe(sortie, { childList: true });
  }
  /* un toucher : dans la fenêtre de l'application, on y va ; dans une page seule, le vrai lien fait le travail */
  bar.addEventListener('click', function (e) {
    var a = e.target.closest('a'); if (!a) return;
    if (Date.now() - fin < 400) { e.preventDefault(); return; }        /* la fin d'un glissé, déjà traitée */
    if (!HOTE) { if (a.classList.contains('on')) { e.preventDefault(); remonte(); } return; }
    e.preventDefault(); va(a.getAttribute('data-k'), true);
  });
  /* le choix en glissant (fenêtre de l'application) : la pastille suit le doigt le long de la barre,
     l'onglet survolé s'allume, et on y va en lâchant */
  if (HOTE) {
    var gl = null;
    var pres = function (x) {
      var m = null, dm = 1e9;
      for (var i = 0; i < liens.length; i++) { var d = Math.abs(liens[i].offsetLeft + liens[i].offsetWidth / 2 - x); if (d < dm) { dm = d; m = liens[i]; } }
      return m;
    };
    var suit = function (x) {
      var r = barB.getBoundingClientRect(), w = liens[0].offsetWidth - 8, c = Math.max(w / 2 + 4, Math.min(r.width - w / 2 - 4, x - r.left));
      g.style.transition = 'top .2s,bottom .2s,opacity .2s'; g.style.left = (c - w / 2) + 'px'; g.style.right = (r.width - c - w / 2) + 'px'; g.style.opacity = 1;
      var a = pres(c); for (var i = 0; i < liens.length; i++) liens[i].classList.toggle('vise', liens[i] === a);
      return a;
    };
    var lache = function (e, annule) {
      if (!gl || e.pointerId !== gl.id) return;
      var s = gl; gl = null; if (!s.bouge) return;
      fin = Date.now(); bar.classList.remove('glisse');
      for (var i = 0; i < liens.length; i++) liens[i].classList.remove('vise');
      if (annule || !s.a) { marque(true); return; }
      va(s.a.getAttribute('data-k'), false);
    };
    barB.addEventListener('pointerdown', function (e) { if (!e.button) gl = { id: e.pointerId, x0: e.clientX, bouge: false, a: null }; });
    barB.addEventListener('pointermove', function (e) {
      if (!gl || e.pointerId !== gl.id) return;
      if (!gl.bouge) {
        if (Math.abs(e.clientX - gl.x0) < 8) return;
        gl.bouge = true; bar.classList.add('glisse'); try { barB.setPointerCapture(e.pointerId); } catch (err) {}
      }
      gl.a = suit(e.clientX); e.preventDefault();
    });
    barB.addEventListener('dragstart', function (e) { e.preventDefault(); });      /* à la souris, un lien se laisserait emporter */
    barB.addEventListener('pointerup', function (e) { lache(e, false); });
    barB.addEventListener('pointercancel', function (e) { lache(e, true); });
  }
  }
  /* Chargée depuis la balise <head>, la barre arrive avant que l'application ait monté sa page : on attend qu'elle
     y soit (15 s au plus), sinon la couleur de fond relevée serait fausse et la sortie des pages introuvable. */
  if (!HOTE) { demarre(); return; }
  (function attend(n) {
    if ((document.body && (document.getElementById('main-outlet-container') || !document.querySelector('gb-root'))) || n > 150) demarre();
    else setTimeout(function () { attend(n + 1); }, 100);
  })(0);
})();
