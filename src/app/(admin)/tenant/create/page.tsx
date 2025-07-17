"use client"
import { useState } from 'react';
import NewButton from '@qcVkyc/components/ui/Buttons';
import Badge from '@qcVkyc/components/ui/Badges';


export default function CreateTenant() {
  const [name, setName] = useState('');
  const [shortCode, setShortCode] = useState('');
  const [logo, setLogo] = useState<File | null>(null);
  const [description, setDescription] = useState('');
  const [validFrom, setValidFrom] = useState('');
  const [validTo, setValidTo] = useState('');
  const [status, setStatus] = useState('Active');
  

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#f3f5ff] to-white flex flex-col items-center py-8 px-2">
      <div className="flex flex-col items-center mb-4">
        <div className="bg-[#2f4cdd] rounded-full p-3 mb-2">
          <svg width="32" height="32" fill="none" viewBox="0 0 24 24"><path fill="#fff" d="M6 22a1 1 0 0 1-1-1v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2a1 1 0 0 1-1 1H6Zm6-9a5 5 0 1 1 0-10 5 5 0 0 1 0 10Z"/></svg>
        </div>
        <h1 className="text-3xl font-bold text-[#222] mb-1">Tenants</h1>
      </div>
      <form className="w-full max-w-5xl space-y-8">
        {/* Tenant Information */}
        <div className="rounded-xl shadow bg-gradient-to-r from-[#3c5eff] to-[#6f7cff] p-0.5">
          <div className="bg-white rounded-xl p-6">
            <div className="flex items-center mb-6 px-2 py-1 rounded-t-xl bg-gradient-to-r from-[#3c5eff] to-[#6f7cff]">
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24"><path fill="#fff" d="M6 22a1 1 0 0 1-1-1v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2a1 1 0 0 1-1 1H6Zm6-9a5 5 0 1 1 0-10 5 5 0 0 1 0 10Z"/></svg>
              <span className="text-white font-semibold ml-2 text-lg">Tenant Information</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="block font-semibold mb-1 text-[#222]">Name *</label>
                <input
                  id="name"
                  type="text"
                  className="w-full border border-[#e5eaf2] rounded-lg px-4 py-2 focus:border-[#2f4cdd] focus:outline-none"
                  placeholder="Name"
                  maxLength={50}
                  value={name}
                  onChange={e => setName(e.target.value)}
                />
                <div className="text-right text-xs text-gray-400 mt-1">{name.length}/50</div>
              </div>
              <div>
                <label htmlFor="shortCode" className="block font-semibold mb-1 text-[#222]">Short Code *</label>
                <input
                  id="shortCode"
                  type="text"
                  className="w-full border border-[#e5eaf2] rounded-lg px-4 py-2 focus:border-[#2f4cdd] focus:outline-none"
                  placeholder="Short code"
                  maxLength={10}
                  value={shortCode}
                  onChange={e => setShortCode(e.target.value)}
                />
                <div className="text-right text-xs text-gray-400 mt-1">{shortCode.length}/10</div>
              </div>
            </div>
            <div className="flex flex-col md:flex-row gap-6 mt-6 items-center">
              <div className="flex-1">
                <label htmlFor="logo-upload" className="block font-semibold mb-1 text-[#222]">Browse Logo</label>
                <div className="flex items-center gap-4">
                  <label className="inline-block">
                    <input
                      id="logo-upload"
                      type="file"
                      className="hidden"
                      accept="image/*"
                      onChange={e => setLogo(e.target.files?.[0] || null)}
                    />
                    <span className="inline-block bg-[#f3f5ff] border border-[#e5eaf2] rounded-lg px-4 py-2 cursor-pointer text-[#2f4cdd] font-medium">Choose file</span>
                  </label>
                  <span className="text-sm text-gray-500">{logo ? logo.name : 'No file chosen'}</span>
                </div>
              </div>
            </div>
            <div className="mt-6">
              <label htmlFor="description" className="block font-semibold mb-1 text-[#222]">Description</label>
              <textarea
                id="description"
                className="w-full border border-[#e5eaf2] rounded-lg px-4 py-2 focus:border-[#2f4cdd] focus:outline-none min-h-[120px]"
                placeholder="Enter a detailed description of this organization..."
                maxLength={500}
                value={description}
                onChange={e => setDescription(e.target.value)}
              />
              <div className="text-right text-xs text-gray-400 mt-1">{description.length}/500</div>
            </div>
          </div>
        </div>
        {/* Validity & Status */}
        <div className="rounded-xl shadow bg-gradient-to-r from-[#3c5eff] to-[#6f7cff] p-0.5">
          <div className="bg-white rounded-xl p-6">
            <div className="flex items-center mb-6 px-2 py-1 rounded-t-xl bg-gradient-to-r from-[#3c5eff] to-[#6f7cff]">
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24"><path fill="#fff" d="M19 4h-1V2a1 1 0 0 0-2 0v2H8V2a1 1 0 0 0-2 0v2H5a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3h14a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3Zm1 15a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V10h16v9Zm0-11H4V7a1 1 0 0 1 1-1h1v1a1 1 0 0 0 2 0V6h8v1a1 1 0 0 0 2 0V6h1a1 1 0 0 1 1 1v1Z"/></svg>
              <span className="text-white font-semibold ml-2 text-lg">Validity & Status</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="validFrom" className="block font-semibold mb-1 text-[#222]">Valid From</label>
                <input
                  id="validFrom"
                  type="datetime-local"
                  className="w-full border border-[#e5eaf2] rounded-lg px-4 py-2 focus:border-[#2f4cdd] focus:outline-none"
                  value={validFrom}
                  onChange={e => setValidFrom(e.target.value)}
                />
                <NewButton
                  type="button"
                  variant="outline"
                  size="sm"
                  className="mt-2"
                  onClick={() => setValidFrom(new Date().toISOString().slice(0, 16))}
                >
                  Set Current Timestamp
                </NewButton>
              </div>
              <div>
                <label htmlFor="validTo" className="block font-semibold mb-1 text-[#222]">Valid To</label>
                <input
                  id="validTo"
                  type="datetime-local"
                  className="w-full border border-[#e5eaf2] rounded-lg px-4 py-2 focus:border-[#2f4cdd] focus:outline-none"
                  value={validTo}
                  onChange={e => setValidTo(e.target.value)}
                />
                <NewButton
                  type="button"
                  variant="outline"
                  size="sm"
                  className="mt-2"
                  onClick={() => setValidTo(new Date().toISOString().slice(0, 16))}
                >
                  Set Current Timestamp
                </NewButton>
              </div>
            </div>
            <div className="mt-6 mb-6">
              <label htmlFor="status" className="block font-semibold mb-1 text-[#222]">Status</label>
              <select
                id="status"
                className="w-full border border-[#e5eaf2] rounded-lg px-4 py-2 focus:border-[#2f4cdd] focus:outline-none"
                value={status}
                onChange={e => setStatus(e.target.value)}
              >
                <option value="Active">1 - Active</option>
                <option value="Inactive">2 - Inactive</option>
              </select>
              <div className="mt-2 flex items-center gap-2">
                {status === 'Active' ? (
                  <Badge className="bg-[#2fdf90] text-white px-4 py-1 rounded-full text-xs">Active</Badge>
                ) : (
                  <Badge className="bg-gray-200 text-gray-700 px-4 py-1 rounded-full text-xs">Inactive</Badge>
                )}
              </div>
            </div>
          </div>
        </div>
        {/* Footer */}
        <div className="flex justify-end gap-2 mt-4 w-full">
          <NewButton
            type="button"
            variant="outline"
            size="sm"
            className="!rounded-lg"
            onClick={() => {
              setName('');
              setShortCode('');
              setLogo(null);
              setDescription('');
              setValidFrom('');
              setValidTo('');
              setStatus('Active');
            }}
          >
            &#10005; Reset Form
          </NewButton>
          <NewButton
            type="submit"
            variant="primary"
            size="sm"
            className="!rounded-lg"
          >
            <span className="flex items-center mr-2">
              <svg width="18" height="18" fill="none" viewBox="0 0 24 24"><path fill="#fff" d="M17 21H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5.586A2 2 0 0 1 14 3.586l4.414 4.414A2 2 0 0 1 19 9.414V19a2 2 0 0 1-2 2ZM7 5v14h10V9.414L13.586 5H7Z"/></svg>
            </span>
            <span className="align-middle">Save Details</span>
          </NewButton>
        </div>
      </form>
    </div>
  );
}
