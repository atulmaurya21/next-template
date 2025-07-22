'use client';

import CommonTable from '@qcVkyc/components/layout/Table';
import { FaEdit, FaTrash } from 'react-icons/fa';
import { useRouter } from 'next/navigation';
import React from 'react';

const VerificationQuestionPage = () => {
  const router = useRouter();

  const verificationquestions = [
    {
      id: '1',
      question_text: 'What is your full name?',
      question_type: 2,
      is_mandatory: 1,
      status: 1,
    },
    {
      id: '2',
      question_text: 'Are you above 18?',
      question_type: 1,
      is_mandatory: 0,
      status: 0,
    },
  ];

  const formattedData = verificationquestions.map((q) => ({
    question: q.question_text,
    type: q.question_type === 1 ? 'Yes/No' : 'Text',
    mandatory: q.is_mandatory ? 'Yes' : 'No',
    status: q.status === 1 ? 'Active' : 'Inactive',
    action: (
      <div className="flex justify-center items-center gap-2">
        <button
          title="Edit"
          className="p-2 rounded-full bg-blue-50 hover:bg-blue-100 text-blue-600 transition"
        >
          <FaEdit size={14} />
        </button>
        <button
          title="Delete"
          className="p-2 rounded-full bg-red-50 hover:bg-red-100 text-red-600 transition"
        >
          <FaTrash size={14} />
        </button>
      </div>
    ),
  }));

  const columns = [
    { label: 'Question', accessor: 'question' },
    { label: 'Type', accessor: 'type' },
    { label: 'Mandatory', accessor: 'mandatory' },
    { label: 'Status', accessor: 'status' },
    { label: 'Action', accessor: 'action' },
  ];

  const navigateToCreate = () => {
    router.push('/verification-question/create');
  };

  return (
    <div className="bg-white h-screen">
      <CommonTable
        title="Verification Questions"
        columns={columns}
        data={formattedData}
        onClick={navigateToCreate}
        buttonName="Create New Question"
      />
    </div>
  );
};

export default VerificationQuestionPage;
