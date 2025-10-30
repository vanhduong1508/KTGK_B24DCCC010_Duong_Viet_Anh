import { useState } from "react";
import { usePosts } from "../context/PostsContext";
import PostCard from "./PostCard";
import { Link } from "react-router-dom";

export default function PostList() {
  const { posts } = usePosts();
  const [filter, setFilter] = useState("");

  const filtered = posts.filter((p) =>
    p.title.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div className="container">
      <h2>Danh sách bài viết ({filtered.length})</h2>

      <div className="filter">
        <input
          type="text"
          placeholder="Tìm theo tiêu đề..."
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        />
        <Link to="/create" className="create-btn">
          + Viết bài mới
        </Link>
      </div>

      <div className="grid">
        {filtered.map((p) => (
          <PostCard key={p.id} post={p} />
        ))}
      </div>
    </div>
  );
}
