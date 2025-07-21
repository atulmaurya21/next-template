'use client';
import { useState } from 'react';
import { User } from 'lucide-react';
import Button from '@qcVkyc/components/ui/Buttons';
import Image from 'next/image';
import Link from 'next/link';
import { ADMIN_ENDPOINTS } from '@qcVkyc/config/apiEndpoints';
import { httpClient } from '../../../services/api/httpClient';
import { showSuccessToast } from '../../../utils/toast';

export default function ProfileSettingsPage() {
  // Mock user data (replace with actual API or context)
  const [profile, setProfile] = useState({
    firstName: 'admin',
    lastName: 'admin',
    username: 'admin',
    email: 'admin@gmail.com',
    phone: '8493939393',
    verified: true,
    photo: '',
  });
  const [editMode, setEditMode] = useState(false);
  const [editFields, setEditFields] = useState({
    firstName: profile.firstName,
    lastName: profile.lastName,
    photo: profile.photo,
    photoFile: null as File | null,
    photoPreview: profile.photo || '',
  });

  // Handle input changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setEditFields((prev) => ({ ...prev, [name]: value }));
  };

  // Handle profile photo upload
  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setEditFields((prev) => ({
          ...prev,
          photoFile: file,
          photoPreview: event.target?.result as string,
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  // Save changes
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  // Success state removed; using toast for success message

  const handleSave = async () => {
    setLoading(true);
    setError('');
    try {
      // Prepare body as per API requirement
      const body = {
        firstName: editFields.firstName,
        lastName: editFields.lastName,
        profileImage: editFields.photoPreview
          ? {
              fileName: editFields.photoFile?.name || 'user.png',
              fileType: editFields.photoFile?.type || 'image/png',
              file: editFields.photoPreview, // Already base64 from FileReader
            }
          : undefined,
      };
      await httpClient.put(ADMIN_ENDPOINTS.PROFILE, body);
      setProfile((prev) => ({
        ...prev,
        firstName: editFields.firstName,
        lastName: editFields.lastName,
        photo: editFields.photoPreview,
      }));
      showSuccessToast('Profile updated successfully!');
      setEditMode(false);
    } catch (err: any) {
      setError(err?.message || 'Failed to update profile.');
    } finally {
      setLoading(false);
    }
  };

  // Cancel edits
  const handleCancel = () => {
    setEditFields({
      firstName: profile.firstName,
      lastName: profile.lastName,
      photo: profile.photo,
      photoFile: null,
      photoPreview: profile.photo || '',
    });
    setEditMode(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white flex flex-col items-center py-8 px-2">
      {/* Qualtech Logo */}
      <div className="absolute top-6 left-6">
        <Link href="/" className="flex items-center">
          <Image
            src="/assets/icons/logo-blue.png"
            alt="Qualtech Logo"
            width={120}
            height={32}
            className="h-8 w-auto"
          />
        </Link>
      </div>
      <h1 className="text-4xl font-bold text-center mb-2">Profile Settings</h1>
      <p className="text-center text-gray-600 mb-8">
        Manage your personal information and preferences
      </p>
      <div className="flex flex-col md:flex-row gap-8 w-full max-w-4xl">
        {/* Profile Photo */}
        <div className="bg-white rounded-xl shadow-md p-6 flex flex-col items-center w-full md:w-1/3">
          <div className="w-32 h-32 rounded-full bg-gray-100 flex items-center justify-center mb-4 border-4 border-white shadow relative overflow-hidden">
            {editMode ? (
              <span onClick={() => document.getElementById('profile-photo-input')?.click()} style={{ cursor: 'pointer' }}>
                {editFields.photoPreview ? (
                  <Image
                    src={editFields.photoPreview}
                    alt="Profile"
                    width={128}
                    height={128}
                    className="rounded-full w-full h-full object-cover"
                  />
                ) : (
                  <User className="w-16 h-16 text-purple-800" />
                )}
              </span>
            ) : profile.photo ? (
              <Image
                src={profile.photo}
                alt="Profile"
                width={128}
                height={128}
                className="rounded-full w-full h-full object-cover"
              />
            ) : (
              <User className="w-16 h-16 text-purple-800" />
            )}
            {editMode && (
              <>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  id="profile-photo-input"
                  onChange={handlePhotoChange}
                />
              </>
            )}
          </div>
          {profile.verified && (
            <span className="px-3 py-1 rounded-full bg-green-100 text-green-700 text-xs font-semibold mb-2">
              ✔ Verified
            </span>
          )}
        </div>

        {/* Profile Info */}
        <div className="bg-white rounded-xl shadow-md p-6 flex-1">
          <h2 className="text-xl font-semibold mb-4">Personal Information</h2>
          <p className="text-gray-500 text-sm mb-4">Update your personal details here</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div>
              <label className="block text-sm font-medium mb-1">First Name</label>
              {editMode ? (
                <input
                  className="w-full border rounded px-3 py-2 bg-white"
                  name="firstName"
                  value={editFields.firstName}
                  onChange={handleChange}
                  autoFocus
                />
              ) : (
                <input
                  className="w-full border rounded px-3 py-2 bg-gray-50"
                  value={profile.firstName}
                  disabled
                />
              )}
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Last Name</label>
              {editMode ? (
                <input
                  className="w-full border rounded px-3 py-2 bg-white"
                  name="lastName"
                  value={editFields.lastName}
                  onChange={handleChange}
                />
              ) : (
                <input
                  className="w-full border rounded px-3 py-2 bg-gray-50"
                  value={profile.lastName}
                  disabled
                />
              )}
            </div>
          </div>
          <div className="border-t pt-4 mb-4">
            <h3 className="text-md font-semibold mb-2 text-gray-700">ACCOUNT INFORMATION</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1">Username</label>
                <div className="flex items-center gap-2">
                  <input
                    className="w-full border rounded px-3 py-2 bg-gray-50"
                    value={profile.username}
                    disabled
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1">
                  Mobile Number
                </label>
                <input
                  className="w-full border rounded px-3 py-2 bg-gray-50"
                  value={profile.phone}
                  disabled
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-semibold text-gray-500 mb-1">
                  Email Address
                </label>
                <input
                  className="w-full border rounded px-3 py-2 bg-gray-50"
                  value={profile.email}
                  disabled
                />
              </div>
            </div>
          </div>
          <div className="flex justify-end gap-2">
            {error && <div className="text-red-500 text-sm mr-4">{error}</div>}
            {editMode ? (
              <>
                <Button variant="outline" onClick={handleCancel} disabled={loading}>
                  Cancel
                </Button>
                <Button variant="primary" onClick={handleSave} disabled={loading}>
                  {loading ? 'Saving...' : 'Save'}
                </Button>
              </>
            ) : (
              <Button
                variant="outline"
                className="flex items-center gap-2"
                onClick={() => {
                  setEditFields({
                    firstName: profile.firstName,
                    lastName: profile.lastName,
                    photo: profile.photo,
                    photoFile: null,
                    photoPreview: profile.photo || '',
                  });
                  setEditMode(true);
                }}
              >
                Edit Profile
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
