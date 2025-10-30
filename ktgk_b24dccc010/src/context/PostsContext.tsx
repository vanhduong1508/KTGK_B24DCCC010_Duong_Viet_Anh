import React, { createContext, useContext } from "react";
import { Post } from "../types";
import { useLocalStorage } from "../hooks/useLocalStorage";

interface PostsContextType {
  posts: Post[];
  createPost: (p: Omit<Post, "id" | "createdAt">) => void;
  updatePost: (id: string, updated: Omit<Post, "id" | "createdAt">) => void;
  deletePost: (id: string) => void;
  getPost: (id: string) => Post | undefined;
}

const PostsContext = createContext<PostsContextType | undefined>(undefined);

const initialPosts: Post[] = [
  {
    id: "1",
    title: "6 lý do tin MU - Amorim đủ sức đua vô địch Ngoại hạng Anh",
    author: "Dương Việt Anh",
    thumbnail: "https://cdn.24h.com.vn/upload/4-2025/images/2025-10-30/man-city-3-0-mu-amorim-1-copy-1761794579-426-width740height489.jpg",
    content:
      "MU đang có chuỗi 3 trận toàn thắng và tinh thần lên rất cao. Nhìn vào cục diện hiện tại của giải Ngoại hạng Anh, các manucian bắt đầu mơ mộng về cuộc đua vô địch.",
    category: "Thể thao",
    createdAt: new Date().toISOString(),
  },
  {
    id: "2",
    title: "HLE đại bại trước Gen.G nhưng khán giả lo cho T1 hơn",
    author: "Phạm Minh Tuấn",
    thumbnail: "https://gamek.mediacdn.vn/133514250583805952/2025/10/29/t1-hle-geng-1-1761717230992-1761717231297600723428.jpg",
    content:
      "T1 cũng được nhắc đến ít nhiều sau trận đấu căng thẳng giữa Gen.G và HLE.",
    category: "Esports",
    createdAt: new Date().toISOString(),
  },
  {
    id: "3",
    title: "Nước ngập khách sạn ở Hội An, khách Tây kể trải nghiệm đi thuyền như Venice",
    author: "Dương Việt Anh",
    thumbnail: "https://cdnphoto.dantri.com.vn/EKThrnkwW4vG9UgaUiGtdPwsxX4=/thumb_w/1360/2025/10/30/thuyen-00-edited-1761785680709.jpg",
    content:
      " Đến Hội An (TP Đà Nẵng) vào ngày mưa lũ, du khách nước ngoài phải đi thuyền, băng qua biển nước. Nhiều người nhận xét đây là trải nghiệm khó quên, họ cảm giác như đang ở Venice (Italia)",
    category: "Khác",
    createdAt: new Date().toISOString(),
  },
  {
    id: "4",
    title: "Cảnh thợ săn bão bay thẳng vào tâm bão có sức gió 280km/h mạnh nhất năm nay",
    author: "Phạm Minh Tuấn",
    thumbnail: "https://cdnphoto.dantri.com.vn/0tNqgW6xzVxLEgq7bIkGrY17R4w=/thumb_w/1320/2025/10/29/canh-tho-san-bao-bay-thang-vao-tam-bao-co-suc-gio-280kmdocx-1761716916114.gif",
    content:
      "Trong chuyến bay mới đây khi bay thẳng vào tâm bão Melissa với sức gió 280km/h được mệnh danh là cơn bão mạnh nhất năm nay, thợ săn bão tại Mỹ đã chụp được cảnh tượng hiếm hoi.",
    category: "Đời sống",
    createdAt: new Date().toISOString(),
  },
  {
    id: "5",
    title: "Những nghệ sĩ hát ca từ lệch chuẩn cần chấn chỉnh",
    author: "Dương Việt Anh",
    thumbnail: "https://cdnphoto.dantri.com.vn/8oXsUEYpfKyOU_f5RMTAR9rTjVI=/thumb_w/1360/2025/10/20/jack-1-cropped-1760962960769.jpg",
    content: 
    "Jack, Pháo, HIEUTHUHAI, Gducky, Hoàng Tôn, Andree... đã biểu diễn những bài hát chứa ca từ lệch chuẩn, bị Ban Tuyên giáo và Dân vận Thành ủy TPHCM yêu cầu chấn chỉnh.",
    category: "Khác",
    createdAt: new Date().toISOString(),
  }
];

export const PostsProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [posts, setPosts] = useLocalStorage<Post[]>(
    "blog_posts_v1",
    initialPosts
  );

  const createPost = (p: Omit<Post, "id" | "createdAt">) => {
    const newPost: Post = {
      ...p,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    setPosts((prev) => [newPost, ...prev]);
  };

  const updatePost = (id: string, updated: Omit<Post, "id" | "createdAt">) => {
    setPosts((prev) => prev.map((p) => (p.id === id ? { ...p, ...updated } : p)));
  };

  const deletePost = (id: string) => {
    if (window.confirm("Bạn có chắc muốn xóa bài viết này?")) {
      setPosts((prev) => prev.filter((p) => p.id !== id));
    }
  };

  const getPost = (id: string) => posts.find((p) => p.id === id);

  return (
    <PostsContext.Provider
      value={{ posts, createPost, updatePost, deletePost, getPost }}
    >
      {children}
    </PostsContext.Provider>
  );
};

export const usePosts = () => {
  const ctx = useContext(PostsContext);
  if (!ctx) throw new Error("usePosts must be used within PostsProvider");
  return ctx;
};
