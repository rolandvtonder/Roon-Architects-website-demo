import type { T } from '../i18n/routes';
import type { ImageKey } from './images';

/**
 * The portfolio. Facts (names, places, years, firm credits, awards) come from
 * the practice's previous website; the prose is rewritten from it. Projects
 * appear on their category page in the order listed here (newest first).
 */

export type Category = 'residential' | 'sports' | 'commercial';

export type Project = {
  id: string;
  category: Category;
  name: T;
  place: T;
  year: string;
  /** The firm the project was designed under. */
  credit: string;
  summary: T;
  body?: T[];
  status?: T;
  awards?: T[];
  images: ImageKey[];
  /** Show on the home page's featured list. */
  featured?: boolean;
};

const AR = 'Alvin Roon';
const WWR = 'Waterston Weyer Roon Architects';
const RH = 'Roon en Henkel Architects';

export const projects: Project[] = [
  /* ---------------------------------------------------------------- sports */
  {
    id: 'royal-bafokeng-stadium-2010',
    category: 'sports',
    name: { en: 'Royal Bafokeng Stadium — 2010 World Cup upgrade', af: 'Royal Bafokeng-stadion — 2010 Wêreldbeker-opgradering' },
    place: { en: 'Phokeng, North West', af: 'Phokeng, Noordwes' },
    year: '2010',
    credit: 'Roon Architects with BSP Architects Consortium',
    summary: {
      en: 'Upgrading the Sports Palace to FIFA requirements for the 2010 World Cup — and weaving complex new forms into a stadium that was already there.',
      af: 'Die opgradering van die Sportpaleis tot FIFA-vereistes vir die 2010 Wêreldbeker — en die inweef van komplekse nuwe vorms in ’n bestaande stadion.',
    },
    body: [
      {
        en: 'For the 2010 FIFA World Cup the stadium had to meet FIFA’s requirements. The upgrade was designed by Roon Architects from Paternoster together with the BSP Architects Consortium, adding a new cable-stayed canopy and walkways without losing the character of the original pavilions.',
        af: 'Vir die 2010 FIFA Wêreldbeker moes die stadion aan FIFA se vereistes voldoen. Die opgradering is deur Roon Argitekte van Paternoster saam met die BSP Architects Consortium ontwerp, met ’n nuwe kabelgesteunde kap en loopbrûe sonder om die karakter van die oorspronklike paviljoene te verloor.',
      },
      {
        en: 'The work received an Award for Technical Excellence in 2010 for the way it integrates the complex existing and new forms.',
        af: 'Die werk het in 2010 ’n Toekenning vir Tegniese Uitnemendheid ontvang vir die manier waarop dit die komplekse bestaande en nuwe vorms integreer.',
      },
    ],
    awards: [{ en: 'Award for Technical Excellence, 2010', af: 'Toekenning vir Tegniese Uitnemendheid, 2010' }],
    images: ['royal-bafokeng-2010-canopy', 'royal-bafokeng-2010-approach', 'royal-bafokeng-2010-crowd', 'royal-bafokeng-2010-fans', 'royal-bafokeng-2010-bridge'],
  },
  {
    id: 'royal-bafokeng-sports-palace',
    category: 'sports',
    name: { en: 'Royal Bafokeng Sports Palace', af: 'Royal Bafokeng-sportpaleis' },
    place: { en: 'Phokeng, North West', af: 'Phokeng, Noordwes' },
    year: '2000',
    credit: WWR,
    featured: true,
    summary: {
      en: 'It began as a pavilion beside an informal soccer field and grew into a 40 000-seat stadium — the project that earned the practice national and international awards.',
      af: 'Dit het begin as ’n paviljoen langs ’n informele sokkerveld en gegroei tot ’n stadion met 40 000 sitplekke — die projek wat die praktyk nasionale en internasionale toekennings besorg het.',
    },
    body: [
      {
        en: 'The brief started small: a pavilion around an informal soccer field. It grew into a full stadium, planned as a 15 000-seat soccer and athletics venue with a swimming-pool complex, tennis and netball courts.',
        af: 'Die opdrag het klein begin: ’n paviljoen rondom ’n informele sokkerveld. Dit het gegroei tot ’n volwaardige stadion, beplan as ’n sokker- en atletiekbaan met 15 000 sitplekke, ’n swembadkompleks, tennis- en netbalbane.',
      },
      {
        en: 'At tender stage the Bafokeng Council raised the seating to 40 000. The larger east pavilion now outweighed the main west pavilion, and the design had to rebalance the whole bowl. The original design was by Waterston Weyer Roon Architects.',
        af: 'Tydens die tenderfase het die Bafokeng-raad die sitplekke na 40 000 verhoog. Die groter oostelike paviljoen het die hoof- westelike paviljoen oorheers, en die ontwerp moes die hele bak herbalanseer. Die oorspronklike ontwerp is deur Waterston Weyer Roon Argitekte.',
      },
    ],
    awards: [
      { en: 'ISAA Award for Excellence, 2000', af: 'ISAA-toekenning vir Uitnemendheid, 2000' },
      { en: 'IAKS Award 2003 — Exemplary Sports and Leisure Facility (Germany)', af: 'IAKS-toekenning 2003 — Voorbeeldige Sport- en Ontspanningsfasiliteit (Duitsland)' },
    ],
    images: ['royal-bafokeng-bowl', 'royal-bafokeng-stand', 'royal-bafokeng-pavilion', 'royal-bafokeng-truss', 'royal-bafokeng-west-stand', 'royal-bafokeng-stair', 'royal-bafokeng-concrete', 'royal-bafokeng-pool', 'royal-bafokeng-hall-plan', 'award-isaa-excellence', 'award-iaks-2003'],
  },

  /* ----------------------------------------------------------- residential */
  {
    id: 'huis-braak',
    category: 'residential',
    name: { en: 'House Braak', af: 'Huis Braak' },
    place: { en: 'Paternoster', af: 'Paternoster' },
    year: '2021',
    credit: AR,
    featured: true,
    summary: {
      en: 'A whitewashed house on the Paternoster beachfront where every window is placed with a purpose — for a view, for light, or for a moment of stone.',
      af: '’n Witgekalkte huis aan die Paternoster-strandfront waar elke venster met ’n doel geplaas is — vir ’n uitsig, vir lig, of vir ’n oomblik klip.',
    },
    body: [
      {
        en: 'House Braak takes the language of the West Coast — thick white walls, a reed-covered stoep, sculpted chimneys — and opens it carefully to the Atlantic. Windows are treated each with a purpose: some frame the sea, some catch the morning light, one frames a hand-laid stone column.',
        af: 'Huis Braak neem die taal van die Weskus — dik wit mure, ’n rietgedekte stoep, gebeeldhoude skoorstene — en maak dit versigtig oop na die Atlantiese Oseaan. Elke venster is met ’n doel ontwerp: sommige omraam die see, sommige vang die oggendlig, een omraam ’n handgelegde klippilaar.',
      },
      {
        en: 'In the living room a combined skylight and chimney rises over an arched hearth, so the fire and the sky share the same opening.',
        af: 'In die woonkamer styg ’n gekombineerde dakvenster en skoorsteen oor ’n geboë kaggel, sodat die vuur en die lug dieselfde opening deel.',
      },
    ],
    images: ['huis-braak-veranda-sea-view', 'huis-braak-exterior', 'huis-braak-street', 'huis-braak-living-room', 'huis-braak-window-stone-column', 'huis-braak-window-light', 'huis-braak-bathroom', 'huis-braak-shower'],
  },
  {
    id: 'huis-hardekool',
    category: 'residential',
    name: { en: 'Huis Hardekool', af: 'Huis Hardekool' },
    place: { en: 'Stellenbosch', af: 'Stellenbosch' },
    year: '2019',
    credit: AR,
    featured: true,
    summary: {
      en: 'An A-frame house remade into a six-bedroom family home, with a new three-level wing of steel, glass and stone on a 30-degree slope.',
      af: '’n A-raamhuis omskep in ’n gesinshuis met ses slaapkamers, met ’n nuwe drievlak-vleuel van staal, glas en klip teen ’n helling van 30 grade.',
    },
    body: [
      {
        en: 'The original house was a three-level A-frame. It was converted into a two-storey building with six bedrooms and a garage, and joined to a new three-level wing that steps down a 30-degree wooded slope.',
        af: 'Die oorspronklike huis was ’n drievlak-A-raam. Dit is omskep in ’n dubbelverdieping-gebou met ses slaapkamers en ’n motorhuis, en verbind met ’n nuwe drievlak-vleuel wat teen ’n beboste helling van 30 grade afsak.',
      },
      {
        en: 'A suspended fireplace hangs in the double-volume living room; weathered steel, hand-laid stone and timber ceilings keep the house quiet among the eucalyptus.',
        af: '’n Hangende kaggel hang in die dubbelvolume-woonkamer; verweerde staal, handgelegde klip en houtplafonne hou die huis stil tussen die bloekombome.',
      },
    ],
    images: ['huis-hardekool-living-room', 'huis-hardekool-exterior', 'huis-hardekool-glass-wing', 'huis-hardekool-pool-deck', 'huis-hardekool-lived-in', 'huis-hardekool-fireplace', 'huis-hardekool-stair', 'huis-hardekool-gable-screen', 'huis-hardekool-gallery', 'huis-hardekool-kitchen', 'huis-hardekool-bathroom'],
  },
  {
    id: 'huis-hanekom',
    category: 'residential',
    name: { en: 'Huis Hanekom', af: 'Huis Hanekom' },
    place: { en: 'Paternoster', af: 'Paternoster' },
    year: '2012',
    credit: AR,
    summary: {
      en: 'A Paternoster house drawn in the village’s own vocabulary of white walls and simple gables.',
      af: '’n Paternoster-huis geteken in die dorp se eie woordeskat van wit mure en eenvoudige gewels.',
    },
    images: ['huis-hanekom-sketch'],
  },
  {
    id: 'houses-jacka-fernandes',
    category: 'residential',
    name: { en: 'House Jacka & House Fernandes', af: 'Huis Jacka & Huis Fernandes' },
    place: { en: 'Paternoster', af: 'Paternoster' },
    year: '2008 · 2011',
    credit: AR,
    summary: {
      en: 'Two Paternoster homes, 2008 and 2011: whitewashed gables, deep pergolas and garages kept low to the street.',
      af: 'Twee Paternoster-huise, 2008 en 2011: witgekalkte gewels, diep pergolas en motorhuise wat laag teen die straat gehou word.',
    },
    images: ['paternoster-house-gable', 'paternoster-house-street'],
  },
  {
    id: 'jacobsbaai-retirement-village',
    category: 'residential',
    name: { en: 'Retirement village', af: 'Aftree-oord' },
    place: { en: 'Jacobsbaai', af: 'Jacobsbaai' },
    year: '2007',
    credit: AR,
    summary: {
      en: 'A site plan for a retirement village on the West Coast at Jacobsbaai.',
      af: '’n Terreinplan vir ’n aftree-oord aan die Weskus by Jacobsbaai.',
    },
    images: ['jacobsbaai-retirement-village'],
  },
  {
    id: 'huis-lubbe',
    category: 'residential',
    name: { en: 'Huis Lubbe', af: 'Huis Lubbe' },
    place: { en: 'Paternoster', af: 'Paternoster' },
    year: '2006',
    credit: AR,
    summary: {
      en: 'Thatch and white walls in Paternoster — the first of the practice’s West Coast houses.',
      af: 'Grasdak en wit mure in Paternoster — die eerste van die praktyk se Weskus-huise.',
    },
    images: ['huis-lubbe-thatch', 'huis-lubbe-entrance', 'huis-lubbe-sketch'],
  },
  {
    id: 'oubaai-village',
    category: 'residential',
    name: { en: 'Oubaai Village', af: 'Oubaai Village' },
    place: { en: 'Oubaai Golf Estate, Herolds Bay', af: 'Oubaai-gholflandgoed, Heroldsbaai' },
    year: '2003',
    credit: 'Oubaai Consortium Architects',
    summary: {
      en: 'Four independent practices working toward one village character on the Garden Route.',
      af: 'Vier onafhanklike praktyke wat saamwerk aan een dorpskarakter aan die Tuinroete.',
    },
    body: [
      {
        en: 'Part of the Oubaai Consortium Architects: Waterston Weyer Roon, Quadtrisir, GP Greeff, and Brink, Stokes and Moolman designed the village together, aiming for a single, coherent character.',
        af: 'Deel van die Oubaai Consortium Architects: Waterston Weyer Roon, Quadtrisir, GP Greeff, en Brink, Stokes en Moolman het die dorp saam ontwerp, met die doel om een samehangende karakter te skep.',
      },
    ],
    images: ['oubaai-village-houses', 'oubaai-village-terraces'],
  },
  {
    id: 'house-woolley',
    category: 'residential',
    name: { en: 'House Woolley', af: 'Huis Woolley' },
    place: { en: 'Pretoria', af: 'Pretoria' },
    year: '2002',
    credit: WWR,
    summary: {
      en: 'Low brick volumes and sheltering roofs stepping down a Pretoria site.',
      af: 'Lae baksteenvolumes en beskuttende dakke wat teen ’n Pretoria-erf afsak.',
    },
    images: ['house-woolley-steps', 'house-woolley-roofs', 'house-woolley-sketch'],
  },
  {
    id: 'natures-valley-proposal',
    category: 'residential',
    name: { en: 'Proposed House Van Schalkwyk', af: 'Voorgestelde Huis Van Schalkwyk' },
    place: { en: 'Nature’s Valley', af: 'Nature’s Valley' },
    year: '1998',
    credit: AR,
    summary: {
      en: 'A proposal for a timber and stone house among the trees of Nature’s Valley.',
      af: '’n Voorstel vir ’n hout-en-klip-huis tussen die bome van Nature’s Valley.',
    },
    images: ['natures-valley-proposal'],
  },
  {
    id: 'klein-bosveld',
    category: 'residential',
    name: { en: 'Klein Bosveld development', af: 'Klein Bosveld-ontwikkeling' },
    place: { en: 'Witbank', af: 'Witbank' },
    year: '1994',
    credit: WWR,
    summary: {
      en: 'A residential development of thatched, bushveld-scaled houses.',
      af: '’n Residensiële ontwikkeling van grasdakhuise op bosveldskaal.',
    },
    images: ['klein-bosveld-witbank'],
  },
  {
    id: 'huis-van-schalkwyk',
    category: 'residential',
    name: { en: 'Huis Van Schalkwyk', af: 'Huis Van Schalkwyk' },
    place: { en: 'Randjesfontein', af: 'Randjesfontein' },
    year: '1988',
    credit: RH,
    summary: {
      en: 'Face brick, clerestory glass and a garden that runs right up to the house.',
      af: 'Siersteen, hoë vensterbande en ’n tuin wat tot teen die huis loop.',
    },
    images: ['huis-van-schalkwyk-randjesfontein', 'huis-van-schalkwyk-lawn'],
  },
  {
    id: 'house-polley',
    category: 'residential',
    name: { en: 'House Polley', af: 'Huis Polley' },
    place: { en: 'Mafikeng', af: 'Mafikeng' },
    year: '1987',
    credit: RH,
    summary: {
      en: 'A pyramid roof over a brick house, photographed under construction.',
      af: '’n Piramidedak oor ’n baksteenhuis, tydens konstruksie afgeneem.',
    },
    images: ['house-polley-mafikeng', 'house-polley-mafikeng-roof'],
  },
  {
    id: 'huis-welthagen-kemp',
    category: 'residential',
    name: { en: 'Huis Welthagen & Huis Kemp', af: 'Huis Welthagen & Huis Kemp' },
    place: { en: 'Pretoria', af: 'Pretoria' },
    year: '1981',
    credit: 'Alvin Roon Argitek',
    summary: {
      en: 'Two of the first houses from Alvin Roon’s own practice — brick, stairs and shaded courtyards.',
      af: 'Twee van die eerste huise uit Alvin Roon se eie praktyk — baksteen, trappe en skaduryke binnehowe.',
    },
    images: ['huis-welthagen-pretoria', 'huis-kemp-pretoria'],
  },

  /* ------------------------------------------------------------ commercial */
  {
    id: 'paternoster-brewery',
    category: 'commercial',
    name: { en: 'Paternoster Brewery', af: 'Paternoster-brouery' },
    place: { en: 'Paternoster', af: 'Paternoster' },
    year: '2019',
    credit: AR,
    featured: true,
    summary: {
      en: 'A brewery and tasting room that reads like a West Coast barn: a dark corrugated gable riding on thick whitewashed walls.',
      af: '’n Brouery en proelokaal wat soos ’n Weskus-skuur lees: ’n donker sinkgewel op dik witgekalkte mure.',
    },
    body: [
      {
        en: 'The brewery sits low in the strandveld. Inside, a steel portal frame and timber roof cover the brewhouse and a tasting area around a curved bar; folding doors open the room to the outside.',
        af: 'Die brouery sit laag in die strandveld. Binne bedek ’n staalportaalraam en houtdak die brouhuis en ’n proelokaal rondom ’n geboë kroeg; voudeure maak die vertrek oop na buite.',
      },
    ],
    status: { en: 'A mezzanine is still to be built.', af: '’n Tussenvloer moet nog gebou word.' },
    images: ['paternoster-brewery-exterior', 'paternoster-brewery-tasting-room', 'paternoster-brewery-bar', 'paternoster-brewery-interior', 'paternoster-brewery-front', 'paternoster-brewery-lounge', 'paternoster-brewery-tasting'],
  },
  {
    id: 'jacobsbaai-business-centre',
    category: 'commercial',
    name: { en: 'Jacobsbaai Business Centre', af: 'Jacobsbaai-besigheidsentrum' },
    place: { en: 'Jacobsbaai', af: 'Jacobsbaai' },
    year: '2012',
    credit: AR,
    summary: {
      en: 'A small business centre for a West Coast village, begun in 2012.',
      af: '’n Klein besigheidsentrum vir ’n Weskus-dorp, begin in 2012.',
    },
    images: ['jacobsbaai-business-centre', 'jacobsbaai-business-centre-sketch', 'jacobsbaai-business-centre-gable'],
  },
  {
    id: 'ist-green',
    category: 'commercial',
    name: { en: 'IST Green office development (proposal)', af: 'IST Green-kantoorontwikkeling (voorstel)' },
    place: { en: 'N1 highway, Pretoria', af: 'N1-snelweg, Pretoria' },
    year: '2003',
    credit: WWR,
    summary: {
      en: 'A proposal for a green office campus beside the N1.',
      af: '’n Voorstel vir ’n groen kantoorkampus langs die N1.',
    },
    images: ['ist-green-office-proposal'],
  },
  {
    id: 'national-cultural-history-museum',
    category: 'commercial',
    name: { en: 'National Cultural History Museum', af: 'Nasionale Kultuurhistoriese Museum' },
    place: { en: 'Pretoria', af: 'Pretoria' },
    year: '2000',
    credit: `${WWR} with KWP Architects`,
    summary: {
      en: 'The former Mint building converted into the National Cultural History Museum, with an arched glass canopy over Ndebele-patterned walls.',
      af: 'Die voormalige Munt-gebou omskep in die Nasionale Kultuurhistoriese Museum, met ’n geboë glaskap oor mure met Ndebele-patrone.',
    },
    images: ['national-cultural-history-museum-canopy', 'national-cultural-history-museum-mural'],
  },
  {
    id: 'roodeplaat-research-laboratories',
    category: 'commercial',
    name: { en: 'Roodeplaat Research Laboratories', af: 'Roodeplaat-navorsingslaboratoriums' },
    place: { en: 'Near Pretoria', af: 'Naby Pretoria' },
    year: '1984',
    credit: RH,
    summary: {
      en: 'Research laboratories in brick with exposed red steel, outside Pretoria.',
      af: 'Navorsingslaboratoriums in baksteen met sigbare rooi staal, buite Pretoria.',
    },
    images: ['roodeplaat-research-laboratories', 'roodeplaat-research-laboratories-brick'],
  },
];

export const byCategory = (c: Category) => projects.filter((p) => p.category === c);
export const featured = () => projects.filter((p) => p.featured);

export const CATEGORY_ROUTE = { residential: 'residential', sports: 'sports', commercial: 'commercial' } as const;
