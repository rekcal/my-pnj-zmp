import { fetchUserProfile, updateUserProfile } from "@/data/datasources/userApi";
import { mapUserAccess } from "@/data/mappers/userAccessMapper";
import { handleApiError } from "@/common/error/apiErrorHandler";
import type { UserProfile } from "@/types";

// ============================================================
// User Repository — Clean Architecture
// ============================================================

export const userRepository = {
  /**
   * Fetch and map the current user's profile
   */
  async getProfile(): Promise<UserProfile> {
    try {
      const response = await fetchUserProfile();
      if (!response.success || !response.data) {
        throw new Error("Failed to fetch user profile");
      }
      // Map raw API data to domain model
      return mapUserAccess(response.data as any);
    } catch (err) {
      throw handleApiError(err);
    }
  },

  /**
   * Update user profile fields
   */
  async updateProfile(
    payload: Partial<Pick<UserProfile, "fullName" | "email" | "dateOfBirth" | "gender">>
  ): Promise<UserProfile> {
    try {
      const response = await updateUserProfile(payload);
      if (!response.success || !response.data) {
        throw new Error("Failed to update profile");
      }
      return mapUserAccess(response.data as any);
    } catch (err) {
      throw handleApiError(err);
    }
  },
};
