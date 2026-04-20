import type { VIPLevel } from "@/types/user";

// ============================================================
// App Constants
// ============================================================

export const APP_NAME = "MyPNJ";
export const APP_VERSION = "1.0.0";

// ============================================================
// VIP System
// ============================================================

export const VIP_POINTS_PER_SPEND = 10_000; // 10.000đ = 1 điểm

export const VIP_MULTIPLIERS: Record<VIPLevel, number> = {
  1: 1,
  2: 1.5,
  3: 2,
};

export const VIP_NAMES: Record<VIPLevel, string> = {
  1: "VIP 1 — Bạc",
  2: "VIP 2 — Vàng",
  3: "VIP 3 — Kim Cương",
};

export const VIP_SHORT_NAMES: Record<VIPLevel, string> = {
  1: "Bạc",
  2: "Vàng",
  3: "Kim Cương",
};

export const VIP_THEME_CLASSES: Record<VIPLevel, string> = {
  1: "vip1-theme",
  2: "vip2-theme",
  3: "vip3-theme",
};

export const VIP_ICONS: Record<VIPLevel, string> = {
  1: "🥈",
  2: "🥇",
  3: "💎",
};

// ============================================================
// Points
// ============================================================

export const EXPIRING_POINTS_WARNING_DAYS = 30; // Cảnh báo điểm hết hạn
export const POINTS_EXPIRE_MONTHS = 24;          // Điểm hết hạn sau 24 tháng

// ============================================================
// OTP
// ============================================================

export const OTP_LENGTH = 6;
export const OTP_EXPIRY_MINUTES = 3;
export const OTP_MAX_ATTEMPTS = 5;
export const OTP_LOCK_MINUTES = 15;
export const OTP_RESEND_COOLDOWN_SECONDS = 60;

// ============================================================
// Orders
// ============================================================

export const ORDER_RETURN_WINDOW_DAYS = 30;   // Đổi/trả trong 30 ngày
export const MAX_OPEN_WARRANTY_TICKETS = 3;   // Tối đa 3 yêu cầu bảo hành đang mở
export const MAX_EVIDENCE_IMAGES = 5;         // Tối đa 5 ảnh minh chứng
export const MAX_IMAGE_SIZE_MB = 5;           // Mỗi ảnh <= 5MB

// ============================================================
// Pagination
// ============================================================

export const DEFAULT_PAGE_SIZE = 10;
export const ORDER_PAGE_SIZE = 10;
export const GUARANTEE_PAGE_SIZE = 10;

// ============================================================
// Navigation Routes
// ============================================================

export const ROUTES = {
  HOME: "/",
  ACCOUNT: "/account",
  ACCOUNT_EDIT: "/account-edit",
  ORDERS: "/orders",
  ORDER_DETAIL: "/order-detail",
  DISCOUNTS: "/discounts",
  VOUCHERS: "/vouchers",
  BENEFITS: "/benefits",
  GUARANTEE: "/guarantee",
  GUARANTEE_DETAIL: "/guarantee-detail",
} as const;

// ============================================================
// Bottom Navigation
// ============================================================

export const BOTTOM_NAV_ITEMS = [
  { route: ROUTES.HOME,       icon: "🏠", label: "Trang chủ", id: "nav-home" },
  { route: ROUTES.ORDERS,     icon: "📦", label: "Đơn hàng",  id: "nav-orders" },
  { route: ROUTES.DISCOUNTS,  icon: "🎁", label: "Ưu đãi",    id: "nav-discounts" },
  { route: ROUTES.GUARANTEE,  icon: "🛡️", label: "Bảo hành",  id: "nav-guarantee" },
  { route: ROUTES.ACCOUNT,    icon: "👤", label: "Tài khoản", id: "nav-account" },
] as const;

// ============================================================
// Categories
// ============================================================

export const PRODUCT_CATEGORIES = [
  { id: "ring",      emoji: "💍", label: "Nhẫn" },
  { id: "bracelet",  emoji: "📿", label: "Vòng" },
  { id: "necklace",  emoji: "⛓️", label: "Dây chuyền" },
  { id: "earring",   emoji: "💎", label: "Hoa tai" },
  { id: "bangle",    emoji: "🔮", label: "Bông tai" },
  { id: "other",     emoji: "✨", label: "Khác" },
];

// ============================================================
// Quick Actions (Trang chủ)
// ============================================================

export const QUICK_ACTIONS = [
  { id: "qa-orders",    icon: "📦", label: "Đơn hàng",     route: ROUTES.ORDERS },
  { id: "qa-vouchers",  icon: "🎫", label: "Voucher",       route: ROUTES.VOUCHERS },
  { id: "qa-guarantee", icon: "🛡️", label: "Bảo hành",     route: ROUTES.GUARANTEE },
  { id: "qa-benefits",  icon: "⭐", label: "Quyền lợi",    route: ROUTES.BENEFITS },
];
