import { assetUrl } from '../../lib/assetUrl.js';

export default function PostList({ posts }) {
  return (
    <ul className="flex flex-col list-none p-0 m-0 _divide-y divide-brand-border/50">
      {posts.map((post, index) => (
        <li key={post.slug}>
          <a
            href={assetUrl(post.slug)}
            className="flex gap-5 sm:gap-6 py-5 sm:py-6 rounded-lg no-underline text-inherit hover:bg-brand-foreground/5 transition-all max-sm:flex-col"
          >
            <img
              src={assetUrl(
                `post-images/${post.coverImage === 'undefined' || !post.coverImage ? 'lg.png' : post.coverImage}`,
              )}
              alt=""
              className="w-36 sm:w-44 shrink-0 aspect-video rounded-md object-cover max-sm:w-full"
              style={{ imageRendering: 'pixelated' }}
            />

            <div className="flex flex-col justify-center min-w-0 flex-1 gap-1.5">
              <h2 className="text-lg sm:text-xl font-bold leading-snug">
                {post.title}
              </h2>

              {post.tags && (
                <div className="flex gap-2 flex-wrap gap-y-1">
                  {index === 0 && <span className="text-[10px] font-bold uppercase tracking-wide px-6 py-1 rounded-md border bg-red-500 border-red-600 text-white w-fit">New!</span>}
                  {post.tags.map((tag) => (
                    <span key={tag} className="text-[10px] font-bold uppercase tracking-wide px-2 py-1 rounded-md border border-accent/40 bg-accent/10 text-accent">
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              {post.preview && (
                <p className="text-sm opacity-70 line-clamp-2 leading-relaxed">
                  {post.preview}
                </p>
              )}
              <hr className="border-brand-foreground/10" />

              <p className="text-sm opacity-60 max-sm:flex max-sm:flex-col">
                {post.author && (
                  <span>
                    By <span className="font-medium">{post.author.name}</span>
                  </span>
                )}
                {post.author && post.sub && (
                  <span className="max-sm:hidden"> · </span>
                )}
                {post.sub && <time className="opacity-80">{post.sub}</time>}
              </p>
            </div>
          </a>
        </li>
      ))}
    </ul>
  );
}