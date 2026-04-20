import type { Promotion } from "@/types/benefit";

export const promotionsApi = {
  async getFeaturedPromotions(): Promise<Promotion[]> {
    await new Promise((r) => setTimeout(r, 300));
    return MOCK_FEATURED;
  },
};

const MOCK_FEATURED: Promotion[] = [
  {
    id: "fp1",
    title: "Ngày Lễ Vàng PNJ",
    description: "Giảm đến 30% toàn bộ trang sức vàng nhân ngày 30/4",
    thumbnailUrl: "https://placehold.co/200x120/D4AF37/FFF?text=30%2F4",
    bannerUrl: "https://placehold.co/390x200/D4AF37/FFF?text=Sale+30%25",
    category: "ALL",
    type: "DIRECT_DISCOUNT",
    discountValue: 30,
    validFrom: "2026-04-25",
    validTo: "2026-05-02",
    isExclusive: false,
    status: "UPCOMING",
  },
];
