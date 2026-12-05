import { postShareDescription } from '../../src/lib/postShare.js';

export default function description(pageContext) {
  const post = pageContext.data?.post;
  if (!post) return undefined;
  return postShareDescription(post);
}