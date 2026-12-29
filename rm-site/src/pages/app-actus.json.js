// Les actualités pour la page « Actualités » sur mesure de l'application (app/actualites.html).
// 29 décembre 2026 : Actualités était la dernière page de GoodBarber encore accessible depuis la barre du bas. Or la
// barre ne peut vivre que dans nos pages : en ouvrant l'application directement sur Actualités ou sur un article, elle
// manquait (« Je n'ai toujours pas la barre en bas sur toutes les pages. Je te rappelle que c'est notre seul et unique
// lieu de navigation. », Nicolas). La page est donc la nôtre, et lit ce fichier : les 30 derniers articles, entiers.
// Même source et mêmes retouches que app-actus.xml.js (le flux de l'ancienne section, laissé en place).
import { getPosts } from '../lib/data.js';

const SITE = process.env.SITE_URL || 'https://nikoprdn.github.io', BP = process.env.BASE_PATH || '';
// l'API ne donne pas toujours le nom de l'auteur (comptes masqués) : Yoast l'a
const auteur = (p) => (p.author && p.author !== 'La rédaction' ? p.author : (p.seo && p.seo.author) || p.author);
// adresses complètes : les liens internes vers radio-monaco.com, les images vers le site qui les sert
const abs = (u) => (!u ? '' : /^https?:\/\//.test(u) ? u : SITE + (u.startsWith('/') ? u : '/' + u));

export async function GET() {
  const posts = (await getPosts().catch(() => [])).slice().sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 30);
  const items = posts.map((p) => {
    const html = (p.html || '').replace(/href="\/(?!\/)/g, 'href="' + SITE + '/').replace(/src="\/(?!\/)/g, 'src="' + SITE + '/')
      .replace(new RegExp('href="' + SITE + BP + '/', 'g'), 'href="https://radio-monaco.com/');
    return {
      id: p.id, t: p.title, d: p.date, cat: p.cat, au: auteur(p) || '', ex: p.excerpt || '', lien: p.link,
      img: p.img ? abs(p.img.large || p.img.full) : '', mini: p.img ? abs(p.img.card || p.img.large || p.img.full) : '',
      w: p.img ? p.img.w : 0, h: p.img ? p.img.h : 0, alt: p.img ? (p.img.alt || '') : '', html
    };
  });
  return new Response(JSON.stringify({ built: new Date().toISOString(), items }), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
}
