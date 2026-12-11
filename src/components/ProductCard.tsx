
import { Link } from "react-router-dom";
import type { Product } from "../types";

export default function ProductCard({ product: p }: { product: Product }) {
  return (
    <article className="card">
      <Link to={`/products/${p.slug}`}>
        <img src={p.image} alt={p.name} loading="lazy" />
      </Link>

      <div className="card-body">
        <span className="eyebrow">{p.category}</span>

        <h3>{p.name}</h3>

        <p className="muted">{p.description}</p>

        <Link to={`/products/${p.slug}`} className="link">
          Enquire →
        </Link>
      </div>
    </article>
  );
}
