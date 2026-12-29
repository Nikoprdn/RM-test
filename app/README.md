# Application GoodBarber « TEST NICOLAS » — codes sur mesure

Sources des sections « Custom code » de l'application (copiées dans le back-office GoodBarber) :

- `accueil.html` — accueil (22 novembre), désormais la section Custom code « Accueil » (79622242), placée en tête ; la Home GoodBarber (widget 79601681, même code) est masquée. Pochette sur l'écran verrouillé : les 4 radios, puis « à la une » (voir plus bas ; jusqu'au 28 décembre : le sommaire Podcasts, Actualités, Jeux, Favoris) ; thème clair, page crème unie, la pochette floutée seulement dans la carte de la radio qui joue (piste D). Hauteur de la zone : 800 px. Navigation de l'appli : « Aucun menu », header général anthracite avec le logo blanc.
- `accueil.html` lit aussi `app-une.json` (site : derniers podcasts, dernières actualités, jeux — liste `JEUX` à remplir dans `rm-site/src/pages/app-une.json.js`) pour les cartes « à la une »
- `actualites.html` — section Custom code « Actualités » (**79849865**, adresse `actualites-1`), depuis le 29 décembre. Même présentation que l'ancienne section de GoodBarber (79601016, `actualites`, laissée en place sans lien, avec son flux `app-actus.xml`) : les quatre derniers articles à la une, qui se succèdent seuls toutes les 5 s (glisser le doigt pour passer de l'un à l'autre), puis la liste. L'article s'ouvre dans la page, par la droite ; commandes en verre sur la photo (retour, partager, A−, A+), le retour du téléphone referme l'article. Données : `app-actus.json` (30 derniers articles entiers, `rm-site/src/pages/app-actus.json.js`). Classes préfixées `ac-`. Le lecteur audio que le site glisse dans certains articles n'arrive pas jusqu'à l'application (il n'en reste qu'une vignette et le mot « play_arrow ») : la page retire ce reste ; pour faire entendre ces sons, il faudrait que `data.js` garde l'adresse du fichier. Vérifié dans l'aperçu réel le 29 décembre : arrivée directe sur `/manage/preview/`, `/podcasts-2`, `/actualites-1`, `/jeux` et le lecteur Monte-Carlo, barre présente partout ; article ouvert, retour par le bouton et par l'historique. Perdu par rapport à la section GoodBarber : le signet (Favoris n'a plus d'entrée) ; une notification GoodBarber vers un article ouvrirait encore l'ancienne section.
- **L'accueil du 28 décembre (maquette A, choisie par Nicolas parmi trois)** : « si nous avons les boutons en bas, nous n'avons plus besoin du menu en deuxième partie d'écran. Peut-être qu'il faut mettre en place un carousel avec des images, des opérations en cours, ou de Monaco ? » Le sommaire et le fil d'une ligne sont retirés. À leur place :
  - **« À la une »** (`.une`, `.uc`) : une grande carte par contenu du moment, photo plein cadre, voile sombre, étiquette, titre, repère. Quatre cartes : le jeu en cours quand il y en a un (point rouge, 8 s), sinon la dernière actualité ; la dernière émission ; une actualité ; le dernier mix. Les pochettes Ausha passent en 1400 px une fois la 400 affichée (Ausha ne sert que ces deux tailles). Un match sans photo affiche ses deux écussons. La carte prend la hauteur qui reste (118 à 310 px) ; sous 190 px, le titre tient en deux lignes (`.bas`).
  - **Défilement automatique** (demandé le 28 : « Je veux un défilement automatique ») : chaque carte reste 5,5 à 6 s après son arrivée, puis la suivante glisse (0,95 s, départ et arrivée en douceur) ; au bout, retour à la première. Il attend tant qu'on touche le rail et 2 s après, page cachée ; un glissé à la main relance l'attente. Rien si les animations sont réduites. Le rail est aimanté (scroll-snap), l'aimant est levé pendant le glissé automatique (`.va`).
  - **Le titre en cours au-dessus de la barre** (`.np` : pochette, titre, artiste, dans l'espace libre, quand une radio joue) : demandé le 28 décembre au matin, mis en ligne, puis retiré le jour même — « On annule cette fameuse ligne. » Il répétait le titre déjà écrit dans la ligne de la radio. Ne pas le reproposer.
  - **La ligne du jour : le trafic** (29 décembre, proposition A des maquettes « services » ; Nicolas : « Il faut la météo et l'état du trafic vers Monaco et depuis Monaco », « Je veux une solution facile pour le trafic »). Tout en haut de l'accueil, une ligne de texte et un filet (`.jr`) : vers Monaco le matin, depuis Monaco à partir de 13 h, un axe après l'autre toutes les 4,5 s (Nice par l'A8, la basse corniche, la moyenne corniche ; Menton ; Vintimille) avec son temps de trajet et un point vert, orange ou rouge (temps du moment rapporté au temps sans trafic : moins de 1,15, moins de 1,4, au-delà). Au toucher, on change de sens. Elle ne s'affiche que si le relevé a moins de 45 minutes : rien la nuit, pas de chiffre périmé.
    Données : `.github/workflows/trafic.yml` lance `.github/scripts/trafic.mjs`, qui interroge TomTom (secret `TOMTOM_KEY`, posé par Nicolas) et publie `trafic.json` sur la branche `data` ; l'application le lit sur raw.githubusercontent.com. Les téléphones n'appellent jamais TomTom. Quota gratuit : 20 000 calculs par mois ; rythme : 10 minutes aux heures de pointe, 30 minutes de 6 h à 21 h, soit environ 560 par jour. TomTom refuse plus de quelques appels par seconde : ils sont espacés de 0,4 s. L'A8 est tenue par un point de passage pris sur l'itinéraire lui-même, un par sens (un point posé au jugé imposait 4 km de détour).
    **La météo** (« Pour la météo prend celle de Monaco ») : à gauche de la ligne, pictogramme et température (le mot — Ensoleillé, Éclaircies, Averses… — à partir de 430 px de large). Source : MET Norway (`api.met.no`, Locationforecast), sans clé ni compte, libre de droits y compris pour un usage commercial, **à créditer** (CC BY 4.0) ; chaque appel s'identifie par son User-Agent. Relevée toutes les demi-heures, jour et nuit, par le même script ; affichée si elle a moins de 3 heures. Écartés : Open-Meteo (offre gratuite réservée au non commercial), Météo-France (compte à créer, données en grilles).
    **La position, version simple** (« Peut-on se dire que l'utilisateur peut être géolocalisé ? en demandant ? », puis « ça marche pour le trafic version simple ») : la flèche au bout de la ligne. On ne demande qu'à ce toucher-là (fenêtre du navigateur). Dans Monaco (moins de 3 km), la ligne passe aux départs ; ailleurs, elle ne garde que le point de départ le plus proche (Nice, Menton, Vintimille, à moins de 30 km) ; plus loin, rien ne change. Tout se calcule dans le téléphone, rien n'est envoyé, aucune requête TomTom de plus. Le choix est retenu (`rmGeo`) et relu sans rien redemander si l'autorisation tient toujours. Écartée pour l'instant : la version « de porte à porte », qui coûterait une requête TomTom par ouverture et demanderait un serveur.
    Les libellés : « De Nice, A8 » vers Monaco, « Vers Nice, A8 » depuis Monaco (les libellés longs ne tenaient pas à côté de la météo sur 393 px).
    Reste à faire : la page de détail « Monaco pratique » des maquettes, et le crédit visible des sources (TomTom, MET Norway).
    Piège rencontré, encore : `i.r` pour le point rouge héritait de `.r` (la ligne d'une radio) — d'où `.tro` / `.trr`.
  - **La barre sur toutes les pages (29 décembre, 12 h 46)** : « Je n'ai toujours pas la barre en bas sur toutes les pages. Je te rappelle que c'est notre seul et unique lieu de navigation. » Cause : la barre ne s'installe que lorsqu'une de nos pages la charge ; ouverte ou rechargée directement sur une page de GoodBarber (Actualités, un article — l'adresse de l'aperçu suit la page, `/manage/preview/actualites`), l'application n'en avait pas, et plus aucun moyen de naviguer. **Règle depuis : toutes les pages reliées à la barre sont les nôtres**, et chacune charge `app-barre.js`. Actualités est donc refaite en page sur mesure (`actualites.html`, voir plus bas). Essayé sans succès : faire charger la barre par l'application elle-même depuis back-office › Paramètres › Balise HEAD — GoodBarber n'enregistre pas la modification du champ, même pour une balise sans effet (application en période d'essai, en StandBy) ; à retenter si l'abonnement est activé (`<script src="https://nikoprdn.github.io/RM-test/app-barre.js?hote=1" data-host="1" defer></script>`, le fichier sait déjà démarrer ainsi : il attend `#main-outlet-container`). Le mode de menu « Custom Code » de GoodBarber n'est pas une barre permanente (il s'ouvre par un bouton de l'en-tête). Contrôle à refaire après toute retouche : ouvrir l'aperçu **directement** sur `/manage/preview/`, `/podcasts-2`, `/actualites-1`, `/jeux` et un lecteur — la barre doit y être. Banc d'essai : `tour.cjs`, `actus.cjs`, `tete.cjs`.
  - **Piège des transitions (29 décembre)** : la feuille de GoodBarber porte `:root{view-transition-name:none}`. Tant que `app-barre.js` ne remettait pas `view-transition-name:root` pendant un passage, la page n'était pas prise dans la transition : seules la barre et la zone de titre se fondaient, et la page changeait d'un coup. Le glissement annoncé le 28 décembre n'a donc jamais joué dans l'aperçu réel avant le 29 à 11 h ; il n'avait été regardé que sur le banc d'essai. Contrôle à refaire après toute retouche : pendant un passage, `document.getAnimations()` doit lister `::view-transition-old(root)` et `::view-transition-new(root)`. À ajouter au banc d'essai (`hote.html`) : la même règle `:root{view-transition-name:none}`, pour qu'il se comporte comme l'application.
  - **Sans le petit logo en haut** (29 décembre : « Je me demande si ça sert à quelque chose de garder le petit logo en début de page. Tu peux l'enlever. ») : GoodBarber n'a aucun réglage pour retirer la zone de titre (Mon app › Structure › Header : hauteur, logo, fond, disparition au défilement — rien pour la masquer). C'est donc `app-barre.js` qui la masque sur l'accueil, dans la fenêtre de l'application (classe `rmb-sanstete` sur `<html>`, posée quand l'adresse est celle de l'accueil) : `.tbgl-header` n'est plus affichée et `.tbgl-main` commence à la ligne de grille `nav-top`. La carte à la une reprend la hauteur libérée (jusqu'à 350 px). Dans l'application native, où la barre vit dans chaque page, la zone de titre de GoodBarber reste : non vérifié sur iPhone.
  - La place de la barre du bas (108 px) est gardée par `.pg` seule : l'accueil annule celle que `app-barre.js` ajoute au corps de page (elle était comptée deux fois, 220 px).
  - Piège rencontré : la classe `.lg` existait déjà (le logo des lignes) et centrait les cartes aux titres longs — d'où `.long`. Vérifier une classe avant de l'ajouter.
  - Non retenues le 28 décembre : B « Monaco en grand » (une photo de Monaco plein cadre, l'opération dans un bandeau de verre) et C « deux à la fois » (deux cartes visibles).
- `jeux.html` — section « Jeux » (79620298), page d'attente
- `widget-liste.html` — ancien widget de l'accueil (la liste aux pochettes), remplacé par `accueil.html`
- `lecteur.html` — lecteur d'une radio (une section par radio, variable `RADIO`)
- `menu-univers-site.html` — menu « Nos univers »
- `podcasts.html` — section Custom code « Podcasts » (**79850141**, adresse `podcasts`) depuis le 29 décembre ; lit `app-podcasts.json`, publié par le site. Jusque-là (`menu-podcasts.html`) c'était la liste de la section Podcasts de GoodBarber (79503683, `podcasts-2`) refaite dans son studio d'extensions (`design-79503683-list-studio/`) : la page y vit dans le cadre d'une enveloppe, et sur le téléphone la barre n'y apparaissait pas (« Sur mobile, je n'ai pas la barre dans l'onglet podcast. »). L'ancienne section reste en place, sans lien, avec ses trois sous-sections. **Toute page reliée à la barre doit être une section « Custom code » ordinaire** (éditeur `content-<id>-html/`), pas une extension ni un gabarit de menu.

Le site ne les sert pas : ils ne servent qu'à garder une trace et à recharger le code dans GoodBarber.

## La barre du bas (`rm-site/public/app-barre.js`)

Une seule source, servie par le site : Accueil · Podcasts · [sigle] · Actualités · Jeux (depuis le 28 décembre : le sommaire de l'accueil est retiré, Actualités prend la place de Recherche dans la barre ; Recherche, Favoris et Réglages n'ont plus d'entrée — à décider avec Nicolas).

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
  GoodBarber (Recherche, Réglages, Favoris), et suit l'adresse pour marquer l'onglet. Mais seule une de nos pages
  l'installe : aucune page de GoodBarber ne doit être reliée à la barre (voir « La barre sur toutes les pages »).
- **Page seule dans sa fenêtre** (application native) : la barre se pose dans la page. Les pages de GoodBarber n'en
  ont donc pas : c'est pourquoi toutes les pages reliées à la barre sont les nôtres depuis le 29 décembre. Le menu
  « Custom Code » de GoodBarber (Mon app › Structure › Menu, aujourd'hui « Aucun menu ») s'ouvre par un bouton de
  l'en-tête : ce n'est pas une barre permanente. Seules les barres de GoodBarber (System TabBar, Floating TabBar…) le sont.
- Chargée par l'accueil, Jeux, Podcasts et les quatre lecteurs (`data-tab=""` pour les lecteurs).
- GoodBarber remet à zéro le bas du `body` des pages sur mesure (`body:not([data-gb-no-inset])`) : la place gardée
  sous les pages est posée en `!important` par la barre.
- Les lecteurs suivent le son partagé : une pause ou une reprise faite depuis la barre change aussi leur bouton.
