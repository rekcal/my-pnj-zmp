import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from "react";
import { homepageApi } from "@/services/homepageApi";
import { promotionsApi } from "@/services/promotionsApi";
import type { PromotionBanner, Promotion } from "@/types/benefit";
import { PRODUCT_CATEGORIES, QUICK_ACTIONS } from "@/utils/constants";

// ============================================================
// Homepage Context
// ============================================================

interface HomepageState {
  banners: PromotionBanner[];
  categories: typeof PRODUCT_CATEGORIES;
  quickActions: typeof QUICK_ACTIONS;
  featuredPromotions: Promotion[];
  isLoading: boolean;
}

const HomepageContext = createContext<HomepageState | null>(null);

export function HomepageProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<HomepageState>({
    banners: [],
    categories: PRODUCT_CATEGORIES,
    quickActions: QUICK_ACTIONS,
    featuredPromotions: [],
    isLoading: true,
  });

  useEffect(() => {
    Promise.all([
      homepageApi.getBanners(),
      promotionsApi.getFeaturedPromotions(),
    ]).then(([banners, featuredPromotions]) => {
      setState((s) => ({ ...s, banners, featuredPromotions, isLoading: false }));
    }).catch(() => {
      setState((s) => ({ ...s, isLoading: false }));
    });
  }, []);

  return (
    <HomepageContext.Provider value={state}>
      {children}
    </HomepageContext.Provider>
  );
}

export function useHomepage(): HomepageState {
  const ctx = useContext(HomepageContext);
  if (!ctx) throw new Error("useHomepage must be used within HomepageProvider");
  return ctx;
}
