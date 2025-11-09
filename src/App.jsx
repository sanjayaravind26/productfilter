import React, { useEffect, useState } from "react";
import FilterPanel from "./components/FilterPanel";
import ActiveFiltersBar from "./components/ActiveFiltersBar";
import ProductList from "./components/ProductList";
import { fetchProducts, fetchFilters } from "./utils/api";
import "./index.css";

export default function App() {
  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [filters, setFilters] = useState({});
  const [active, setActive] = useState({});
  const [sort, setSort] = useState("default");

  useEffect(() => {
    async function load() {
      const data = await fetchProducts();
      setProducts(data);
      setFiltered(data);
      const f = await fetchFilters(data);
      setFilters(f);
    }
    load();
  }, []);

 useEffect(() => {
  let result = products.filter((p) => {
    // ✅ Category filter
    if (active.category && active.category.length > 0 && !active.category.includes(p.category))
      return false;

    // ✅ Brand filter
    if (active.brand && active.brand.length > 0 && !active.brand.includes(p.brand))
      return false;

    // ✅ Color filter
    if (active.color && active.color.length > 0 && !active.color.includes(p.color))
      return false;

    // ✅ Size filter — now supports `sizes: [ ... ]`
    if (active.size && active.size.length > 0) {
      if (p.sizes && Array.isArray(p.sizes)) {
        // At least one of the selected sizes must exist in product.sizes
        const hasSize = active.size.some((s) => p.sizes.includes(s) || p.sizes.includes(Number(s)));
        if (!hasSize) return false;
      }
    }

    // ✅ Price range filter
    if (active.minPrice && p.price < active.minPrice) return false;
    if (active.maxPrice && p.price > active.maxPrice) return false;

    // ✅ Rating filter
    if (active.rating && p.rating < active.rating) return false;

    // ✅ Search filter
    if (active.search && !p.name.toLowerCase().includes(active.search.toLowerCase()))
      return false;

    return true;
  });

  setFiltered(result);
}, [active, products]);



  return (
    <div className="app-layout">
      <aside className="sidebar">
        <h2>Filters</h2>
        <FilterPanel filters={filters} active={active} onChange={setActive} />
      </aside>

      <main className="main-content">
        <ActiveFiltersBar active={active} onChange={setActive} />

        {/* top bar: title left, sort right */}
        <div className="top-bar">
          <h2 className="products-title">Products ({filtered.length})</h2>
          <div className="sort-container" aria-hidden={false}>
           
          </div>
        </div>

        <ProductList products={filtered} />
      </main>
    </div>
  );
}
