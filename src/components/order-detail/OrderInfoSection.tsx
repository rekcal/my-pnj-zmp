import React from "react";
import type { Order } from "@/types/order";
import { ORDER_STATUS_LABELS, ORDER_STATUS_COLORS, PAYMENT_METHOD_LABELS } from "@/types/order";
import { formatDateTime, formatDate } from "@/utils/date";

export function OrderInfoSection({ order }: { order: Order }) {
  return (
    <div className="pnj-card" style={{ margin: "12px 16px", padding: "16px" }}>
      <h3 style={{ fontFamily: '"Outfit", sans-serif', fontSize: 15, fontWeight: 700, margin: "0 0 12px" }}>
        Thông tin đơn hàng
      </h3>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <Row label="Mã đơn" value={order.orderCode} bold />
        <Row label="Ngày đặt" value={formatDateTime(order.createdAt)} />
        <Row label="Trạng thái">
          <span className={`status-badge status-badge--${order.status.toLowerCase()}`}>
            {ORDER_STATUS_LABELS[order.status]}
          </span>
        </Row>
        <Row label="Thanh toán" value={PAYMENT_METHOD_LABELS[order.paymentMethod]} />
        <Row label="Trạng thái TT">
          <span style={{ fontSize: 13, color: order.paymentStatus === "PAID" ? "#155724" : "#856404", fontWeight: 600 }}>
            {order.paymentStatus === "PAID" ? "✓ Đã thanh toán" : "⏳ Chờ thanh toán"}
          </span>
        </Row>
      </div>
    </div>
  );
}

function Row({ label, value, bold, children }: { label: string; value?: string; bold?: boolean; children?: React.ReactNode }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <span style={{ fontSize: 13, color: "#888" }}>{label}</span>
      {children || (
        <span style={{ fontSize: 13, fontWeight: bold ? 700 : 500, color: "#1a1a1a" }}>{value}</span>
      )}
    </div>
  );
}
