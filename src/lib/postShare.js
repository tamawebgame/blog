import { absoluteAssetUrl } from './siteUrl.js';

const DEFAULT_COVER = 'post-images/lg.png';

/** @param {{ description?: string; preview?: string; content?: string }} post */
export function postShareDescription(post) {
  const fromFrontmatter = post.description;
  if (
    fromFrontmatter &&
    fromFrontmatter !== 'undefined' &&
    fromFrontmatter !== '!undefined'
  ) {
    return fromFrontmatter;
  }
  return post.preview || '';
}

/** @param {{ coverImage?: string }} post */
export function postShareImageUrl(post) {
  const cover = post.coverImage;
  if (cover && cover !== 'undefined') {
    return absoluteAssetUrl(`post-images/${cover}`);
  }
  return absoluteAssetUrl(DEFAULT_COVER);
}