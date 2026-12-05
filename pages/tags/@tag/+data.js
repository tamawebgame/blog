import { render } from 'vike/abort';
import { getPostsMetaByTagSlug } from '../../../src/lib/posts.js';

export function data(pageContext) {
  const tagSlug = pageContext.routeParams.tag;
  const result = getPostsMetaByTagSlug(tagSlug);
  if (!result) {
    throw render(404);
  }
  return result;
}