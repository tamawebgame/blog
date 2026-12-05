import { useData } from 'vike-react/useData';
import PostList from '../../../src/components-v2/PostList/index.jsx';

export default function Page() {
  const { tag, posts } = useData();

  return (
    <div className="mx-6">
      <div className="max-w-4xl mx-auto w-full">
        <h1 className="text-3xl sm:text-4xl font-bold my-2">{tag}</h1>
        <p className="text-sm opacity-70 mb-2">
          {posts.length} {posts.length === 1 ? 'post' : 'posts'}
        </p>
        <PostList posts={posts} />
      </div>
    </div>
  );
}