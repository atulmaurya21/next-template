import axios, { AxiosError, AxiosInstance, InternalAxiosRequestConfig } from 'axios';
import { ApiError, ApiResponse } from '@qcVkyc/types';

declare module 'axios' {
  export interface AxiosRequestConfig {
    skipAuth?: boolean;
    requestId?: string;
  }
}

/**
 * Create a configured Axios instance with interceptors
 */
const createAxiosInstance = (): AxiosInstance => {
  const instance = axios.create({
    baseURL: process.env.NEXT_PUBLIC_KYC_INTEGRATION_URL || 'http://localhost:9992/api',
    timeout: 30000, // 30 seconds
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    },
    withCredentials: true, // Important for cookies, authorization headers with HTTPS
  });

  // Request interceptor
  instance.interceptors.request.use(
    (config: InternalAxiosRequestConfig) => {
      // Create new config with headers if they don't exist
      const newConfig = { ...config };
      newConfig.headers = newConfig.headers || {};

      // Skip auth for certain requests
      if (newConfig.skipAuth) {
        return newConfig;
      }

      // Add auth token if exists
      const token = typeof window !== 'undefined' ? localStorage.getItem('accessToken') : null;
      
      if (token) {
        newConfig.headers.Authorization = `Bearer ${token}`;
      }

      // Add request ID for tracing
      const requestId = newConfig.requestId || crypto.randomUUID();
      newConfig.headers['X-Request-ID'] = requestId;
      
      return newConfig;
    },
    (error: unknown) => {
      const apiError = new ApiError('Request failed');
      apiError.isAxiosError = true;
      
      if (error instanceof Error) {
        apiError.message = error.message;
        apiError.cause = error;
      }
      
      return Promise.reject(apiError);
    }
  );

  // Response interceptor
  instance.interceptors.response.use(
    (response) => response,
    (error: AxiosError<ApiResponse>) => {
      let apiError: ApiError;

      if (error.response) {
        // Server responded with a status code outside 2xx
        const { status, data } = error.response;
        const message = data?.message || error.message || 'An error occurred';
        
        apiError = new ApiError(message);
        apiError.status = status;
        apiError.details = data?.error;
        
        // Handle specific status codes
        switch (status) {
          case 401:
            // Handle unauthorized (e.g., redirect to login)
            // If skipAuthRedirect is set, do not redirect (used for password change flow)
            if (!(error.config && (error.config as any).skipAuthRedirect)) {
              if (typeof window !== 'undefined') {
                window.location.href = '/login';
              }
            }
            break;
          case 403:
            // Handle forbidden
            break;
          case 404:
            // Handle not found
            break;
          case 429:
            // Handle rate limiting
            break;
          case 500:
            // Handle server error
            break;
          default:
            break;
        }
      } else if (error.request) {
        // The request was made but no response was received
        apiError = new ApiError('Network error. Please check your connection.');
      } else {
        // Something happened in setting up the request
        apiError = new ApiError(error.message || 'An unknown error occurred');
      }
      
      apiError.isAxiosError = true;
      return Promise.reject(apiError);
    }
  );

  return instance;
};

export const api = createAxiosInstance();
