import type { Lang, RouteKey, T } from './routes';

/** Navigation labels, in menu order. */
export const NAV: { key: RouteKey; label: T }[] = [
  { key: 'home', label: { en: 'Home', af: 'Tuis' } },
  { key: 'projects', label: { en: 'Projects', af: 'Projekte' } },
  { key: 'about', label: { en: 'About', af: 'Oor ons' } },
  { key: 'services', label: { en: 'Services', af: 'Dienste' } },
  { key: 'journal', label: { en: 'Journal', af: 'Joernaal' } },
  { key: 'contact', label: { en: 'Contact', af: 'Kontak' } },
];

export const LABEL: Record<RouteKey, T> = {
  home: { en: 'Home', af: 'Tuis' },
  about: { en: 'About', af: 'Oor ons' },
  projects: { en: 'Projects', af: 'Projekte' },
  residential: { en: 'Residential', af: 'Residensieel' },
  sports: { en: 'Sports & Leisure', af: 'Sport & Ontspanning' },
  commercial: { en: 'Commercial & Institutional', af: 'Kommersieel & Institusioneel' },
  services: { en: 'Services', af: 'Dienste' },
  journal: { en: 'Journal', af: 'Joernaal' },
  contact: { en: 'Contact', af: 'Kontak' },
};

/**
 * <title> and meta description per page. Titles stay under ~60 characters
 * and lead with the page's subject; descriptions stay near 150–160.
 */
export const META: Record<RouteKey, { title: T; description: T }> = {
  home: {
    title: {
      en: 'Roon Architects | Architect in Paternoster, West Coast',
      af: 'Roon Argitekte | Argitek in Paternoster, Weskus',
    },
    description: {
      en: 'Roon Architects — Alvin Roon, architect in Paternoster on the West Coast. Homes, sports and commercial buildings designed with care since 1980. Call 083 326 3281.',
      af: 'Roon Argitekte — Alvin Roon, argitek in Paternoster aan die Weskus. Huise, sport- en kommersiële geboue met sorg ontwerp sedert 1980. Skakel 083 326 3281.',
    },
  },
  about: {
    title: {
      en: 'About Alvin Roon | Roon Architects, Paternoster',
      af: 'Oor Alvin Roon | Roon Argitekte, Paternoster',
    },
    description: {
      en: 'Architect Alvin Roon: graduated 1975, in practice since 1980, award-winning work from Pretoria to Paternoster, supported by the BSP Architects Consortium.',
      af: 'Argitek Alvin Roon: gegradueer in 1975, in praktyk sedert 1980, bekroonde werk van Pretoria tot Paternoster, gesteun deur die BSP Architects Consortium.',
    },
  },
  projects: {
    title: {
      en: 'Projects | Houses, Stadiums & Commercial | Roon Architects',
      af: 'Projekte | Huise, Stadions & Kommersieel | Roon Argitekte',
    },
    description: {
      en: 'Four decades of projects by Roon Architects: West Coast homes, the award-winning Royal Bafokeng Sports Palace, the Paternoster Brewery and more.',
      af: 'Vier dekades se projekte deur Roon Argitekte: Weskus-huise, die bekroonde Royal Bafokeng-sportpaleis, die Paternoster-brouery en meer.',
    },
  },
  residential: {
    title: {
      en: 'Residential Architecture | Homes by Roon Architects',
      af: 'Residensiële Argitektuur | Huise deur Roon Argitekte',
    },
    description: {
      en: 'Houses designed by Alvin Roon in Paternoster, Stellenbosch, Pretoria and beyond — from House Braak on the beach to Huis Hardekool on a wooded slope.',
      af: 'Huise ontwerp deur Alvin Roon in Paternoster, Stellenbosch, Pretoria en verder — van Huis Braak op die strand tot Huis Hardekool teen ’n beboste helling.',
    },
  },
  sports: {
    title: {
      en: 'Royal Bafokeng Sports Palace | Sports Architecture',
      af: 'Royal Bafokeng-sportpaleis | Sportargitektuur',
    },
    description: {
      en: 'The Royal Bafokeng Sports Palace in Phokeng: ISAA Award for Excellence 2000, IAKS Award 2003, and the 2010 FIFA World Cup upgrade with BSP Architects Consortium.',
      af: 'Die Royal Bafokeng-sportpaleis in Phokeng: ISAA-toekenning vir uitnemendheid 2000, IAKS-toekenning 2003 en die 2010 FIFA Wêreldbeker-opgradering.',
    },
  },
  commercial: {
    title: {
      en: 'Commercial & Institutional Architecture | Roon Architects',
      af: 'Kommersiële & Institusionele Argitektuur | Roon Argitekte',
    },
    description: {
      en: 'The Paternoster Brewery, Jacobsbaai Business Centre, the National Cultural History Museum in Pretoria and other commercial and institutional work.',
      af: 'Die Paternoster-brouery, Jacobsbaai-besigheidsentrum, die Nasionale Kultuurhistoriese Museum in Pretoria en ander kommersiële en institusionele werk.',
    },
  },
  services: {
    title: {
      en: 'Architectural Services & Process | Roon Architects',
      af: 'Argitektoniese Dienste & Proses | Roon Argitekte',
    },
    description: {
      en: 'Design, planning and project administration from inception to completion — new houses, alterations and larger projects. Fees per the ISAA Practice Manual.',
      af: 'Ontwerp, beplanning en projekadministrasie van aanvang tot voltooiing — nuwe huise, veranderings en groter projekte. Fooie volgens die ISAA-praktykhandleiding.',
    },
  },
  journal: {
    title: {
      en: 'Construction Journal | On Site with Roon Architects',
      af: 'Konstruksiejoernaal | Op die Terrein met Roon Argitekte',
    },
    description: {
      en: 'Follow the build: site photos of Huis Hardekool, the Paternoster Brewery and House Braak, from foundations and steelwork to the finished rooms.',
      af: 'Volg die bouwerk: terreinfoto’s van Huis Hardekool, die Paternoster-brouery en Huis Braak, van fondasies en staalwerk tot die voltooide vertrekke.',
    },
  },
  contact: {
    title: {
      en: 'Contact Roon Architects | Paternoster Architect',
      af: 'Kontak Roon Argitekte | Argitek in Paternoster',
    },
    description: {
      en: 'Talk to architect Alvin Roon about your project. WhatsApp or call 083 326 3281, office 022 752 2098. 10 Kriedoring Road, Bek Bay, Paternoster.',
      af: 'Praat met argitek Alvin Roon oor u projek. WhatsApp of skakel 083 326 3281, kantoor 022 752 2098. Kriedoringweg 10, Bekbaai, Paternoster.',
    },
  },
};

