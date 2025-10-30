import { useNavigate, useParams } from "react-router-dom";
import { usePosts } from "../context/PostsContext";

export default function PostDetail() {
  const { id } = useParams();
  const { getPost, deletePost } = usePosts();
  const navigate = useNavigate();

  const post = id ? getPost(id) : undefined;
  if (!post) return <p>Không tìm thấy bài viết</p>;

  return (
    <div className="container">
      <h2>{post.title}</h2>
      <p className="meta">
        {post.author} • {new Date(post.createdAt).toLocaleDateString()}
      </p>
      <img src={post.thumbnail} alt={post.title} className="detail-img" />
      <p>{post.content}</p>

      <div className="buttons">
        <button onClick={() => navigate(-1)}>Quay lại</button>
        <button onClick={() => navigate(`/posts/edit/${post.id}`)}>Chỉnh sửa</button>
        <button
          onClick={() => {
            deletePost(post.id);
            navigate("/");
          }}
        >
          Xóa bài viết
        </button>
      </div>
    </div>
  );
}
