import React, { type ReactNode } from "react";
import { useAuth } from "@/contexts/AuthContext";

interface LayoutProps {
  children: ReactNode;
  className?: string;
}

/**
 * Main layout wrapper — applies VIP theme class to the app root
 */
export function Layout({ children, className = "" }: LayoutProps) {
  const { vipThemeClass } = useAuth();

  return (
    <div
      id="app-layout"
      className={`${vipThemeClass} ${className}`}
      style={{
        width: "100%",
        height: "100%",
        position: "relative",
        overflow: "hidden",
        background: "var(--vip-bg-secondary, #f5f5f5)",
      }}
    >
      {children}
    </div>
  );
}
