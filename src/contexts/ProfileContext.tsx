import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from "react";
import { profileApi } from "@/services/profileApi";
import { useAuth } from "./AuthContext";
import type { UserProfile, MembershipStatus, VIPLevel } from "@/types";
import { VIP_MULTIPLIERS } from "@/utils/constants";

// ============================================================
// Profile Context
// ============================================================

interface ProfileState {
  profile: UserProfile | null;
  membership: MembershipStatus | null;
  isLoading: boolean;
  error: string | null;
  reload: () => Promise<void>;
}

const ProfileContext = createContext<ProfileState | null>(null);

export function ProfileProvider({ children }: { children: ReactNode }) {
  const { user, isAuthenticated } = useAuth();
  const [state, setState] = useState<ProfileState>({
    profile: null,
    membership: null,
    isLoading: false,
    error: null,
    reload: async () => {},
  });

  const load = async () => {
    if (!isAuthenticated) return;
    setState((s) => ({ ...s, isLoading: true, error: null }));
    try {
      const profile = await profileApi.getProfile();
      const membership: MembershipStatus = {
        vipLevel: profile.vipLevel,
        totalPoints: profile.totalPoints,
        expiringPoints: profile.expiringPoints,
        expiringPointsDate: profile.expiringPointsDate,
        totalSpend12Months: profile.totalSpend12Months,
        nextReviewDate: getNextReviewDate(),
        pointsMultiplier: VIP_MULTIPLIERS[profile.vipLevel] as 1 | 1.5 | 2,
      };
      setState((s) => ({ ...s, profile, membership, isLoading: false }));
    } catch (err: any) {
      setState((s) => ({
        ...s,
        isLoading: false,
        error: err?.message || "Không thể tải thông tin hồ sơ",
      }));
    }
  };

  useEffect(() => {
    load();
  }, [isAuthenticated, user?.vipLevel]);

  return (
    <ProfileContext.Provider value={{ ...state, reload: load }}>
      {children}
    </ProfileContext.Provider>
  );
}

export function useProfile(): ProfileState {
  const ctx = useContext(ProfileContext);
  if (!ctx) throw new Error("useProfile must be used within ProfileProvider");
  return ctx;
}

function getNextReviewDate(): string {
  const now = new Date();
  const next = new Date(now.getFullYear(), now.getMonth() + 1, 1);
  return next.toISOString();
}
