'use client';

import { useRouter } from 'next/navigation';
import { FaEdit, FaTrash } from 'react-icons/fa';
import CommonTable from '@qcVkyc/components/layout/Table';
import Badge from '@qcVkyc/components/ui/Badges';

const rawChannels = [
  {
    id: '1',
    company_id: 'comp-001',
    name: 'Admin Channel',
    short_code: 'ADM',
    valid_from: '2023-01-01',
    valid_to: '2024-12-31',
    status: 1,
  },
  {
    id: '2',
    company_id: 'comp-002',
    name: 'Sales Channel',
    short_code: 'SLS',
    valid_from: '2024-03-01',
    valid_to: '2025-07-18',
    status: 0,
  },
];

export default function ChannelList() {
  const router = useRouter();

  const tableData = rawChannels.map((channel) => ({
    ...channel,
    status: channel.status === 1 ? 'Active' : 'Inactive',
    actions: (
      <div className="flex justify-center space-x-2">
        <button
          title="Edit"
          className="p-2 rounded-full bg-blue-50 hover:bg-blue-100 text-blue-600"
        >
          <FaEdit size={14} />
        </button>
        <button
          title="Delete"
          className="p-2 rounded-full bg-red-50 hover:bg-red-100 text-red-600"
        >
          <FaTrash size={14} />
        </button>
      </div>
    ),
  }));

  const columns = [
    { label: 'Company ID', accessor: 'company_id' },
    { label: 'Name', accessor: 'name' },
    { label: 'Short Code', accessor: 'short_code' },
    { label: 'Valid From', accessor: 'valid_from' },
    { label: 'Valid To', accessor: 'valid_to' },
    { label: 'Status', accessor: 'status' },
    { label: 'Actions', accessor: 'actions' },
  ];

  const handleCreate = () => {
    router.push('/channels/create');
  };

  return (
    <div className="bg-white min-h-screen">
      <CommonTable
        title="Channel List"
        buttonName="+ Create New Channel"
        columns={columns}
        data={tableData}
        onClick={handleCreate}
      />
    </div>
  );
}
