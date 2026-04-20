import { userRepository } from "@/data/repositories/userRepository";
import type { UserProfile } from "@/types";

// ============================================================
// Profile API Service
// ============================================================

export const profileApi = {
  async getProfile(): Promise<UserProfile> {
    // In dev mode without real API, return mock
    if (import.meta.env.DEV) {
      return getMockProfile();
    }
    return userRepository.getProfile();
  },

  async updateProfile(
    payload: Partial<Pick<UserProfile, "fullName" | "email" | "dateOfBirth" | "gender">>
  ): Promise<UserProfile> {
    if (import.meta.env.DEV) {
      await new Promise((r) => setTimeout(r, 600));
      return { ...getMockProfile(), ...payload };
    }
    return userRepository.updateProfile(payload);
  },
};

// ============================================================
// Mock Profile Data — based on BRD VIP specifications
// ============================================================

export function getMockProfile(vipLevel: 1 | 2 | 3 = 2): UserProfile {
  const profiles: Record<1 | 2 | 3, UserProfile> = {
    1: {
      id: "usr-001",
      fullName: "Trần Văn Minh",
      phoneNumber: "0901234567",
      email: "minh.tran@gmail.com",
      avatarUrl: "https://ui-avatars.com/api/?name=Tran+Van+Minh&size=128&background=EBEBEB&color=333",
      dateOfBirth: "1990-05-15",
      gender: "MALE",
      vipLevel: 1,
      memberSince: "2023-01-10",
      totalPoints: 450,
      expiringPoints: 120,
      expiringPointsDate: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000).toISOString(),
      totalSpend12Months: 5_500_000,
      nextLevelSpendRequired: 10_000_000,
      isBlocked: false,
    },
    2: {
      id: "usr-002",
      fullName: "Nguyễn Thị Hoa",
      phoneNumber: "0912345678",
      email: "hoa.nguyen@gmail.com",
      avatarUrl: "https://ui-avatars.com/api/?name=Nguyen+Thi+Hoa&size=128&background=FFF8E1&color=7a5200",
      dateOfBirth: "1988-12-20",
      gender: "FEMALE",
      vipLevel: 2,
      memberSince: "2022-03-22",
      totalPoints: 2_350,
      expiringPoints: 0,
      totalSpend12Months: 28_500_000,
      nextLevelSpendRequired: 50_000_000,
      isBlocked: false,
    },
    3: {
      id: "usr-003",
      fullName: "Lê Hoàng Nam",
      phoneNumber: "0987654321",
      email: "nam.le@gmail.com",
      avatarUrl: "https://ui-avatars.com/api/?name=Le+Hoang+Nam&size=128&background=D4AF37&color=fff",
      dateOfBirth: "1985-08-08",
      gender: "MALE",
      vipLevel: 3,
      memberSince: "2020-11-01",
      totalPoints: 12_800,
      expiringPoints: 500,
      expiringPointsDate: new Date(Date.now() + 25 * 24 * 60 * 60 * 1000).toISOString(),
      totalSpend12Months: 125_000_000,
      isBlocked: false,
    },
  };
  return profiles[vipLevel];
}
