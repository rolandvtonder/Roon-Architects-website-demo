/**
 * Every page exists twice: English at the root, Afrikaans under /af/ with
 * Afrikaans slugs. This map is the single place the pairs are defined, so the
 * language switch, hreflang tags, breadcrumbs and sitemap can never disagree.
 */

export type Lang = 'en' | 'af';
export const LANGS: Lang[] = ['en', 'af'];

export type RouteKey =
  | 'home'
  | 'about'
  | 'projects'
  | 'residential'
  | 'sports'
  | 'commercial'
  | 'services'
  | 'journal'
  | 'contact';

export const ROUTES: Record<RouteKey, Record<Lang, string>> = {
  home: { en: '/', af: '/af/' },
  about: { en: '/about/', af: '/af/oor-ons/' },
  projects: { en: '/projects/', af: '/af/projekte/' },
  residential: { en: '/projects/residential/', af: '/af/projekte/residensieel/' },
  sports: { en: '/projects/sports-leisure/', af: '/af/projekte/sport-en-ontspanning/' },
  commercial: {
    en: '/projects/commercial-institutional/',
    af: '/af/projekte/kommersieel-en-institusioneel/',
  },
  services: { en: '/services/', af: '/af/dienste/' },
  journal: { en: '/journal/', af: '/af/joernaal/' },
  contact: { en: '/contact/', af: '/af/kontak/' },
};

/** Parent of each route, for breadcrumbs. */
export const PARENT: Partial<Record<RouteKey, RouteKey>> = {
  about: 'home',
  projects: 'home',
  residential: 'projects',
  sports: 'projects',
  commercial: 'projects',
  services: 'home',
  journal: 'home',
  contact: 'home',
};

/** A page's link, including the base path the site is served under. */
export const href = (key: RouteKey, lang: Lang) => import.meta.env.BASE_URL.replace(/\/$/, '') + ROUTES[key][lang];

export const other = (lang: Lang): Lang => (lang === 'en' ? 'af' : 'en');

export const LOCALE: Record<Lang, string> = { en: 'en_ZA', af: 'af_ZA' };
export const HTML_LANG: Record<Lang, string> = { en: 'en-ZA', af: 'af-ZA' };

/** Pick the string for a language from a `{en, af}` pair. */
export type T = Record<Lang, string>;
export const t = (pair: T, lang: Lang) => pair[lang];
