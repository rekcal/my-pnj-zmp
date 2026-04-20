// ============================================================
// Guarantee & Return Types (FR-05)
// ============================================================

export type GuaranteeStatus =
  | "RECEIVED"
  | "INSPECTING"
  | "REPAIRING"
  | "COMPLETED"
  | "RETURNED";

export type GuaranteeSubmitMethod = "POST" | "IN_STORE";

export type ReturnReason =
  | "PRODUCT_DEFECT"
  | "NOT_AS_DESCRIBED"
  | "EXCHANGE_PRODUCT";

export type ReturnRefundMethod = "BANK_CARD" | "MEMBER_POINTS";

export type ReturnStatus =
  | "PENDING"
  | "PROCESSING"
  | "APPROVED"
  | "REJECTED"
  | "COMPLETED";

export interface GuaranteeTimeline {
  status: GuaranteeStatus;
  label: string;
  description?: string;
  timestamp?: string;
  isDone: boolean;
  isCurrent: boolean;
}

export interface GuaranteeRequest {
  id: string;
  ticketCode: string;          // Mã phiếu bảo hành
  orderId: string;
  orderCode: string;
  productId: string;
  productName: string;
  productImage: string;
  issueDescription: string;
  evidenceImages: string[];    // URLs (tối đa 5 ảnh)
  submitMethod: GuaranteeSubmitMethod;
  status: GuaranteeStatus;
  timeline: GuaranteeTimeline[];
  createdAt: string;
  updatedAt: string;
  estimatedCompletionDate?: string;
  notes?: string;
}

export interface GuaranteeListItem {
  id: string;
  ticketCode: string;
  productName: string;
  productImage: string;
  status: GuaranteeStatus;
  createdAt: string;
  updatedAt: string;
}

export interface ReturnRequest {
  id: string;
  requestCode: string;
  orderId: string;
  orderCode: string;
  productId: string;
  productName: string;
  productImage: string;
  reason: ReturnReason;
  reasonDescription?: string;
  evidenceImages: string[];
  refundMethod: ReturnRefundMethod;
  refundAmount: number;
  status: ReturnStatus;
  createdAt: string;
  updatedAt: string;
  staffContactedAt?: string;
  completedAt?: string;
}

export interface CreateGuaranteePayload {
  orderId: string;
  productId: string;
  issueDescription: string;
  evidenceImages: File[];
  submitMethod: GuaranteeSubmitMethod;
}

export interface CreateReturnPayload {
  orderId: string;
  productId: string;
  reason: ReturnReason;
  reasonDescription?: string;
  evidenceImages: File[];
  refundMethod: ReturnRefundMethod;
}

export const GUARANTEE_STATUS_LABELS: Record<GuaranteeStatus, string> = {
  RECEIVED: "Đã tiếp nhận",
  INSPECTING: "Đang kiểm tra",
  REPAIRING: "Đang sửa chữa",
  COMPLETED: "Hoàn tất",
  RETURNED: "Đã trả",
};

export const RETURN_REASON_LABELS: Record<ReturnReason, string> = {
  PRODUCT_DEFECT: "Sản phẩm lỗi",
  NOT_AS_DESCRIBED: "Không đúng mô tả",
  EXCHANGE_PRODUCT: "Đổi sang sản phẩm khác",
};
