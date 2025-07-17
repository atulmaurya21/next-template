import React, { useState } from 'react';
import Button from '@qcVkyc/components/ui/Buttons';

interface ChangePasswordProps {
  onClose: () => void;
}
import axios from 'axios';

const apiUrl = process.env.NEXT_PUBLIC_KYC_INTEGRATION_URL + 'api/v1/user/change-password';


const ChangePassword: React.FC<ChangePasswordProps> = ({ onClose }) => {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    if (!currentPassword || !newPassword) {
      setError('All fields are required.');
      return;
    }
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const response = await axios.post(apiUrl,
        {
          currentPassword,
          newPassword,
        },
        {
          headers: {
            'Content-Type': 'application/json',
            'Authorization': token ? `Bearer ${token}` : '',
          },
        }
      );
      if (response.status === 200) {
        setSuccess('Password changed successfully.');
        setCurrentPassword('');
        setNewPassword('');
        setTimeout(onClose, 1200);
      } else {
        setError(response.data?.message || 'Failed to change password.');
      }
    } catch (err) {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h2 className="text-lg font-semibold mb-2">Change Password</h2>
      <div>
        <label htmlFor="current-password" className="block text-sm font-medium mb-1">Current Password</label>
        <input
          id="current-password"
          type="password"
          className="w-full border rounded px-3 py-2 focus:outline-none focus:ring"
          value={currentPassword}
          onChange={(e) => setCurrentPassword(e.target.value)}
          disabled={loading}
        />
      </div>
      <div>
        <label htmlFor="new-password" className="block text-sm font-medium mb-1">New Password</label>
        <input
          id="new-password"
          type="password"
          className="w-full border rounded px-3 py-2 focus:outline-none focus:ring"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          disabled={loading}
        />
      </div>

      {error && <div className="text-red-600 text-sm">{error}</div>}
      {success && <div className="text-green-600 text-sm">{success}</div>}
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
