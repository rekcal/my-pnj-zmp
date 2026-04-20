/**
 * Date utility functions for MyPNJ
 */

/**
 * Format a date string to Vietnamese locale display
 * e.g. "2024-03-15T10:30:00Z" -> "15/03/2024"
 */
export function formatDate(dateStr: string): string {
  if (!dateStr) return "";
  const date = new Date(dateStr);
  return date.toLocaleDateString("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}

/**
 * Format datetime with time
 * e.g. "15/03/2024, 10:30"
 */
export function formatDateTime(dateStr: string): string {
  if (!dateStr) return "";
  const date = new Date(dateStr);
  return date.toLocaleString("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

/**
 * Get relative time label (e.g. "2 ngày trước", "Hôm nay")
 */
export function getRelativeTime(dateStr: string): string {
  const date = new Date(dateStr);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return "Hôm nay";
  if (diffDays === 1) return "Hôm qua";
  if (diffDays < 7) return `${diffDays} ngày trước`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)} tuần trước`;
  if (diffDays < 365) return `${Math.floor(diffDays / 30)} tháng trước`;
  return `${Math.floor(diffDays / 365)} năm trước`;
}

/**
 * Calculate days remaining until a date
 */
export function daysUntil(dateStr: string): number {
  const target = new Date(dateStr);
  const now = new Date();
  const diffMs = target.getTime() - now.getTime();
  return Math.max(0, Math.ceil(diffMs / (1000 * 60 * 60 * 24)));
}

/**
 * Check if a date is within N days
 */
export function isWithinDays(dateStr: string, days: number): boolean {
  return daysUntil(dateStr) <= days;
}

/**
 * Get start date for time filters
 */
export function getFilterStartDate(filter: "30_DAYS" | "3_MONTHS" | "6_MONTHS"): string {
  const now = new Date();
  switch (filter) {
    case "30_DAYS":
      now.setDate(now.getDate() - 30);
      break;
    case "3_MONTHS":
      now.setMonth(now.getMonth() - 3);
      break;
    case "6_MONTHS":
      now.setMonth(now.getMonth() - 6);
      break;
  }
  return now.toISOString();
}

/**
 * Format countdown timer (mm:ss)
 */
export function formatCountdown(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

/**
 * Check if date is today (birthday check)
 */
export function isBirthday(dateOfBirth: string): boolean {
  const dob = new Date(dateOfBirth);
  const now = new Date();
  return dob.getMonth() === now.getMonth() && dob.getDate() === now.getDate();
}

/**
 * Check if birthday is within N days
 */
export function isBirthdayWithinDays(dateOfBirth: string, days: number): boolean {
  const dob = new Date(dateOfBirth);
  const now = new Date();
  const thisYear = new Date(now.getFullYear(), dob.getMonth(), dob.getDate());
  if (thisYear < now) thisYear.setFullYear(now.getFullYear() + 1);
  const diffMs = thisYear.getTime() - now.getTime();
  const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
  return diffDays <= days;
}
