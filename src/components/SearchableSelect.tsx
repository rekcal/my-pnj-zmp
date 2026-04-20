import React, { useState, useEffect, useRef } from "react";

interface Option {
  value: string;
  label: string;
}

interface SearchableSelectProps {
  id: string;
  options: Option[];
  value?: string;
  placeholder?: string;
  onChange: (value: string) => void;
  label?: string;
}

export function SearchableSelect({
  id,
  options,
  value,
  placeholder = "Chọn...",
  onChange,
  label,
}: SearchableSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const ref = useRef<HTMLDivElement>(null);

  const filtered = options.filter((o) =>
    o.label.toLowerCase().includes(search.toLowerCase())
  );
  const selected = options.find((o) => o.value === value);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div ref={ref} style={{ position: "relative", width: "100%" }}>
      {label && (
        <label htmlFor={id} style={{ display: "block", fontSize: 13, fontWeight: 500, color: "#555", marginBottom: 6 }}>
          {label}
        </label>
      )}
      <button
        id={id}
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        style={{
          width: "100%",
          padding: "12px 16px",
          borderRadius: 12,
          border: "1.5px solid #e0e0e0",
          background: "#fff",
          textAlign: "left",
          fontSize: 14,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          cursor: "pointer",
          color: selected ? "#1a1a1a" : "#999",
        }}
      >
        <span>{selected?.label ?? placeholder}</span>
        <span style={{ transform: isOpen ? "rotate(180deg)" : "none", transition: "0.2s" }}>▾</span>
      </button>

      {isOpen && (
        <div
          style={{
            position: "absolute",
            top: "calc(100% + 4px)",
            left: 0,
            right: 0,
            background: "#fff",
            borderRadius: 12,
            border: "1.5px solid #e0e0e0",
            boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
            zIndex: 999,
            maxHeight: 240,
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <div style={{ padding: "8px 12px", borderBottom: "1px solid #eee" }}>
            <input
              autoFocus
              placeholder="Tìm kiếm..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{
                width: "100%",
                border: "none",
                outline: "none",
                fontSize: 14,
                padding: "4px 0",
              }}
            />
          </div>
          <div style={{ overflowY: "auto", flex: 1 }}>
            {filtered.length === 0 ? (
              <p style={{ padding: "12px 16px", color: "#999", fontSize: 13 }}>Không tìm thấy</p>
            ) : (
              filtered.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => {
                    onChange(opt.value);
                    setIsOpen(false);
                    setSearch("");
                  }}
                  style={{
                    width: "100%",
                    padding: "12px 16px",
                    textAlign: "left",
                    border: "none",
                    background: opt.value === value ? "rgba(212,175,55,0.1)" : "transparent",
                    fontWeight: opt.value === value ? 600 : 400,
                    fontSize: 14,
                    cursor: "pointer",
                    color: opt.value === value ? "#B8860B" : "#1a1a1a",
                  }}
                >
                  {opt.value === value && "✓ "}
                  {opt.label}
                </button>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
