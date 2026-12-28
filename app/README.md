# Application GoodBarber « TEST NICOLAS » — codes sur mesure

Sources des sections « Custom code » de l'application (copiées dans le back-office GoodBarber) :

- `accueil.html` — accueil (22 novembre), désormais la section Custom code « Accueil » (79622242), placée en tête ; la Home GoodBarber (widget 79601681, même code) est masquée. Barre du lecteur en bas, pochette sur l'écran verrouillé : les 4 radios, puis le sommaire Podcasts, Actualités, Jeux, Favoris ; thème clair, page crème unie, la pochette floutée seulement dans la carte de la radio qui joue (piste D). Hauteur de la zone : 800 px. Navigation de l'appli : « Aucun menu », header général anthracite avec le logo blanc.
- `accueil.html` lit aussi `app-une.json` (site : derniers podcasts, dernières actualités, jeux — liste `JEUX` à remplir dans `rm-site/src/pages/app-une.json.js`) pour le fil qui défile
- `jeux.html` — section « Jeux » (79620298), page d'attente
- `widget-liste.html` — ancien widget de l'accueil (la liste aux pochettes), remplacé par `accueil.html`
- `lecteur.html` — lecteur d'une radio (une section par radio, variable `RADIO`)
- `menu-univers-site.html` — menu « Nos univers »
- `menu-podcasts.html` — menu « Podcasts » ; lit `app-podcasts.json`, publié par le site

Le site ne les sert pas : ils ne servent qu'à garder une trace et à recharger le code dans GoodBarber.

## La barre du bas (`rm-site/public/app-barre.js`)

Une seule source, servie par le site : Accueil · Recherche · [sigle] · Jeux · Podcasts.

**En Liquid Glass depuis le 26 décembre** (« Nous allons changer radicalement. Je veux que l'on prenne les
caractéristiques du dernier iOS. Je veux que la barre soit en Liquid Glass. Avec le sigle au milieu qui est le centre
de tout. »). Une capsule de verre flottante ; au centre, le sigle dans une lentille de verre plus grande que la barre,
autour de laquelle la barre s'ouvre en deux arcs concentriques. Le verre est clair sur une page claire, sombre sur une
page sombre (lecteurs, fiche d'un jeu) : la barre regarde le fond de la page juste au-dessus d'elle. Le contenu se
floute peu à peu en passant dessous. Le sigle reste le bouton de lecture (M rouge au repos, pause dans la couleur de la
radio). Non repris d'iOS : la barre qui se replie au défilement (elle doit rester visible partout). La version
précédente (barre blanche, sigle sans fond posé au-dessus) est au commit `33dfa70`.

Même jour, deuxième passe : la lentille prend « la même forme que le sigle » (carré arrondi concentrique, l'ouverture
de la barre suit) ; « le choix des onglets se fait en glissant » — la pastille de l'onglet actif glisse par ses deux
bords, passe derrière le sigle, et se laisse glisser au doigt le long de la barre (on y va en lâchant) ; la page
change avec une transition (sortie puis entrée en fondu, léger pas dans le sens du trajet ; classes `rmb-sort`,
`rmb-attend`, `rmb-entre` posées sur `<html>` de la fenêtre de l'application). Le glissé et la transition n'existent
que là où la barre vit dans la fenêtre de l'application (aperçu, version web) : dans une page seule, chaque onglet
reste un vrai lien.

28 décembre : « les pages se coupent les unes les autres » — le fondu est remplacé par un **défilement** fait avec
les transitions de vue du navigateur (`document.startViewTransition`, dans la fenêtre de l'application). L'image de
la page en place reste affichée jusqu'à ce que la suivante soit prête, puis elles se poussent (`rmb-s-d` / `rmb-s-g`
entre onglets, `rmb-s-av` en entrant dans une page, `rmb-s-ar` au retour, `rmb-s-f` simple fondu) ; la barre a son
propre calque (`view-transition-name`), et son verre se densifie le temps du passage (`.rmb.dense`), parce que
l'image que le navigateur prend d'elle n'a pas le flou de ce qui est derrière. Pour que l'image de la page en place soit prise *avant* que la page change, il faut retenir ce qui déclenche le
changement. Constats faits dans l'aperçu le 28 décembre :
- **les onglets de la barre** : c'est nous qui changeons l'adresse et prévenons l'application ;
- **les liens de nos pages** (`<a href="testnicolas://#!section=…">`) : GoodBarber les ouvre lui-même. Son script
  `GBJSTK.js`, présent dans chaque page sur mesure, écoute les clics sur la fenêtre de la page et envoie l'adresse du
  lien à l'application (`postMessage`), qui change de page aussitôt. La page (son exemplaire de `app-barre.js`) retient
  donc le clic en phase de capture, la fenêtre de l'application prend l'image (`__rmbEnchaine`), puis le clic est rejoué ;
- **la flèche de retour de GoodBarber** (`gb-navbar-back-button`) et **les liens de ses pages** (un article depuis une
  liste, `a[href]` interne) : l'application change la page dans la foulée du clic (routeur Angular, `replaceState` ou
  `pushState` puis remplacement du composant sous `#main-outlet-container`). Même méthode : le clic est retenu en
  capture sur le document de l'application, puis rejoué ;
- une navigation par script (`pushState` puis envoi d'un `popstate`, `history.back()`) : `window.dispatchEvent`,
  `history.back` et `history.go(-1)` sont enveloppés. Écouter `popstate` ne suffit pas : l'application l'écoute
  avant nous (les écouteurs de la fenêtre sont appelés dans l'ordre où ils ont été posés) ;
- le reste (une navigation que rien n'annonce) : l'arrivée de la nouvelle page est seulement adoucie (`rmb-a-av` /
  `rmb-a-ar` / `rmb-a-f`, posées quand le contenu de `#main-outlet-container` change).
Sans transitions de vue (vieux navigateur), il reste le fondu.

- **Aperçu et version web** : les pages sont des cadres dans la fenêtre de l'application. La première page sur mesure
  qui charge le fichier installe la barre *dans cette fenêtre* ; elle y reste sur toutes les pages, y compris celles de
  GoodBarber (Actualités, Recherche, Réglages, Favoris, articles), et suit l'adresse pour marquer l'onglet.
- **Page seule dans sa fenêtre** (application native) : la barre se pose dans la page. Les pages de GoodBarber n'en
  ont donc pas ; piste à essayer : le menu « Custom Code » (Mon app › Structure › Menu, aujourd'hui « Aucun menu »).
- Chargée par l'accueil, Jeux, Podcasts et les quatre lecteurs (`data-tab=""` pour les lecteurs).
- GoodBarber remet à zéro le bas du `body` des pages sur mesure (`body:not([data-gb-no-inset])`) : la place gardée
  sous les pages est posée en `!important` par la barre.
- Les lecteurs suivent le son partagé : une pause ou une reprise faite depuis la barre change aussi leur bouton.
