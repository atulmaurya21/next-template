'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import CommonTable from '../../../components/layout/Table';
import NewButton from '../../../components/ui/Buttons';
import dayjs from 'dayjs';
import { FaEdit, FaTrash } from 'react-icons/fa';
import type { Instruction, InstructionRow } from '../../../types/instruction.types';

const instructionTypeOptions = [
  { id: 1, label: "Guideline's for Caller" },
  { id: 2, label: 'Disclaimer for Customer' },
  { id: 3, label: "Do's & Don'ts for Customer" },
];

const statusOptions = [
  { id: 0, label: 'Inactive' },
  { id: 1, label: 'Active' },
];

const initialInstructions: Instruction[] = [
  {
    id: '1',
    instruction_type: 1,
    instructions_text: 'Ensure the caller greets politely.',
    status: 1,
    created_at: '2024-07-20T10:00:00Z',
    updated_at: '2024-07-21T10:00:00Z',
  },
  {
    id: '2',
    instruction_type: 3,
    instructions_text: 'Do not share OTP over call.',
    status: 0,
    created_at: '2024-07-15T09:00:00Z',
    updated_at: '2024-07-18T12:00:00Z',
  },
];

export default function InstructionPage() {
  const router = useRouter();
  const [instructions, setInstructions] = useState<Instruction[]>(initialInstructions);

  const handleDelete = (id: string) => {
    if (confirm('Delete this instruction?')) {
      setInstructions((prev) => prev.filter((i) => i.id !== id));
    }
  };

  const columns = [
    { label: 'Instruction Type', accessor: 'instruction_type' },
    { label: 'Instructions', accessor: 'instructions_text' },
    { label: 'Created At', accessor: 'created_at' },
    { label: 'Updated At', accessor: 'updated_at' },
    { label: 'Status', accessor: 'status' },
    { label: '', accessor: 'actions' },
  ];

  const tableData: InstructionRow[] = instructions.map((item) => ({
    ...item,
    instruction_type: instructionTypeOptions.find(opt => opt.id === item.instruction_type)?.label || '',
    created_at: dayjs(item.created_at).format('YYYY-MM-DD HH:mm'),
    updated_at: dayjs(item.updated_at).format('YYYY-MM-DD HH:mm'),
    status: statusOptions.find(opt => opt.id === item.status)?.label || '',
    actions: (
      <div className="flex items-center gap-2 justify-end">
        <NewButton
          className="p-1 rounded hover:bg-blue-100 text-blue-600"
          onClick={() => router.push(`/instructions/edit/${item.id}`)}
        >
          <FaEdit className="w-4 h-4" />
        </NewButton>
        <NewButton
          className="p-1 rounded hover:bg-red-100 text-red-600"
          onClick={() => handleDelete(item.id)}
        >
          <FaTrash className="w-4 h-4" />
        </NewButton>
      </div>
    ),
  }));

  return (
    <CommonTable
      title="Instructions"
      buttonName="+ Add Instruction"
      columns={columns}
      data={tableData}
      onClick={() => router.push('/instructions/create')}
    />
  );
}
