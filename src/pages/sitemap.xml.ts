import type { APIRoute } from 'astro';
import { LANGS, ROUTES, type RouteKey } from '../i18n/routes';
import { SITE_URL } from '../data/site';

/**
 * Hand-built so every URL carries its language alternates
 * (xhtml:link hreflang) — the two languages use different slugs, which the
 * stock sitemap integration can't pair.
 */
const PRIORITY: Partial<Record<RouteKey, string>> = { home: '1.0', projects: '0.9', contact: '0.9', about: '0.8', services: '0.8' };

export const GET: APIRoute = () => {
  const today = new Date().toISOString().slice(0, 10);
  const urls = (Object.keys(ROUTES) as RouteKey[]).flatMap((key) =>
    LANGS.map((lang) => {
      const alts = LANGS.map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${SITE_URL}${ROUTES[key][l]}"/>`).join('\n');
      return `  <url>\n    <loc>${SITE_URL}${ROUTES[key][lang]}</loc>\n${alts}\n    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE_URL}${ROUTES[key].en}"/>\n    <lastmod>${today}</lastmod>\n    <priority>${PRIORITY[key] ?? '0.7'}</priority>\n  </url>`;
    }),
  );
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
