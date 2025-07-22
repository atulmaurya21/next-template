"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Edit2 } from 'lucide-react';
import CommonTable from '../../../components/layout/Table';
import AdminLayout from '../../../components/layout/AdminLayout';
import Loader from '../../../components/shared/Loader';
import { ADMIN_ENDPOINTS } from '@qcVkyc/config/apiEndpoints';
import { httpClient } from '@qcVkyc/services/api';
import type { Tenant } from '../../../types/tenant.types';
export default function Tenant() {
  const router = useRouter();
  const [tenants, setTenants] = useState<Tenant[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const fetchTenants = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await httpClient.get<any>(ADMIN_ENDPOINTS.TENANT_LIST);
      const apiTenants = response?.data?.content || [];
      setTenants(
        apiTenants.map((apiTenant: any): Tenant => ({
          id: apiTenant?.id,
          name: apiTenant?.name,
          code: apiTenant?.shortCode,
          validFrom: apiTenant?.validFrom ? apiTenant?.validFrom.split('T')[0] : '',
          validTo: apiTenant?.validTo ? apiTenant?.validTo.split('T')[0] : '',
          status: apiTenant?.status === 1 || apiTenant?.isActive ? 'Active' : 'Inactive',
        }))
      );
    } catch (err: any) {
      setError(err?.message || 'Failed to fetch tenants');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTenants();
  }, []);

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

  if (loading) return <Loader />;
  if (error) return <div className="text-red-500">{error}</div>;

  return (
    <AdminLayout>
      <div className="p-6">
        <CommonTable
          title="Tenants"
          buttonName="+ Create New Tenant"
          columns={columns}
          data={tenants}
          onClick={() => router.push('/tenant/create')}
          customCellRenderers={customCellRenderers}
        />
      </div>
    </AdminLayout>
  );
}
