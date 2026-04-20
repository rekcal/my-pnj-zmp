import React from "react";
import type { GuaranteeListItem } from "@/types/guarantee";
import { GUARANTEE_STATUS_LABELS } from "@/types/guarantee";
import { formatDate } from "@/utils/date";

interface GuaranteeCardProps {
  item: GuaranteeListItem;
  onClick?: () => void;
}

const STATUS_COLORS: Record<string, { bg: string; text: string }> = {
  RECEIVED:   { bg: "#e3f2fd", text: "#1565c0" },
  INSPECTING: { bg: "#fff3e0", text: "#e65100" },
  REPAIRING:  { bg: "#fce4ec", text: "#c62828" },
  COMPLETED:  { bg: "#e8f5e9", text: "#2e7d32" },
  RETURNED:   { bg: "#f5f5f5", text: "#616161" },
};

export function GuaranteeCard({ item, onClick }: GuaranteeCardProps) {
  const statusColor = STATUS_COLORS[item.status] || STATUS_COLORS.RETURNED;

  return (
    <div
      id={`guarantee-card-${item.id}`}
      className="pnj-card"
      onClick={onClick}
      style={{ margin: "0 16px 10px", padding: 14, cursor: "pointer", display: "flex", gap: 12 }}
    >
      <img
        src={item.productImage}
        alt={item.productName}
        style={{ width: 60, height: 60, borderRadius: 10, objectFit: "cover", flexShrink: 0 }}
      />
      <div style={{ flex: 1, minWidth: 0 }}>
        <p style={{ margin: "0 0 4px", fontSize: 14, fontWeight: 600, color: "#1a1a1a", lineHeight: 1.3 }}>
          {item.productName}
        </p>
        <p style={{ margin: "0 0 6px", fontSize: 12, color: "#888" }}>
          Mã phiếu: <strong>{item.ticketCode}</strong>
        </p>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{
            fontSize: 12,
            fontWeight: 600,
            padding: "3px 10px",
            borderRadius: 100,
            background: statusColor.bg,
            color: statusColor.text,
          }}>
            {GUARANTEE_STATUS_LABELS[item.status]}
          </span>
          <span style={{ fontSize: 11, color: "#aaa" }}>{formatDate(item.updatedAt)}</span>
        </div>
      </div>
    </div>
  );
}
