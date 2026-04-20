import React, { useState } from "react";
import { openPhone } from "@/adapters/zaloAdapter";

interface ConsultationModalProps {
  visible: boolean;
  onClose: () => void;
}

export function ConsultationModal({ visible, onClose }: ConsultationModalProps) {
  const [selectedTime, setSelectedTime] = useState("");

  if (!visible) return null;

  const timeSlots = ["9:00 - 11:00", "11:00 - 13:00", "14:00 - 16:00", "16:00 - 18:00"];

  return (
    <div
      className="modal-backdrop"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="modal-sheet">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <h2 style={{ fontFamily: '"Outfit", sans-serif', fontSize: 18, fontWeight: 700 }}>
            💌 Tư vấn trang sức
          </h2>
          <button id="btn-consultation-close" onClick={onClose} style={{ width: 32, height: 32, borderRadius: 8, border: "none", background: "#f5f5f5", cursor: "pointer" }}>✕</button>
        </div>
        <p style={{ fontSize: 14, color: "#666", marginBottom: 16, lineHeight: 1.5 }}>
          Chuyên gia PNJ sẽ tư vấn miễn phí cho bạn. Chọn khung giờ phù hợp:
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 16 }}>
          {timeSlots.map((slot) => (
            <button
              key={slot}
              id={`timeslot-${slot.replace(/:/g, "").replace(/ /g, "-")}`}
              onClick={() => setSelectedTime(slot)}
              style={{
                padding: "10px",
                borderRadius: 10,
                border: `1.5px solid ${selectedTime === slot ? "#D4AF37" : "#e0e0e0"}`,
                background: selectedTime === slot ? "rgba(212,175,55,0.1)" : "#fff",
                color: selectedTime === slot ? "#B8860B" : "#333",
                fontSize: 13,
                fontWeight: selectedTime === slot ? 600 : 400,
                cursor: "pointer",
                transition: "all 0.2s",
              }}
            >
              {slot}
            </button>
          ))}
        </div>
        <button
          id="btn-consultation-call"
          className="btn-primary"
          onClick={() => openPhone("18005999938")}
          style={{ width: "100%", background: "linear-gradient(135deg, #D4AF37, #B8860B)" }}
        >
          📞 Gọi ngày — 1800 599 938
        </button>
      </div>
    </div>
  );
}
