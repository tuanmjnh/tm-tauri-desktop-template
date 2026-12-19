export type Theme = "dark" | "light";

export type PageKey = "overview" | "posts" | "pages" | "media" | "comments";

export type PostStatus = "published" | "draft" | "review";

export type Post = {
  id: number;
  title: string;
  author: string;
  status: PostStatus;
  updatedAt: string;
};

export type MediaItem = {
  id: number;
  name: string;
  type: string;
  size: string;
  gradient: string;
};
