import React, { useEffect, useState } from "react";
import { CustomHeader } from "@/components/CustomHeader";
import { benefitsApi } from "@/services/benefitsApi";
import type { Voucher } from "@/types/benefit";
import { formatDate } from "@/utils/date";
import { shareViaZalo, showToast } from "@/adapters/zaloAdapter";

const STATUS_TABS = [
  { value: "ACTIVE", label: "Đang có" },
  { value: "EXPIRING_SOON", label: "Sắp hết" },
  { value: "USED", label: "Đã dùng" },
];

export default function VouchersPage() {
  const [allVouchers, setAllVouchers] = useState<Voucher[]>([]);
  const [activeTab, setActiveTab] = useState("ACTIVE");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    benefitsApi.getVouchers().then((v) => {
      setAllVouchers(v);
      setLoading(false);
    });
  }, []);

  const filtered = allVouchers.filter((v) => {
    if (activeTab === "ACTIVE") return v.status === "ACTIVE";
    if (activeTab === "EXPIRING_SOON") return v.status === "EXPIRING_SOON";
    if (activeTab === "USED") return v.status === "USED" || v.status === "EXPIRED";
    return true;
  });

  return (
    <div id="page-vouchers" className="page-container">
      <CustomHeader title="Voucher của tôi" />

      {/* Status Tabs */}
      <div style={{ display: "flex", borderBottom: "1px solid #f0f0f0", padding: "0 16px" }}>
        {STATUS_TABS.map((tab) => (
          <button
            key={tab.value}
            id={`voucher-tab-${tab.value.toLowerCase()}`}
            onClick={() => setActiveTab(tab.value)}
            style={{
              flex: 1,
              padding: "14px 8px",
              border: "none",
              background: "transparent",
              fontSize: 14,
              fontWeight: activeTab === tab.value ? 700 : 400,
              color: activeTab === tab.value ? "#D4AF37" : "#888",
              cursor: "pointer",
              borderBottom: `2px solid ${activeTab === tab.value ? "#D4AF37" : "transparent"}`,
              transition: "all 0.2s",
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Vouchers */}
      <div style={{ padding: "16px", display: "flex", flexDirection: "column", gap: 12 }}>
        {loading
          ? Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="skeleton" style={{ height: 100, borderRadius: 16 }} />
            ))
          : filtered.map((v) => <VoucherCard key={v.id} voucher={v} />)
        }
        {!loading && filtered.length === 0 && (
          <div style={{ textAlign: "center", padding: "60px 0" }}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>🎫</div>
            <p style={{ color: "#888" }}>Không có voucher nào</p>
          </div>
        )}
      </div>
    </div>
  );
}

function VoucherCard({ voucher }: { voucher: Voucher }) {
  const isExpiringSoon = voucher.status === "EXPIRING_SOON";
  const isUsed = voucher.status === "USED" || voucher.status === "EXPIRED";

  const copyCode = async () => {
    await navigator.clipboard.writeText(voucher.code);
    showToast({ message: "Đã sao chép mã voucher!", type: "success" });
  };

  return (
    <div
      id={`voucher-card-${voucher.id}`}
      style={{
        borderRadius: 16,
        border: isUsed ? "1.5px solid #eeeeee" : isExpiringSoon ? "1.5px solid #ffcdd2" : "1.5px solid rgba(212,175,55,0.4)",
        background: isUsed ? "#fafafa" : "#fff",
        overflow: "hidden",
        opacity: isUsed ? 0.6 : 1,
      }}
    >
      <div style={{ display: "flex" }}>
        {/* Left — colored stripe */}
        <div style={{
          width: 8,
          background: isUsed ? "#e0e0e0" : isExpiringSoon ? "#D0021B" : "linear-gradient(180deg, #D4AF37, #B8860B)",
          flexShrink: 0,
        }} />
        {/* Main content */}
        <div style={{ flex: 1, padding: "14px 14px 14px 10px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div style={{ flex: 1, minWidth: 0 }}>
              {voucher.isBirthday && (
                <span style={{ fontSize: 11, color: "#D0021B", fontWeight: 700, display: "block", marginBottom: 2 }}>
                  🎂 Ưu đãi sinh nhật
                </span>
              )}
              <p style={{ margin: "0 0 4px", fontSize: 15, fontWeight: 700, fontFamily: '"Outfit", sans-serif' }}>
                {voucher.title}
              </p>
              <p style={{ margin: "0 0 8px", fontSize: 12, color: "#888", lineHeight: 1.4 }}>
                {voucher.description}
              </p>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{
                  fontFamily: '"Outfit", sans-serif',
                  fontSize: 16,
                  fontWeight: 800,
                  letterSpacing: 1,
                  background: "#f5f5f5",
                  padding: "4px 10px",
                  borderRadius: 8,
                  border: "1px dashed #ccc",
                  color: "#333",
                }}>
                  {voucher.code}
                </span>
                {!isUsed && (
                  <button
                    id={`btn-copy-${voucher.id}`}
                    onClick={copyCode}
                    style={{ border: "none", background: "none", cursor: "pointer", fontSize: 16 }}
                    title="Sao chép mã"
                  >
                    📋
                  </button>
                )}
              </div>
            </div>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 10 }}>
            <span style={{ fontSize: 11, color: isExpiringSoon ? "#D0021B" : "#aaa", fontWeight: isExpiringSoon ? 600 : 400 }}>
              {isExpiringSoon ? "⚠ " : ""}HSD: {formatDate(voucher.validTo)}
            </span>
            {!isUsed && (
              <button
                id={`btn-share-${voucher.id}`}
                onClick={() => shareViaZalo({ title: voucher.title, description: `Dùng mã ${voucher.code}` })}
                style={{ fontSize: 12, color: "#D4AF37", fontWeight: 600, border: "none", background: "none", cursor: "pointer" }}
              >
                Chia sẻ ›
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
