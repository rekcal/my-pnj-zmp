import React from "react";

interface LogoProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

const SIZES = { sm: 28, md: 40, lg: 56 };

export function Logo({ size = "md", className = "" }: LogoProps) {
  const px = SIZES[size];
  return (
    <div
      className={className}
      style={{
        width: px,
        height: px,
        borderRadius: px * 0.22,
        background: "linear-gradient(135deg, #D4AF37, #B8860B)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: "0 2px 8px rgba(212,175,55,0.4)",
        flexShrink: 0,
      }}
      aria-label="PNJ Logo"
    >
      <span
        style={{
          fontFamily: '"Outfit", sans-serif',
          fontWeight: 800,
          fontSize: px * 0.4,
          color: "#ffffff",
          letterSpacing: -0.5,
        }}
      >
        PNJ
      </span>
    </div>
  );
}
