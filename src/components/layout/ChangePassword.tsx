import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import Button from '@qcVkyc/components/ui/Buttons';
import { FiEye, FiEyeOff } from 'react-icons/fi';

interface ChangePasswordProps {
  onClose: () => void;
}
import { ADMIN_ENDPOINTS } from '@qcVkyc/config/apiEndpoints';
import { httpClient } from '../../services/api/httpClient';
import { showSuccessToast } from '../../utils/toast';

const passwordSchema = z.object({
  currentPassword: z.string().min(1, 'Current password is required'),
  newPassword: z.string().min(8, 'New password must be at least 8 characters'),
});

type PasswordForm = z.infer<typeof passwordSchema>;

const ChangePassword: React.FC<ChangePasswordProps> = ({ onClose }) => {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  // Success state removed; using toast for success message

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<PasswordForm>({
    resolver: zodResolver(passwordSchema),
    defaultValues: {
      currentPassword: '',
      newPassword: '',
    },
  });

  const onSubmit = async (data: PasswordForm) => {
    setError('');
    // setSuccess removed; using toast for success message
    if (!currentPassword || !newPassword) {
      setError('All fields are required.');
      return;
    }
    setLoading(true);
    try {
      console.log('Submitting change password:', { currentPassword, newPassword });
      await httpClient.post(
        ADMIN_ENDPOINTS.CHANGE_PASSWORD,
        {
          currentPassword: data.currentPassword,
          newPassword: data.newPassword,
        },
        { skipAuthRedirect: true }
      );
      setCurrentPassword('');
      setNewPassword('');
      httpClient.clearAuthToken && httpClient.clearAuthToken();
      sessionStorage.setItem('loginSuccessMessage', 'Password changed successfully. Please login again');
      window.location.href = '/login';
    } catch (err: any) {
      console.error('Change password error:', err);
      setError(err?.message || 'Failed to change password.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <h2 className="text-lg font-semibold mb-2">Change Password</h2>
      <div>
        <label htmlFor="current-password" className="block text-sm font-medium mb-1">Current Password</label>
        <div className="relative">
          <input
            id="current-password"
            type={showCurrentPassword ? 'text' : 'password'}
            className="w-full border rounded px-3 py-2 focus:outline-none focus:ring pr-10"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            disabled={loading}
          />
          <button
            type="button"
            tabIndex={-1}
            className="absolute top-1/2 right-3 -translate-y-1/2 text-gray-500 focus:outline-none"
            onClick={() => setShowCurrentPassword((v) => !v)}
          >
            {showCurrentPassword ? <FiEye /> : <FiEyeOff />}
          </button>
        </div>
      </div>
      <div>
        <label htmlFor="new-password" className="block text-sm font-medium mb-1">New Password</label>
        <div className="relative">
          <input
            id="new-password"
            type={showNewPassword ? 'text' : 'password'}
            className="w-full border rounded px-3 py-2 focus:outline-none focus:ring pr-10"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            disabled={loading}
          />
          <button
            type="button"
            tabIndex={-1}
            className="absolute top-1/2 right-3 -translate-y-1/2 text-gray-500 focus:outline-none"
            onClick={() => setShowNewPassword((v) => !v)}
          >
            {showNewPassword ? <FiEye /> : <FiEyeOff />}
          </button>
        </div>
      </div>

      {error && <div className="text-red-600 text-sm">{error}</div>}
      <div className="flex justify-end gap-2">
        <Button type="button" variant="outline" onClick={onClose} disabled={loading}>
          Cancel
        </Button>
        <Button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white"
          disabled={loading}
        >
          {loading ? 'Changing...' : 'Change Password'}
        </Button>
      </div>
    </form>
  );
};

export default ChangePassword;
