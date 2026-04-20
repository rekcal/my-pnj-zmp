import React from "react";
import { formatCurrency } from "@/utils/formatter";

interface Product {
  id: string;
  name: string;
  imageUrl: string;
  price: number;
  originalPrice?: number;
  category: string;
  isNew?: boolean;
  isSale?: boolean;
}

interface ProductCardProps {
  product: Product;
  onClick?: () => void;
}

export function ProductCard({ product, onClick }: ProductCardProps) {
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div
      id={`product-card-${product.id}`}
      className="pnj-card"
      onClick={onClick}
      style={{ cursor: "pointer", overflow: "hidden" }}
    >
      {/* Image */}
      <div style={{ position: "relative", aspectRatio: "1 / 1", overflow: "hidden" }}>
        <img
          src={product.imageUrl}
          alt={product.name}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          loading="lazy"
        />
        {product.isNew && (
          <span style={{
            position: "absolute", top: 8, left: 8,
            background: "#2D6BE4", color: "#fff",
            fontSize: 10, fontWeight: 700, padding: "2px 7px", borderRadius: 6,
          }}>MỚI</span>
        )}
        {discount > 0 && (
          <span style={{
            position: "absolute", top: 8, right: 8,
            background: "#D0021B", color: "#fff",
            fontSize: 10, fontWeight: 700, padding: "2px 7px", borderRadius: 6,
          }}>-{discount}%</span>
        )}
      </div>
      {/* Info */}
      <div style={{ padding: "10px 10px 12px" }}>
        <p style={{
          margin: "0 0 4px",
          fontSize: 13,
          fontWeight: 600,
          color: "#1a1a1a",
          lineHeight: 1.3,
          display: "-webkit-box",
          WebkitLineClamp: 2,
          WebkitBoxOrient: "vertical",
          overflow: "hidden",
        }}>
          {product.name}
        </p>
        <p style={{ margin: 0, fontSize: 12, fontWeight: 700, color: "#D4AF37" }}>
          {formatCurrency(product.price)}
        </p>
        {product.originalPrice && (
          <p style={{ margin: "1px 0 0", fontSize: 11, color: "#999", textDecoration: "line-through" }}>
            {formatCurrency(product.originalPrice)}
          </p>
        )}
      </div>
    </div>
  );
}
