import type { PromotionBanner } from "@/types/benefit";

// ============================================================
// Homepage API Service
// ============================================================

export const homepageApi = {
  async getBanners(): Promise<PromotionBanner[]> {
    await new Promise((r) => setTimeout(r, 400));
    return MOCK_BANNERS;
  },
};

// ============================================================
// Mock Data
// ============================================================

const MOCK_BANNERS: PromotionBanner[] = [
  {
    id: "b1",
    imageUrl: "https://placehold.co/390x160/D4AF37/FFFFFF?text=PNJ+Bộ+Sưu+Tập+Mới",
    title: "Bộ Sưu Tập Xuân 2026",
    deepLink: "/products/spring-2026",
    validFrom: "2026-01-01",
    validTo: "2026-06-30",
    order: 1,
  },
  {
    id: "b2",
    imageUrl: "https://placehold.co/390x160/B8860B/FFFFFF?text=Ưu+Đãi+VIP+Độc+Quyền",
    title: "Ưu Đãi VIP Độc Quyền",
    deepLink: "/discounts",
    validFrom: "2026-04-01",
    validTo: "2026-04-30",
    order: 2,
    targetVIPLevels: [2, 3],
  },
  {
    id: "b3",
    imageUrl: "https://placehold.co/390x160/C9A84C/FFFFFF?text=Nhẫn+Cưới+PNJ",
    title: "Nhẫn Cưới PNJ — Thiết Kế Riêng",
    deepLink: "/products/wedding-rings",
    validFrom: "2026-01-01",
    validTo: "2026-12-31",
    order: 3,
  },
];
