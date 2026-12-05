import { postShareImageUrl } from '../../src/lib/postShare.js';

export default function image(pageContext) {
  const post = pageContext.data?.post;
  if (!post) return undefined;
  return postShareImageUrl(post);
}