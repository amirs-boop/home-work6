import { IPost } from '../types';
import PostItem from './PostItem';
import './PostList.css';

interface PostListProps {
  posts: IPost[];
  loading: boolean;
  userName: string;
}

const PostList = ({ posts, loading, userName }: PostListProps) => {
  if (loading) {
    return (
      <div className="post-list post-list--state">
        <div className="post-list__spinner" />
        <p>Загружаем посты...</p>
      </div>
    );
  }

  return (
    <section className="post-list">
      <h2 className="post-list__title">
        Посты — <span>{userName}</span>
      </h2>
      <p className="post-list__count">{posts.length} публикаций</p>
      <div className="post-list__items">
        {posts.map((post) => (
          <PostItem key={post.id} post={post} />
        ))}
      </div>
    </section>
  );
};

export default PostList;
