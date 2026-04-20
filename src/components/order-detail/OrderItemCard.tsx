import React from "react";
import type { OrderItem } from "@/types/order";
import { formatCurrency } from "@/utils/formatter";

export function OrderItemCard({ item }: { item: OrderItem }) {
  return (
    <div style={{ display: "flex", gap: 12, padding: "12px 0", borderBottom: "1px solid #f0f0f0" }}>
      <img
        src={item.product.imageUrl}
        alt={item.product.name}
        style={{ width: 64, height: 64, borderRadius: 10, objectFit: "cover", flexShrink: 0 }}
      />
      <div style={{ flex: 1, minWidth: 0 }}>
        <p style={{ margin: "0 0 4px", fontSize: 14, fontWeight: 600, lineHeight: 1.3 }}>
          {item.product.name}
        </p>
        <p style={{ margin: "0 0 2px", fontSize: 12, color: "#888" }}>
          {item.product.category}{item.product.size ? ` — Size ${item.product.size}` : ""}
        </p>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 6 }}>
          <span style={{ fontSize: 13, color: "#666" }}>× {item.quantity}</span>
          <div style={{ textAlign: "right" }}>
            <p style={{ margin: 0, fontSize: 14, fontWeight: 700, color: "#D4AF37" }}>
              {formatCurrency(item.totalPrice)}
            </p>
            {item.discountAmount > 0 && (
              <p style={{ margin: 0, fontSize: 11, color: "#D0021B" }}>
                -{formatCurrency(item.discountAmount)}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
