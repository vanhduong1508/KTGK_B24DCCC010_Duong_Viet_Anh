import { Link } from "react-router-dom";
import { Post } from "../types";
import { usePosts } from "../context/PostsContext";

export default function PostCard({ post }: { post: Post }) {
  const { deletePost } = usePosts();

  return (
    <div className="post-card">
      <img src={post.thumbnail} alt={post.title} />
      <h3>{post.title}</h3>
      <p className="meta">
        {post.author} • {new Date(post.createdAt).toLocaleDateString()}
      </p>
      <p>{post.content.slice(0, 100)}...</p>
      <div className="buttons">
        <Link to={`/posts/${post.id}`}>Đọc thêm</Link>
        <button onClick={() => deletePost(post.id)}>Xóa</button>
      </div>
    </div>
  );
}
