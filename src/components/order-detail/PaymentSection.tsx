import React from "react";
import type { Order } from "@/types/order";
import { PAYMENT_METHOD_LABELS } from "@/types/order";
import { formatCurrency } from "@/utils/formatter";

export function PaymentSection({ order }: { order: Order }) {
  return (
    <div className="pnj-card" style={{ margin: "0 16px 12px", padding: "16px" }}>
      <h3 style={{ fontFamily: '"Outfit", sans-serif', fontSize: 15, fontWeight: 700, margin: "0 0 12px" }}>
        💳 Thanh toán
      </h3>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: 13, color: "#666" }}>Phương thức</span>
        <span style={{ fontSize: 13, fontWeight: 600 }}>{PAYMENT_METHOD_LABELS[order.paymentMethod]}</span>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 10 }}>
        <span style={{ fontSize: 14, fontWeight: 700 }}>Tổng thanh toán</span>
        <span style={{ fontSize: 18, fontWeight: 800, color: "#D4AF37", fontFamily: '"Outfit", sans-serif' }}>
          {formatCurrency(order.totalAmount)}
        </span>
      </div>
    </div>
  );
}
