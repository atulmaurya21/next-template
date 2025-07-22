import axios, { AxiosError, AxiosResponse } from 'axios';
import { api } from './config';
import { IHttpClient, ApiError, ApiResponse } from '@qcVkyc/types';

// Extend RequestConfig to allow skipAuthRedirect for special cases like password change
interface RequestConfig {
  headers?: Record<string, string>;
  skipAuthRedirect?: boolean;
  [key: string]: any;
}

/**
 * HTTP Client for making API requests with standardized error handling
 */
class HttpClient implements IHttpClient {
  private accessToken: string | null = null;

  /**
   * Set the authentication token
   */
  setAuthToken(token: string | null): void {
    this.accessToken = token;
    if (token) {
      localStorage.setItem('accessToken', token);
    } else {
      this.clearAuthToken();
    }
  }

  /**
   * Clear the authentication token
   */
  clearAuthToken(): void {
    this.accessToken = null;
    localStorage.removeItem('accessToken');
  }

  /**
   * Get request
   */
  async get<T = any>(url: string, config: RequestConfig = {}): Promise<T> {
    try {
      const response = await api.get<ApiResponse<T>>(url, this.getRequestConfig(config));
      return this.handleResponse<T>(response);
    } catch (error) {
      return this.handleError(error);
    }
  }

  /**
   * Post request
   */
  async post<T = any, D = any>(
    url: string,
    data?: D,
    config: RequestConfig = {}
  ): Promise<T> {
    try {
      const response = await api.post<ApiResponse<T>>(url, data, this.getRequestConfig(config));
      return this.handleResponse<T>(response);
    } catch (error) {
      return this.handleError(error);
    }
  }

  /**
   * Put request
   */
  async put<T = any, D = any>(
    url: string,
    data?: D,
    config: RequestConfig = {}
  ): Promise<T> {
    try {
      const response = await api.put<ApiResponse<T>>(url, data, this.getRequestConfig(config));
      return this.handleResponse<T>(response);
    } catch (error) {
      return this.handleError(error);
    }
  }

  /**
   * Patch request
   */
  async patch<T = any, D = any>(
    url: string,
    data?: D,
    config: RequestConfig = {}
  ): Promise<T> {
    try {
      const response = await api.patch<ApiResponse<T>>(url, data, this.getRequestConfig(config));
      return this.handleResponse<T>(response);
    } catch (error) {
      return this.handleError(error);
    }
  }

  /**
   * Delete request
   */
  async delete<T = any>(url: string, config: RequestConfig = {}): Promise<T> {
    try {
      const response = await api.delete<ApiResponse<T>>(url, this.getRequestConfig(config));
      return this.handleResponse<T>(response);
    } catch (error) {
      return this.handleError(error);
    }
  }

  /**
   * Get request configuration with auth headers
   */
  private getRequestConfig(config: RequestConfig = {}): RequestConfig {
    const headers = {
      ...config.headers,
      ...(this.accessToken ? { Authorization: `Bearer ${this.accessToken}` } : {}),
    };

    return {
      ...config,
      headers,
    };
  }

  /**
   * Handle successful response
   */
  private handleResponse<T>(response: AxiosResponse<ApiResponse<T> | any>): T {
    const { data, status } = response;
    
    // If there's no data, throw an error
    if (!data) {
      const error = new ApiError('No data received from server');
      error.status = status;
      throw error;
    }
    
    // For login specifically, we might get the access token directly in the response
    if (response.config.url?.includes('login')) {
      if ('accessToken' in data) {
        return data as T; // Return the data directly for login responses
      }
      // If no accessToken but the request was successful, return the data as is
      if (response.status >= 200 && response.status < 300) {
        return data as T;
      }
    }
    
    // Handle standard API response format with success flag
    if (typeof data === 'object' && 'success' in data) {
      // If the API indicates failure, throw an error
      if (!data.success) {
        const error = new ApiError(data.message || 'Request failed');
        error.status = status;
        error.details = data.error;
        throw error;
      }
      
      // Return the data if everything is successful
      return data.data as T;
    }
    
    // If we get here, it's a successful response but not in the standard format
    // Just return the data as is
    return data as T;
  }

  /**
   * Handle API errors
   */
  private handleError(error: unknown): never {
    console.error('HTTP Client Error:', error);
    
    // Handle Axios errors
    if (axios.isAxiosError(error)) {
      const axiosError = error as AxiosError<ApiResponse>;
      const apiError = new ApiError('An error occurred while processing your request');
      
      if (axiosError.response) {
        // Server responded with error status
        const { data, status } = axiosError.response;
        
        apiError.message = data?.message || axiosError.message;
        apiError.status = status;
        apiError.details = data?.error || axiosError.response.data;
        
        // Handle specific status codes
        if (status === 401) {
          this.clearAuthToken();
          // Don't redirect here as it might be used in non-UI contexts
          apiError.message = 'Your session has expired. Please log in again.';
        }
      } else if (axiosError.request) {
        // Request was made but no response
        apiError.message = 'Unable to connect to the server. Please check your internet connection.';
        apiError.status = 0; // Network error
      } else {
        // Something happened in setting up the request
        apiError.message = axiosError.message || 'Error setting up the request';
        apiError.status = 400; // Bad request
      }
      
      throw apiError;
    }
    
    // Handle standard Error objects
    if (error instanceof Error) {
      const apiError = new ApiError(error.message);
      apiError.cause = error;
      throw apiError;
    }
    
    // Handle non-Error throws
    const unknownError = new ApiError('An unknown error occurred');
    unknownError.status = 500;
    throw unknownError;
  }

  private unwrapResponse<T>(response: AxiosResponse<T>): T {
    // You can add any response transformation here
    return response.data;
  }
}

export const httpClient = new HttpClient();

export type { RequestConfig };
