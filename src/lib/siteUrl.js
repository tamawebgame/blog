import { assetUrl } from './assetUrl.js';

const viteEnv =
  typeof import.meta !== 'undefined' ? import.meta.env : undefined;

/** Public site origin, no trailing slash (used for Open Graph / canonical URLs). */
export const SITE_ORIGIN = (
  viteEnv?.VITE_SITE_ORIGIN || 'https://tamawebgame.github.io'
).replace(/\/$/, '');

/** Absolute URL for a path under the blog base (`post-images/…`, `images/…`, slugs, etc.). */
export function absoluteAssetUrl(relativePath) {
  const path = assetUrl(relativePath);
  if (path.startsWith('http://') || path.startsWith('https://')) {
    return path;
  }
  return `${SITE_ORIGIN}${path.startsWith('/') ? path : `/${path}`}`;
}

/** Canonical share URL for the current page. */
export function canonicalUrl(pageContext) {
  const { slug, tag } = pageContext.routeParams ?? {};
  if (tag) return absoluteAssetUrl(`tags/${tag}`);
  if (slug) return absoluteAssetUrl(slug);
  const pageId = pageContext.pageId ?? '';
  if (pageId.includes('/latest')) return absoluteAssetUrl('latest');
  return absoluteAssetUrl('');
}