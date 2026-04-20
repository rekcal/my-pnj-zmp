import React from "react";
import { useNavigate } from "react-router-dom";
import { QUICK_ACTIONS } from "@/utils/constants";
import { useAuth } from "@/contexts/AuthContext";

export function QuickActions() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const isVip3 = user?.vipLevel === 3;
  const isVip2 = user?.vipLevel === 2;

  return (
    <div id="quick-actions" style={{ padding: "0 16px 8px" }}>
      <div style={{ display: "flex", gap: 10 }}>
        {QUICK_ACTIONS.map((action) => (
          <button
            key={action.id}
            id={action.id}
            onClick={() => navigate(action.route)}
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 6,
              padding: "14px 6px",
              borderRadius: 14,
              border: "none",
              background: isVip3
                ? "rgba(255,255,255,0.15)"
                : isVip2
                ? "rgba(212,175,55,0.08)"
                : "rgba(255,255,255,0.9)",
              cursor: "pointer",
              transition: "all 0.2s ease",
              boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
            }}
          >
            <span style={{ fontSize: 24, lineHeight: 1 }}>{action.icon}</span>
            <span
              style={{
                fontSize: 11,
                fontWeight: 600,
                color: isVip3 ? "#fff" : isVip2 ? "#7a5200" : "#333",
                fontFamily: '"Inter", sans-serif',
                whiteSpace: "nowrap",
              }}
            >
              {action.label}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
