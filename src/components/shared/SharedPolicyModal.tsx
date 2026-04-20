import React from "react";

interface SharedPolicyModalProps {
  visible: boolean;
  onClose: () => void;
  type: "warranty" | "return" | "points";
}

const POLICIES = {
  warranty: {
    icon: "🛡️",
    title: "Chính sách Bảo hành",
    points: [
      "Bảo hành 12 tháng cho lỗi kỹ thuật từ nhà sản xuất.",
      "Không áp dụng cho hư hỏng do va đập hoặc sử dụng sai.",
      "Áp dụng cho sản phẩm mua tại hệ thống PNJ chính hãng.",
      "Cần có hoá đơn điện tử hợp lệ.",
      "Tối đa 3 yêu cầu bảo hành đang mở cùng lúc.",
    ],
  },
  return: {
    icon: "↩️",
    title: "Chính sách Đổi trả",
    points: [
      "Đổi/trả trong vòng 30 ngày kể từ ngày nhận hàng.",
      "Không áp dụng cho nhẫn cưới và sản phẩm khắc chữ.",
      "Hoàn tiền 5–7 ngày làm việc nếu hoàn về thẻ ngân hàng.",
      "Hoàn về điểm thành viên nhanh hơn (1–2 ngày làm việc).",
    ],
  },
  points: {
    icon: "⭐",
    title: "Chính sách Tích điểm",
    points: [
      "10.000đ chi tiêu = 1 điểm cơ bản.",
      "Hệ số nhân theo hạng: VIP 1 × 1, VIP 2 × 1.5, VIP 3 × 2.",
      "Điểm hết hạn sau 24 tháng không có giao dịch.",
      "Điểm không quy đổi thành tiền mặt.",
      "Hạng thẻ xem xét lại ngày 1 hàng tháng.",
    ],
  },
};

export function SharedPolicyModal({ visible, onClose, type }: SharedPolicyModalProps) {
  if (!visible) return null;
  const policy = POLICIES[type];

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="modal-sheet">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <h2 style={{ fontFamily: '"Outfit", sans-serif', fontSize: 18, fontWeight: 700 }}>
            {policy.icon} {policy.title}
          </h2>
          <button
            id="btn-policy-close"
            onClick={onClose}
            style={{ width: 32, height: 32, borderRadius: 8, border: "none", background: "#f5f5f5", cursor: "pointer", fontSize: 16 }}
          >
            ✕
          </button>
        </div>
        <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 12 }}>
          {policy.points.map((p, i) => (
            <li key={i} style={{ display: "flex", gap: 10, alignItems: "flex-start", fontSize: 14, lineHeight: 1.5, color: "#333" }}>
              <span style={{ color: "#D4AF37", fontWeight: 700, flexShrink: 0 }}>•</span>
              {p}
            </li>
          ))}
        </ul>
        <button
          id="btn-policy-confirm"
          className="btn-primary"
          onClick={onClose}
          style={{ width: "100%", marginTop: 24 }}
        >
          Đã hiểu
        </button>
      </div>
    </div>
  );
}
