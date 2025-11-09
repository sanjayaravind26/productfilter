import React from "react";
import "./FilterPanel.css";

export default function FilterPanel({ filters = {}, active = {}, onChange }) {
  function toggle(key, val) {
    const copy = { ...active };
    copy[key] = copy[key] || [];
    const idx = copy[key].indexOf(val);
    if (idx >= 0) copy[key].splice(idx, 1);
    else copy[key].push(val);
    onChange(copy);
  }

  function update(key, val) {
    onChange({ ...active, [key]: val });
  }

  // derive sizeOptions from selected category(s)
  const selectedCats = active.category || [];
  let sizeOptions = [];
  if (selectedCats.length > 0) {
  sizeOptions = selectedCats.flatMap(cat => filters.sizeMap?.[cat] || []);
  sizeOptions = Array.from(new Set(sizeOptions));
} else {
  sizeOptions = []; // no sizes until category is chosen
}


  return (
    <div className="filter-panel">
      {/* Search */}
      <div className="filter-section">
        <label>Search</label>
        <input
          type="text"
          placeholder="Search..."
          value={active.search || ""}
          onChange={(e) => update("search", e.target.value)}
        />
      </div>

      {/* Category */}
      {filters.categories && (
        <div className="filter-section">
          <label>Category</label>
          <div className="filter-buttons">
            {filters.categories.map((c) => (
              <button
                key={c}
                className={active.category?.includes(c) ? "active" : ""}
                onClick={() => toggle("category", c)}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Brand */}
      {filters.brands && (
        <div className="filter-section">
          <label>Brand</label>
          <div className="filter-buttons">
            {filters.brands.map((b) => (
              <button
                key={b}
                className={active.brand?.includes(b) ? "active" : ""}
                onClick={() => toggle("brand", b)}
              >
                {b}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Color */}
      {filters.colors && (
        <div className="filter-section">
          <label>Color</label>
          <div className="filter-buttons">
            {filters.colors.map((c) => (
              <button
                key={c}
                className={active.color?.includes(c) ? "active" : ""}
                onClick={() => toggle("color", c)}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Size (dynamic) */}
      {sizeOptions.length > 0 && (
        <div className="filter-section">
          <label>Size</label>
          <div className="filter-buttons">
            {sizeOptions.map((s) => (
              <button
                key={s}
                className={active.size?.includes(String(s)) ? "active" : ""}
                onClick={() => toggle("size", String(s))}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Price */}
      <div className="filter-section">
        <label>Price Range</label>
        <input
          type="number"
          placeholder="Min"
          value={active.minPrice || ""}
          onChange={(e) => update("minPrice", e.target.value ? Number(e.target.value) : "")}
        />
        <input
          type="number"
          placeholder="Max"
          value={active.maxPrice || ""}
          onChange={(e) => update("maxPrice", e.target.value ? Number(e.target.value) : "")}
        />
      </div>

      {/* Rating */}
      <div className="filter-section">
        <label>Min Rating</label>
        <select value={active.rating || ""} onChange={(e) => update("rating", e.target.value)}>
          <option value="">Any</option>
          <option value="4">4★ & above</option>
          <option value="4.5">4.5★ & above</option>
        </select>
      </div>
    </div>
  );
}



