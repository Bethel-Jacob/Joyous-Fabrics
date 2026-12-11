import { Link } from "react-router-dom";
import type { Post } from "../types";
import { longDate } from "../utils/format";

export default function PostCard({ post: p }: { post: Post }) {
  return (
    <article className="card">
      <Link to={`/journal/${p.slug}`}><img src={p.image} alt={p.title} /></Link>
      <span className="eyebrow">{p.category} · {longDate(p.date)}</span>
      <h3>{p.title}</h3>
      <p className="muted">{p.excerpt}</p>
      <Link to={`/journal/${p.slug}`} className="link">Read story →</Link>
    </article>
  );
}
