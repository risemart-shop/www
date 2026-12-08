import { getImage } from 'astro:assets';
import type { ImageMetadata } from 'astro';

const rawModules = import.meta.glob<{ default: ImageMetadata }>('/src/assets/brands/*.jpg', {
  eager: true,
});

const HERO_WIDTH_FILES = new Set(['kadkokoa-9', 'kadkokoa-6', 'lookbook-1', 'pipatchara-4', 'rubberkiller-0']);

export type BrandImageMap = Record<string, string>;

let cachedMap: Promise<BrandImageMap> | null = null;

export function getBrandImages(): Promise<BrandImageMap> {
  if (cachedMap) return cachedMap;

  cachedMap = (async () => {
    const entries = await Promise.all(
      Object.entries(rawModules).map(async ([filePath, mod]) => {
        const key = filePath.split('/').pop()?.replace(/\.jpg$/, '') ?? filePath;
        const width = HERO_WIDTH_FILES.has(key) ? 800 : 480;
        const optimized = await getImage({
          src: mod.default,
          format: 'webp',
          width,
          quality: 78,
        });

        return [key, optimized.src] as const;
      }),
    );

    return Object.fromEntries(entries);
  })();

  return cachedMap;
}
