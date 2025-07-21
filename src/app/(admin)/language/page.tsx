"use client";
import { Checkbox } from "@qcVkyc/components/ui/TickBox";
import { Edit2 } from 'lucide-react';
import CommonTable from '../../../components/layout/Table';


const languages = [
  {
    id: 1,
    name: 'English',
    unicodeName: 'English',
    shortCode: 'en',
    isDefault: true,
    status: 'Active',
  },
  {
    id: 2,
    name: 'Hindi',
    unicodeName: 'हिन्दी',
    shortCode: 'hi',
    isDefault: false,
    status: 'Active',
  },
  {
    id: 3,
    name: 'Marathi',
    unicodeName: 'मराठी',
    shortCode: 'mr',
    isDefault: false,
    status: 'Active',
  },
];

export default function Language() {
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
      <Checkbox checked={item.isDefault} readOnly />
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

  return (
    <CommonTable
      title="Languages"
      buttonName="+ Create New Language"
      columns={columns}
      data={languages}
      onClick={() => window.location.assign('/language/create')}
      customCellRenderers={customCellRenderers}
    />
  );
}
