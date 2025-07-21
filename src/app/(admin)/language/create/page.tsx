"use client"
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import AdminCreateForm from '@qcVkyc/components/layout/AdminCreateForm';
import React from 'react';

const languageSchema = z.object({
  name: z.string().min(1, 'Name is required').max(10, 'Max 10 characters'),
  shortCode: z.string().min(1, 'Short Code is required').max(10, 'Max 10 characters'),
  unicodeName: z.string().optional(),
  description: z.string().max(500, 'Max 500 characters').optional(),
  isDefault: z.string(),
  status: z.string(),
});

type LanguageForm = z.infer<typeof languageSchema>;

export default function CreateLanguage() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<LanguageForm>({
    resolver: zodResolver(languageSchema),
    defaultValues: {
      name: '',
      shortCode: '',
      unicodeName: '',
      description: '',
      isDefault: '0',
      status: '1',
    },
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#f3f5ff] to-white flex flex-col items-center py-8 px-2">
      <div className="flex flex-col items-center mb-4">
        <div className="bg-[#2f4cdd] rounded-full p-3 mb-2">
          <svg width="32" height="32" fill="none" viewBox="0 0 24 24"><path fill="#fff" d="M6 22a1 1 0 0 1-1-1v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2a1 1 0 0 1-1 1H6Zm6-9a5 5 0 1 1 0-10 5 5 0 0 1 0 10Z"/></svg>
        </div>
        <h1 className="text-3xl font-bold text-[#222] mb-1">Language Management</h1>
      </div>
      <form className="w-full max-w-5xl space-y-8">
        {/* Tenant Information */}
        <div className="rounded-xl shadow">
          <div className="bg-white rounded-xl p-6">
            <div className="flex items-center mb-6 px-2 py-1 rounded-t-xl">
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24"><path fill="#222" d="M6 22a1 1 0 0 1-1-1v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2a1 1 0 0 1-1 1H6Zm6-9a5 5 0 1 1 0-10 5 5 0 0 1 0 10Z"/></svg>
              <span className="text-[#222] font-semibold ml-2 text-xl">Basic Information</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="block font-semibold mb-1 text-[#222]">Name *</label>
                <input
                  id="name"
                  type="text"
                  className="w-full border border-[#e5eaf2] rounded-lg px-4 py-2 focus:border-[#2f4cdd] focus:outline-none"
                  placeholder="e.g., English, Spanish, French"
                  maxLength={10}
                  value={name}
                  onChange={e => setName(e.target.value)}
                />
                <div className="text-right text-xs text-gray-400 mt-1">{name.length}/10</div>
              </div>
              <div>
                <label htmlFor="shortCode" className="block font-semibold mb-1 text-[#222]">Short Code *</label>
                <input
                  id="shortCode"
                  type="text"
                  className="w-full border border-[#e5eaf2] rounded-lg px-4 py-2 focus:border-[#2f4cdd] focus:outline-none"
                  placeholder="e.g., en, es, fr"
                  maxLength={10}
                  value={shortCode}
                  onChange={e => setShortCode(e.target.value)}
                />
                <div className="text-right text-xs text-gray-400 mt-1">{shortCode.length}/10</div>
              </div>
            </div>
            <div className="mt-6">
              <label htmlFor="unicodeName" className="block font-semibold mb-1 text-[#222]">Unicode Name</label>
              <input
                id="unicodeName"
                type="text"
                className="w-full border border-[#e5eaf2] rounded-lg px-4 py-2 focus:border-[#2f4cdd] focus:outline-none"
                placeholder="e.g., English (en), Español (es)"
                value={unicodeName}
                onChange={e => setUnicodeName(e.target.value)}
              />
            </div>
            <div className="mt-6">
              <label htmlFor="description" className="block font-semibold mb-1 text-[#222]">Description</label>
              <textarea
                id="description"
                className="w-full border border-[#e5eaf2] rounded-lg px-4 py-2 focus:border-[#2f4cdd] focus:outline-none min-h-[120px]"
                placeholder="Enter a detailed description of this language configuration..."
                maxLength={500}
                value={description}
                onChange={e => setDescription(e.target.value)}
              />
              <div className="text-right text-xs text-gray-400 mt-1">{description.length}/500</div>
            </div>
          </div>
        </div>
        {/* Validity & Status */}
        <div className="rounded-xl shadow">
          <div className="bg-white rounded-xl p-6">
            <div className="flex items-center mb-6 px-2 py-1 rounded-t-xl">
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24"><path fill="#222" d="M19 4h-1V2a1 1 0 0 0-2 0v2H8V2a1 1 0 0 0-2 0v2H5a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3h14a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3Zm1 15a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V10h16v9Zm0-11H4V7a1 1 0 0 1 1-1h1v1a1 1 0 0 0 2 0V6h8v1a1 1 0 0 0 2 0V6h1a1 1 0 0 1 1 1v1Z"/></svg>
              <span className="text-[#222] font-semibold ml-2 text-xl">Settings & Status</span>
            </div>
          ),
        },
        {
          id: 'status',
          label: 'Status',
          type: 'select',
          as: 'select' as const,
          options: [
            { value: '1', label: '1 - Active' },
            { value: '0', label: '0 - Inactive' },
          ],
          extra: (
            <div className="mt-2">
              <span className="bg-[#2fdf90] text-white px-4 py-1 rounded-full text-xs">Active</span>
              <span className="bg-gray-200 text-gray-700 px-4 py-1 rounded-full text-xs ml-2">Inactive</span>
            </div>
          ),
        },
      ],
    },
  ];

  function handleReset() {
    reset();
  }

  function onSubmit(data: LanguageForm) {
    // TODO: Implement submit logic (API call, etc)
    alert('Submitted: ' + JSON.stringify(data, null, 2));
    reset();
  }

  return (
    <AdminCreateForm
      pageTitle="Language Management"
      sections={sections}
      onReset={handleReset}
      onSubmit={handleSubmit(onSubmit)}
      register={register}
      errors={errors}
    />
  );
}
