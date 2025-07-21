"use client"
import NewButton from '@qcVkyc/components/ui/Buttons';
import Badge from '@qcVkyc/components/ui/Badges';
import { Edit2 } from 'lucide-react';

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
  return (
    <div className="flex flex-col items-center min-h-[70vh] w-full bg-white pt-8">
      <h1 className="text-3xl font-bold text-[#2f4cdd] mb-2">Tenants</h1>
      <div className="w-full flex justify-end max-w-4xl mb-6">
        <NewButton
          variant="primary"
          size="sm"
          className="!rounded-lg !px-2 !py-2 !text-xs"
          onClick={() => router.push('/tenant/create')}
        >
          + Create New Tenant
        </NewButton>
      </div>
      <div className="w-full max-w-4xl bg-white rounded-xl shadow border border-[#e5eaf2]">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-[#f3f5ff] text-[#435179] text-sm">
              <th className="py-3 px-4 font-medium">S.No</th>
              <th className="py-3 px-4 font-medium">Name</th>
              <th className="py-3 px-4 font-medium">Short Code</th>
              <th className="py-3 px-4 font-medium">Valid From</th>
              <th className="py-3 px-4 font-medium">Valid To</th>
              <th className="py-3 px-4 font-medium">Status</th>
              <th className="py-3 px-4 font-medium text-center">Action</th>
            </tr>
          </thead>
          <tbody>
            {tenants.map((tenant, idx) => (
              <tr
                key={tenant.code}
                className={
                  idx % 2 === 1 ? 'bg-[#f9fafd]' : 'bg-white'
                }
              >
                <td className="py-3 px-4 text-center align-middle">{idx + 1}</td>
                <td className="py-3 px-4 align-middle">{tenant.name}</td>
                <td className="py-3 px-4 align-middle">{tenant.code}</td>
                <td className="py-3 px-4 align-middle">{tenant.validFrom}</td>
                <td className="py-3 px-4 align-middle">{tenant.validTo}</td>
                <td className="py-3 px-4 align-middle">
                  {tenant.status === 'Active' ? (
                    <Badge className="bg-[#2f4cdd] text-white px-4 py-1 rounded-full text-xs">Active</Badge>
                  ) : (
                    <Badge className="bg-gray-200 text-gray-700 px-4 py-1 rounded-full text-xs">Inactive</Badge>
                  )}
                </td>
                <td className="py-3 px-4 text-center align-middle">
                  <button
                    className="hover:bg-[#f3f5ff] p-2 rounded-full"
                    title="Edit"
                    onClick={() => router.push(`/tenant/edit/${tenant.code}`)}
                  >
                    <Edit2 className="w-4 h-4 text-[#2f4cdd]" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

