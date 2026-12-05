import { getAllTagSlugs } from '../../../src/lib/posts.js';

export async function onBeforePrerenderStart() {
  return getAllTagSlugs().map((tagSlug) => `/tags/${tagSlug}`);
}