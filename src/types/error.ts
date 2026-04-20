export interface ApiError {
  code: string;
  message: string;
  statusCode: number;
  details?: Record<string, unknown>;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  error?: ApiError;
  pagination?: {
    page: number;
    pageSize: number;
    total: number;
    totalPages: number;
  };
}

export type NetworkError = {
  type: "NETWORK";
  message: string;
};

export type AuthError = {
  type: "AUTH";
  code: "INVALID_OTP" | "OTP_EXPIRED" | "TOO_MANY_ATTEMPTS" | "ACCOUNT_BLOCKED";
  message: string;
  lockUntil?: string;
};

export type AppError = NetworkError | AuthError | ApiError;
