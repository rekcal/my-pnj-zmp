import React from "react";
import { ProductCard } from "./product-card";

const MOCK_PRODUCTS = [
  { id: "p1", name: "Nhẫn Kim Cương PNJ Demi Pavé Vàng 18K", imageUrl: "https://placehold.co/200x200/D4AF37/FFF?text=💍", price: 45_000_000, originalPrice: 52_000_000, category: "ring", isSale: true },
  { id: "p2", name: "Vòng Tay Vàng PNJ Classic Eternal", imageUrl: "https://placehold.co/200x200/C9A84C/FFF?text=📿", price: 18_500_000, category: "bracelet", isNew: true },
  { id: "p3", name: "Dây Chuyền Vàng 14K PNJ Flowers Bloom", imageUrl: "https://placehold.co/200x200/B8860B/FFF?text=⛓", price: 12_800_000, originalPrice: 15_000_000, category: "necklace", isSale: true },
  { id: "p4", name: "Hoa Tai Vàng 18K PNJ Diamond Drop", imageUrl: "https://placehold.co/200x200/FFF8E1/333?text=✨", price: 8_900_000, category: "earring", isNew: true },
];

interface ProductGridProps {
  title?: string;
  onViewAll?: () => void;
}

export function ProductGrid({ title = "Sản phẩm nổi bật", onViewAll }: ProductGridProps) {
  return (
    <div id="product-grid">
      <div className="section-header">
        <h2 className="section-title">{title}</h2>
        {onViewAll && (
          <button id="btn-view-all-products" className="section-link" onClick={onViewAll} style={{ border: "none", background: "none", cursor: "pointer" }}>
            Xem tất cả ›
          </button>
        )}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, padding: "0 16px 16px" }}>
        {MOCK_PRODUCTS.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}
