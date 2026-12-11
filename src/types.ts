export type Category = "Ankara" | "Lace" | "Adire / Campala" | "Aso-oke" | "Shoes & Bags" | "Ready-to-Wear" | "Accessories";
export interface Product {
  id: string; slug: string; name: string; category: Category; description: string;
  price: number; available: boolean; image: string; images: string[]; sizes?: string[];
  details?: string; delivery?: string;
}
export type PostCategory = "Stories" | "Insights";
export interface Post {
  slug: string; title: string; category: PostCategory; date: string; excerpt: string;
  image: string; author: string; readTime: number; body: { heading?: string; text: string }[];
}
export interface CartItem { productId: string; size?: string; qty: number }
