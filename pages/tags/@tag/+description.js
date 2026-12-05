export default function description(pageContext) {
  const { tag, posts } = pageContext.data ?? {};
  if (!tag) return undefined;
  const count = posts?.length ?? 0;
  return `Tamaweb blog posts tagged “${tag}” (${count} ${count === 1 ? 'post' : 'posts'}).`;
}