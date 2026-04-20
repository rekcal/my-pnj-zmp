import React from "react";

interface PermissionGateModalProps {
  visible: boolean;
  onAllow: () => void;
  onDeny: () => void;
  permissionType?: "phone" | "userInfo";
}

export function PermissionGateModal({
  visible,
  onAllow,
  onDeny,
  permissionType = "phone",
}: PermissionGateModalProps) {
  if (!visible) return null;

  const isPhone = permissionType === "phone";

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal-sheet" style={{ textAlign: "center" }}>
        <div style={{ fontSize: 48, marginBottom: 16 }}>{isPhone ? "📱" : "👤"}</div>
        <h2 style={{ fontFamily: '"Outfit", sans-serif', fontSize: 18, fontWeight: 700, marginBottom: 8 }}>
          {isPhone ? "Quyền truy cập số điện thoại" : "Quyền truy cập thông tin"}
        </h2>
        <p style={{ fontSize: 14, color: "#666", lineHeight: 1.6, marginBottom: 24 }}>
          {isPhone
            ? "MyPNJ cần số điện thoại của bạn để xác thực danh tính và tải thông tin thành viên. Thông tin này sẽ không được chia sẻ với bên thứ ba."
            : "MyPNJ cần quyền truy cập thông tin hồ sơ Zalo để cá nhân hoá trải nghiệm của bạn."}
        </p>
        <div style={{ display: "flex", gap: 10 }}>
          <button
            id="btn-permission-deny"
            className="btn-ghost"
            onClick={onDeny}
            style={{ flex: 1 }}
          >
            Từ chối
          </button>
          <button
            id="btn-permission-allow"
            className="btn-primary"
            onClick={onAllow}
            style={{ flex: 2 }}
          >
            ✓ Cho phép
          </button>
        </div>
      </div>
    </div>
  );
}
