import { AxiosRequestConfig, AxiosResponse } from 'axios';

/**
 * Standard API response structure
 */
export interface ApiResponse<T = any> {
  success: boolean;
  message: string;
  data?: T;
  error?: string;
  statusCode?: number;
  timestamp?: string;
}

/**
 * Standard paginated response
 */
export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

/**
 * Standard error response
 */
export class ApiError extends Error {
  status?: number;
  code?: string;
  details?: any;
  timestamp?: string;
  isAxiosError?: boolean;
  response?: AxiosResponse;
  
  constructor(message: string) {
    super(message);
    this.name = 'ApiError';
    Object.setPrototypeOf(this, ApiError.prototype);
  }
}

/**
 * Request configuration
 */
export type RequestConfig = Omit<AxiosRequestConfig, 'method' | 'url' | 'data'> & {
  skipAuth?: boolean;
  retry?: boolean;
  requestId?: string;
};

/**
 * HTTP Client interface
 */
export interface IHttpClient {
  get<T = any>(url: string, config?: RequestConfig): Promise<T>;
  post<T = any, D = any>(url: string, data?: D, config?: RequestConfig): Promise<T>;
  put<T = any, D = any>(url: string, data?: D, config?: RequestConfig): Promise<T>;
  patch<T = any, D = any>(url: string, data?: D, config?: RequestConfig): Promise<T>;
  delete<T = any>(url: string, config?: RequestConfig): Promise<T>;
  setAuthToken(token: string | null): void;
  clearAuthToken(): void;
}

/**
 * Standard list parameters
 */
export interface ListParams {
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  search?: string;
  [key: string]: any;
}

/**
 * Authentication related types
 */
export interface LoginCredentials {
  username: string;
  password: string;
  rememberMe?: boolean;
}

export interface AuthResponse {
  accessToken: string;
  refreshToken?: string;
  expiresIn?: number;
  tokenType?: string;
  user: {
    id: string;
    username: string;
    email: string;
    roles: string[];
  };
}

export interface RefreshTokenResponse {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
  tokenType: string;
}

/**
 * Common response types
 */
export interface SuccessResponse {
  success: boolean;
  message: string;
  data?: any;
}

export interface ErrorResponse {
  success: boolean;
  message: string;
  error?: string;
  statusCode?: number;
  timestamp?: string;
}
