import build from "next/dist/build";

// API Configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || '';
const API_VERSION = 'v1';

// Helper function to build API URLs
const buildUrl = (endpoint: string): string => {
  // Remove leading/trailing slashes for consistency
  const base = API_BASE_URL.replace(/\/+$/, '');
  const path = endpoint.replace(/^\/+|\/+$/g, '');
  return `${base}/${path}`;
};

// Auth Endpoints
export const AUTH_ENDPOINTS = {
  LOGIN: buildUrl(`api/${API_VERSION}/users/auth/login`),
  LOGOUT: buildUrl(`/api/${API_VERSION}/users/auth/logout`)
};

// Admin Endpoints
export const ADMIN_ENDPOINTS = {
  PROFILE: buildUrl(`api/${API_VERSION}/user/update-profile`),
  CHANGE_PASSWORD: buildUrl(`api/${API_VERSION}/user/change-password`),
  LANGUAGE_LIST: buildUrl(`api/${API_VERSION}/languages`),
  TENANT_LIST: buildUrl(`api/${API_VERSION}/tenants`)
};

// Customer Endpoints
export const CUSTOMER_ENDPOINTS = {
  // Example:
  // PROFILE: buildUrl(`api/${API_VERSION}/users/profile`),
};

// Export all endpoints
export default {
  AUTH: AUTH_ENDPOINTS,
  ADMIN: ADMIN_ENDPOINTS,
  CUSTOMER: CUSTOMER_ENDPOINTS
};
