import type { MediaItem, Post } from "@/types";

export const posts: Post[] = [
  { id: 1, title: "Building a Rust-first desktop shell", author: "Minh Tran", status: "published", updatedAt: "Dec 18, 2026" },
  { id: 2, title: "Design tokens with Tailwind CSS v4", author: "Lan Pham", status: "published", updatedAt: "Dec 16, 2026" },
  { id: 3, title: "Shipping updates with Tauri bundles", author: "Minh Tran", status: "review", updatedAt: "Dec 15, 2026" },
  { id: 4, title: "Local-first content storage", author: "An Nguyen", status: "draft", updatedAt: "Dec 12, 2026" },
  { id: 5, title: "Keyboard shortcuts for editors", author: "Lan Pham", status: "draft", updatedAt: "Dec 10, 2026" },
  { id: 6, title: "Release notes: version 0.1.0", author: "Minh Tran", status: "published", updatedAt: "Dec 08, 2026" },
];

export const mediaItems: MediaItem[] = [
  { id: 1, name: "hero-banner.webp", type: "Image", size: "482 KB", gradient: "from-indigo-500/70 to-sky-500/60" },
  { id: 2, name: "dashboard-dark.png", type: "Image", size: "1.2 MB", gradient: "from-fuchsia-500/60 to-indigo-500/70" },
  { id: 3, name: "launch-video.mp4", type: "Video", size: "18.4 MB", gradient: "from-amber-500/60 to-rose-500/60" },
  { id: 4, name: "team-photo.jpg", type: "Image", size: "734 KB", gradient: "from-emerald-500/60 to-cyan-500/60" },
  { id: 5, name: "brand-mark.svg", type: "Vector", size: "12 KB", gradient: "from-slate-400/60 to-slate-600/60" },
  { id: 6, name: "podcast-cover.png", type: "Image", size: "320 KB", gradient: "from-violet-500/60 to-pink-500/60" },
  { id: 7, name: "demo-clip.mp4", type: "Video", size: "9.6 MB", gradient: "from-blue-500/60 to-teal-500/60" },
  { id: 8, name: "icons-sheet.svg", type: "Vector", size: "48 KB", gradient: "from-orange-500/60 to-yellow-500/60" },
];
