# Radio Monaco — prototype du site

Mémoire de travail du projet. À lire en entier avant toute modification : elle
contient les règles de travail, l'état du site, et surtout la liste de ce qui a
déjà été essayé et refusé.

---

## Règles de travail

- **Répondre en français.** Nicolas écrit en français, les messages de commit
  sont en français, les commentaires du code aussi.
- **Pousser soi-même toutes les modifications.** Consigne permanente de Nicolas :
  « À partir de maintenant, pousse toi-même toutes les modifications du site. »
  Donc : modifier, construire, vérifier en local, committer, pousser sur `main`,
  attendre que le workflow « Site Radio Monaco » passe au vert, puis vérifier en
  ligne. Ne pas demander l'autorisation à chaque fois.
- **Ne toucher qu'à ce qui est demandé.** Une refonte de la page Podcasts ne
  justifie pas de refaire l'accueil. Déborder a déjà cassé le site une fois.
- **Vérifier avant de pousser.** Construire avec les bouchons, rendre la page
  avec Playwright, regarder la capture. Un rendu non regardé est un rendu non
  vérifié.
- **Exigence de finition.** Nicolas veut du premium et rejette tout ce qui fait
  encombré, bon marché ou « trop IA ». Il préfère une idée ferme à quatre
  variantes molles — mais quand il demande des propositions, il en veut
  plusieurs, **montées en maquette et rendues en image**, pas décrites.

---

## Le site

Prototype du futur site de Radio Monaco, webradio monégasque.
Dépôt `Nikoprdn/RM-test`, site dans `rm-site/`, publié sur GitHub Pages :
`https://nikoprdn.github.io/RM-test/`.

### Pile technique

- **Astro 5**, sortie statique, `ClientRouter` (transitions de vue).
  Pas de base de données, pas de PHP.
