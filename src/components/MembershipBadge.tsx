import React from "react";
import { VIP_CONFIGS } from "@/types/user";
import { VIP_SHORT_NAMES } from "@/utils/constants";
import type { VIPLevel } from "@/types";

interface MembershipBadgeProps {
  level: VIPLevel;
  size?: "sm" | "md" | "lg";
  showLabel?: boolean;
  animate?: boolean; // glow animation for VIP3
  className?: string;
}

const SIZE_MAP = {
  sm: { container: 24, font: 10, padding: "2px 8px" },
  md: { container: 32, font: 12, padding: "4px 12px" },
  lg: { container: 44, font: 14, padding: "6px 16px" },
};

const VIP_EMOJI = { 1: "🥈", 2: "🥇", 3: "💎" } as const;

/**
 * VIP Membership Badge Component
 * Renders dynamic badge with VIP-specific colors, icons, and animations
 * as specified in BRD FR-02 section 4.2.3
 */
export function MembershipBadge({
  level,
  size = "md",
  showLabel = true,
  animate = true,
  className = "",
}: MembershipBadgeProps) {
  const config = VIP_CONFIGS[level];
  const s = SIZE_MAP[size];

  const isVip3 = level === 3;
  const isVip2 = level === 2;

  const style: React.CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    gap: 4,
    padding: s.padding,
    borderRadius: 100,
    fontFamily: '"Outfit", sans-serif',
    fontSize: s.font,
    fontWeight: 700,
    background: isVip3
      ? "linear-gradient(135deg, #D4AF37, #B8860B)"
      : isVip2
      ? "linear-gradient(135deg, #FFF8E1, #F5DEB3)"
      : "linear-gradient(135deg, #f0f0f0, #e0e0e0)",
    color: isVip3 ? "#ffffff" : isVip2 ? "#7a5200" : "#555555",
    border: isVip3
      ? "1.5px solid rgba(255,255,255,0.5)"
      : isVip2
      ? "1.5px solid #D4AF37"
      : "1.5px solid #BDBDBD",
    boxShadow: isVip3
      ? "0 2px 12px rgba(212,175,55,0.5)"
      : isVip2
      ? "0 2px 8px rgba(212,175,55,0.2)"
      : "none",
    animation: isVip3 && animate ? "glow-pulse 2.5s ease-in-out infinite" : undefined,
    letterSpacing: 0.3,
    userSelect: "none",
  };

  return (
    <span
      id={`membership-badge-vip${level}`}
      className={`membership-badge membership-badge--vip${level} ${className}`}
      style={style}
      aria-label={`Hạng ${VIP_SHORT_NAMES[level]}`}
    >
      <span role="img" aria-hidden="true">{VIP_EMOJI[level]}</span>
      {showLabel && (
        <span>
          {level === 3 && <span className="sparkle-star" style={{ marginRight: 2 }}>✦</span>}
          {VIP_SHORT_NAMES[level]}
        </span>
      )}
    </span>
  );
}
