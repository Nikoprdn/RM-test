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
const TRAFIC = ESSAI || pointe || creux;
// La météo de Monaco (« Pour la météo prend celle de Monaco ») : toutes les demi-heures, jour et nuit. Source : MET Norway,
// sans clé ni compte, libre de droits y compris pour un usage commercial, à créditer (CC BY 4.0). Elle demande que chaque
// appel dise qui il est (User-Agent). Open-Meteo, plus connu, réserve son offre gratuite aux usages non commerciaux.
const METEO = ESSAI || (+h.minute % 30) < 10;
if (!TRAFIC && !METEO) { console.log(`Pas de relevé à ${h.hour} h ${h.minute}.`); process.exit(0); }

async function meteo() {
  const r = await fetch('https://api.met.no/weatherapi/locationforecast/2.0/compact?lat=43.7384&lon=7.4246',
    { headers: { 'User-Agent': 'RadioMonacoApp/1.0 https://radio-monaco.com' } });
  if (!r.ok) throw new Error(`MET ${r.status}`);
  const ts = (await r.json()).properties.timeseries;
  const code = (x) => ((x.data.next_1_hours || x.data.next_6_hours || {}).summary || {}).symbol_code || '';
  const heure = (iso) => parseInt(new Intl.DateTimeFormat('fr-FR', { timeZone: 'Europe/Paris', hour: '2-digit', hourCycle: 'h23' }).format(new Date(iso)), 10);   // « 11 h » → 11
  const d = ts[0].data.instant.details;
  return { maj: new Date().toISOString(), t: Math.round(d.air_temperature), vent: Math.round(d.wind_speed * 3.6), code: code(ts[0]),
    h: [2, 4, 6, 8, 10, 12].map((i) => ts[i]).filter(Boolean).map((x) => ({ h: heure(x.time), t: Math.round(x.data.instant.details.air_temperature), code: code(x) })) };
}
// le relevé précédent : ce qu'on ne refait pas à cette heure-ci est gardé tel quel, avec sa date
let avant = {};
try { const r = await fetch(`https://raw.githubusercontent.com/${process.env.GITHUB_REPOSITORY || 'Nikoprdn/RM-test'}/data/trafic.json`); if (r.ok) avant = await r.json(); } catch (e) {}

// Les lieux (latitude, longitude). Les points de passage tiennent l'itinéraire sur la route annoncée.
const MONACO = [43.7347, 7.4206];             // le port Hercule, boulevard Albert-Ier
const NICE = [43.6975, 7.2702];               // place Masséna
const AXES = [
  // l'A8 : un point pris sur l'itinéraire lui-même, à mi-distance, un par sens (chaque chaussée a le sien)
  { id: 'nice-a8', nom: 'Nice, par l’A8', de: NICE, via: [[43.7438, 7.34636]], retour: [[43.74304, 7.34316]] },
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
  }
  return out;
}

const axes = [];
for (const a of TRAFIC ? AXES : []) {
  const aller = [a.de, ...a.via, MONACO], x = { id: a.id, nom: a.nom };
  const retour = [MONACO, ...(a.retour || [...a.via].reverse()), a.de];
  for (const [sens, pts] of [['vers', aller], ['depuis', retour]]) {
    try { x[sens] = await trajet(pts, ESSAI); } catch (e) { console.error(a.id, sens, e.message); }
  }
  if (x.vers || x.depuis) axes.push(x);
  if (ESSAI) console.log(a.id.padEnd(13), 'vers', JSON.stringify(x.vers), '| depuis', JSON.stringify(x.depuis));
}
for (const x of axes) for (const k of ['vers', 'depuis']) if (x[k]) delete x[k].routes;
let ciel = null;
if (METEO) { try { ciel = await meteo(); if (ESSAI) console.log('météo', JSON.stringify(ciel)); } catch (e) { console.error('météo', e.message); } }
if (!axes.length && !ciel) { console.error('Rien de relevé : rien n’est publié.'); process.exit(1); }
writeFileSync('trafic.json', JSON.stringify({ maj: axes.length ? new Date().toISOString() : avant.maj || null, source: 'TomTom',
  axes: axes.length ? axes : avant.axes || [], meteo: ciel || avant.meteo || null }));
console.log(`Relevé de ${h.hour} h ${h.minute} : ${axes.length} axes${ciel ? ', météo ' + ciel.t + '° ' + ciel.code : ''}.`);
