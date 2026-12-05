import fs from 'node:fs';
import path from 'node:path';
import {
  getAllTagSlugs,
  getPostsFeedJson,
  getSitemapPosts,
} from '../src/lib/posts.js';

const SITE_ORIGIN = (
  process.env.VITE_SITE_ORIGIN || 'https://tamawebgame.github.io'
).replace(/\/$/, '');
const BLOG_BASE = '/blog/';
const OUT_DIR = path.join(process.cwd(), 'dist', 'client');

function blogUrl(slug) {
  const suffix = slug ? `${slug.replace(/^\/+/, '')}` : '';
  return `${SITE_ORIGIN}${BLOG_BASE}${suffix}`;
}

function escapeXml(text) {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function urlEntry(loc, lastmod) {
  const lastmodTag = lastmod ? `\n    <lastmod>${lastmod}</lastmod>` : '';
  return `  <url>\n    <loc>${escapeXml(loc)}</loc>${lastmodTag}\n  </url>`;
}

const posts = getSitemapPosts();
const tagSlugs = getAllTagSlugs();
const indexLastmod =
  posts.map((p) => p.lastmod).filter(Boolean).sort().at(-1) ?? undefined;

const urls = [
  urlEntry(blogUrl(''), indexLastmod),
  urlEntry(blogUrl('latest'), indexLastmod),
  ...tagSlugs.map((tagSlug) =>
    urlEntry(blogUrl(`tags/${tagSlug}`), indexLastmod),
  ),
  ...posts.map((p) => urlEntry(blogUrl(p.slug), p.lastmod)),
];

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>
`;

const robots = `User-agent: *
Allow: /

Sitemap: ${blogUrl('sitemap.xml')}
`;

if (!fs.existsSync(OUT_DIR)) {
  console.error(`generate-sitemap: missing ${OUT_DIR} — run "vike build" first.`);
  process.exit(1);
}

fs.writeFileSync(path.join(OUT_DIR, 'sitemap.xml'), sitemap, 'utf8');
fs.writeFileSync(path.join(OUT_DIR, 'robots.txt'), robots, 'utf8');

const postsFeed = getPostsFeedJson({
  siteOrigin: SITE_ORIGIN,
  blogBase: BLOG_BASE,
});
fs.writeFileSync(
  path.join(OUT_DIR, 'posts.json'),
  `${JSON.stringify(postsFeed, null, 2)}\n`,
  'utf8',
);

console.log(
  `Wrote sitemap.xml (${urls.length} URLs), robots.txt, and posts.json (${postsFeed.length} posts) to dist/client`,
);