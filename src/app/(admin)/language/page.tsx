"use client";

import { useEffect, useState } from 'react';
import { Checkbox } from "@qcVkyc/components/ui/TickBox";
import { Edit2 } from 'lucide-react';
import CommonTable from '@qcVkyc/components/layout/Table';
import AdminLayout from '@qcVkyc/components/layout/AdminLayout';
import Loader from '@qcVkyc/components/shared/Loader';
import { ADMIN_ENDPOINTS } from '@qcVkyc/config/apiEndpoints';
import { httpClient } from '@qcVkyc/services/api';

export default function Language() {
  const [languages, setLanguages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchLanguages = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await httpClient.get<any>(ADMIN_ENDPOINTS.LANGUAGE_LIST);
      const apiLanguages = response?.data?.content || [];
      setLanguages(apiLanguages.map((l: any) => ({
        id: l.id,
        name: l.name,
        unicodeName: l.unicodeName,
        shortCode: l.shortCode,
        isDefault: l.isDefaultLanguage || l.isDefault,
        status: l.isActive || l.status === 1 ? 'Active' : 'Inactive',
      })));
    } catch (err: any) {
      setError(err?.message || 'Failed to fetch languages');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchLanguages();
  }, []);

  const columns = [
    { label: 'Name', accessor: 'name' },
    { label: 'Unicode Name', accessor: 'unicodeName' },
    { label: 'Short Code', accessor: 'shortCode' },
    { label: 'Is Default', accessor: 'isDefault' },
    { label: 'Status', accessor: 'status' },
    { label: 'Action', accessor: 'action' },
  ];

  const customCellRenderers = {
    isDefault: (item: any) => (
      <Checkbox checked={!!(item.isDefaultLanguage || item.isDefault)} readOnly />
    ),
    action: (item: any) => (
      <button
        className="hover:bg-[#f3f5ff] p-2 rounded-full"
        title="Edit"
        onClick={() => window.location.assign(`/language/edit/${item.id}`)}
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
          title="Languages"
          buttonName="+ Create New Language"
          columns={columns}
          data={languages}
          onClick={() => window.location.assign('/language/create')}
          customCellRenderers={customCellRenderers}
        />
      </div>
    </AdminLayout>
  );
}
