import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Static, one real HTML document per page and per language — that is what
// makes the SEO work. Scroll choreography is progressive enhancement on top.
// SITE_URL / BASE_PATH let the same code build for the real domain (default)
// and for the GitHub Pages demo, which lives under /<repo>/.
export default defineConfig({
  site: process.env.SITE_URL ?? 'https://www.roonargitektearchitects.com',
  base: process.env.BASE_PATH ?? '/',
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'auto' },
  compressHTML: true,
  image: { responsiveStyles: false },
  vite: { plugins: [tailwindcss()] },
});
