import { IPost } from '../types';
import './PostItem.css';

interface PostItemProps {
  post: IPost;
}

const PostItem = ({ post }: PostItemProps) => {
  return (
    <div className="post-item">
      <span className="post-item__id">#{post.id}</span>
      <p className="post-item__title">{post.title}</p>
    </div>
  );
};

export default PostItem;
