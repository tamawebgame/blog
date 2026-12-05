import { redirect } from 'vike/abort';
import { getAllPostsMeta } from '../../src/lib/posts.js';
import { assetUrl } from '../../src/lib/assetUrl.js';
import { isBrowser } from '../../src/lib/isBrowser.js';

export function data() {
  const [latest] = getAllPostsMeta();
  const fallback = assetUrl('');
  if (!latest?.slug) {
    return { redirectTo: fallback };
  }
  const redirectTo = assetUrl(latest.slug);

  if (isBrowser()) {
    throw redirect(redirectTo, 302);
  }

  return { redirectTo };
}