import type { APIRoute } from 'astro';
import { IS_DEMO, SITE_URL } from '../data/site';

// The GitHub Pages demo stays out of search results; the real site is open.
export const GET: APIRoute = () =>
  new Response(IS_DEMO ? 'User-agent: *\nDisallow: /\n' : `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
