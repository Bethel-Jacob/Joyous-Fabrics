
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { products } from "../data/products";
import { useCart } from "../context/CartContext";
import { naira } from "../utils/format";
import ProductCard from "../components/ProductCard";
import NotFound from "./NotFound";

export default function ProductDetail() {
  const { slug } = useParams();
  const product = products.find((p) => p.slug === slug);
  const { add } = useCart();

  const [img, setImg] = useState(0);
  const [size, setSize] = useState<string | undefined>();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    setImg(0);
    setSize(undefined);
    setQty(1);
    setAdded(false);
  }, [slug]);

  if (!product) return <NotFound />;

  const gallery = product.images?.length
    ? product.images
    : [product.image];

  const selectedImage = gallery[img] ?? product.image;

  const related = [
    ...products.filter(
      (p) => p.id !== product.id && p.category === product.category
    ),
    ...products.filter(
      (p) => p.id !== product.id && p.category !== product.category
    ),
  ].slice(0, 3);

  const chosen = size ?? product.sizes?.[0];

  return (
    <section className="container section">
      <div className="between small">
        <Link to="/products">← Back to products</Link>
        <span>
          {product.category} / {product.name}
        </span>
      </div>

      <div className="detail">
        <div>
          <img
            className="main-img"
            src={selectedImage}
            alt={product.name}
          />

          <div className="thumbs">
            {gallery.map((image, i) => (
              <button
                key={`${image}-${i}`}
                type="button"
                className={i === img ? "on" : ""}
                onClick={() => setImg(i)}
              >
                <img src={image} alt={`${product.name} view ${i + 1}`} />
              </button>
            ))}
          </div>
        </div>

        <div>
          <span className="eyebrow">{product.category}</span>

          <h1 className="serif">{product.name}</h1>

          <p className="muted">{product.description}</p>

          <p className="price big">{naira(product.price)}</p>

          <p className="small">
            ● {product.available ? "Available now" : "Currently unavailable"}
          </p>

          {product.sizes && (
            <>
              <p className="small">Choose your size</p>

              <div className="tabs">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    type="button"
                    className={s === chosen ? "on" : ""}
                    onClick={() => setSize(s)}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </>
          )}

          <div className="between qty">
            <span className="small">Quantity</span>

            <div className="row">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
              >
                −
              </button>

              <span>{qty}</span>

              <button
                type="button"
                onClick={() => setQty((q) => q + 1)}
              >
                +
              </button>
            </div>
          </div>

          <button
            className="btn wide"
            type="button"
            disabled={!product.available}
            onClick={() => {
              add({
                productId: product.id,
                size: chosen,
                qty,
              });

              setAdded(true);
              window.setTimeout(() => setAdded(false), 1800);
            }}
          >
            {added
              ? "Added to bag"
              : `Add to bag · ${naira(product.price * qty)}`}
          </button>

          {product.details && (
            <details open>
              <summary>Product details & care</summary>
              <p className="muted">{product.description}</p>
              <p className="muted">{product.details}</p>
            </details>
          )}

          {product.delivery && (
            <details>
              <summary>Delivery & exchanges</summary>
              <p className="muted">{product.delivery}</p>
            </details>
          )}
        </div>
      </div>

      <span className="eyebrow">You might also like</span>

      <h2 className="serif">Keep exploring.</h2>

      <div className="grid3">
        {related.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}