/** Short shared strings. */
export const UI = {
  menu: { en: 'Menu', af: 'Kieslys' },
  close: { en: 'Close', af: 'Sluit' },
  skip: { en: 'Skip to content', af: 'Slaan oor na inhoud' },
  whatsapp: { en: 'WhatsApp Alvin', af: 'WhatsApp vir Alvin' },
  startProject: { en: 'Start a project', af: 'Begin ’n projek' },
  call: { en: 'Call', af: 'Skakel' },
  office: { en: 'Office', af: 'Kantoor' },
  mobile: { en: 'Mobile & WhatsApp', af: 'Selfoon & WhatsApp' },
  viewProjects: { en: 'View projects', af: 'Sien projekte' },
  readMore: { en: 'Read more', af: 'Lees meer' },
  viewProject: { en: 'View project', af: 'Sien projek' },
  architect: { en: 'Architect', af: 'Argitek' },
  year: { en: 'Year', af: 'Jaar' },
  place: { en: 'Place', af: 'Plek' },
  photos: { en: 'photos', af: 'foto’s' },
  projects: { en: 'projects', af: 'projekte' },
  breadcrumb: { en: 'Breadcrumb', af: 'Broodkrummel' },
  mainNav: { en: 'Main', af: 'Hoof' },
  language: { en: 'Language', af: 'Taal' },
  switchTo: { en: 'Lees in Afrikaans', af: 'Read in English' },
  enlarge: { en: 'Enlarge photo', af: 'Vergroot foto' },
  prev: { en: 'Previous photo', af: 'Vorige foto' },
  next: { en: 'Next photo', af: 'Volgende foto' },
  scene: { en: 'Go to scene', af: 'Gaan na toneel' },
  rights: { en: 'All rights reserved.', af: 'Alle regte voorbehou.' },
  waText: {
    en: 'Hello Alvin, I would like to talk to you about a building project.',
    af: 'Hallo Alvin, ek wil graag met u oor ’n bouprojek gesels.',
  },
} satisfies Record<string, T>;

export type UIKey = keyof typeof UI;
export const ui = (key: UIKey, lang: Lang) => UI[key][lang];
