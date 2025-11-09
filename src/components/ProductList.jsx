import React, { useState } from "react";

export default function ProductList({ products }) {
  const [sort, setSort] = useState("");

  const sorted = [...products].sort((a, b) => {
    if (sort === "low") return a.price - b.price;
    if (sort === "high") return b.price - a.price;
    if (sort === "rating") return b.rating - a.rating;
    return 0;
  });

  return (
    <div>
      {/* --- Sort dropdown aligned to the right --- */}
      <div
        className="sort-bar"
        style={{
          display: "flex",
          justifyContent: "flex-end",
          alignItems: "center",
          marginBottom: "15px",
        }}
      >
        <label style={{ marginRight: "8px", fontWeight: "500" }}>Sort by:</label>
        <select
          onChange={(e) => setSort(e.target.value)}
          style={{
            padding: "6px 10px",
            borderRadius: "6px",
            border: "1px solid #ccc",
            fontSize: "0.9rem",
            backgroundColor: "#fff",
            cursor: "pointer",
          }}
        >
          <option value="">Default</option>
          <option value="low">Price: Low → High</option>
          <option value="high">Price: High → Low</option>
          <option value="rating">Rating: High → Low</option>
        </select>
      </div>

      {/* --- Product grid --- */}
      {sorted.length === 0 ? (
        <p className="no-results">No products found.</p>
      ) : (
        <div className="product-grid">
          {sorted.map((p) => (
            <div key={p.id} className="product-card" data-category={p.category}>
             <img
  src={p.image || p.image_url || "/placeholder.jpg"}
  alt={p.name}
  onError={(e) => (e.target.src = "/placeholder.jpg")}
/>
              <h3>{p.name}</h3>
              <p className="brand">{p.brand}</p>
              <p>
                ₹{p.price} | ⭐ {p.rating}
              </p>
              <p className="category">{p.category}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}


