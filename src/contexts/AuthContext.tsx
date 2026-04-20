import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from "react";
import { authService, MOCK_AUTH } from "@/services/authService";
import { profileApi, getMockProfile } from "@/services/profileApi";
import { zaloStorage, StorageKeys } from "@/lib/zaloStorage";
import { VIP_THEME_CLASSES } from "@/utils/constants";
import type { UserProfile, VIPLevel } from "@/types";

// ============================================================
// Auth Context Types
// ============================================================

interface AuthState {
  isAuthenticated: boolean;
  isLoading: boolean;
  user: UserProfile | null;
  accessToken: string | null;
  vipThemeClass: string;
}

interface AuthActions {
  sendOTP: (phone: string) => Promise<void>;
  verifyOTP: (phone: string, otp: string) => Promise<void>;
  logout: () => void;
  refreshUser: () => Promise<void>;
  // Dev helper — switch VIP level for testing
  devSwitchVIP: (level: VIPLevel) => void;
}

type AuthContextValue = AuthState & AuthActions;

// ============================================================
// Context
// ============================================================

const AuthContext = createContext<AuthContextValue | null>(null);

// ============================================================
// Provider
// ============================================================

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>({
    isAuthenticated: false,
    isLoading: true,
    user: null,
    accessToken: null,
    vipThemeClass: "vip1-theme",
  });

  // Initialize — check stored token on mount
  useEffect(() => {
    const init = async () => {
      const token = zaloStorage.get<string>(StorageKeys.ACCESS_TOKEN);
      if (token) {
        try {
          const user = await profileApi.getProfile();
          setState({
            isAuthenticated: true,
            isLoading: false,
            user,
            accessToken: token,
            vipThemeClass: VIP_THEME_CLASSES[user.vipLevel],
          });
        } catch {
          authService.logout();
          setState((s) => ({ ...s, isLoading: false }));
        }
      } else {
        // Dev mode: auto-login as VIP 2 for prototype
        if (import.meta.env.DEV) {
          const mockUser = getMockProfile(2);
          setState({
            isAuthenticated: true,
            isLoading: false,
            user: mockUser,
            accessToken: "dev-token",
            vipThemeClass: VIP_THEME_CLASSES[mockUser.vipLevel],
          });
        } else {
          setState((s) => ({ ...s, isLoading: false }));
        }
      }
    };
    init();

    // Listen for logout/blocked events from axios interceptor
    const onLogout = () => logout();
    const onBlocked = () => {
      setState((s) => s.user
        ? { ...s, user: { ...s.user, isBlocked: true } }
        : s
      );
    };
    window.addEventListener("mypnj:auth:logout", onLogout);
    window.addEventListener("mypnj:auth:blocked", onBlocked);
    return () => {
      window.removeEventListener("mypnj:auth:logout", onLogout);
      window.removeEventListener("mypnj:auth:blocked", onBlocked);
    };
  }, []);

  const sendOTP = useCallback(async (phone: string) => {
    await authService.sendOTP(phone);
  }, []);

  const verifyOTP = useCallback(async (phone: string, otp: string) => {
    const { accessToken } = await authService.verifyOTP(phone, otp);
    const user = await profileApi.getProfile();
    setState({
      isAuthenticated: true,
      isLoading: false,
      user,
      accessToken,
      vipThemeClass: VIP_THEME_CLASSES[user.vipLevel],
    });
  }, []);

  const logout = useCallback(() => {
    authService.logout();
    setState({
      isAuthenticated: false,
      isLoading: false,
      user: null,
      accessToken: null,
      vipThemeClass: "vip1-theme",
    });
  }, []);

  const refreshUser = useCallback(async () => {
    const user = await profileApi.getProfile();
    setState((s) => ({
      ...s,
      user,
      vipThemeClass: VIP_THEME_CLASSES[user.vipLevel],
    }));
  }, []);

  // DEV ONLY — switch VIP level for UI testing
  const devSwitchVIP = useCallback((level: VIPLevel) => {
    const mockUser = getMockProfile(level);
    setState((s) => ({
      ...s,
      user: mockUser,
      vipThemeClass: VIP_THEME_CLASSES[level],
    }));
  }, []);

  return (
    <AuthContext.Provider
      value={{ ...state, sendOTP, verifyOTP, logout, refreshUser, devSwitchVIP }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// ============================================================
// Hook
// ============================================================

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