- Scripts : `src/scripts/player.js` (le lecteur), `site.js` (en-tête,
  magnétisme du défilement), `home.js` (rubriques de l'accueil et des pages).
- Styles : `public/styles/site.css` puis `layout.css`. **`layout.css` est chargée
  en dernier et gagne.** Elle a beaucoup grossi : avant d'ajouter une classe,
  vérifier qu'elle n'existe pas déjà (`.pzr`, `.pzc`, `.pzt` existaient déjà et
  ont écrasé une refonte entière de la rubrique Podcasts — d'où le préfixe
  `.pod-`).

### Données

| Source | Usage |
|---|---|
| WordPress REST `radio-monaco.com/wp-json/wp/v2/` | actualités, équipe, émissions, pages |
| Pro Radio `/wp-json/proradio/v1/schedule-today-full` et `/schedule` | programme du jour, grille de la semaine, créneaux des DJs |
| Ausha (3 flux RSS) | podcasts : `emissions`, `mixdj`, `horoscope` |
| Infomaniak Icecast `.xspf` + `metadata-all-cover` | titres en cours et historique des 4 webradios |
| iTunes Search | pochettes manquantes |

`src/pages/app-podcasts.json.js` publie `app-podcasts.json` (émissions et 12 derniers
épisodes) pour la page Podcasts de l'application GoodBarber, qui ne peut pas lire les flux
Ausha (pas de CORS). Sources des codes sur mesure de l'application : dossier `app/`.

`src/lib/data.js` mémorise chaque réponse WordPress dans `.wp-cache/` : si
WordPress tombe, la construction réutilise la dernière version connue au lieu
d'échouer. `.github/workflows/patch-live.yml` permet de republier l'artefact en
ligne avec des changements structurels greffés, si WordPress reste injoignable.

### Construction et mise en ligne

- Workflow `.github/workflows/ig-token.yml` : entretient le secret `IG_TOKEN` tous les
  lundis (un jeton Instagram vaut 60 jours, chaque rafraîchissement le repart pour 60).
  Avec le secret `GH_PAT`, il réécrit `IG_TOKEN` lui-même ; sans lui, il vérifie seulement
  que le jeton répond et ouvre une issue quand ce n'est plus le cas. Le jeton est masqué
  dans les journaux.
- Workflow `.github/workflows/deploy.yml` : à chaque poussée, toutes les heures
  (`7 * * * *`), à la demande, et sur `repository_dispatch: wp-publish`.
- Variables : `SITE_URL=https://nikoprdn.github.io`, `BASE_PATH=/RM-test`,
  `INDEXABLE=0`, plus `IG_FEED_URL` / `IG_TOKEN`.
- Les images vivent dans `assets/` à la racine et sont copiées dans
  `rm-site/public/assets/` par le workflow (`cp -r` : `assets/charte/` est un
  sous-dossier). **En local, penser à `cp -r ../assets/* public/assets/` après
  avoir ajouté une image**, sinon elle manque au rendu.

### Essais en local

Le conteneur ne peut joindre ni `radio-monaco.com` ni `nikoprdn.github.io`
(filtrage de sortie). Donc :

```bash
cd rm-site
RM_FIXTURES=1 SITE_URL=https://nikoprdn.github.io BASE_PATH=/RM-test npm run build
```

puis servir `dist/` sous `/RM-test` avec un petit serveur Node et rendre la page
avec Playwright (`/opt/npm-tools/node_modules/playwright`), en interceptant les
images Ausha et WordPress par des photos locales. Les scripts d'essai vivent
dans le dossier de travail temporaire de la session.

La vérification en ligne passe par le panneau navigateur relié à l'ordinateur de
Nicolas (`mcp__remote-devices__Claude_Browser__*`) ; il n'est pas toujours
connecté. Quand il ne l'est pas : le dire, et s'en tenir au rendu local.

---

## Charte

**La charte officielle est importée dans le dépôt : lire `charte/README.md`**
(brand book 2023 V6.6, pages clés dans `charte/pages/`). Fichiers de marque dans
`assets/charte/` : logos et sigles SVG des 7 déclinaisons, PNG @3x, motif rouge.
Source : Dropbox `Radio Monaco/CHARTE GRAPHIQUE RM/`.

- Couleurs officielles (variables `--rm-*` dans `site.css`) : rouge Monte-Carlo
  `#E4032E` · bleu New York `#005EA1` · orange Mix DJ `#F59C00` · vert Feel Good
  `#93C01F` · violet Night Mood `#8A5AA1`, chacune avec sa teinte foncée ;
  noir `#000000` (« radio ») et anthracite `#37333E` (« monaco »).
- Couleurs propres au site, hors charte : crème `#F6F3EE` · encre `#141218` ·
  gris `#6A6570` (variables `--bg`, `--ink`, `--muted` de `layout.css`) ·
  horoscope bleu `#2B4C7E`. Ne pas les remplacer sans l'accord de Nicolas.
- **Le violet est réservé à Night Mood.**
- Zone de protection du logo : un carré N tout autour, rien dedans.
- Typographie **Barlow**, auto-hébergée, les 18 styles (100 à 900, droits et
  italiques). Le logo utilise Regular, Bold et ExtraBold (800).
- Logos des radios : versions couleur en 1175 px, `assets/wr-*-rgb.png`,
  fabriquées par `rm-site/scripts/make-logos.py` à partir des fichiers de marque.
  Les SVG officiels de `assets/charte/` sont désormais la meilleure source.

### Direction artistique (validée par Nicolas le 16 novembre 2026)

- **Couleur retenue** : au repos, les grandes images sont légèrement désaturées,
  proches de la couleur naturelle (`--rm-repos` dans `layout.css`, `grayscale(.3)`).
  Le noir et blanc pur a été jugé « trop triste », et une désaturation plus forte
  (`grayscale(.62)`) trop éloignée du naturel.
- **Au survol, la couleur revient** (au toucher sur mobile), en fondu
  (`--rm-survol`). Les deux filtres ont la même liste de fonctions pour que le
  fondu marche. La tonalité rouge au survol a été essayée : « horrible », refusée.
  Le liseré rouge au survol aussi, non retenu.
- **Le rouge est un signal** (direct, lecture, élément actif), pas un fond.
- **Ouverture de l'accueil : les quatre photos de Monaco d'origine, entières et
  sans filtre** (volonté du propriétaire de la radio : des images de Monaco).
  Essayé et refusé le 16 novembre : le studio en ouverture ; des recadrages hauts
  qui sortaient le port (« horrible, on ne voit plus rien ») ; la couleur retenue
  sur l'ouverture. Ne pas recadrer ni assombrir ces photos. Pas de compteur
  « 01 / 04 » sous la légende (retiré à sa demande). Le port y apparaît :
  la règle « pas de photo de bateau » ne s'applique pas à l'ouverture tant que
  le propriétaire n'a pas fourni d'autres photos de Monaco.
- **Pas de surtitre au-dessus des titres de rubrique** (17 novembre) : la petite
  ligne « — NOS RADIOS » (trait rouge, petites capitales espacées, qui répétait le
  titre) faisait « trop IA ». Retirée partout ; le grand titre porte seul la rubrique.
  Non retenus : chiffre romain à la manière du brand book (« I. NOS RADIOS »),
  surtitre en phrase utile (« ● 4 radios en direct »). Les étiquettes des cartes
  (Chronique, Mix DJ, L'intégrale) restent.
- Pas encore traité : les volets « Nos radios » et les autres pages.

### Ce qui « sent l'IA », et les sept effets (13 décembre 2026)

Nicolas a envoyé deux reels Instagram et demandé qu'on s'y conforme.

**« 20 signes que ton site a été fait avec l'IA »** (@anna.juery). Relevé sur le site :
flèches sur les boutons, points médians, surtitres, fonds crème, tout en cartes,
rond qui clignote, halo flou, pastilles, apparition au scroll, chiffres figés.
Ce qui a été corrigé : les **flèches décoratives** des liens « voir tout », les pastilles
rondes à flèche (`.feat-go`, la flèche de `.pod-t-p`) et les chevrons `›` des titres de
rails ; les **points médians employés comme ponctuation** (« En ce moment, encore 12 min »,
« Hier à 14 h », « En écoute sur Monte-Carlo ») ; la **numérotation 01 / 02 / 03** du menu
mobile ; les **plages horaires** passées de `9h → 10h` à `9h – 10h` ; les **chiffres
Instagram** (voir plus bas).
Ce qui a été gardé, et pourquoi : les flèches de **navigation** (suivant/précédent,
pagination) et le chevron d'ouverture de la pastille du jour, qui sont des commandes ;
les points médians qui séparent deux **métadonnées** (« Direct · Monte-Carlo »,
« 12 déc · 23 min »), qui portent de l'information ; le **point rouge qui pulse**, qui
signale un direct réel lu sur le flux Icecast ; le **flou**, demandé explicitement
(« liquid glass ») ; les **cartes** et les **pastilles**, qui mènent à de vrais contenus ;
le **fond crème**, qui est la couleur du site et ne change pas sans l'accord de Nicolas.
Les deux vidéos se contredisent sur l'apparition au scroll : la première la condamne,
la seconde la vend. On la garde — elle est tenue par `animation-timeline: view()`, donc
pilotée par le défilement, et elle s'éteint en animations réduites.

**« 500 € vs 20 000 € : les 7 effets »** (@alexanderteghunian) : transitions entre
sections, transitions entre pages, parallaxe, animations au scroll, réaction à la souris,
photos et vidéos, micro-animations. Six étaient déjà en place (magnétisme et `data-reveal` ;
`ClientRouter` avec lecteur et en-tête persistants ; `.plx` et `.hpx` ; la vidéo du logo
en ouverture ; vu-mètre et pulsations). **Ajouté le 13 décembre : la réaction à la souris**
— `.rm-lueur`, un voile clair calé sur la position du pointeur (`--mx` / `--my` posés par
`site.js`) sur les volets radios et DJ. Rien n'est déplacé, donc aucun cadrage ne bouge ;
éteint au doigt et en animations réduites. Pas de parallaxe sur les quatre photos
d'ouverture : Nicolas les veut entières.

**Les chiffres Instagram ne mentent plus.** `IG_PROFILE` porte une date de relevé
(`releve`) ; `social.js` calcule `compteurs`, et l'accueil n'affiche les trois nombres que
s'ils viennent de l'API ou si le relevé a moins de 45 jours. Relevé du 13 décembre :
219 publications, 19 400 abonnés, 451 abonnements.

### Les transitions qui servent (20 décembre 2026)

Troisième reel envoyé par Nicolas : **« 10 transitions que l'IA ne te fera jamais »**
(@nelsonlouiis) — interrupteur écrasé, maintenir pour confirmer, bouton magnétique, onglet
glissant, chargement qui passe le relais, bouton qui devient une barre, menu qui sait d'où
il vient, recherche qui s'ouvre, inclinaison selon la vitesse, cœur liquide. Demande de
Nicolas : « appliquer ces méthodes pour rendre notre site plus facile à utiliser ».

Quatre retenues, parce qu'elles disent quelque chose à l'auditeur :
- **Le panneau sort du bouton cliqué.** Le studio du lecteur s'ouvre depuis la capsule
  (`player.js` pose `--ox` / `--oy` sur `#stu` au clic, le CSS s'en sert comme
  `transform-origin`) ; la liste des podcasts du jour sort de sa pastille
  (`transform-origin:top center`). On sait d'où vient ce qui s'ouvre, et où ça se refermera.
- **Le bouton de lecture devient la progression.** Sur la carte ou la ligne de l'épisode en
  cours, un anneau rouge se remplit autour du bouton : on voit où on en est sans ouvrir le
  lecteur. `player.js` pose `--p` sur les `[data-epid].on` à chaque `rm:time`, le CSS en fait
  un `conic-gradient` masqué en anneau. La liste des boutons n'est reprise qu'au changement
  d'état ou de page, pas à chaque seconde.
- **Le trait du menu glisse par ses deux bords.** `.nav .ind` passe de `transform`+`width`
  (1 s, d'un bloc) à `left` / `right` avec deux durées (0,4 s et 0,6 s selon le sens) : le
  bord qui mène devance celui qui suit, le trait s'étire pendant le trajet puis se repose.
  Mesuré : 81,6 px à mi-course pour 64,9 px au repos.
- **Les images prennent le relais du chargement.** Une vignette qui n'est pas encore là voit
  son emplacement respirer (`img.att`), puis l'image s'y substitue en fondu (`img.vu`). Une
  image déjà en cache s'affiche d'emblée : pas de clignotement sur une page revisitée. La
  mosaïque de la Playlist et les diaporamas sont laissés de côté, ils ont leur animation.

Écartées, et pourquoi : l'interrupteur écrasé, le bouton magnétique, l'inclinaison selon la
vitesse, le cœur liquide — de l'amusement, et on venait de nettoyer le site de ses tics le
13 décembre. « Maintenir pour confirmer » ne sert à rien ici : le site ne détruit rien.
« La recherche qui s'ouvre » non plus : celle des Podcasts est déjà ouverte et utile telle quelle.

---

## L'application (GoodBarber, TEST NICOLAS)

Sources des pages sur mesure et notes de fonctionnement : `app/README.md`. **Direction donnée par Nicolas le
26 décembre : « prendre les caractéristiques du dernier iOS »** — la barre du bas est en Liquid Glass, avec le sigle
au centre, « le centre de tout » (`rm-site/public/app-barre.js`). Elle doit rester sur toutes les pages, au premier
plan (consigne du 25 décembre) : pas de barre qui se replie au défilement. Le bouton central a « la même forme que
le sigle » (carré arrondi, concentrique). Demandé le même jour : « le choix des onglets se fait en glissant, et
affiche la page de manière smooth avec une belle transition » — la pastille de verre glisse d'un onglet à l'autre
(et se laisse glisser au doigt). Sobre : ni rebond, ni flou. Le premier fondu (la page s'efface, un blanc, la
suivante apparaît) a été jugé trop coupé le 28 décembre : « Les pages se coupent les unes les autres. Pouvons-nous
avoir un défilement ou un enchaînement plus doux ? » Depuis, **les pages défilent** (transitions de vue du
navigateur) : l'ancienne reste à l'écran jusqu'à ce que la nouvelle soit prête, puis l'une pousse l'autre, la barre
restant fixe — en bande d'un onglet à l'autre, par la droite quand on entre dans une page, et retour inverse.
Les autres animations décoratives restent refusées (voir plus bas).

**L'accueil de l'application, depuis le 28 décembre** (maquette A, choisie par Nicolas parmi trois rendues en image) :
les quatre radios, puis « à la une » — une grande carte photo par contenu du moment (jeu en cours, dernière émission,
actualité, dernier mix), qui défile seule (« Je veux un défilement automatique »). Le titre en cours dans l'espace
libre au-dessus de la barre a été mis en ligne le même jour puis retiré (« On annule cette fameuse ligne ») : il
répétait le titre de la ligne de la radio. Le sommaire (Podcasts, Actualités, Jeux, Favoris) est retiré : « si nous avons les boutons en bas, nous
n'avons plus besoin du menu ». La barre porte donc Accueil · Podcasts · [sigle] · Actualités · Jeux. Détails et pièges :
`app/README.md`. Non retenues : B « Monaco en grand », C « deux cartes à la fois ».
Le 29 décembre, le petit logo du haut de l'accueil est retiré à sa demande (« Tu peux l'enlever ») : la zone de titre de
GoodBarber est masquée sur l'accueil par `app-barre.js` (aperçu et version web ; GoodBarber n'a pas de réglage pour ça).
Le même jour, l'application devient aussi « de service » : en haut de l'accueil, la ligne du trafic vers et depuis Monaco
(temps de trajet TomTom, relevés par `.github/workflows/trafic.yml`, publiés sur la branche `data`), avec la météo de
Monaco (« Pour la météo prend celle de Monaco » ; MET Norway, sans compte) et la flèche de position (« ça marche pour le
trafic version simple » : le téléphone retient le point de départ le plus proche, la position ne quitte pas l'appareil).
Reste la page de détail, et le crédit des sources à afficher (TomTom, MET Norway). Voir `app/README.md`.
**Mis en sommeil le 29 décembre à 10 h** (« Reprenons le chantier météo et trafic plus tard. Cache-le pour l'instant. ») :
la ligne est écrite mais éteinte (`SERVICE = false` dans `app/accueil.html`), les relevés planifiés sont en commentaire.
Ne pas la rallumer sans qu'il le demande.
Dans l'aperçu du back-office, `app-barre.js` réduit le téléphone simulé pour qu'il tienne dans la fenêtre : sans cela sa
barre tombait sous le bord, et Nicolas a rappelé deux fois qu'elle doit « rester en premier plan de toutes les pages ».
Transitions (même jour, « encore mieux », « très agréable à utiliser ») : départ plus tôt, 0,44 s, et la zone de titre
garde sa place en se fondant au lieu de glisser avec la page.
**Piège découvert le 29 décembre à 11 h** : la feuille de GoodBarber porte `:root{view-transition-name:none}`, donc la page
n'était pas prise dans la transition — seules la barre et la zone de titre se fondaient, la page changeait d'un coup. Le
glissement annoncé le 28 n'avait été regardé que sur le banc d'essai. `app-barre.js` remet `view-transition-name:root` le
temps du passage. Contrôle obligatoire dans l'aperçu réel après toute retouche des transitions : `::view-transition-old(root)`
et `::view-transition-new(root)` doivent figurer dans `document.getAnimations()`, et leur `transform` doit bouger (mesuré :
l'ancienne page part de 0 à −437 px, la nouvelle arrive de +329 à +3 px en 0,35 s, sur un écran de 440 px).
**Toutes les pages reliées à la barre sont les nôtres (29 décembre, 12 h 46)** : « Je n'ai toujours pas la barre en bas sur
toutes les pages. Je te rappelle que c'est notre seul et unique lieu de navigation. » La barre ne s'installe que lorsqu'une
de nos pages la charge : ouverte ou rechargée directement sur une page de GoodBarber (Actualités, un article — l'adresse de
l'aperçu suit la page, donc « recharger l'aperçu » suffisait), l'application n'en avait pas, et plus aucun moyen de naviguer.
**Actualités est donc refaite en page sur mesure** (`app/actualites.html`, section 79849865, adresse `actualites-1`), articles
compris, avec la présentation de l'ancienne section (à la une qui défile, puis la liste). L'ancienne section (79601016) reste
en place, sans lien. **Ne jamais relier la barre, ni une de nos pages, à une page de GoodBarber.** Contrôle obligatoire après
toute retouche : ouvrir l'aperçu **directement** sur chaque page de la barre et sur un lecteur — la barre doit y être sans
passer par l'accueil. Essayé sans succès : faire charger `app-barre.js` par l'application depuis Paramètres › Balise HEAD
(GoodBarber n'enregistre pas le champ, même pour une balise sans effet ; application en période d'essai, en StandBy — à
retenter si l'abonnement est activé). Non vérifié : l'application native sur iPhone (attendu : barre sur toutes nos pages).
**Et toutes sont des sections « Custom code » ordinaires (29 décembre, 13 h 59)** : « Sur mobile, je n'ai pas la barre dans
l'onglet podcast. » Podcasts était la seule page de la barre d'un autre genre : la liste de la section Podcasts de GoodBarber,
refaite dans son studio d'extensions, donc posée dans le cadre d'une enveloppe — et la barre allait s'installer dans cette
enveloppe (toute fenêtre parente lisible faisait l'affaire). Deux corrections : `app-barre.js` ne s'installe plus que dans la
fenêtre de l'application GoodBarber (`gb-root`), sinon la page garde sa barre ; et Podcasts devient une section Custom code
(`app/podcasts.html`, section 79850141, adresse `podcasts` ; l'ancienne, 79503683, reste en place sans lien). Sections de la
barre : Accueil 79622242, Podcasts 79850141, Actualités 79849865, Jeux 79620298. Le téléphone de Nicolas n'est pas visible
d'ici : ce qui s'y passe ne se vérifie que par lui. Le plus proche, à refaire après toute retouche : ouvrir chaque page seule,
`https://testnicolas.goodbarber.app/apiv3/section/<id>/index.html` — la barre doit s'y poser d'elle-même.

---

## Le lecteur ne cache rien (consigne du 17 novembre)

« Toujours veiller que le lecteur ne cache pas des contenus » et « calibrer toutes
les pages pour que l'affichage soit propre, et ne dépasse pas ». La capsule flotte
à 16 px du bas et fait 64 px : la zone à garder libre est `--dock-zone`
(96 px + zone de sécurité, `layout.css`). Chaque écran posé (haut de page, rubrique
aimantée) finit au-dessus :
- `data-dock-fit` sur un bloc (`site.js`) lui donne `--dock-fit`, la hauteur dont
  il dispose jusqu'à la capsule une fois sa rubrique posée, et `.dock-tight` sous
  260 px. Utilisé par la diapositive du Programme (version serrée : sans la
  description), la carte « à la une » des Actualités (serrée : sans le résumé),
  la photo de Nos équipes, les cartes mobiles des DJs et des radios.
- Rails du haut de Podcasts : `fitDuo` (`home.js`) prend une carte de plus par
  rail (au plus deux) si le texte finirait sous la capsule. Le bandeau ne réserve
  plus 84 px vides en haut (il commence sous l'en-tête collant).
- Volets Nos radios et DJ sets : hauteur minimale abaissée, contenu ancré au-dessus
  de `--dock-zone`.
- Ce qui reste admis : le début de la rubrique suivante qui affleure sous la
  capsule, et le défilement normal des longues pages (listes, articles) ; le bas
  de chaque page garde 96 px libres.
- Contrôle : `audit.cjs` (dossier de travail) — 16 pages × 7 tailles, débordement
  horizontal et textes sous la capsule aux arrêts aimantés. Aucun débordement.

## État des rubriques

**Accueil** — héros photo, puis les rubriques. Le défilement est aimanté : les
sections marquées `data-snap` sont les points d'arrêt, `data-full` règle le
décalage sous l'en-tête. **Ne jamais envelopper une rubrique dans un conteneur :
le magnétisme cherche les sections elles-mêmes.** Et se méfier de
`scrollIntoView` dans une rubrique : il fait remonter toute la page.

**Nos radios** (`Univers.astro`, accueil et `/nos-radios/`) — quatre volets
photo. Replié : le logo couleur, « En direct » et l'information locale, puis la
pochette du titre en cours avec le morceau et l'artiste à sa droite. Déplié :
les trois derniers disques, chacun légendé.

**Podcasts** (`Podcasts.astro`, accueil et `/podcasts/`) — modèle Radioplayer en
version photo : bandeau de la régie avec la recherche en verre dépoli, puis des
deux rails côte à côte, **les derniers épisodes à gauche et les derniers mixs à
droite** (20 chacun ; l'un sous l'autre sur mobile), puis les rails par univers
(Le Morning & les chroniques, compté en « chroniques » et non en « émissions » ;
100 % Mix DJ). Leurs cartes ont la même présentation que celles du haut : surtitre
« Chronique » (rouge ; « L’intégrale » pour Le Morning (le replay intégral), « Horoscope » pour Les Étoilés)
ou « Mix DJ » (orange), le nom de l'émission en gras, puis la description ou le nom
du DJ (sans « by »). **Rails équilibrés, rien ne dépasse** :
la largeur des cartes se calcule pour qu'un nombre entier remplisse exactement le
rail (`--n` dans `layout.css` : 4 par rail du haut et 8 par rail du bas sur
ordinateur, 3 et 6 entre 901 et 1 199 px, 2 sur mobile) ; sous l'image, **même présentation que les fiches d'émissions** (validée par
Nicolas) : la chronique en surtitre (petites capitales espacées, dans la couleur
de l'émission), le titre de l'épisode en gras, puis depuis quand il est publié,
toujours en relatif (« Il y a 3 jours », « Il y a 2 semaines »). **Les deux rails du haut défilent seuls, carte par carte** (toutes les 4 s,
glissé doux ; `data-rail-auto`, `home.js`) pour que les vignettes restent
entières : un défilement continu (28 px/s puis 12 px/s) laissait une carte coupée
et a été jugé trop rapide. Arrêt au survol, au toucher, au clavier, pendant une
recherche, hors écran ; au bout, retour au début.
Sur les écrans peu hauts (≤ 820 px), le bandeau se resserre pour que ces rails
tiennent en entier dans le premier écran (vérifié en 1 288 × 663, l'écran de Nicolas).
« Podcasts à la une » (deux grandes cartes) a été retiré à sa demande.
**Les thématiques** (17 novembre) : sous la recherche du bandeau (accueil et page
Podcasts), une ligne de pastilles en verre, une par émission ou chronique (Le Morning,
L'Écho du Rocher, Switch On, Le Feed, L'Agenda…, pas les mixs), chacune vers sa page.
Une seule ligne dès 1 180 px, deux en dessous, défilement au doigt sur mobile (`.pod-th`).
**Pastille « les podcasts du jour »** (page `/podcasts/` seulement, `.pod-n`,
choix N1 de Nicolas le 17 novembre) : une ligne en verre sous la recherche, avec
trois vignettes, un point rouge et « 4 nouveaux podcasts ajoutés aujourd'hui »
(sinon « hier », « récemment »). Au clic, la liste de tous ces épisodes se pose
par-dessus la page (menu déroulant ; sa hauteur s'adapte à la place jusqu'à la
capsule du lecteur, puis elle défile) ; Échap ou un clic ailleurs la referme. Le tri
par jour se fait dans le navigateur. Refusé avant : la carte en verre flottant à
droite du bandeau ; non retenus : bandeau en pied, pile de notifications, ligne
éditoriale. **Recherche sélectionnée** : anneau rouge arrondi (choix S4) à la
place du contour rectangulaire général du site ; non retenus : halo clair, pilule
blanche, trait rouge. La recherche filtre vraiment, sur le
nom de l'émission, son sous-titre, le titre de l'épisode et le nom du rail.

**Pages d'émission** (`/podcasts/<émission>/`, `[show].astro`, classes `.shw-*`) —
piste B « le studio », choisie par Nicolas le 17 novembre (non retenues : A pochette
sur fond crème avec carte du dernier épisode, C grand bloc dans la couleur de
l'émission). Bandeau sombre : pochette floutée en fond, pochette nette, retour « Tous
les podcasts », étiquette (Chronique, L'intégrale, Horoscope, Mix DJ), nom, sous-titre,
repères (rythme déduit des dates de publication, durée moyenne, dernier épisode en
relatif), « Écouter le dernier épisode ». Puis tous les épisodes en lignes (vignette,
titre, description sur une ligne, date relative, durée, lecture ; l'épisode en cours
passe en rouge), puis « Les autres chroniques » / « Les autres mixs » en pastilles.
Attention : dans le préambule d'un `.astro`, un gabarit `${…}` contenant `>` a fait
dupliquer `getStaticPaths` par le compilateur (« Unexpected export ») : l'éviter.

**Sur nos réseaux** (accueil, `#reseaux`, classes `.igc-*`) — piste G « les colonnes »,
choisie par Nicolas le 17 novembre parmi huit maquettes (A téléphone, B planche,
C pile, D mur vivant, E la une, F profil, G colonnes, H stories). Texte fixe à
gauche (abonnés, phrase, bouton du compte) ; à droite, trois colonnes de reels qui
montent lentement (≈ 8 à 10 px/s, chacune à sa vitesse), en boucle, arrêt au survol,
au clavier, hors écran et si les animations sont réduites. Rubrique `data-full` :
elle occupe l'écran sous l'en-tête et s'arrête au-dessus du lecteur. Reels
distribués en alternance entre colonnes (au moins trois par colonne). Mobile :
deux colonnes sous le texte.
**Côté texte : le profil Instagram** (piste A, choisie le 18 novembre ; non retenues :
B la story en fond sombre, C le rond seul à côté du titre) — classes `.igp-*`. Rond
du compte avec le sigle blanc sur rouge ; nom, « Radio Monaco », publications, abonnés,
abonnements, la bio du compte, « Suivre », puis les 10 stories à la une du compte
(titres et adresses réels, images prises dans nos visuels faute d'accès par l'API ;
réglage dans `IG_PROFILE`, `src/lib/social.js`). Le rond porte l'anneau rouge et orange
et « Nouvelle story » tant qu'une story est en ligne : il faut `IG_TOKEN` (API
Instagram) pour lire `me/stories` à chaque construction ; `home.js` éteint le rond 24 h
après la publication. Sans jeton : chiffres relevés à la main (219 publications,
19 400 abonnés, 451 abonnements au 13 décembre) et rond gris — et ces trois nombres
disparaissent d'eux-mêmes passé 45 jours de relevé, plutôt que de dater en silence.

**Le lecteur** (`Player.astro` + `player.js`) — une capsule en bas de page, et un
**studio** en plein écran qui s'ouvre en cliquant le titre : photos de la régie
qui se succèdent en fondu, pochette en grand, progression, −15 / +30 s,
« Aléatoire », et à droite deux dossiers : **Les directs** (les 4 webradios) et
**Les podcasts** (les 30 derniers épisodes). Le studio voyage avec le lecteur
d'une page à l'autre (`transition:persist`).

**Programme** (`/programmes/`) — le jour en diapositives plein cadre, frise des
heures, émission en cours mise en avant, relue toutes les 30 s.

**DJ sets** (`/djs/`) — volets photo, jour et heure en haut, nom à la verticale,
le volet survolé s'ouvre. **Chaque photo a son point de cadrage** (`FOCUS` dans
`DJSets.astro`, position du visage en % de la largeur) pour que le DJ reste centré
dans un volet rétracté ; duos : le premier visage ; volet ouvert : retour au centre
en douceur. Ordinateur seulement. Un nouveau DJ reste centré à 50 % : relever son
point de cadrage. La photo de Be My Guest est une silhouette noire en paysage :
elle reste sombre, à remplacer.

**Playlist** (`/playlist/`) — deux univers (The Sound of Monte-Carlo, Night Mood),
mosaïque de pochettes en fond, bascule par onglets.

---

## Ce qui a été essayé et refusé

À ne pas reproposer sans raison nouvelle.

- **Application, animations « de 2026 »** (25 décembre) : toucher à ressort et rebond, onde
  colorée sur les boutons de lecture, arrivée des pages avec flou qui se dissipe, page qui recule
  au départ, pastille de la barre du bas qui glisse d'un onglet à l'autre, icône qui saute, halo
  qui respire et arc d'attente autour du bouton central, pochette du lecteur qui recule en pause.
  Mis en ligne puis « Je n'aime pas du tout », tout retiré. La barre du bas elle-même est gardée.
  Le 26 décembre, Nicolas a lui-même redemandé la pastille qui glisse et une transition de page, avec la barre en
  Liquid Glass (voir « L'application ») : ces deux-là sont revenues, en version sobre. Le reste demeure refusé.

- Une page Podcasts en **chapitrage** (une émission ouverte séquence par
  séquence) et en **arborescence** (les 20 rendez-vous classés en branches).
  Monté entièrement, refusé.
- Un **fond typographique** derrière la rubrique Podcasts (tous les noms
  d'émissions en Barlow, tailles variées). Quatre variantes, refusées d'emblée.
- Douze autres traitements de la rubrique Podcasts : grille d'archive façon NTS,
  rails BBC Sounds, édito France Inter, grille horaire KEXP, mur sonore
  Worldwide FM, kiosque Monocle, sommaire typographique, frise des voix,
  frise horizontale, platine, colonnes de presse. Tous refusés.
- Les **visuels Mix DJ sur fond orange** (`#F59C00`, recoloration automatique des
  pochettes Ausha, 17 novembre) : mis en ligne puis « Repasse en rouge ». Les
  pochettes restent sur le rouge du gabarit.
- Le **fondu entre les univers** de la page Playlist.
- La notion « **un programme, deux départs** » entre Monte-Carlo et Paris :
  abandonnée, y compris dans les textes alternatifs.
- Les **photos de bateau** : « Surtout pas de photo de bateau. »
- Le **mur des vingt vignettes** d'émissions sur la page Podcasts.
- L'**accueil reconstruit** avec les rubriques des pages : bonne idée, mais la
  première tentative a cassé le magnétisme du défilement. Refaite proprement
  depuis.

## Ce qu'on attend de Nicolas

- Une adresse de flux Behold.so ou un jeton Meta pour les vrais réels Instagram.
  Le code est prêt (`src/lib/social.js`). Démarche expliquée le 16 novembre :
  compte Behold gratuit, flux JSON limité aux réels, adresse `feeds.behold.so/…`
  à coller dans `social.js` comme valeur par défaut d'`IG_FEED_URL` (l'adresse ne
  contient pas de clé ; les variables GitHub ne sont pas accessibles d'ici).
  Nicolas le fera plus tard.
- Le nombre d'abonnés et les adresses Facebook, TikTok, LinkedIn.
- **Le jeton de l'API Instagram** (`IG_TOKEN`), pour que les chiffres du profil et le rond
  des stories se tiennent à jour seuls. Marche à suivre, mise au point le 13 décembre :
  1. `developers.facebook.com` → **Create app**, type **Business**.
  2. Produit **Instagram** → **API setup with Instagram business login**.
  3. **Generate token** en face de @radiomonaco_officiel, se connecter, copier le jeton
     (valable 60 jours ; le compte est déjà professionnel, aucune Page Facebook requise).
  4. Le coller dans Settings → Secrets and variables → Actions → New repository secret,
     nom `IG_TOKEN`. Le site le lit à la construction suivante.
  5. Facultatif mais recommandé : un second secret `GH_PAT` (jeton GitHub *fine-grained*
     sur ce dépôt, permission **Secrets : Read and write**). Avec lui, le workflow
     « Jeton Instagram » renouvelle `IG_TOKEN` tout seul chaque lundi et il n'y a plus
     jamais rien à faire. Sans lui, il faut régénérer le jeton tous les deux mois —
     le workflow ouvre une issue quand il ne répond plus.
  Les permissions `instagram_business_basic` suffisent pour les chiffres ; les stories en
  cours (`me/stories`) peuvent demander un accès avancé — le code les lit dans un `try`,
  leur absence ne casse rien, le rond reste simplement gris.
- La validation des 64 visuels.
- Une relecture du texte de présentation de Monte-Carlo.
- Une exception durable pour `radio-monaco.com/wp-json/` dans le service de
  sécurité du site (il a déjà bloqué les constructions).
- L'encart « jeux à l'antenne ».
- D'autres photos : les siennes valent mieux que les banques d'images. Le dépôt
  ne contient que six visuels génériques de Monaco, et le conteneur ne peut pas
  en télécharger.
