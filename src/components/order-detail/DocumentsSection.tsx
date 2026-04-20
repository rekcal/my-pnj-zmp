import React from "react";
import type { Order } from "@/types/order";

interface DocumentsSectionProps {
  order: Order;
  onDownloadInvoice?: () => void;
}

export function DocumentsSection({ order, onDownloadInvoice }: DocumentsSectionProps) {
  if (!order.hasInvoice) return null;
  return (
    <div className="pnj-card" style={{ margin: "0 16px 12px", padding: "16px" }}>
      <h3 style={{ fontFamily: '"Outfit", sans-serif', fontSize: 15, fontWeight: 700, margin: "0 0 12px" }}>
        📄 Hóa đơn điện tử
      </h3>
      <button
        id="btn-download-invoice"
        className="btn-primary"
        onClick={onDownloadInvoice}
        style={{ width: "100%", background: "linear-gradient(135deg, #D4AF37, #B8860B)" }}
      >
        ⬇ Tải xuống hóa đơn PDF
      </button>
    </div>
  );
}
