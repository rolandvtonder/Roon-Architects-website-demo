# Roon Architects — website

Bilingual (English / Afrikaans) static site for Roon Argitekte, Paternoster.
Built with Astro + Tailwind v4 + Lenis. Every page is real HTML, so it is fast and fully indexable.

## Run it

```powershell
npm install
npm run dev        # http://localhost:4321
npm run build      # writes the finished site to dist/
npm run preview    # serve dist/ locally
```

## Publish

Upload the contents of `dist/` to any static host (Netlify, Vercel, Cloudflare Pages, or cPanel `public_html`), then point
`roonargitektearchitects.com` at it. After launch, add the site to Google Search Console and submit
`https://www.roonargitektearchitects.com/sitemap.xml`. A Google Business Profile for the Paternoster address helps local search most of all.

## Where things live

| What | File |
| --- | --- |
| Phone numbers, address, Facebook, WhatsApp | `src/data/site.ts` |
| Projects (names, years, text in both languages) | `src/data/projects.ts` |
| Construction journal groups | `src/data/journal.ts` |
| Page titles & meta descriptions | `src/i18n/ui.ts` |
| URLs for both languages | `src/i18n/routes.ts` |
| Photos + alt text (EN/AF) | `scripts/images.json` → run `npm run images` |
| Colours & fonts | `src/styles/global.css` (`@theme`) |
| Home scroll choreography | `src/scripts/stage.ts` |

To add a photo: put the original in `media/`, add it to `scripts/photo-index.tsv` and `scripts/images.json`, run `npm run images`, then reference its key in a project or journal entry.

## SEO included

Per-page titles and descriptions in both languages · canonical URLs · `hreflang` en/af/x-default · Open Graph and Twitter cards with a 1200×630 image per page ·
JSON-LD (`ProfessionalService`/`LocalBusiness`, `Person`, `WebSite`, `BreadcrumbList`, project `ItemList`s, `FAQPage`, `ImageGallery`) ·
sitemap with language alternates · robots.txt · geo meta for Paternoster · responsive WebP images with alt text · one `<h1>` per page · semantic HTML.
