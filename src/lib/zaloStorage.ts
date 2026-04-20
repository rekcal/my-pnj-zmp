/**
 * Zalo Storage Wrapper
 * Provides a unified interface for local storage in ZMP environment
 * Falls back to localStorage in web/dev environment
 */

const STORAGE_PREFIX = "mypnj_";

function prefixKey(key: string): string {
  return `${STORAGE_PREFIX}${key}`;
}

export const zaloStorage = {
  /**
   * Set a value (JSON serialized)
   */
  set<T>(key: string, value: T): void {
    try {
      const serialized = JSON.stringify(value);
      if (typeof window !== "undefined" && (window as any).zalo?.storage) {
        (window as any).zalo.storage.setStorageSync(prefixKey(key), serialized);
      } else {
        localStorage.setItem(prefixKey(key), serialized);
      }
    } catch (err) {
      console.error(`[ZaloStorage] Failed to set "${key}":`, err);
    }
  },

  /**
   * Get a value (JSON parsed)
   */
  get<T>(key: string, defaultValue?: T): T | undefined {
    try {
      let serialized: string | null = null;

      if (typeof window !== "undefined" && (window as any).zalo?.storage) {
        serialized = (window as any).zalo.storage.getStorageSync(prefixKey(key));
      } else {
        serialized = localStorage.getItem(prefixKey(key));
      }

      if (serialized === null || serialized === undefined) return defaultValue;
      return JSON.parse(serialized) as T;
    } catch {
      return defaultValue;
    }
  },

  /**
   * Remove a key
   */
  remove(key: string): void {
    try {
      if (typeof window !== "undefined" && (window as any).zalo?.storage) {
        (window as any).zalo.storage.removeStorageSync(prefixKey(key));
      } else {
        localStorage.removeItem(prefixKey(key));
      }
    } catch (err) {
      console.error(`[ZaloStorage] Failed to remove "${key}":`, err);
    }
  },

  /**
   * Clear all MyPNJ storage keys
   */
  clearAll(): void {
    try {
      if (typeof window !== "undefined" && (window as any).zalo?.storage) {
        (window as any).zalo.storage.clearStorageSync();
      } else {
        Object.keys(localStorage)
          .filter((k) => k.startsWith(STORAGE_PREFIX))
          .forEach((k) => localStorage.removeItem(k));
      }
    } catch (err) {
      console.error("[ZaloStorage] Failed to clear:", err);
    }
  },
};

// ============================================================
// Typed Storage Keys
// ============================================================

export const StorageKeys = {
  ACCESS_TOKEN: "access_token",
  REFRESH_TOKEN: "refresh_token",
  USER_PROFILE: "user_profile",
  VIP_LEVEL: "vip_level",
  LAST_SCREEN: "last_screen",
  ONBOARDING_DONE: "onboarding_done",
} as const;
