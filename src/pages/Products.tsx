
import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { products } from "../data/products";
import ProductCard from "../components/ProductCard";
import FilterTabs from "../components/FilterTabs";

const categories = [
  "All",
  "Ankara",
  "Lace",
  "Adire / Campala",
  "Aso-oke",
  "Shoes & Bags",
  "Ready-to-Wear",
  "Accessories",
];

export default function Products() {
  const [params, setParams] = useSearchParams();

  const cat = params.get("category") ?? "All";
  const q = params.get("q") ?? "";

  const update = (key: string, value: string) => {
    const next = new URLSearchParams(params);

    if (value && value !== "All") {
      next.set(key, value);
    } else {
      next.delete(key);
    }

    setParams(next);
  };

  const filtered = useMemo(
    () =>
      products.filter(
        (p) =>
          (cat === "All" || p.category === cat) &&
          `${p.name} ${p.description} ${p.category}`
            .toLowerCase()
            .includes(q.toLowerCase())
      ),
    [cat, q]
  );

  return (
    <section className="container section">
      <span className="eyebrow">WE DEAL IN</span>

      <h1 className="serif">Our fabrics and more</h1>

      <p className="muted">
        Explore our collection of quality fabrics, fashion and accessories.
      </p>

      <div className="toolbar">
        <FilterTabs
          options={categories}
          value={categories.includes(cat) ? cat : "All"}
          onChange={(value) => update("category", value)}
        />

        <input
          type="search"
          placeholder="Search our collection..."
          value={q}
          onChange={(e) => update("q", e.target.value)}
        />
      </div>

      {filtered.length > 0 ? (
        <div className="grid3">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <p className="muted empty">
          No categories match your search.
        </p>
      )}

      <div className="section">
        <p className="muted">
          Can't find what you want? Call{" "}
          <a href="tel:08037002118">0803 700 2118</a>{" "}
          or visit our store in Kubwa.
        </p>
      </div>
    </section>
  );
}
