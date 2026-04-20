import React from "react";
import { useAuth } from "@/contexts/AuthContext";
import { MembershipBadge } from "@/components/MembershipBadge";
import { Logo } from "@/components/logo";
import { formatPoints, formatCurrencyCompact, getVIPProgressLabel, calcVIPProgress } from "@/utils/formatter";
import { isWithinDays } from "@/utils/date";
import { VIP_CONFIGS } from "@/types/user";
import type { UserProfile } from "@/types";

interface HomeHeaderProps {
  onNotificationClick?: () => void;
}

/**
 * Home Page Header — Membership Card + Profile Info
 * Implements BRD FR-01 & FR-02: dynamic VIP theming
 */
export function HomeHeader({ onNotificationClick }: HomeHeaderProps) {
  const { user, vipThemeClass } = useAuth();

  if (!user) return <HomeHeaderSkeleton />;

  const config = VIP_CONFIGS[user.vipLevel];
  const hasExpiringPoints =
    user.expiringPoints > 0 &&
    user.expiringPointsDate &&
    isWithinDays(user.expiringPointsDate, 30);

  const progress = calcVIPProgress(
    user.totalSpend12Months,
    config.colors.primary === "#808080" ? 10_000_000 : config.level === 2 ? 50_000_000 : 0
  );

  return (
    <div id="home-header" className={vipThemeClass}>
      {/* Top bar */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "14px 16px 10px",
        }}
      >
        <Logo size="sm" />
        <span
          style={{
            fontFamily: '"Outfit", sans-serif',
            fontSize: 18,
            fontWeight: 800,
            letterSpacing: -0.5,
          }}
          className="text-gradient-gold"
        >
          MyPNJ
        </span>
        <button
          id="btn-notification"
          onClick={onNotificationClick}
          style={{
            width: 36,
            height: 36,
            borderRadius: 10,
            border: "none",
            background: "rgba(0,0,0,0.05)",
            cursor: "pointer",
            fontSize: 18,
            lineHeight: 1,
          }}
          aria-label="Thông báo"
        >
          🔔
        </button>
      </div>

      {/* Membership Card */}
      <MembershipCard user={user} />

      {/* Expiring points warning (AC-04) */}
      {hasExpiringPoints && (
        <div className="expiring-banner animate-slide-up">
          <span className="icon">⚠️</span>
          <span>
            <strong>{formatPoints(user.expiringPoints)} điểm</strong> sắp hết hạn — Dùng ngay để không mất điểm!
          </span>
        </div>
      )}
    </div>
  );
}

// ============================================================
// Membership Card
// ============================================================

