import { AUTH_ENDPOINTS } from '@qcVkyc/config/apiEndpoints';
import { httpClient } from '../api';
import { LoginCredentials, UserData } from '@qcVkyc/types/auth.types';
// export interface LoginCredentials {
//   username: string;
//   password: string;
// }

// export interface UserData {
//   id: string;
//   username: string;
//   email: string;
//   roles: string[];
// }

// interface TokenData {
//   type: string;
//   accessToken: string;
//   accessTokenExpiresAt: string;
//   refreshToken: string;
//   refreshTokenExpiresAt: string;
//   id: string;
//   username: string;
//   email: string;
//   roles: string[];
// }

// interface AuthResponse {
//   status: string;
//   statusCode: number;
//   message: string;
//   data: TokenData;
//   requestId: string;
//   timestamp: string;
// }

/**
 * Stores tokens in localStorage
 */
function setTokens(accessToken: string, refreshToken?: string) {  
  try {
    localStorage.setItem('accessToken', accessToken);    
    if (refreshToken) {
      localStorage.setItem('refreshToken', refreshToken);
    }
    
    // Verify tokens were stored
    const storedAccessToken = localStorage.getItem('accessToken');
    const storedRefreshToken = localStorage.getItem('refreshToken');
    
  } catch (error) {
    console.error('Error storing tokens:', error);
    throw new Error('Failed to store authentication tokens');
  }
}

/**
 * Clears tokens and user data from localStorage
 */
function clearTokens() {
  localStorage.removeItem('accessToken');
  localStorage.removeItem('refreshToken');
  localStorage.removeItem('user');
}

/**
 * Gets the access token
 */
function getAccessToken(): string | null {
  return localStorage.getItem('accessToken');
}

/**
 * Gets the refresh token
 */
function getRefreshToken(): string | null {
  return localStorage.getItem('refreshToken');
}

/**
 * Checks if the user is authenticated
 */
function isAuthenticated(): boolean {
  return !!getAccessToken();
}

/**
 * Logout function - clears tokens and calls the logout API if needed
 */
async function logout(): Promise<{ success: boolean; message: string }> {
  try {
    // Clear tokens immediately to prevent any further authenticated requests
    clearTokens();
    
    return { success: true, message: 'Logged out successfully' };
  } catch (error) {
    console.error('Logout error:', error);
    // Even if there's an error, we still want to clear tokens
    clearTokens();
    return { 
      success: false, 
      message: error instanceof Error ? error.message : 'Failed to logout'
    };
  }
}

/**
 * Login function
 */
async function login(credentials: LoginCredentials): Promise<{
  success: boolean;
  message: string;
  data: {
    accessToken: string;
    refreshToken: string;
    user: UserData;
  };
}> {
  try {
    const response = await httpClient.post(
      AUTH_ENDPOINTS.LOGIN,
      credentials,
      {
        skipAuth: true,
        validateStatus: (status) => status < 500, 
      }
    );

    if (!response || !response.data) {
      throw new Error('Invalid response from server');
    }

    if (!response.data || response.status !== 'SUCCESS' || !response.data) {
      throw new Error(response.data?.message || 'Login failed: Invalid response from server');
    }

    // Extract data from the nested response structure
    const responseData = response.data;
    const {
      accessToken,
      refreshToken,
      username,
      email,
      id,
      roles
    } = responseData;

    if (!accessToken) {
      throw new Error('No access token in response');
    }

    // Prepare user data for storage
    const userData: UserData = {
      id,
      username,
      email,
      roles
    };

    // Store tokens and user data
    setTokens(accessToken, refreshToken);
    localStorage.setItem('user', JSON.stringify(userData));

    // Return success response
    return {
      success: true,
      message: response.message || 'Login successful',
      data: {
        accessToken,
        refreshToken,
        user: userData
      }
    };
  } catch (error: any) {
    let errorMessage = 'Login failed. Please try again.';

    if (error.response) {
      const { status, data } = error.response;

      if (status === 401) {
        errorMessage = 'Invalid username or password';
      } else if (status === 400 && data?.message) {
        errorMessage = data.message;
      } else if (status >= 500) {
        errorMessage = 'Server error. Please try again later.';
      } else if (data?.message) {
        errorMessage = data.message;
      }
    } else if (error.message === 'Network Error') {
      errorMessage = 'Unable to connect to the server. Please check your internet connection.';
    } else if (error.message) {
      errorMessage = error.message;
    }

    return {
      success: false,
      message: errorMessage,
      data: {
        accessToken: '',
        refreshToken: '',
        user: {
          id: '',
          username: '',
          email: '',
          roles: []
        }
      }
    };
  }
}

export const authService = {
  login,
  logout,
  isAuthenticated,
  getAccessToken,
  getRefreshToken,
  clearTokens,
  setTokens,
};
