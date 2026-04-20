/**
 * Zalo SDK Adapter
 * Wraps all Zalo Mini App SDK calls with proper typing and error handling
 */

// ============================================================
// Types
// ============================================================

export interface ZaloUserInfo {
  id: string;
  name: string;
  avatar: string;
}

export interface ZaloPhoneResult {
  token: string;  // Server-side exchange for actual phone number
}

// ============================================================
// User Info
// ============================================================

/**
 * Get Zalo user info (name, avatar, id)
 * Requires scope.userInfo permission
 */
export async function getZaloUserInfo(): Promise<ZaloUserInfo> {
  return new Promise((resolve, reject) => {
    try {
      // In real ZMP environment, use: zalo.getUserInfo()
      // For dev/mock, return mock data
      if (typeof window !== "undefined" && (window as any).zalo) {
        (window as any).zalo.getUserInfo({
          success: (res: { userInfo: ZaloUserInfo }) => resolve(res.userInfo),
          fail: (err: Error) => reject(err),
        });
      } else {
        // Development mock
        setTimeout(() => resolve({
          id: "mock-zalo-id-123",
          name: "Nguyễn Thị Hoa",
          avatar: "https://ui-avatars.com/api/?name=Nguyen+Thi+Hoa&background=D4AF37&color=fff",
        }), 300);
      }
    } catch (err) {
      reject(err);
    }
  });
}

// ============================================================
// Phone Number
// ============================================================

/**
 * Request user phone number token
 * Requires scope.userPhonenumber permission
 * Returns a token to exchange for phone number server-side
 */
export async function getZaloPhoneToken(): Promise<string> {
  return new Promise((resolve, reject) => {
    try {
      if (typeof window !== "undefined" && (window as any).zalo) {
        (window as any).zalo.getPhoneNumber({
          success: (res: ZaloPhoneResult) => resolve(res.token),
          fail: (err: Error) => reject(err),
        });
      } else {
        // Development mock — return fake token
        setTimeout(() => resolve("mock-phone-token-xyz"), 400);
      }
    } catch (err) {
      reject(err);
    }
  });
}

// ============================================================
// Navigation
// ============================================================

/**
 * Open phone dialer
 */
export function openPhone(phoneNumber: string): void {
  if (typeof window !== "undefined" && (window as any).zalo) {
    (window as any).zalo.openPhone({ phoneNumber });
  } else {
    window.open(`tel:${phoneNumber}`);
  }
}

/**
 * Navigate to a mini app page
 */
export function navigateTo(url: string): void {
  if (typeof window !== "undefined" && (window as any).zalo) {
    (window as any).zalo.navigateTo({ url });
  } else {
    window.location.href = url;
  }
}

/**
 * Navigate back
 */
export function navigateBack(): void {
  if (typeof window !== "undefined" && (window as any).zalo) {
    (window as any).zalo.navigateBack();
  } else {
    window.history.back();
  }
}

// ============================================================
// Share
// ============================================================

/**
 * Share content via Zalo
 */
export async function shareViaZalo(options: {
  title: string;
  description: string;
  thumbnail?: string;
  url?: string;
}): Promise<void> {
  if (typeof window !== "undefined" && (window as any).zalo) {
    await (window as any).zalo.share(options);
  } else {
    // Fallback: copy to clipboard
    const text = `${options.title}\n${options.description}${options.url ? "\n" + options.url : ""}`;
    await navigator.clipboard.writeText(text);
    showToast({ message: "Đã sao chép vào clipboard!", type: "success" });
  }
}

// ============================================================
// Toast Notification
// ============================================================

export function showToast(options: {
  message: string;
  duration?: number;
  type?: "success" | "error" | "warning";
}): void {
  if (typeof window !== "undefined" && (window as any).zalo) {
    (window as any).zalo.showToast(options);
  } else {
    console.log(`[Toast ${options.type || "info"}]: ${options.message}`);
  }
}

// ============================================================
// App Title
// ============================================================

export function setAppTitle(title: string): void {
  if (typeof window !== "undefined" && (window as any).zalo) {
    (window as any).zalo.setTitle(title);
  } else {
    document.title = title;
  }
}

// ============================================================
// Environment Detection
// ============================================================

export function isZaloEnvironment(): boolean {
  return typeof window !== "undefined" && !!(window as any).zalo;
}
