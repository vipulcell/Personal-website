"use client";

import { useState } from "react";
import { findProducts } from "@/data/catalog";
import { ProductTable } from "./ProductTable";

export function HomeSearch() {
  const [query, setQuery] = useState("");
  const results = query.trim() ? findProducts(query) : null;
  return (
    <>
      <label htmlFor="home-search">Search by product name or CAS number</label>
      <input
        id="home-search"
        type="search"
        placeholder="Acetone or 67-64-1"
        autoComplete="off"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />
      <div aria-live="polite">
        {results ? <ProductTable products={results} /> : null}
      </div>
    </>
  );
}
