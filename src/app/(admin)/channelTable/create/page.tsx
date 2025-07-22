'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import NewButton from '@qcVkyc/components/ui/Buttons';
import Badge from '@qcVkyc/components/ui/Badges';
import { MdInfo, MdSave, MdDescription, MdCancel } from 'react-icons/md';
import { HiDocumentText } from 'react-icons/hi';
import { showSuccessToast } from '@qcVkyc/utils/toast';

export default function CreateChannelPage() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [companyId, setCompanyId] = useState('');
  const [shortCode, setShortCode] = useState('');
  const [validFrom, setValidFrom] = useState('');
  const [validTo, setValidTo] = useState('');
  const [status, setStatus] = useState('1');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    showSuccessToast('Channel created successfully');
    router.push('/channelTable');
  };

  const handleReset = () => {
    setName('');
    setDescription('');
    setCompanyId('');
    setShortCode('');
    setValidFrom('');
    setValidTo('');
    setStatus('1');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#f3f5ff] to-white flex flex-col items-center py-8 px-2">
      <div className="flex flex-col items-center mb-4">
        <div className="bg-[#2f4cdd] rounded-full p-3 mb-2">
          <MdInfo className="text-white w-8 h-8" />
        </div>
        <h1 className="text-3xl font-bold text-[#222] mb-1">Create Channel</h1>
      </div>

      <form onSubmit={handleSubmit} className="w-full max-w-5xl space-y-8">
        <div className="rounded-xl shadow bg-white p-6">
          <div className="flex items-center mb-6 px-2">
            <HiDocumentText className="text-[#222] w-5 h-5" />
            <span className="text-[#222] font-semibold ml-2 text-lg">Channel Details</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="name" className="block font-semibold mb-1">
                Name *
              </label>
              <input
                id="name"
                type="text"
                placeholder="Channel Name"
                value={name}
                maxLength={50}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full border border-[#e5eaf2] rounded-lg px-4 py-2 focus:border-[#2f4cdd]"
              />
              <div className="text-right text-xs text-gray-400 mt-1">{name.length}/50</div>
            </div>

            <div>
              <label htmlFor="shortCode" className="block font-semibold mb-1">
                Short Code *
              </label>
              <input
                id="shortCode"
                type="text"
                placeholder="e.g. CH01"
                value={shortCode}
                maxLength={10}
                onChange={(e) => setShortCode(e.target.value)}
                required
                className="w-full border border-[#e5eaf2] rounded-lg px-4 py-2 focus:border-[#2f4cdd]"
              />
              <div className="text-right text-xs text-gray-400 mt-1">{shortCode.length}/10</div>
            </div>

            <div>
              <label htmlFor="companyId" className="block font-semibold mb-1">
                Company ID *
              </label>
              <input
                id="companyId"
                type="text"
                placeholder="e.g. comp-123"
                value={companyId}
                onChange={(e) => setCompanyId(e.target.value)}
                required
                className="w-full border border-[#e5eaf2] rounded-lg px-4 py-2 focus:border-[#2f4cdd]"
              />
            </div>

            <div>
              <label htmlFor="status" className="block font-semibold mb-1">
                Status *
              </label>
              <select
                id="status"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full border border-[#e5eaf2] rounded-lg px-4 py-2 focus:border-[#2f4cdd]"
              >
                <option value="1">1 - Active</option>
                <option value="0">0 - Inactive</option>
              </select>
              <div className="mt-2">
                {status === '1' ? (
                  <Badge className="bg-[#2fdf90] text-white px-4 py-1 rounded-full text-xs">
                    Active
                  </Badge>
                ) : (
                  <Badge className="bg-gray-200 text-gray-700 px-4 py-1 rounded-full text-xs">
                    Inactive
                  </Badge>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="validFrom" className="block font-semibold mb-1">
                Valid From *
              </label>
              <input
                id="validFrom"
                type="date"
                value={validFrom}
                onChange={(e) => setValidFrom(e.target.value)}
                required
                className="w-full border border-[#e5eaf2] rounded-lg px-4 py-2 focus:border-[#2f4cdd]"
              />
            </div>

            <div>
              <label htmlFor="validTo" className="block font-semibold mb-1">
                Valid To *
              </label>
              <input
                id="validTo"
                type="date"
                value={validTo}
                onChange={(e) => setValidTo(e.target.value)}
                required
                className="w-full border border-[#e5eaf2] rounded-lg px-4 py-2 focus:border-[#2f4cdd]"
              />
            </div>
          </div>
        </div>

        <div className="rounded-xl shadow bg-white p-6">
          <div className="flex items-center mb-4">
            <MdDescription className="text-[#222] w-5 h-5" />
            <span className="text-[#222] font-semibold ml-2 text-lg">Description</span>
          </div>
          <textarea
            id="description"
            placeholder="Optional description..."
            value={description}
            maxLength={500}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full border border-[#e5eaf2] rounded-lg px-4 py-2 min-h-[120px] focus:border-[#2f4cdd]"
          />
          <div className="text-right text-xs text-gray-400 mt-1">{description.length}/500</div>
        </div>

        <div className="flex justify-end gap-2 mt-4 w-full">
          <NewButton
            type="button"
            variant="outline"
            size="sm"
            className="!rounded-lg"
            onClick={handleReset}
          >
            <span className="flex items-center gap-1">
              <MdCancel className="w-4 h-4" />
              Reset Form
            </span>
          </NewButton>
          <NewButton type="submit" variant="primary" size="sm" className="!rounded-lg">
            <span className="flex items-center gap-1 text-white">
              <MdSave className="w-4 h-4" />
              Save Channel
            </span>
          </NewButton>
        </div>
      </form>
    </div>
  );
}
