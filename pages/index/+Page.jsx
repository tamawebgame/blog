import { useData } from 'vike-react/useData';
import PostList from '../../src/components-v2/PostList/index.jsx';

export default function Page() {
  const { posts } = useData();

  return (
    <div className="mx-6">
      <div className="max-w-4xl mx-auto w-full">
        <PostList posts={posts} />
      </div>
    </div>
  );
}
