import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { CustomHeader } from "@/components/CustomHeader";
import { guaranteesApi } from "@/services/guaranteesApi";
import { GUARANTEE_STATUS_LABELS } from "@/types/guarantee";
import { formatDate, formatDateTime } from "@/utils/date";
import type { GuaranteeRequest } from "@/types/guarantee";

export default function GuaranteeDetailPage() {
  const [params] = useSearchParams();
  const id = params.get("id") || "g1";
  const [detail, setDetail] = useState<GuaranteeRequest | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    guaranteesApi.getGuaranteeById(id).then((d) => {
      setDetail(d);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, [id]);

  if (loading) return (
    <div className="page-container">
      {[120, 200, 160].map((h, i) => (
        <div key={i} className="skeleton" style={{ height: h, margin: "12px 16px", borderRadius: 16 }} />
      ))}
    </div>
  );

  if (!detail) return <div style={{ padding: "100px 0", textAlign: "center", color: "#888" }}>Không tìm thấy phiếu bảo hành</div>;

  return (
    <div id="page-guarantee-detail" className="page-container">
      <CustomHeader title="Chi tiết bảo hành" />

      {/* Product Summary */}
      <div className="pnj-card" style={{ margin: "12px 16px", padding: "16px", display: "flex", gap: 12 }}>
        <img src={detail.productImage} alt={detail.productName} style={{ width: 64, height: 64, borderRadius: 12, objectFit: "cover" }} />
        <div>
          <p style={{ margin: "0 0 4px", fontSize: 15, fontWeight: 700 }}>{detail.productName}</p>
          <p style={{ margin: "0 0 4px", fontSize: 12, color: "#888" }}>Mã phiếu: <strong>{detail.ticketCode}</strong></p>
          <span style={{
            fontSize: 12,
            fontWeight: 600,
            padding: "3px 10px",
            borderRadius: 100,
            background: "#e3f2fd",
            color: "#1565c0",
          }}>
            {GUARANTEE_STATUS_LABELS[detail.status]}
          </span>
        </div>
      </div>

      {/* Progress Timeline */}
      <div className="pnj-card" style={{ margin: "0 16px 12px", padding: "16px" }}>
        <h3 style={{ fontFamily: '"Outfit", sans-serif', fontSize: 15, fontWeight: 700, margin: "0 0 16px" }}>
          Tiến độ xử lý
        </h3>
        {detail.timeline.map((step, idx) => (
          <div key={step.status} style={{ display: "flex", gap: 12 }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: 28 }}>
              <div style={{
                width: 26,
                height: 26,
                borderRadius: "50%",
                background: step.isCurrent ? "#D4AF37" : step.isDone ? "#4CAF50" : "#e0e0e0",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 12,
                color: step.isCurrent || step.isDone ? "#fff" : "#bbb",
                flexShrink: 0,
                boxShadow: step.isCurrent ? "0 0 0 4px rgba(212,175,55,0.2)" : "none",
              }}>
                {step.isDone ? "✓" : step.isCurrent ? "●" : "○"}
              </div>
              {idx < detail.timeline.length - 1 && (
                <div style={{ width: 2, flex: 1, background: step.isDone ? "#4CAF50" : "#e0e0e0", margin: "4px 0" }} />
              )}
            </div>
            <div style={{ paddingBottom: idx < detail.timeline.length - 1 ? 16 : 0 }}>
              <p style={{ margin: 0, fontSize: 14, fontWeight: step.isCurrent ? 700 : 500, color: step.isCurrent ? "#D4AF37" : step.isDone ? "#1a1a1a" : "#aaa" }}>
                {step.label}
              </p>
              {step.timestamp && (
                <p style={{ margin: "2px 0 0", fontSize: 11, color: "#aaa" }}>
                  {formatDateTime(step.timestamp)}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Issue Detail */}
      <div className="pnj-card" style={{ margin: "0 16px 12px", padding: "16px" }}>
        <h3 style={{ fontFamily: '"Outfit", sans-serif', fontSize: 15, fontWeight: 700, margin: "0 0 10px" }}>Mô tả vấn đề</h3>
        <p style={{ fontSize: 14, color: "#333", lineHeight: 1.6, margin: 0 }}>{detail.issueDescription}</p>
        {detail.evidenceImages.length > 0 && (
          <div style={{ marginTop: 12, display: "flex", gap: 8, overflowX: "auto" }}>
            {detail.evidenceImages.map((img, i) => (
              <img key={i} src={img} alt={`Evidence ${i + 1}`} style={{ height: 80, width: 80, objectFit: "cover", borderRadius: 10, flexShrink: 0 }} />
            ))}
          </div>
        )}
      </div>

      {/* Estimated Completion */}
      {detail.estimatedCompletionDate && (
        <div style={{ margin: "0 16px 24px", padding: "14px", background: "rgba(212,175,55,0.08)", borderRadius: 14, border: "1px solid rgba(212,175,55,0.3)" }}>
          <p style={{ margin: 0, fontSize: 13, color: "#7a5200" }}>
            ⏱ Dự kiến hoàn tất: <strong>{formatDate(detail.estimatedCompletionDate)}</strong>
          </p>
        </div>
      )}
    </div>
  );
}
