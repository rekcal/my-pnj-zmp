import React from "react";
import type { Order } from "@/types/order";
import type { ShippingStatus } from "@/types/order";

export function CustomerSection({ order }: { order: Order }) {
  const { shipping } = order;
  return (
    <div className="pnj-card" style={{ margin: "0 16px 12px", padding: "16px" }}>
      <h3 style={{ fontFamily: '"Outfit", sans-serif', fontSize: 15, fontWeight: 700, margin: "0 0 12px" }}>
        📦 Giao hàng
      </h3>
      <div style={{ display: "flex", flexDirection: "column", gap: 6, marginBottom: 14 }}>
        <p style={{ margin: 0, fontSize: 14, fontWeight: 600 }}>{shipping.recipientName}</p>
        <p style={{ margin: 0, fontSize: 13, color: "#666" }}>{shipping.phoneNumber}</p>
        <p style={{ margin: 0, fontSize: 13, color: "#666", lineHeight: 1.5 }}>
          {shipping.address}, {shipping.ward}, {shipping.district}, {shipping.province}
        </p>
      </div>
      {shipping.trackingCode && (
        <div style={{ background: "#f9f9f9", borderRadius: 10, padding: "10px 12px", marginBottom: 14 }}>
          <p style={{ margin: 0, fontSize: 12, color: "#888" }}>Mã vận đơn</p>
          <p style={{ margin: "2px 0 0", fontSize: 14, fontWeight: 700, color: "#1a1a1a", letterSpacing: 1 }}>
            {shipping.trackingCode}
          </p>
        </div>
      )}
      {/* Shipping Timeline */}
      <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
        {shipping.timeline.map((step, idx) => (
          <div key={step.status} style={{ display: "flex", gap: 12 }}>
            {/* Icon column */}
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: 24 }}>
              <div style={{
                width: 22,
                height: 22,
                borderRadius: "50%",
                background: step.isCurrent ? "#D4AF37" : step.isDone ? "#4CAF50" : "#e0e0e0",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 11,
                color: step.isCurrent || step.isDone ? "#fff" : "#999",
                flexShrink: 0,
              }}>
                {step.isDone ? "✓" : step.isCurrent ? "●" : "○"}
              </div>
              {idx < shipping.timeline.length - 1 && (
                <div style={{ width: 2, flex: 1, background: step.isDone ? "#4CAF50" : "#e0e0e0", margin: "3px 0" }} />
              )}
            </div>
            {/* Text */}
            <div style={{ paddingBottom: idx < shipping.timeline.length - 1 ? 14 : 0 }}>
              <p style={{ margin: 0, fontSize: 13, fontWeight: step.isCurrent ? 700 : 500, color: step.isCurrent ? "#D4AF37" : step.isDone ? "#1a1a1a" : "#999" }}>
                {step.label}
              </p>
              {step.timestamp && (
                <p style={{ margin: "2px 0 0", fontSize: 11, color: "#aaa" }}>
                  {new Date(step.timestamp).toLocaleDateString("vi-VN")}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
