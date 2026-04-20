import type { AxiosError } from "axios";
import type { ApiError } from "@/types/error";
import { ERROR_MESSAGES } from "@/constants/errorMessages";

/**
 * Centralized API error handler
 * Maps HTTP error responses to user-friendly messages
 */
export function handleApiError(error: unknown): ApiError {
  // Axios error
  if (isAxiosError(error)) {
    const status = error.response?.status ?? 0;
    const data = error.response?.data as any;

    if (status === 0 || error.code === "ECONNABORTED") {
      return {
        code: "NETWORK_ERROR",
        message: error.code === "ECONNABORTED"
          ? ERROR_MESSAGES.TIMEOUT_ERROR
          : ERROR_MESSAGES.NETWORK_ERROR,
        statusCode: 0,
      };
    }

    // Use server error message if available
    const serverMessage = data?.error?.message || data?.message;
    const serverCode = data?.error?.code || data?.code || `HTTP_${status}`;

    return {
      code: serverCode,
      message: serverMessage || getDefaultMessage(status),
      statusCode: status,
      details: data?.error?.details,
    };
  }

  // Generic error
  if (error instanceof Error) {
    return {
      code: "UNKNOWN_ERROR",
      message: error.message || ERROR_MESSAGES.UNKNOWN_ERROR,
      statusCode: 0,
    };
  }

  return {
    code: "UNKNOWN_ERROR",
    message: ERROR_MESSAGES.UNKNOWN_ERROR,
    statusCode: 0,
  };
}

function getDefaultMessage(statusCode: number): string {
  switch (statusCode) {
    case 400: return "Yêu cầu không hợp lệ.";
    case 401: return "Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.";
    case 403: return ERROR_MESSAGES.ACCOUNT_BLOCKED;
    case 404: return "Không tìm thấy thông tin.";
    case 429: return "Bạn đã gửi quá nhiều yêu cầu. Vui lòng đợi và thử lại.";
    case 500:
    case 502:
    case 503: return ERROR_MESSAGES.SERVER_ERROR;
    default: return ERROR_MESSAGES.UNKNOWN_ERROR;
  }
}

function isAxiosError(error: unknown): error is AxiosError {
  return typeof error === "object" && error !== null && "isAxiosError" in error;
}
