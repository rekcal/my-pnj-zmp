import React from "react";

const DATE_OPTIONS = [
  { value: "30_DAYS", label: "30 ngày" },
  { value: "3_MONTHS", label: "3 tháng" },
  { value: "6_MONTHS", label: "6 tháng" },
  { value: "CUSTOM", label: "Tuỳ chỉnh" },
];

interface DateFilterDropdownProps {
  value: string;
  onChange: (v: string) => void;
}

export function DateFilterDropdown({ value, onChange }: DateFilterDropdownProps) {
  return (
    <div style={{ display: "flex", gap: 6, padding: "8px 16px", overflowX: "auto" }}>
      {DATE_OPTIONS.map((opt) => (
        <button
          key={opt.value}
          id={`date-filter-${opt.value.toLowerCase()}`}
          onClick={() => onChange(opt.value)}
          style={{
            padding: "6px 14px",
            borderRadius: 100,
            border: `1.5px solid ${value === opt.value ? "#D4AF37" : "#e0e0e0"}`,
            background: value === opt.value ? "rgba(212,175,55,0.1)" : "#fff",
            fontSize: 12,
            fontWeight: value === opt.value ? 600 : 400,
            color: value === opt.value ? "#B8860B" : "#666",
            cursor: "pointer",
            whiteSpace: "nowrap",
            transition: "all 0.2s ease",
            flexShrink: 0,
          }}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
