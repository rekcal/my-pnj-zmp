export const ERROR_MESSAGES = {
  // Auth
  INVALID_OTP: "Mã OTP không đúng. Vui lòng kiểm tra lại.",
  OTP_EXPIRED: "Mã OTP đã hết hạn. Vui lòng yêu cầu mã mới.",
  TOO_MANY_OTP_ATTEMPTS: "Bạn đã nhập sai OTP quá 5 lần. Tài khoản bị khoá 15 phút.",
  ACCOUNT_BLOCKED: "Tài khoản của bạn đang bị tạm khoá. Vui lòng liên hệ CSKH.",
  PHONE_NOT_FOUND: "Số điện thoại chưa được đăng ký. Vui lòng đến cửa hàng PNJ để đăng ký thành viên.",

  // Network
  NETWORK_ERROR: "Không có kết nối mạng. Vui lòng kiểm tra lại.",
  SERVER_ERROR: "Hệ thống đang bận. Vui lòng thử lại sau.",
  TIMEOUT_ERROR: "Yêu cầu mất quá nhiều thời gian. Vui lòng thử lại.",

  // Orders
  ORDER_NOT_FOUND: "Không tìm thấy đơn hàng.",
  REORDER_FAILED: "Không thể đặt lại đơn hàng. Vui lòng thử lại.",

  // Guarantee
  MAX_WARRANTY_REACHED: "Bạn đã có tối đa 3 yêu cầu bảo hành đang mở.",
  PRODUCT_NOT_ELIGIBLE: "Sản phẩm này không đủ điều kiện bảo hành.",
  WARRANTY_EXPIRED: "Sản phẩm đã hết thời hạn bảo hành 12 tháng.",

  // Return
  RETURN_WINDOW_EXPIRED: "Đã quá 30 ngày kể từ ngày nhận hàng. Không thể đổi/trả.",
  RETURN_NOT_ELIGIBLE: "Sản phẩm này không áp dụng chính sách đổi/trả.",
  IMAGE_TOO_LARGE: "Ảnh minh chứng không được vượt quá 5MB.",
  TOO_MANY_IMAGES: "Chỉ được tải lên tối đa 5 ảnh minh chứng.",

  // Generic
  UNKNOWN_ERROR: "Đã xảy ra lỗi không xác định. Vui lòng thử lại.",
  PERMISSION_DENIED: "Ứng dụng cần quyền truy cập để tiếp tục.",
} as const;

export type ErrorMessageKey = keyof typeof ERROR_MESSAGES;
