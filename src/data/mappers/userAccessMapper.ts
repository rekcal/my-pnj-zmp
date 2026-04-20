import type { UserProfile, VIPLevel } from "@/types/user";

// ============================================================
// Map raw API response → domain UserProfile model
// ============================================================

interface RawUserAccess {
  user_id: string;
  full_name: string;
  phone_number: string;
  email?: string;
  avatar_url?: string;
  date_of_birth?: string;
  gender?: string;
  vip_level: number;
  member_since: string;
  total_points: number;
  expiring_points: number;
  expiring_points_date?: string;
  total_spend_12_months: number;
  next_level_spend_required?: number;
  is_blocked: boolean;
}

export function mapUserAccess(raw: RawUserAccess): UserProfile {
  return {
    id: raw.user_id,
    fullName: raw.full_name,
    phoneNumber: raw.phone_number,
    email: raw.email,
    avatarUrl: raw.avatar_url,
    dateOfBirth: raw.date_of_birth,
    gender: raw.gender as UserProfile["gender"],
    vipLevel: clampVIPLevel(raw.vip_level),
    memberSince: raw.member_since,
    totalPoints: raw.total_points,
    expiringPoints: raw.expiring_points,
    expiringPointsDate: raw.expiring_points_date,
    totalSpend12Months: raw.total_spend_12_months,
    nextLevelSpendRequired: raw.next_level_spend_required,
    isBlocked: raw.is_blocked,
  };
}

function clampVIPLevel(level: number): VIPLevel {
  if (level >= 3) return 3;
  if (level === 2) return 2;
  return 1;
}