function MembershipCard({ user }: { user: UserProfile }) {
  const config = VIP_CONFIGS[user.vipLevel];
  const isVip3 = user.vipLevel === 3;
  const isVip2 = user.vipLevel === 2;

  const nextLevelSpend = user.nextLevelSpendRequired;
  const progressPct = nextLevelSpend
    ? Math.min(100, Math.round((user.totalSpend12Months / nextLevelSpend) * 100))
    : 100;

  return (
    <div
      id="membership-card"
      style={{
        margin: "0 16px 12px",
        borderRadius: 20,
        padding: "20px",
        background: isVip3
          ? "linear-gradient(135deg, #D4AF37 0%, #B8860B 100%)"
          : isVip2
          ? "linear-gradient(135deg, #FFF8E1 0%, #F5DEB3 100%)"
          : "linear-gradient(135deg, #EBEBEB 0%, #D8D8D8 100%)",
        boxShadow: isVip3
          ? "0 8px 32px rgba(184,134,11,0.4)"
          : isVip2
          ? "0 6px 24px rgba(212,175,55,0.25)"
          : "0 4px 16px rgba(0,0,0,0.1)",
        position: "relative",
        overflow: "hidden",
        ...(isVip3 ? { animation: "glow-pulse 3s ease-in-out infinite" } : {}),
      }}
    >
      {/* Decorative circles */}
      <div style={{
        position: "absolute", top: -30, right: -30, width: 120, height: 120,
        borderRadius: "50%",
        background: isVip3 ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.04)",
      }} />
      <div style={{
        position: "absolute", bottom: -20, left: -20, width: 80, height: 80,
        borderRadius: "50%",
        background: isVip3 ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.03)",
      }} />

      {/* Profile row */}
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16, position: "relative" }}>
        {/* Avatar */}
        <div style={{ position: "relative", flexShrink: 0 }}>
          <img
            src={user.avatarUrl || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.fullName)}&size=56&background=D4AF37&color=fff`}
            alt={user.fullName}
            style={{ width: 52, height: 52, borderRadius: "50%", objectFit: "cover", border: `2px solid ${config.colors.badge}` }}
          />
          {isVip3 && (
            <div style={{ position: "absolute", bottom: -2, right: -2, fontSize: 14, lineHeight: 1 }}>💎</div>
          )}
        </div>

        {/* Name + Badge */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <p style={{
            margin: 0,
            fontFamily: '"Outfit", sans-serif',
            fontSize: 16,
            fontWeight: 700,
            color: isVip3 ? "#ffffff" : isVip2 ? "#4a3000" : "#333333",
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
          }}>
            {user.fullName}
          </p>
          <div style={{ marginTop: 4 }}>
            <MembershipBadge level={user.vipLevel} size="sm" animate={true} />
          </div>
        </div>

        {/* PNJ Logo */}
        <div style={{
          width: 36,
          height: 36,
          borderRadius: 10,
          background: isVip3 ? "rgba(255,255,255,0.15)" : "rgba(212,175,55,0.15)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 12,
          fontWeight: 800,
          color: isVip3 ? "#fff" : "#B8860B",
          fontFamily: '"Outfit", sans-serif',
          flexShrink: 0,
        }}>
          PNJ
        </div>
      </div>

      {/* Points row */}
      <div style={{
        display: "flex",
        gap: 8,
        marginBottom: 14,
      }}>
        {/* Total Points */}
        <div style={{
          flex: 1,
          background: isVip3 ? "rgba(255,255,255,0.15)" : "rgba(0,0,0,0.06)",
          borderRadius: 12,
          padding: "10px 12px",
        }}>
          <p style={{ margin: 0, fontSize: 11, color: isVip3 ? "rgba(255,255,255,0.8)" : "#888", fontWeight: 500 }}>
            Tổng điểm
          </p>
          <p style={{
            margin: "2px 0 0",
            fontSize: 20,
            fontWeight: 800,
            fontFamily: '"Outfit", sans-serif',
            color: isVip3 ? "#ffffff" : isVip2 ? "#7a5200" : "#333",
            letterSpacing: -0.5,
          }} className="animate-count">
            {formatPoints(user.totalPoints)}
          </p>
        </div>

        {/* Expiring Points */}
        {user.expiringPoints > 0 && (
          <div style={{
            flex: 1,
            background: isVip3 ? "rgba(255,0,0,0.15)" : "#fff0f0",
            borderRadius: 12,
            padding: "10px 12px",
            border: "1px solid rgba(208,2,27,0.2)",
          }}>
            <p style={{ margin: 0, fontSize: 11, color: "#D0021B", fontWeight: 500 }}>
              ⚠ Sắp hết hạn
            </p>
            <p style={{
              margin: "2px 0 0",
              fontSize: 20,
              fontWeight: 800,
              fontFamily: '"Outfit", sans-serif',
              color: "#D0021B",
              letterSpacing: -0.5,
            }}>
              {formatPoints(user.expiringPoints)}
            </p>
          </div>
        )}
      </div>

      {/* Progress to next VIP level */}
      {nextLevelSpend ? (
        <div style={{ position: "relative" }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
            <span style={{ fontSize: 11, color: isVip3 ? "rgba(255,255,255,0.8)" : "#888" }}>
              Chi tiêu {formatCurrencyCompact(user.totalSpend12Months)}
            </span>
            <span style={{ fontSize: 11, fontWeight: 600, color: isVip3 ? "#fff" : "#B8860B" }}>
              {progressPct}%
            </span>
          </div>
          <div className="progress-bar-track">
            <div
              className="progress-bar-fill"
              style={{
                width: `${progressPct}%`,
                background: isVip3
                  ? "linear-gradient(90deg, #FFD700, #fff)"
                  : isVip2
                  ? "linear-gradient(90deg, #d4af37, #b8860b)"
                  : "#9e9e9e",
              }}
            />
          </div>
          <p style={{ margin: "6px 0 0", fontSize: 11, color: isVip3 ? "rgba(255,255,255,0.8)" : "#888", textAlign: "center" }}>
            {getVIPProgressLabel(user.totalSpend12Months, nextLevelSpend)}
          </p>
        </div>
      ) : (
        <div style={{ textAlign: "center" }}>
          <span style={{ fontSize: 12, fontWeight: 600, color: isVip3 ? "rgba(255,255,255,0.9)" : "#B8860B" }}>
            {isVip3 ? "👑 Bạn đã đạt hạng cao nhất!" : "✦ Hạng thành viên cao nhất"}
          </span>
        </div>
      )}
    </div>
  );
}

// ============================================================
// Skeleton Loading State
// ============================================================

function HomeHeaderSkeleton() {
  return (
    <div style={{ padding: "14px 16px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
        <div className="skeleton" style={{ width: 28, height: 28, borderRadius: 8 }} />
        <div className="skeleton" style={{ width: 80, height: 24, borderRadius: 6 }} />
        <div className="skeleton" style={{ width: 36, height: 36, borderRadius: 10 }} />
      </div>
      <div className="skeleton" style={{ height: 160, borderRadius: 20, marginBottom: 12 }} />
    </div>
  );
}
