// ============================================================
// Benefits, Vouchers & Promotions Types (FR-04)
// ============================================================

import type { VIPLevel } from "./user";

export type VoucherStatus = "ACTIVE" | "EXPIRING_SOON" | "USED" | "EXPIRED";
export type DiscountType = "PERCENTAGE" | "FIXED_AMOUNT" | "FREE_SHIPPING" | "GIFT";
export type PromotionCategory =
  | "ALL"
  | "RING"       // Nhẫn
  | "BRACELET"   // Vòng
  | "NECKLACE"   // Dây chuyền
  | "EARRING"    // Hoa tai
  | "OTHER";

export type PromotionType =
  | "DIRECT_DISCOUNT"   // Giảm giá trực tiếp
  | "GIFT"              // Quà tặng
  | "SPECIAL_POINTS";   // Tích điểm đặc biệt

export interface Voucher {
  id: string;
  code: string;
  title: string;
  description: string;
  discountType: DiscountType;
  discountValue: number;       // % or VND or 0 for gift
  minOrderAmount?: number;
  maxDiscountAmount?: number;
  validFrom: string;           // ISO date
  validTo: string;             // ISO date
  status: VoucherStatus;
  requiredVIPLevel?: VIPLevel; // Min VIP level to use
  usageCount: number;
  maxUsage: number;
  isBirthday: boolean;         // Ưu đãi sinh nhật
}

export interface PromotionBanner {
  id: string;
  imageUrl: string;
  title: string;
  deepLink: string;            // Deep link to product/page
  validFrom: string;
  validTo: string;
  order: number;               // Display order
  targetVIPLevels?: VIPLevel[];
}

export interface Promotion {
  id: string;
  title: string;
  description: string;
  thumbnailUrl: string;
  bannerUrl: string;
  category: PromotionCategory;
  type: PromotionType;
  discountValue?: number;
  validFrom: string;
  validTo: string;
  isExclusive: boolean;        // VIP exclusive
  requiredVIPLevel?: VIPLevel;
  deepLink?: string;
  status: "ACTIVE" | "UPCOMING" | "ENDED";
}

export interface BenefitItem {
  id: string;
  icon: string;
  title: string;
  description: string;
  vipLevel: VIPLevel;
  category: "POINTS" | "SHIPPING" | "BIRTHDAY" | "PRIORITY" | "GIFT";
}

export const PROMOTION_CATEGORY_LABELS: Record<PromotionCategory, string> = {
  ALL: "Tất cả",
  RING: "Nhẫn",
  BRACELET: "Vòng",
  NECKLACE: "Dây chuyền",
  EARRING: "Hoa tai",
  OTHER: "Khác",
};

export const PROMOTION_TYPE_LABELS: Record<PromotionType, string> = {
  DIRECT_DISCOUNT: "Giảm giá trực tiếp",
  GIFT: "Quà tặng",
  SPECIAL_POINTS: "Tích điểm đặc biệt",
};
