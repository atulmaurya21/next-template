'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import NewButton from '@qcVkyc/components/ui/Buttons';
import Badge from '@qcVkyc/components/ui/Badges';
import { FaQuestionCircle, FaFileAlt, FaRegNewspaper, FaSave } from 'react-icons/fa';

const CreateVerificationQuestionPage = () => {
  const router = useRouter();
  const [questionText, setQuestionText] = useState('');
  const [description, setDescription] = useState('');
  const [questionType, setQuestionType] = useState('2');
  const [isMandatory, setIsMandatory] = useState('1');
  const [status, setStatus] = useState('1');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('New verification question created successfully (simulated)!');
    router.push('/admin/verification-question');
  };

  const handleReset = () => {
    setQuestionText('');
    setDescription('');
    setQuestionType('2');
    setIsMandatory('1');
    setStatus('1');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#f3f5ff] to-white flex flex-col items-center py-8 px-2">
      <div className="flex flex-col items-center mb-4">
        <div className="bg-[#2f4cdd] rounded-full p-3 mb-2">
          <FaQuestionCircle size={32} color="#fff" />
        </div>
        <h1 className="text-3xl font-bold text-[#222] mb-1">Create Verification Question</h1>
      </div>

      <form onSubmit={handleSubmit} className="w-full max-w-5xl space-y-8">
        <div className="rounded-xl shadow">
          <div className="bg-white rounded-xl p-6">
            <div className="flex items-center mb-6 px-2 py-1 rounded-t-xl">
              <FaFileAlt size={20} color="#222" />
              <span className="text-[#222] font-semibold ml-2 text-lg">Question Details</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="questionText" className="block font-semibold mb-1 text-[#222]">
                  Question Text *
                </label>
                <input
                  id="questionText"
                  type="text"
                  className="w-full border border-[#e5eaf2] rounded-lg px-4 py-2 focus:border-[#2f4cdd] focus:outline-none"
                  placeholder="Enter the verification question"
                  maxLength={250}
                  value={questionText}
                  onChange={(e) => setQuestionText(e.target.value)}
                  required
                />
                <div className="text-right text-xs text-gray-400 mt-1">
                  {questionText.length}/250
                </div>
              </div>

              <div>
                <label htmlFor="questionType" className="block font-semibold mb-1 text-[#222]">
                  Question Type *
                </label>
                <select
                  id="questionType"
                  className="w-full border border-[#e5eaf2] rounded-lg px-4 py-2 focus:border-[#2f4cdd] focus:outline-none"
                  value={questionType}
                  onChange={(e) => setQuestionType(e.target.value)}
                  required
                >
                  <option value="2">Text</option>
                  <option value="1">Yes/No</option>
                </select>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="isMandatory" className="block font-semibold mb-1 text-[#222]">
                  Mandatory *
                </label>
                <select
                  id="isMandatory"
                  className="w-full border border-[#e5eaf2] rounded-lg px-4 py-2 focus:border-[#2f4cdd] focus:outline-none"
                  value={isMandatory}
                  onChange={(e) => setIsMandatory(e.target.value)}
                  required
                >
                  <option value="1">1 - Yes</option>
                  <option value="0">0 - No</option>
                </select>
              </div>

              <div>
                <label htmlFor="status" className="block font-semibold mb-1 text-[#222]">
                  Status *
                </label>
                <select
                  id="status"
                  className="w-full border border-[#e5eaf2] rounded-lg px-4 py-2 focus:border-[#2f4cdd] focus:outline-none"
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  required
                >
                  <option value="1">1 - Active</option>
                  <option value="0">0 - Inactive</option>
                </select>
                <div className="mt-2 flex items-center gap-2">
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
            </div>
          </div>
        </div>

        <div className="rounded-xl shadow">
          <div className="bg-white rounded-xl p-6">
            <div className="flex items-center mb-6 px-2 py-1 rounded-t-xl">
              <FaRegNewspaper size={20} color="#222" />
              <span className="text-[#222] font-semibold ml-2 text-lg">Description</span>
            </div>
            <div className="mt-0">
              <label htmlFor="description" className="sr-only">
                Description
              </label>
              <textarea
                id="description"
                className="w-full border border-[#e5eaf2] rounded-lg px-4 py-2 focus:border-[#2f4cdd] focus:outline-none min-h-[120px]"
                placeholder="Enter optional description for the question..."
                maxLength={500}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
              <div className="text-right text-xs text-gray-400 mt-1">{description.length}/500</div>
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-2 mt-4 w-full">
          <NewButton
            type="button"
            variant="outline"
            size="sm"
            className="!rounded-lg"
            onClick={handleReset}
          >
            &#10005; Reset Form
          </NewButton>
          <NewButton type="submit" variant="primary" size="sm" className="!rounded-lg">
            <span className="flex items-center mr-2">
              <FaSave size={18} color="#fff" />
            </span>
            <span className="align-middle">Save Question</span>
          </NewButton>
        </div>
      </form>
    </div>
  );
};

export default CreateVerificationQuestionPage;
