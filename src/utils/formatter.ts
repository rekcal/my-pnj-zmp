/**
 * Formatter utilities for MyPNJ
 */

/**
 * Format currency in Vietnamese Dong
 * e.g. 1500000 -> "1.500.000 đ"
 */
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
    minimumFractionDigits: 0,
  }).format(amount);
}

/**
 * Format currency in compact form
 * e.g. 1500000 -> "1,5 triệu"
 */
export function formatCurrencyCompact(amount: number): string {
  if (amount >= 1_000_000_000) {
    return `${(amount / 1_000_000_000).toFixed(1).replace(/\.0$/, "")} tỷ`;
  }
  if (amount >= 1_000_000) {
    return `${(amount / 1_000_000).toFixed(1).replace(/\.0$/, "")} triệu`;
  }
  if (amount >= 1_000) {
    return `${(amount / 1_000).toFixed(0)}K`;
  }
  return `${amount}đ`;
}

/**
 * Format points with comma separator
 * e.g. 12500 -> "12.500"
 */
export function formatPoints(points: number): string {
  return points.toLocaleString("vi-VN");
}

/**
 * Format phone number with spacing
 * e.g. "0901234567" -> "090 123 4567"
 */
export function formatPhone(phone: string): string {
  const cleaned = phone.replace(/\D/g, "");
  if (cleaned.length === 10) {
    return `${cleaned.slice(0, 3)} ${cleaned.slice(3, 6)} ${cleaned.slice(6)}`;
  }
  return phone;
}

/**
 * Mask phone number for display
 * e.g. "0901234567" -> "090****567"
 */
export function maskPhone(phone: string): string {
  if (phone.length < 7) return phone;
  return `${phone.slice(0, 3)}****${phone.slice(-3)}`;
}

/**
 * Format percentage discount
 * e.g. 15 -> "Giảm 15%"
 */
export function formatDiscount(value: number, type: "PERCENTAGE" | "FIXED_AMOUNT"): string {
  if (type === "PERCENTAGE") return `Giảm ${value}%`;
  return `Giảm ${formatCurrency(value)}`;
}

/**
 * Calculate progress percentage to next VIP level
 */
export function calcVIPProgress(currentSpend: number, maxSpend: number): number {
  if (!maxSpend) return 100;
  return Math.min(100, Math.round((currentSpend / maxSpend) * 100));
}

/**
 * Truncate text with ellipsis
 */
export function truncate(text: string, maxLen: number): string {
  if (text.length <= maxLen) return text;
  return text.slice(0, maxLen - 3) + "...";
}

/**
 * Format order code for display
 * e.g. "PNJ-2024-000123"
 */
export function formatOrderCode(code: string): string {
  return code.toUpperCase();
}

/**
 * Get VIP progress label
 */
export function getVIPProgressLabel(currentSpend: number, nextLevelSpend?: number): string {
  if (!nextLevelSpend) return "Đã đạt hạng cao nhất";
  const remaining = nextLevelSpend - currentSpend;
  if (remaining <= 0) return "Đủ điều kiện lên hạng!";
  return `Còn ${formatCurrencyCompact(remaining)} để lên hạng`;
}
