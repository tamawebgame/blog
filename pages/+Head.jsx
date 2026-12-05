import { usePageContext } from 'vike-react/usePageContext';
import { canonicalUrl } from '../src/lib/siteUrl.js';

export function Head() {
  const pageContext = usePageContext();
  const url = canonicalUrl(pageContext);
  const post = pageContext.data?.post;
  const ogType = post ? 'article' : 'website';

  return (
    <>
      <link rel="canonical" href={url} />
      <meta property="og:url" content={url} />
      <meta property="og:site_name" content="Tamaweb Blog" />
      <meta property="og:type" content={ogType} />
      <meta property="og:locale" content="en_US" />
      <meta name="twitter:card" content="summary_large_image" />
      {post?.author?.name && (
        <meta name="twitter:creator" content={post.author.name} />
      )}
    </>
  );
}