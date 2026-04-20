import React from "react";
import type { Order } from "@/types/order";
import { OrderItemCard } from "./OrderItemCard";
import { formatCurrency } from "@/utils/formatter";
import { formatPoints } from "@/utils/formatter";

export function ProductsSection({ order }: { order: Order }) {
  return (
    <div className="pnj-card" style={{ margin: "0 16px 12px", padding: "16px" }}>
      <h3 style={{ fontFamily: '"Outfit", sans-serif', fontSize: 15, fontWeight: 700, margin: "0 0 4px" }}>
        Sản phẩm ({order.items.length})
      </h3>
      {order.items.map((item) => (
        <OrderItemCard key={item.id} item={item} />
      ))}
      {/* Summary */}
      <div style={{ marginTop: 12, paddingTop: 12, borderTop: "1px solid #f0f0f0", display: "flex", flexDirection: "column", gap: 8 }}>
        <SummaryRow label="Tạm tính" value={formatCurrency(order.subtotal)} />
        <SummaryRow label="Phí vận chuyển" value={order.shippingFee === 0 ? "Miễn phí" : formatCurrency(order.shippingFee)} />
        {order.discountAmount > 0 && (
          <SummaryRow label="Giảm giá" value={`-${formatCurrency(order.discountAmount)}`} color="#D0021B" />
        )}
        {order.pointsUsed > 0 && (
          <SummaryRow label="Dùng điểm" value={`-${formatPoints(order.pointsUsed)} điểm`} color="#D0021B" />
        )}
        <SummaryRow label="Tổng cộng" value={formatCurrency(order.totalAmount)} bold large />
        {order.pointsEarned > 0 && (
          <div style={{ textAlign: "right" }}>
            <span style={{ fontSize: 12, color: "#D4AF37", fontWeight: 600 }}>
              ⭐ Nhận {formatPoints(order.pointsEarned)} điểm
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

function SummaryRow({ label, value, color, bold, large }: { label: string; value: string; color?: string; bold?: boolean; large?: boolean }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between" }}>
      <span style={{ fontSize: large ? 15 : 13, fontWeight: large ? 700 : 400, color: "#666" }}>{label}</span>
      <span style={{ fontSize: large ? 16 : 13, fontWeight: bold ? 700 : 500, color: color || (large ? "#1a1a1a" : "#333") }}>
        {value}
      </span>
    </div>
  );
}
