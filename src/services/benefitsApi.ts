import type { Voucher, Promotion } from "@/types/benefit";
import type { VIPLevel } from "@/types/user";

// ============================================================
// Benefits API Service (FR-04)
// ============================================================

export const benefitsApi = {
  async getVouchers(): Promise<Voucher[]> {
    await new Promise((r) => setTimeout(r, 400));
    return MOCK_VOUCHERS;
  },

  async getVouchersByStatus(status: Voucher["status"]): Promise<Voucher[]> {
    const all = await benefitsApi.getVouchers();
    return all.filter((v) => v.status === status);
  },

  async getPromotions(vipLevel?: VIPLevel): Promise<Promotion[]> {
    await new Promise((r) => setTimeout(r, 500));
    if (!vipLevel) return MOCK_PROMOTIONS;
    return MOCK_PROMOTIONS.filter(
      (p) => !p.requiredVIPLevel || p.requiredVIPLevel <= vipLevel
    );
  },
};

// ============================================================
// Mock Data
// ============================================================

const MOCK_VOUCHERS: Voucher[] = [
  {
    id: "v1",
    code: "BIRTHDAY2026",
    title: "Ưu đãi sinh nhật của bạn 🎂",
    description: "Giảm 8% cho đơn hàng nhân dịp sinh nhật",
    discountType: "PERCENTAGE",
    discountValue: 8,
    minOrderAmount: 500_000,
    maxDiscountAmount: 500_000,
    validFrom: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    validTo: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
    status: "EXPIRING_SOON",
    usageCount: 0,
    maxUsage: 1,
    isBirthday: true,
  },
  {
    id: "v2",
    code: "VIP2FREESHIP",
    title: "Miễn phí vận chuyển",
    description: "Freeship cho đơn hàng từ 1.000.000đ",
    discountType: "FREE_SHIPPING",
    discountValue: 0,
    minOrderAmount: 1_000_000,
    validFrom: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    validTo: new Date(Date.now() + 20 * 24 * 60 * 60 * 1000).toISOString(),
    status: "ACTIVE",
    requiredVIPLevel: 2,
    usageCount: 0,
    maxUsage: 1,
    isBirthday: false,
  },
  {
    id: "v3",
    code: "PNJ10OFF",
    title: "Giảm 10% toàn đơn",
    description: "Áp dụng cho thành viên VIP 3",
    discountType: "PERCENTAGE",
    discountValue: 10,
    minOrderAmount: 2_000_000,
    maxDiscountAmount: 2_000_000,
    validFrom: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    validTo: new Date(Date.now() + 25 * 24 * 60 * 60 * 1000).toISOString(),
    status: "ACTIVE",
    requiredVIPLevel: 3,
    usageCount: 0,
    maxUsage: 1,
    isBirthday: false,
  },
  {
    id: "v4",
    code: "USED50K",
    title: "Giảm 50.000đ",
    description: "Đã sử dụng",
    discountType: "FIXED_AMOUNT",
    discountValue: 50_000,
    validFrom: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
    validTo: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    status: "USED",
    usageCount: 1,
    maxUsage: 1,
    isBirthday: false,
  },
];

const MOCK_PROMOTIONS: Promotion[] = [
  {
    id: "p1",
    title: "Double Points Tháng 4",
    description: "Tích điểm gấp đôi cho mọi đơn hàng trong tháng 4",
    thumbnailUrl: "https://placehold.co/200x120/D4AF37/FFF?text=2X+Điểm",
    bannerUrl: "https://placehold.co/390x200/D4AF37/FFF?text=Double+Points",
    category: "ALL",
    type: "SPECIAL_POINTS",
    validFrom: "2026-04-01",
    validTo: "2026-04-30",
    isExclusive: false,
    status: "ACTIVE",
  },
  {
    id: "p2",
    title: "Ưu Đãi VIP 2 & 3 — Nhẫn Kim Cương",
    description: "Giảm 15% cho tất cả sản phẩm nhẫn kim cương",
    thumbnailUrl: "https://placehold.co/200x120/B8860B/FFF?text=Nhẫn+Kim+Cương",
    bannerUrl: "https://placehold.co/390x200/B8860B/FFF?text=VIP+Exclusive",
    category: "RING",
    type: "DIRECT_DISCOUNT",
    discountValue: 15,
    validFrom: "2026-04-15",
    validTo: "2026-05-15",
    isExclusive: true,
    requiredVIPLevel: 2,
    status: "ACTIVE",
  },
  {
    id: "p3",
    title: "Quà Trao Tay — Dây Chuyền Vàng",
    description: "Tặng hộp quà cao cấp khi mua dây chuyền vàng",
    thumbnailUrl: "https://placehold.co/200x120/C9A84C/FFF?text=Quà+Tặng",
    bannerUrl: "https://placehold.co/390x200/C9A84C/FFF?text=Gift+With+Purchase",
    category: "NECKLACE",
    type: "GIFT",
    validFrom: "2026-04-01",
    validTo: "2026-06-30",
    isExclusive: false,
    status: "ACTIVE",
  },
];
