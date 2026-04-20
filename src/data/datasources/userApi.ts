import axiosInstance from "@/lib/axiosInstance";
import type { ApiResponse, UserProfile } from "@/types";

// ============================================================
// Raw API calls for User (datasource layer)
// ============================================================

export async function fetchUserProfile(): Promise<ApiResponse<UserProfile>> {
  const res = await axiosInstance.get<ApiResponse<UserProfile>>("/user/profile");
  return res.data;
}

export async function updateUserProfile(
  payload: Partial<Pick<UserProfile, "fullName" | "email" | "dateOfBirth" | "gender">>
): Promise<ApiResponse<UserProfile>> {
  const res = await axiosInstance.patch<ApiResponse<UserProfile>>("/user/profile", payload);
  return res.data;
}

export async function requestOTP(phoneNumber: string): Promise<ApiResponse<{ expiresAt: string }>> {
  const res = await axiosInstance.post<ApiResponse<{ expiresAt: string }>>("/auth/otp/request", {
    phoneNumber,
  });
  return res.data;
}

export async function verifyOTP(
  phoneNumber: string,
  otp: string
): Promise<ApiResponse<{ accessToken: string; refreshToken: string }>> {
  const res = await axiosInstance.post<ApiResponse<{ accessToken: string; refreshToken: string }>>(
    "/auth/otp/verify",
    { phoneNumber, otp }
  );
  return res.data;
}

export async function refreshAccessToken(
  refreshToken: string
): Promise<ApiResponse<{ accessToken: string }>> {
  const res = await axiosInstance.post<ApiResponse<{ accessToken: string }>>("/auth/refresh", {
    refreshToken,
  });
  return res.data;
}
