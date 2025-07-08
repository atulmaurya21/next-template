"use client";
import { useState } from "react";
import Button from "@qcVkyc/components/ui/Button";
import Image from "next/image";

export default function ProfileSettingsPage() {
  // Mock user data (replace with actual API or context)
  const [profile] = useState({
    firstName: "admin",
    lastName: "admin",
    username: "admin",
    email: "admin@gmail.com",
    phone: "8493939393",
    verified: true,
    photo: ""
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white flex flex-col items-center py-8 px-2">
      <h1 className="text-4xl font-bold text-center mb-2">Profile Settings</h1>
      <p className="text-center text-gray-600 mb-8">Manage your personal information and preferences</p>
      <div className="flex flex-col md:flex-row gap-8 w-full max-w-4xl">
        {/* Profile Photo */}
        <div className="bg-white rounded-xl shadow-md p-6 flex flex-col items-center w-full md:w-1/3">
          <div className="w-32 h-32 rounded-full bg-gray-100 flex items-center justify-center mb-4 border-4 border-white shadow relative">
            {/* Replace with actual profile image if available */}
            {profile.photo ? (
              <Image src={profile.photo} alt="Profile" width={128} height={128} className="rounded-full w-full h-full object-cover" />
            ) : (
              <span className="text-4xl text-gray-300">👤</span>
            )}
          </div>
          {profile.verified && (
            <span className="px-3 py-1 rounded-full bg-green-100 text-green-700 text-xs font-semibold mb-2">✔ Verified</span>
          )}
        </div>
        {/* Profile Info */}
        <div className="bg-white rounded-xl shadow-md p-6 flex-1">
          <h2 className="text-xl font-semibold mb-4">Personal Information</h2>
          <p className="text-gray-500 text-sm mb-4">Update your personal details here</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div>
              <label className="block text-sm font-medium mb-1">First Name</label>
              <input className="w-full border rounded px-3 py-2 bg-gray-50" value={profile.firstName} disabled />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Last Name</label>
              <input className="w-full border rounded px-3 py-2 bg-gray-50" value={profile.lastName} disabled />
            </div>
          </div>
          <div className="border-t pt-4 mb-4">
            <h3 className="text-md font-semibold mb-2 text-gray-700">ACCOUNT INFORMATION</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1">Username</label>
                <div className="flex items-center gap-2">
                  <input className="w-full border rounded px-3 py-2 bg-gray-50" value={profile.username} disabled />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1">Mobile Number</label>
                <input className="w-full border rounded px-3 py-2 bg-gray-50" value={profile.phone} disabled />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-semibold text-gray-500 mb-1">Email Address</label>
                <input className="w-full border rounded px-3 py-2 bg-gray-50" value={profile.email} disabled />
              </div>
            </div>
          </div>
          <div className="flex justify-end">
            <Button variant="outline" className="flex items-center gap-2">
              Edit Profile
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
