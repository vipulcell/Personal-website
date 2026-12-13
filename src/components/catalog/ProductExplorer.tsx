"use client";

import { useState } from "react";
import { categories, findProducts } from "@/data/catalog";
import { ProductTable } from "./ProductTable";

export function ProductExplorer() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  return (
    <>
      <label htmlFor="product-search">Search by product name or CAS number</label>
      <input
        id="product-search"
        type="search"
        placeholder="Acetone or 67-64-1"
        autoComplete="off"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />
      <div className="chips" role="group" aria-label="Category">
        {[{ slug: "", name: "All" }, ...categories].map((item) => (
          <button key={item.slug} type="button" aria-pressed={category === item.slug} onClick={() => setCategory(item.slug)}>
            {item.name}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        <ProductTable products={findProducts(query, category)} />
      </div>
    </>
  );
}
