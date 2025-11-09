import React from "react";
import { Star } from "lucide-react";

export default function ProductCard({ product }) {
  const categoryColors = {
    Shoes: "#1976d2",
    "T-Shirt": "#8e24aa",
    Shirt: "#1565c0",
    Electronics: "#00897b",
    Accessories: "#ef6c00",
  };

  return (
    <div
      className="product-card"
      style={{
        borderTop: `4px solid ${categoryColors[product.category] || "#ccc"}`,
      }}
    >
      <img
        src={product.image || "/placeholder.jpg"}
        alt={product.name}
        onError={(e) => (e.target.src = "/placeholder.jpg")}
      />
      <h3>{product.name}</h3>
      <p>{product.brand}</p>
      <p className="price">₹{product.price}</p>

      <p className="category" style={{ color: categoryColors[product.category] }}>
        {product.category}
      </p>

      <div className="rating">
        <Star size={16} color="#ffb300" fill="#ffb300" />
        <span>{product.rating}</span>
      </div>
    </div>
  );
}
