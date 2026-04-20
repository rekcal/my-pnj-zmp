import type { GuaranteeListItem, GuaranteeRequest, ReturnRequest } from "@/types/guarantee";

export const guaranteesApi = {
  async getGuarantees(): Promise<GuaranteeListItem[]> {
    await new Promise((r) => setTimeout(r, 400));
    return MOCK_GUARANTEE_LIST;
  },

  async getGuaranteeById(id: string): Promise<GuaranteeRequest> {
    await new Promise((r) => setTimeout(r, 400));
    const found = MOCK_GUARANTEE_DETAILS[id];
    if (!found) throw new Error("Không tìm thấy phiếu bảo hành");
    return found;
  },

  async getReturns(): Promise<ReturnRequest[]> {
    await new Promise((r) => setTimeout(r, 400));
    return MOCK_RETURNS;
  },

  async createGuarantee(payload: any): Promise<{ ticketCode: string }> {
    await new Promise((r) => setTimeout(r, 1000));
    return { ticketCode: `BH-${Date.now()}` };
  },

  async createReturn(payload: any): Promise<{ requestCode: string }> {
    await new Promise((r) => setTimeout(r, 1000));
    return { requestCode: `TT-${Date.now()}` };
  },
};

// ============================================================
// Mock Data
// ============================================================

const MOCK_GUARANTEE_LIST: GuaranteeListItem[] = [
  {
    id: "g1",
    ticketCode: "BH-2026-001",
    productName: "Nhẫn Vàng 18K Kim Cương PNJ",
    productImage: "https://placehold.co/80x80/D4AF37/FFF?text=Nhẫn",
    status: "REPAIRING",
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "g2",
    ticketCode: "BH-2026-002",
    productName: "Vòng Tay Vàng PNJ Classic",
    productImage: "https://placehold.co/80x80/C9A84C/FFF?text=Vòng",
    status: "COMPLETED",
    createdAt: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

const MOCK_GUARANTEE_DETAILS: Record<string, GuaranteeRequest> = {
  g1: {
    id: "g1",
    ticketCode: "BH-2026-001",
    orderId: "ord-001",
    orderCode: "PNJ-2026-000042",
    productId: "prod-001",
    productName: "Nhẫn Vàng 18K Kim Cương PNJ",
    productImage: "https://placehold.co/200x200/D4AF37/FFF?text=Nhẫn",
    issueDescription: "Đá bị lỏng, cần kiểm tra và cố định lại",
    evidenceImages: ["https://placehold.co/300x200/EEEEEE/999?text=Ảnh+1"],
    submitMethod: "POST",
    status: "REPAIRING",
    timeline: [
      { status: "RECEIVED", label: "Đã tiếp nhận", timestamp: new Date(Date.now() - 5 * 86400000).toISOString(), isDone: true, isCurrent: false },
      { status: "INSPECTING", label: "Đang kiểm tra", timestamp: new Date(Date.now() - 3 * 86400000).toISOString(), isDone: true, isCurrent: false },
      { status: "REPAIRING", label: "Đang sửa chữa", timestamp: new Date(Date.now() - 1 * 86400000).toISOString(), isDone: false, isCurrent: true },
      { status: "COMPLETED", label: "Hoàn tất", isDone: false, isCurrent: false },
      { status: "RETURNED", label: "Đã trả", isDone: false, isCurrent: false },
    ],
    createdAt: new Date(Date.now() - 5 * 86400000).toISOString(),
    updatedAt: new Date(Date.now() - 86400000).toISOString(),
    estimatedCompletionDate: new Date(Date.now() + 3 * 86400000).toISOString(),
  },
};

const MOCK_RETURNS: ReturnRequest[] = [
  {
    id: "r1",
    requestCode: "TT-2026-001",
    orderId: "ord-002",
    orderCode: "PNJ-2026-000035",
    productId: "prod-002",
    productName: "Dây Chuyền Vàng 14K PNJ Flowers",
    productImage: "https://placehold.co/80x80/B8860B/FFF?text=Dây",
    reason: "PRODUCT_DEFECT",
    reasonDescription: "Móc khóa bị gãy khi mở lần đầu",
    evidenceImages: [],
    refundMethod: "MEMBER_POINTS",
    refundAmount: 2_800_000,
    status: "PROCESSING",
    createdAt: new Date(Date.now() - 2 * 86400000).toISOString(),
    updatedAt: new Date(Date.now() - 86400000).toISOString(),
  },
];
