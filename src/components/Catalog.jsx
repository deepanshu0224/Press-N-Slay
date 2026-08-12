import { useState } from "react";
import { ProductCard } from "./ProductCard.jsx";
import { PRODUCTS, FINISHES } from "../data/products.js";

export function Catalog() {
  const [filter, setFilter] = useState("All");
  const filtered = PRODUCTS.filter((p) => filter === "All" || p.finish === filter);

  return (
    <section className="page">
      <div className="catalog-head">
        <h2>The shade wall</h2>
        <p>Every set below is ready to order — tap a card to send it straight to WhatsApp.</p>
        <div className="filter-row">
          {FINISHES.map((f) => (
            <button
              key={f}
              className={"filter-chip" + (filter === f ? " active" : "")}
              onClick={() => setFilter(f)}
              aria-pressed={filter === f}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {filtered.length > 0 ? (
        <div className="grid">
          {filtered.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      ) : (
        <p className="empty-state">No sets in this finish just yet — check back soon.</p>
      )}
    </section>
  );
}

export default Catalog;
