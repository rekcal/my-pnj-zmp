import React, { useState } from "react";

interface FilterDropdownProps {
  id: string;
  label: string;
  options: Array<{ value: string; label: string }>;
  value: string;
  onChange: (v: string) => void;
}

export function FilterDropdown({ id, label, options, value, onChange }: FilterDropdownProps) {
  const [open, setOpen] = useState(false);
  const selected = options.find((o) => o.value === value);

  return (
    <div style={{ position: "relative" }}>
      <button
        id={id}
        onClick={() => setOpen(!open)}
        style={{
          display: "flex",
          alignItems: "center",
          gap: 6,
          padding: "7px 14px",
          borderRadius: 100,
          border: value !== options[0].value ? "1.5px solid #D4AF37" : "1.5px solid #e0e0e0",
          background: value !== options[0].value ? "rgba(212,175,55,0.08)" : "#fff",
          fontSize: 13,
          fontWeight: 500,
          cursor: "pointer",
          color: value !== options[0].value ? "#B8860B" : "#555",
          whiteSpace: "nowrap",
        }}
      >
        {selected?.label}
        <span style={{ fontSize: 10, transform: open ? "rotate(180deg)" : "none", transition: "0.2s" }}>▾</span>
      </button>

      {open && (
        <div style={{
          position: "absolute",
          top: "calc(100% + 6px)",
          left: 0,
          background: "#fff",
          borderRadius: 12,
          border: "1px solid #e8e8e8",
          boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
          zIndex: 200,
          overflow: "hidden",
          minWidth: 140,
        }}>
          {options.map((opt) => (
            <button
              key={opt.value}
              onClick={() => { onChange(opt.value); setOpen(false); }}
              style={{
                width: "100%",
                padding: "11px 16px",
                textAlign: "left",
                border: "none",
                background: opt.value === value ? "rgba(212,175,55,0.08)" : "transparent",
                fontSize: 13,
                fontWeight: opt.value === value ? 700 : 400,
                color: opt.value === value ? "#B8860B" : "#333",
                cursor: "pointer",
              }}
            >
              {opt.value === value && "✓ "}{opt.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
