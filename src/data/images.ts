import type { ImageMetadata } from 'astro';
import type { Lang } from '../i18n/routes';
import catalog from '../../scripts/images.json';

/**
 * The photo catalog. Masters live in src/assets/img/ (built from media/ by
 * `npm run images`); alt text in both languages lives in scripts/images.json
 * beside the file it describes.
 */
const files = import.meta.glob<{ default: ImageMetadata }>('../assets/img/*.jpg', { eager: true });

type Catalog = Omit<typeof catalog, '_note'>;
export type ImageKey = keyof Catalog;

export type Photo = { key: ImageKey; src: ImageMetadata; alt: Record<Lang, string> };

export function photo(key: ImageKey): Photo {
  const mod = files[`../assets/img/${key}.jpg`];
  const entry = (catalog as unknown as Record<string, [string, string, string]>)[key];
  if (!mod || !entry) throw new Error(`Missing photo: ${key}`);
  return { key, src: mod.default, alt: { en: entry[1], af: entry[2] } };
}

export const photos = (keys: ImageKey[]) => keys.map(photo);
