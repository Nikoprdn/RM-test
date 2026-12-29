// Le trafic vers et depuis Monaco, pour l'application (29 décembre 2026).
// Nicolas : « Il faut la météo et l'état du trafic vers Monaco et depuis Monaco », « Je veux une solution facile pour le trafic ».
// Une seule source : TomTom (calcul d'itinéraire avec le trafic du moment). Ce script tourne dans GitHub Actions, lit la
// clé dans le secret TOMTOM_KEY, calcule cinq axes dans les deux sens et écrit trafic.json, que l'application relit.
// Les téléphones n'appellent jamais TomTom : le nombre d'auditeurs ne change rien au nombre de requêtes.
// Rythme (quota gratuit : 20 000 calculs par mois) : toutes les 10 minutes aux heures de pointe (6 h 30 – 9 h 30 et
// 16 h – 19 h 30, heure de Paris), toutes les 30 minutes de 6 h à 21 h, rien la nuit. Environ 560 calculs par jour.
import { writeFileSync } from 'node:fs';

const KEY = process.env.TOMTOM_KEY || '';
const ESSAI = process.env.GITHUB_EVENT_NAME !== 'schedule';      // lancé à la main ou par une poussée : toujours, et bavard
if (!KEY) { console.error('Le secret TOMTOM_KEY est vide ou absent.'); process.exit(1); }

const h = Object.fromEntries(new Intl.DateTimeFormat('fr-FR', { timeZone: 'Europe/Paris', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
  .formatToParts(new Date()).map((x) => [x.type, x.value]));
const hm = +h.hour * 60 + +h.minute;
const pointe = (hm >= 390 && hm < 570) || (hm >= 960 && hm < 1170);
const creux = hm >= 360 && hm < 1260 && (+h.minute % 30) < 10;
if (!ESSAI && !pointe && !creux) { console.log(`Pas de relevé à ${h.hour} h ${h.minute}.`); process.exit(0); }

// Les lieux (latitude, longitude). Les points de passage tiennent l'itinéraire sur la route annoncée.
const MONACO = [43.7347, 7.4206];             // le port Hercule, boulevard Albert-Ier
const NICE = [43.6975, 7.2702];               // place Masséna
const AXES = [
  { id: 'nice-a8', nom: 'Nice, par l’A8', de: NICE, via: [[43.7533, 7.389]] },
  { id: 'nice-basse', nom: 'Nice, par la basse corniche', de: NICE, via: [[43.7055, 7.3105], [43.7183, 7.357], [43.7215, 7.404]] },
  { id: 'nice-moyenne', nom: 'Nice, par la moyenne corniche', de: NICE, via: [[43.7291, 7.3597]] },
  { id: 'menton', nom: 'Menton', de: [43.7765, 7.504], via: [] },
  { id: 'vintimille', nom: 'Vintimille', de: [43.791, 7.608], via: [] },
];

async function trajet(points, detail) {
  const lieux = points.map((p) => p.join(',')).join(':');
  const u = `https://api.tomtom.com/routing/1/calculateRoute/${lieux}/json?key=${encodeURIComponent(KEY)}&traffic=true&travelMode=car&routeType=fastest&computeTravelTimeFor=all` +
    (detail ? '&instructionsType=text&language=fr-FR' : '');
  // TomTom limite le nombre d'appels par seconde : on les espace, et on réessaie une fois refusé
  let r;
  for (let n = 0; n < 3; n++) {
    await new Promise((ok) => setTimeout(ok, n ? 1500 : 400));
    r = await fetch(u);
    if (r.status !== 429) break;
  }
  if (!r.ok) throw new Error(`TomTom ${r.status} ${(await r.text()).replaceAll(KEY, '***').slice(0, 160)}`);
  const route = (await r.json()).routes[0], s = route.summary;
  const out = { min: Math.round(s.travelTimeInSeconds / 60), sans: Math.round(s.noTrafficTravelTimeInSeconds / 60),
    hab: Math.round(s.historicTrafficTravelTimeInSeconds / 60), km: Math.round(s.lengthInMeters / 100) / 10 };
  if (detail) {
    const n = {};
    for (const i of (route.guidance && route.guidance.instructions) || []) for (const x of i.roadNumbers || []) n[x] = 1;
    out.routes = Object.keys(n).join(' ');
    // le point à mi-distance de l'itinéraire, pour s'en servir de point de passage
    const pts = route.legs.flatMap((l) => l.points), d = [0];
    const dist = (a, b) => Math.hypot((a.latitude - b.latitude) * 111.2, (a.longitude - b.longitude) * 80.4);
    for (let i = 1; i < pts.length; i++) d.push(d[i - 1] + dist(pts[i - 1], pts[i]));
    const m = pts[d.findIndex((x) => x >= d[d.length - 1] / 2)];
    out.milieu = [+m.latitude.toFixed(5), +m.longitude.toFixed(5)];
  }
  return out;
}

const axes = [];
for (const a of AXES) {
  const aller = [a.de, ...a.via, MONACO], x = { id: a.id, nom: a.nom };
  for (const [sens, pts] of [['vers', aller], ['depuis', [...aller].reverse()]]) {
    try { x[sens] = await trajet(pts, ESSAI); } catch (e) { console.error(a.id, sens, e.message); }
  }
  if (x.vers || x.depuis) axes.push(x);
  if (ESSAI) console.log(a.id.padEnd(13), 'vers', JSON.stringify(x.vers), '| depuis', JSON.stringify(x.depuis));
}
if (ESSAI) {            // l'A8 : l'itinéraire libre, son point à mi-distance, et le même itinéraire tenu par ce point
  for (const [sens, pts] of [['vers', [NICE, MONACO]], ['depuis', [MONACO, NICE]]]) {
    try {
      const l = await trajet(pts, true), v = await trajet([pts[0], l.milieu, pts[1]], true);
      console.log('essai A8', sens, 'milieu', JSON.stringify(l.milieu), '| libre', l.km, 'km', l.min, 'min', l.routes, '| tenu', v.km, 'km', v.min, 'min', v.routes);
    } catch (e) { console.error(sens, e.message); }
  }
}
if (!axes.length) { console.error('Aucun trajet calculé : rien n’est publié.'); process.exit(1); }
for (const x of axes) for (const s of ['vers', 'depuis']) if (x[s]) { delete x[s].routes; delete x[s].milieu; }
writeFileSync('trafic.json', JSON.stringify({ maj: new Date().toISOString(), source: 'TomTom', axes }));
console.log(`Relevé de ${h.hour} h ${h.minute} : ${axes.length} axes.`);
