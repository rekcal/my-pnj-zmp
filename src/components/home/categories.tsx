import React from "react";
import { PRODUCT_CATEGORIES } from "@/utils/constants";

interface CategoriesProps {
  onSelect?: (id: string) => void;
}

export function Categories({ onSelect }: CategoriesProps) {
  return (
    <div id="category-grid" style={{ padding: "0 16px 16px" }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10 }}>
        {PRODUCT_CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            id={`cat-${cat.id}`}
            onClick={() => onSelect?.(cat.id)}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 6,
              padding: "14px 8px",
              borderRadius: 14,
              border: "1.5px solid rgba(212,175,55,0.2)",
              background: "rgba(255,255,255,0.8)",
              cursor: "pointer",
              transition: "all 0.2s ease",
            }}
            onMouseDown={(e) => {
              (e.currentTarget as HTMLButtonElement).style.transform = "scale(0.95)";
              (e.currentTarget as HTMLButtonElement).style.background = "rgba(212,175,55,0.08)";
            }}
            onMouseUp={(e) => {
              (e.currentTarget as HTMLButtonElement).style.transform = "scale(1)";
              (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.8)";
            }}
          >
            <span style={{ fontSize: 28, lineHeight: 1 }}>{cat.emoji}</span>
            <span style={{ fontSize: 12, fontWeight: 600, color: "#4a3000", fontFamily: '"Inter", sans-serif' }}>
              {cat.label}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
