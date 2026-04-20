import React from "react";
import type { ShippingStatus } from "@/types/order";

// Icon mappings for shipping status
export const SHIPPING_STATUS_LABELS: Record<ShippingStatus, string> = {
  CONFIRMED: "Đã xác nhận",
  PACKED: "Đóng gói",
  IN_TRANSIT: "Đang vận chuyển",
  DELIVERED: "Đã giao",
};

export const SHIPPING_STATUS_ICONS: Record<ShippingStatus, string> = {
  CONFIRMED: "✅",
  PACKED: "📦",
  IN_TRANSIT: "🚚",
  DELIVERED: "🏠",
};

// SVG icons for common UI
export const CheckIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M3 8L6.5 11.5L13 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const ChevronRightIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M6 4L10 8L6 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const StarIcon = ({ filled = true }: { filled?: boolean }) => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill={filled ? "#D4AF37" : "none"}>
    <path d="M8 1L10.09 5.61L15 6.27L11.5 9.68L12.36 14.57L8 12.08L3.64 14.57L4.5 9.68L1 6.27L5.91 5.61L8 1Z" stroke="#D4AF37" strokeWidth="1.5" strokeLinejoin="round" />
  </svg>
);
