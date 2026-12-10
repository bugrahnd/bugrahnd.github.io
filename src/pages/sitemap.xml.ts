import type {APIRoute} from 'astro';
import {PROJECTS} from '../data';
import {path} from '../i18n';

export const GET: APIRoute = ({site}) => {
  const routes = ['', ...PROJECTS.map(p => `work/${p.id}/`)];
  const urls = (['en', 'tr'] as const).flatMap(lang => routes.map(r => new URL(path(lang, r), site).href));
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map(u => `<url><loc>${u}</loc></url>`)
    .join('\n')}\n</urlset>\n`;
  return new Response(xml, {headers: {'Content-Type': 'application/xml'}});
};
