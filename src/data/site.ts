/**
 * Business facts. Taken from the practice's previous website
 * (roonargitektearchitects.com) — change them here and every page, the
 * structured data and the footer follow.
 */

/** The base path the site is served under — '' on the real domain, '/<repo>' on the demo. */
export const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');
/** Absolute URL of the site's home, without trailing slash. */
export const SITE_URL = import.meta.env.SITE.replace(/\/$/, '') + BASE;
/** Prefix a root-relative path ('/favicon.svg') with the base path. */
export const withBase = (path: string) => BASE + path;
/** Demo builds (GitHub Pages) are kept out of search engines. */
export const IS_DEMO = import.meta.env.PUBLIC_DEMO === '1';

export const business = {
  name: 'Roon Architects',
  nameAf: 'Roon Argitekte',
  legalName: 'Roon Argitekte / Architects',
  architect: 'Alvin Roon',
  graduated: 1975,
  founded: 1980,
  paternosterSince: 2007,
  consortium: 'BSP Architects Consortium',
  phones: {
    office: { display: '022 752 2098', e164: '+27227522098' },
    mobile: { display: '083 326 3281', e164: '+27833263281' },
  },
  /** WhatsApp goes to the mobile number. */
  whatsapp: '27833263281',
  facebook: 'https://www.facebook.com/RoonArgitekte/',
  address: {
    en: { street: '10 Kriedoring Road', suburb: 'Bek Bay' },
    af: { street: 'Kriedoringweg 10', suburb: 'Bekbaai' },
    locality: 'Paternoster',
    region: 'Western Cape',
    regionAf: 'Wes-Kaap',
    postalCode: '7381',
    country: 'ZA',
  },
  postal: { en: 'PO Box 325, Paternoster, 7381', af: 'Posbus 325, Paternoster, 7381' },
  /** Approximate — the centre of Paternoster, for maps and local search. */
  geo: { lat: -32.8086, lng: 17.8936 },
} as const;

export const yearsInArchitecture = () => new Date().getFullYear() - business.graduated;

export const whatsappLink = (text?: string) =>
  `https://wa.me/${business.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`;

export const mapsLink = () =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${business.address.en.street}, ${business.address.en.suburb}, Paternoster, 7381, South Africa`,
  )}`;
