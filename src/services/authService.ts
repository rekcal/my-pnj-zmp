import { requestOTP, verifyOTP } from "@/data/datasources/userApi";
import { zaloStorage, StorageKeys } from "@/lib/zaloStorage";
import { handleApiError } from "@/common/error/apiErrorHandler";
import type { ApiError } from "@/types/error";

// ============================================================
// Auth Service (FR-01)
// ============================================================

export interface LoginResult {
  accessToken: string;
  refreshToken: string;
}

export const authService = {
  /**
   * Step 1: Request OTP to phone number
   */
  async sendOTP(phoneNumber: string): Promise<{ expiresAt: string }> {
    try {
      const res = await requestOTP(phoneNumber);
      if (!res.success) throw res.error;
      return res.data;
    } catch (err) {
      throw handleApiError(err);
    }
  },

  /**
   * Step 2: Verify OTP and receive tokens
   */
  async verifyOTP(phoneNumber: string, otp: string): Promise<LoginResult> {
    try {
      const res = await verifyOTP(phoneNumber, otp);
      if (!res.success) throw res.error;

      const { accessToken, refreshToken } = res.data;
      // Persist tokens
      zaloStorage.set(StorageKeys.ACCESS_TOKEN, accessToken);
      zaloStorage.set(StorageKeys.REFRESH_TOKEN, refreshToken);

      return { accessToken, refreshToken };
    } catch (err) {
      throw handleApiError(err);
    }
  },

  /**
   * Logout — clear all auth state
   */
  logout(): void {
    zaloStorage.remove(StorageKeys.ACCESS_TOKEN);
    zaloStorage.remove(StorageKeys.REFRESH_TOKEN);
    zaloStorage.remove(StorageKeys.USER_PROFILE);
  },

  /**
   * Check if user is authenticated
   */
  isAuthenticated(): boolean {
    return !!zaloStorage.get<string>(StorageKeys.ACCESS_TOKEN);
  },

  /**
   * Get stored access token
   */
  getAccessToken(): string | undefined {
    return zaloStorage.get<string>(StorageKeys.ACCESS_TOKEN);
  },
};

// ============================================================
// Mock Data for Development
// ============================================================

export const MOCK_AUTH = {
  /**
   * Mock login — returns instantly in development
   */
  async mockLogin(vipLevel: 1 | 2 | 3 = 2): Promise<LoginResult> {
    await new Promise((r) => setTimeout(r, 800)); // Simulate network delay
    const token = `mock.token.vip${vipLevel}`;
    zaloStorage.set(StorageKeys.ACCESS_TOKEN, token);
    zaloStorage.set(StorageKeys.REFRESH_TOKEN, `mock.refresh.vip${vipLevel}`);
    return { accessToken: token, refreshToken: `mock.refresh.vip${vipLevel}` };
  },
};
