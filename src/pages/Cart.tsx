import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { products } from "../data/products";
import { naira } from "../utils/format";

export default function Cart() {
  const { items, total, setQty, remove } = useCart();
  return (
    <section className="container section">
      <span className="eyebrow">Your selection</span>
      <h1 className="serif">A bag full of good things.</h1>
      <p className="small">Preview only · No payment will be collected.</p>
      {!items.length ? (
        <div className="center empty"><p>Your bag is empty.</p><Link to="/products" className="btn">Start exploring</Link></div>
      ) : (
        <>
          {items.map(i => { const p = products.find(x => x.id === i.productId); if (!p) return null; return (
            <div key={i.productId + i.size} className="line">
              <img src={p.image} alt="" />
              <div><Link to={`/products/${p.slug}`}>{p.name}</Link><p className="small muted">{i.size ?? "One size"}</p></div>
              <div className="row"><button onClick={() => setQty(p.id, i.size, i.qty - 1)}>−</button><span>{i.qty}</span><button onClick={() => setQty(p.id, i.size, i.qty + 1)}>+</button></div>
              <span>{naira(p.price * i.qty)}</span>
              <button className="link" onClick={() => remove(p.id, i.size)}>Remove</button>
            </div>); })}
          <p className="between price big"><span>Total</span><span>{naira(total)}</span></p>
        </>
      )}
    </section>
  );
}
