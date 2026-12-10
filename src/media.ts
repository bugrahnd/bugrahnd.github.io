/* Maps the public-style paths used in data.ts to optimisable source images in
   src/assets/images (Astro turns them into responsive AVIF/WebP). */
import type {ImageMetadata} from 'astro';

const files = import.meta.glob<{default: ImageMetadata}>('./assets/images/**/*.webp', {eager: true});

export function image(publicPath: string | undefined): ImageMetadata | undefined {
  if (!publicPath) return undefined;
  const key =
    './assets/images/' +
    publicPath.replace(/^\/assets\/images\//, '').replace(/\.[a-z0-9]+$/i, '').replaceAll('ü', 'u') +
    '.webp';
  return files[key]?.default;
}
