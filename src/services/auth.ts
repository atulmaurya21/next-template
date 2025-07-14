import api from './apiInterceptor';
import { AxiosError } from 'axios';

export async function changePassword(currentPassword: string, newPassword: string) {
  try {
    const response = await api.post('/auth/change-password', {
      currentPassword,
      newPassword,
    });
    return response.data;
  } catch (error: unknown) {
    if (error instanceof AxiosError) {
      throw error.response?.data?.message || 'Failed to change password';
    }
    throw 'Failed to change password';
  }
}
