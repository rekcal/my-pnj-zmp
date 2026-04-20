// ============================================================
// User & VIP Types
// ============================================================

export type VIPLevel = 1 | 2 | 3;

export interface UserProfile {
  id: string;
  fullName: string;
  phoneNumber: string;
  email?: string;
  avatarUrl?: string;
  dateOfBirth?: string; // ISO date string
  gender?: "MALE" | "FEMALE" | "OTHER";
  vipLevel: VIPLevel;
  memberSince: string; // ISO date string
  totalPoints: number;
  expiringPoints: number;          // Điểm sắp hết hạn trong 30 ngày
  expiringPointsDate?: string;     // Ngày hết hạn
  totalSpend12Months: number;      // Chi tiêu 12 tháng (VND)
  nextLevelSpendRequired?: number; // Cần thêm bao nhiêu để lên hạng
  isBlocked: boolean;
}

export interface MembershipStatus {
  vipLevel: VIPLevel;
  totalPoints: number;
  expiringPoints: number;
  expiringPointsDate?: string;
  totalSpend12Months: number;
  nextReviewDate: string; // Ngày xét hạng tiếp theo (1 đầu tháng)
  pointsMultiplier: 1 | 1.5 | 2;
}

export interface VIPConfig {
  level: VIPLevel;
  name: string;
  label: string;
  minSpend: number;
  maxSpend?: number;
  minPoints: number;
  maxPoints?: number;
  pointsMultiplier: number;
  birthdayDiscount: number; // percentage
  benefits: string[];
  themeClass: "vip1-theme" | "vip2-theme" | "vip3-theme";
  colors: {
    primary: string;
    cardGradientFrom: string;
    cardGradientTo: string;
    cta: string;
    progress: string;
    badge: string;
  };
}

export const VIP_CONFIGS: Record<VIPLevel, VIPConfig> = {
  1: {
    level: 1,
    name: "VIP 1",
    label: "Bạc",
    minSpend: 0,
    maxSpend: 10_000_000,
    minPoints: 0,
    maxPoints: 999,
    pointsMultiplier: 1,
    birthdayDiscount: 5,
    benefits: ["Tích điểm 1x", "Giảm 5% sinh nhật"],
    themeClass: "vip1-theme",
    colors: {
      primary: "#808080",
      cardGradientFrom: "#EBEBEB",
      cardGradientTo: "#D8D8D8",
      cta: "#2D6BE4",
      progress: "#BDBDBD",
      badge: "#C0C0C0",
    },
  },
  2: {
    level: 2,
    name: "VIP 2",
    label: "Vàng",
    minSpend: 10_000_001,
    maxSpend: 50_000_000,
    minPoints: 1_000,
    maxPoints: 4_999,
    pointsMultiplier: 1.5,
    birthdayDiscount: 8,
    benefits: ["Tích điểm 1.5x", "CSKH ưu tiên", "Giảm 8% sinh nhật"],
    themeClass: "vip2-theme",
    colors: {
      primary: "#D4AF37",
      cardGradientFrom: "#FFF8E1",
      cardGradientTo: "#F5DEB3",
      cta: "#C9A84C",
      progress: "#D4AF37",
      badge: "#D4AF37",
    },
  },
  3: {
    level: 3,
    name: "VIP 3",
    label: "Kim cương",
    minSpend: 50_000_001,
    minPoints: 5_000,
    pointsMultiplier: 2,
    birthdayDiscount: 10,
    benefits: [
      "Tích điểm 2x",
      "Freeship toàn quốc",
      "Giảm 10% sinh nhật",
      "Quà VIP hàng quý",
    ],
    themeClass: "vip3-theme",
    colors: {
      primary: "#B8860B",
      cardGradientFrom: "#D4AF37",
      cardGradientTo: "#B8860B",
      cta: "#B8860B",
      progress: "#FFD700",
      badge: "#FFD700",
    },
  },
};
