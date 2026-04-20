import React from "react";

interface BlockedAccountModalProps {
  visible: boolean;
  onContactSupport: () => void;
}

/**
 * Modal shown when user account is blocked (AC-02 / FR-01)
 * Shown after 5 failed OTP attempts or API 403
 */
export function BlockedAccountModal({ visible, onContactSupport }: BlockedAccountModalProps) {
  if (!visible) return null;

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Tài khoản bị khoá">
      <div className="modal-sheet" style={{ textAlign: "center" }}>
        <div style={{ fontSize: 48, marginBottom: 16 }}>🔒</div>
        <h2 style={{ fontFamily: '"Outfit", sans-serif', fontSize: 20, fontWeight: 700, marginBottom: 8, color: "#1a1a1a" }}>
          Tài khoản tạm khóa
        </h2>
        <p style={{ fontSize: 14, color: "#666", lineHeight: 1.6, marginBottom: 24 }}>
          Tài khoản của bạn đang bị tạm khoá do nhập sai OTP quá nhiều lần.
          Vui lòng liên hệ CSKH để được hỗ trợ.
        </p>
        <button
          id="btn-blocked-contact-support"
          className="btn-primary"
          onClick={onContactSupport}
          style={{ width: "100%", background: "#D0021B" }}
        >
          📞 Liên hệ CSKH
        </button>
        <p style={{ fontSize: 12, color: "#999", marginTop: 12 }}>
          Hotline: <strong style={{ color: "#D0021B" }}>1800 599 938</strong>
        </p>
      </div>
    </div>
  );
}
