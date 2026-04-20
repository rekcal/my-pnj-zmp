// ============================================================
// Order Types (FR-03)
// ============================================================

export type OrderStatus =
  | "ALL"
  | "PROCESSING"
  | "SHIPPING"
  | "DELIVERED"
  | "CANCELLED";

export type OrderTimeFilter =
  | "30_DAYS"
  | "3_MONTHS"
  | "6_MONTHS"
  | "CUSTOM";

export type PaymentMethod =
  | "COD"
  | "CREDIT_CARD"
  | "BANK_TRANSFER"
  | "POINTS"
  | "MOMO"
  | "ZALO_PAY";

export type ShippingStatus =
  | "CONFIRMED"
  | "PACKED"
  | "IN_TRANSIT"
  | "DELIVERED";

export interface OrderItemProduct {
  id: string;
  name: string;
  sku: string;
  imageUrl: string;
  category: string; // Nhẫn, Vòng, Dây chuyền, etc.
  material?: string;
  size?: string;
}

export interface OrderItem {
  id: string;
  product: OrderItemProduct;
  quantity: number;
  unitPrice: number;
  discountAmount: number;
  totalPrice: number;
}

export interface ShippingTimeline {
  status: ShippingStatus;
  label: string;
  timestamp?: string; // ISO date string
  isDone: boolean;
  isCurrent: boolean;
}

export interface ShippingInfo {
  recipientName: string;
  phoneNumber: string;
  address: string;
  province: string;
  district: string;
  ward: string;
  timeline: ShippingTimeline[];
  trackingCode?: string;
  estimatedDelivery?: string;
  shippingFee: number;
  carrierName?: string;
}

export interface Order {
  id: string;
  orderCode: string;            // e.g. "PNJ-2024-000123"
  status: Exclude<OrderStatus, "ALL">;
  createdAt: string;            // ISO date string
  updatedAt: string;
  items: OrderItem[];
  subtotal: number;
  shippingFee: number;
  discountAmount: number;
  pointsUsed: number;
  pointsEarned: number;
  totalAmount: number;
  paymentMethod: PaymentMethod;
  paymentStatus: "PAID" | "PENDING" | "FAILED";
  shipping: ShippingInfo;
  hasInvoice: boolean;
  invoiceUrl?: string;
  canReorder: boolean;
  canRequestWarranty: boolean;
  canReturn: boolean;           // Trong 30 ngày
  notes?: string;
}

export interface OrderListItem {
  id: string;
  orderCode: string;
  status: Exclude<OrderStatus, "ALL">;
  createdAt: string;
  totalAmount: number;
  itemCount: number;
  firstItemName: string;
  firstItemImage: string;
  paymentMethod: PaymentMethod;
  canReturn: boolean;
}

export interface OrderSearchParams {
  status?: OrderStatus;
  timeFilter?: OrderTimeFilter;
  keyword?: string;
  startDate?: string;
  endDate?: string;
  page?: number;
  pageSize?: number;
}

export const ORDER_STATUS_LABELS: Record<Exclude<OrderStatus, "ALL">, string> = {
  PROCESSING: "Đang xử lý",
  SHIPPING: "Đang giao",
  DELIVERED: "Đã giao",
  CANCELLED: "Đã huỷ",
};

export const ORDER_STATUS_COLORS: Record<Exclude<OrderStatus, "ALL">, string> = {
  PROCESSING: "status-badge--processing",
  SHIPPING: "status-badge--shipping",
  DELIVERED: "status-badge--delivered",
  CANCELLED: "status-badge--cancelled",
};

export const PAYMENT_METHOD_LABELS: Record<PaymentMethod, string> = {
  COD: "Thanh toán khi nhận hàng",
  CREDIT_CARD: "Thẻ tín dụng / ghi nợ",
  BANK_TRANSFER: "Chuyển khoản ngân hàng",
  POINTS: "Điểm thành viên",
  MOMO: "Ví MoMo",
  ZALO_PAY: "ZaloPay",
};
