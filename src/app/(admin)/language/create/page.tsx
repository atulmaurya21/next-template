"use client"
import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../../../../components/ui/Cards';
import { Input } from '../../../../components/ui/TextField';
import NewButton from '../../../../components/ui/Buttons';
import Badge from '../../../../components/ui/Badges';

import { Globe } from 'lucide-react';

const statusOptions = [
  { value: '1', label: 'Active' },
  { value: '0', label: 'Inactive' },
];
const defaultOptions = [
  { value: '0', label: 'No' },
  { value: '1', label: 'Yes' },
];

export default function LanguageCreatePage() {
  const [form, setForm] = useState({
    name: '',
    shortCode: '',
    unicodeName: '',
    description: '',
    isDefault: '0',
    status: '1',
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleReset = () => {
    setForm({
      name: '',
      shortCode: '',
      unicodeName: '',
      description: '',
      isDefault: '0',
      status: '1',
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // TODO: Save logic
    setTimeout(() => setIsLoading(false), 1000);
  };

  return (
    <div className="min-h-screen bg-[#fafbfc] flex flex-col items-center py-10">
      <div className="flex flex-col items-center mb-8">
        <Globe size={48} className="text-[#2F4CDD] mb-2" />
        <h1 className="text-3xl font-bold text-center">Language Management</h1>
      </div>
      <form onSubmit={handleSubmit} className="w-full max-w-2xl flex flex-col gap-8">
        <Card className="p-0 overflow-hidden">
          <CardHeader className="bg-gradient-to-r from-[#4f46e5] to-[#7c3aed] text-white py-3 px-6">
            <CardTitle className="text-lg font-semibold">Basic Information</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-6 py-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block mb-2 font-medium">Name <span className="text-red-500">*</span></label>
                <Input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="e.g., English, Spanish, French"
                  maxLength={10}
                  required
                />
                <div className="text-xs text-gray-400 text-right">{form.name.length}/10</div>
              </div>
              <div>
                <label className="block mb-2 font-medium">Short Code <span className="text-red-500">*</span></label>
                <Input
                  name="shortCode"
                  value={form.shortCode}
                  onChange={handleChange}
                  placeholder="e.g., en, es, fr"
                  maxLength={10}
                  required
                />
                <div className="text-xs text-gray-400 text-right">{form.shortCode.length}/10</div>
              </div>
            </div>
            <div>
              <label className="block mb-2 font-medium">Unicode Name</label>
              <Input
                name="unicodeName"
                value={form.unicodeName}
                onChange={handleChange}
                placeholder="e.g., English (en), Español (es)"
              />
            </div>
            <div>
              <label className="block mb-2 font-medium">Description</label>
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="Enter a detailed description of this language configuration..."
                maxLength={500}
                className="w-full min-h-[60px] rounded-md border px-3 py-2 text-base shadow-xs focus-visible:ring-2 focus-visible:ring-[#4f46e5] focus-visible:border-[#4f46e5]"
              />
              <div className="text-xs text-gray-400 text-right">{form.description.length}/500</div>
            </div>
          </CardContent>
        </Card>
        <Card className="p-0 overflow-hidden">
          <CardHeader className="bg-gradient-to-r from-[#4f46e5] to-[#7c3aed] text-white py-3 px-6">
            <CardTitle className="text-lg font-semibold">Settings & Status</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-6 py-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-end">
              <div>
                <label className="block mb-2 font-medium">Is Default</label>
                <select
                  name="isDefault"
                  value={form.isDefault}
                  onChange={handleChange}
                  className="w-full rounded-md border px-3 py-2 text-base shadow-xs focus-visible:ring-2 focus-visible:ring-[#4f46e5] focus-visible:border-[#4f46e5]"
                >
                  {defaultOptions.map(opt => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
                <div className="mt-2">
                  <Badge variant={form.isDefault === '1' ? 'default' : 'outline'}>
                    {form.isDefault === '1' ? 'Default' : 'Not Default'}
                  </Badge>
                </div>
              </div>
              <div>
                <label className="block mb-2 font-medium">Status</label>
                <select
                  name="status"
                  value={form.status}
                  onChange={handleChange}
                  className="w-full rounded-md border px-3 py-2 text-base shadow-xs focus-visible:ring-2 focus-visible:ring-[#4f46e5] focus-visible:border-[#4f46e5]"
                >
                  {statusOptions.map(opt => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
                <div className="mt-2">
                  <Badge variant={form.status === '1' ? 'default' : 'destructive'}>
                    {form.status === '1' ? 'Active' : 'Inactive'}
                  </Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
        <div className="flex justify-end gap-4">
          <NewButton type="button" variant="outline" onClick={handleReset}>
            Reset Form
          </NewButton>
          <NewButton type="submit" isLoading={isLoading}>
            Save Language
          </NewButton>
        </div>
      </form>
    </div>
  );
}
