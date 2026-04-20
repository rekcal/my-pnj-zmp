import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { ROUTES } from "@/utils/constants";
import { useAuth } from "@/contexts/AuthContext";

export function BottomNavigation() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();
  const isVip2 = user?.vipLevel === 2;

  const NAV_ITEMS = [
    { route: ROUTES.HOME, label: "Trang chủ", icon: "home" },
    { route: ROUTES.ACCOUNT, label: "MyPNJ", icon: "person", isCenter: true },
    { route: ROUTES.DISCOUNTS, label: "Ưu đãi", icon: "sell" },
    { route: ROUTES.ORDERS, label: "Đơn hàng", icon: "receipt_long" },
    { route: ROUTES.BENEFITS, label: "Quyền lợi", icon: "workspace_premium" },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 w-full z-50 flex justify-evenly items-center bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 shadow-[0_-4px_12px_rgba(0,0,0,0.03)] px-2 py-3 pb-[calc(12px+env(safe-area-inset-bottom,0px))]">
      {NAV_ITEMS.map((item) => {
        const isActive = location.pathname === item.route ||
          (item.route !== "/" && location.pathname.startsWith(item.route));

        if (item.isCenter) {
          return (
            <button
              key={item.route}
              onClick={() => navigate(item.route)}
              className="flex-1 flex flex-col items-center justify-center cursor-pointer outline-none"
            >
              <div 
                className={`flex flex-col items-center justify-center rounded-xl w-14 h-14 transition-all duration-300 active:scale-95 shadow-sm
                  ${isActive ? "bg-primary text-secondary-container" : "bg-surface-container-high text-on-surface-variant hover:bg-surface-variant"}`}
              >
                <span 
                  className={`material-symbols-outlined text-2xl mb-0.5 ${isActive ? "fill" : ""}`}
                >
                  {item.icon}
                </span>
                <span className={`font-inter text-[10px] tracking-tight ${isActive ? "font-bold" : "font-medium"}`}>
                  {item.label}
                </span>
              </div>
            </button>
          );
        }

        return (
          <button
            key={item.route}
            onClick={() => navigate(item.route)}
            className={`flex-1 flex flex-col items-center justify-center transition-colors py-1 cursor-pointer outline-none
              ${isActive ? "text-primary dark:text-[#FED65B]" : "text-outline hover:bg-surface-container-lowest"}`}
          >
            <span 
              className={`material-symbols-outlined text-2xl mb-0.5 ${isActive ? "fill" : ""}`}
            >
              {item.icon}
            </span>
            <span className={`font-inter text-[10px] tracking-tight ${isActive ? "font-bold" : "font-medium"}`}>
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
