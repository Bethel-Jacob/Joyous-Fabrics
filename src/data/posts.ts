import type { Post } from "../types";
const body = [
  { heading: "It starts with paying attention.", text: "Great experiences rarely happen by accident. They grow out of small decisions: choosing the right materials, listening to a customer, and giving a familiar idea a little more care." },
  { heading: "A thoughtful approach", text: "Behind our work are real people, local knowledge and a commitment to keep learning. We make room for new ideas while staying true to the things our customers value." },
  { text: "Better everyday experiences begin with the details." },
];
const base = { date: "2026-09-12", excerpt: "Ideas, inspiration and a closer look at how we work.", author: "Joyous Fabrics & More team", readTime: 4, body };
export const posts: Post[] = [
  { ...base, slug: "a-wardrobe-that-feels-like-you", title: "A wardrobe that feels like you", category: "Stories", image: "/images/rack-light.jpg" },
  { ...base, slug: "three-ways-to-wear-your-linen-shirt", title: "Three ways to wear your linen shirt", category: "Insights", image: "/images/backpack.jpg" },
  { ...base, slug: "meet-the-makers", title: "Meet the makers behind the collection", category: "Stories", image: "/images/dress.jpg" },
  { ...base, slug: "a-guide-to-caring-for-your-clothes", title: "A guide to caring for your clothes", category: "Insights", image: "/images/rack-dark.jpg" },
  { ...base, slug: "the-lagos-weekend-edit", title: "The Lagos weekend edit", category: "Stories", image: "/images/rack-dark.jpg" },
  { ...base, slug: "fewer-pieces-more-possibilities", title: "Fewer pieces. More possibilities.", category: "Insights", image: "/images/rack-light.jpg" },
];
