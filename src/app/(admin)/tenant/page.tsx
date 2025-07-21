"use client"
import NewButton from '@qcVkyc/components/ui/Buttons';
import Badge from '@qcVkyc/components/ui/Badges';
import { Edit2 } from 'lucide-react';
import CommonTable from '../../../components/layout/Table';

const tenants = [
  {
    name: 'Admin',
    code: 'admin',
    validFrom: '2022-06-15',
    validTo: '2023-06-14',
    status: 'Active',
  },
  {
    name: 'User',
    code: 'user',
    validFrom: '2023-01-01',
    validTo: '2024-12-31',
    status: 'Active',
  },
  
  {
    name: 'Axis Max Life Insurance',
    code: 'AMLI',
    validFrom: '2024-03-01',
    validTo: '2025-12-28',
    status: 'Active',
  },
  {
    name: 'Aviva India',
    code: 'AVI',
    validFrom: '2024-03-01',
    validTo: '2025-07-18',
    status: 'Active',
  },
];

import { useRouter } from 'next/navigation';

export default function Tenant() {
  const router = useRouter();

  const columns = [
    { label: 'Name', accessor: 'name' },
    { label: 'Short Code', accessor: 'code' },
    { label: 'Valid From', accessor: 'validFrom' },
    { label: 'Valid To', accessor: 'validTo' },
    { label: 'Status', accessor: 'status' },
    { label: 'Action', accessor: 'action' },
  ];

  const customCellRenderers = {
    action: (item: any) => (
      <button
        className="hover:bg-[#f3f5ff] p-2 rounded-full"
        title="Edit"
        onClick={() => router.push(`/tenant/edit/${item.code}`)}
      >
        <Edit2 className="w-4 h-4 text-[#2f4cdd]" />
      </button>
    ),
  };

  return (
    <CommonTable
      title="Tenants"
      buttonName="+ Create New Tenant"
      columns={columns}
      data={tenants}
      onClick={() => router.push('/tenant/create')}
      customCellRenderers={customCellRenderers}
    />
  );
}


