import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { usePosts } from "../context/PostsContext";
import { Post } from "../types";

export default function PostForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { createPost, getPost, updatePost } = usePosts();

  const editing = Boolean(id);
  const post = id ? getPost(id) : undefined;

  const [form, setForm] = useState<Omit<Post, "id" | "createdAt">>({
    title: "",
    author: "",
    thumbnail: "",
    content: "",
    category: "Khác",
  });

  useEffect(() => {
    if (post) setForm({ ...post });
  }, [post]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const validate = () => {
    if (form.title.length < 10) return alert("Tiêu đề phải >= 10 ký tự");
    if (form.author.length < 3) return alert("Tác giả phải >= 3 ký tự");
    if (form.content.length < 50) return alert("Nội dung phải >= 50 ký tự");
    return true;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    if (editing && id) {
      updatePost(id, form);
      alert("Cập nhật thành công!");
      navigate(`/posts/${id}`);
    } else {
      createPost(form);
      alert("Đăng bài thành công!");
      navigate("/");
    }
  };

  return (
    <div className="container">
      <h2>{editing ? "Chỉnh sửa bài viết" : "Tạo bài viết mới"}</h2>

      <form onSubmit={handleSubmit} className="post-form">
        <label>Tiêu đề</label>
        <input name="title" value={form.title} onChange={handleChange} required />

        <label>Tác giả</label>
        <input name="author" value={form.author} onChange={handleChange} required />

        <label>Ảnh Thumbnail (URL)</label>
        <input name="thumbnail" value={form.thumbnail} onChange={handleChange} />

        <label>Nội dung</label>
        <textarea
          name="content"
          rows={10}
          value={form.content}
          onChange={handleChange}
          required
        />

        <label>Thể loại</label>
        <select name="category" value={form.category} onChange={handleChange}>
          <option>Công nghệ</option>
          <option>Du lịch</option>
          <option>Ẩm thực</option>
          <option>Thể thao</option>
          <option>Esports</option>
          <option>Đời sống</option>
          <option>Khác</option>
        </select>

        <div className="buttons">
          <button type="submit">{editing ? "Cập nhật" : "Đăng bài"}</button>
          <button type="button" onClick={() => navigate(-1)}>
            Hủy
          </button>
        </div>
      </form>
    </div>
  );
}
