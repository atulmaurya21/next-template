"use client";
import Badge from "@qcVkyc/components/ui/Badges";
import NewButton from "@qcVkyc/components/ui/Buttons";
import { Checkbox } from "@qcVkyc/components/ui/TickBox";
import { Edit2 } from 'lucide-react';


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
  return (
    <div className="flex flex-col items-center min-h-[70vh] w-full bg-white pt-8">
      <h1 className="text-3xl font-bold text-[#2f4cdd] mb-2">Languages</h1>
      <div className="w-full flex justify-end max-w-4xl mb-6">
        <NewButton
          variant="primary"
          size="sm"
          className="!rounded-lg !px-2 !py-2 !text-xs"
          onClick={() => window.location.assign('/language/create')}
        >
          + Create New Language
        </NewButton>
      </div>
      <div className="w-full max-w-4xl bg-white rounded-xl shadow border border-[#e5eaf2]">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-[#f3f5ff] text-[#435179] text-sm">
              <th className="py-3 px-4 font-medium">S.No</th>
              <th className="py-3 px-4 font-medium">Name</th>
              <th className="py-3 px-4 font-medium">Unicode Name</th>
              <th className="py-3 px-4 font-medium">Short Code</th>
              <th className="py-3 px-4 font-medium text-center">Is Default</th>
              <th className="py-3 px-4 font-medium text-center">Status</th>
              <th className="py-3 px-4 font-medium text-center">Action</th>
            </tr>
          </thead>
          <tbody>
            {languages.map((lang, idx) => (
              <tr
                key={lang.id}
                className={idx % 2 === 1 ? 'bg-[#f9fafd]' : 'bg-white'}
              >
                <td className="py-3 px-4 text-center align-middle">{idx + 1}</td>
                <td className="py-3 px-4 align-middle">{lang.name}</td>
                <td className="py-3 px-4 align-middle">{lang.unicodeName}</td>
                <td className="py-3 px-4 align-middle">{lang.shortCode}</td>
                <td className="py-3 px-4 text-center align-middle">
                  <Checkbox checked={lang.isDefault} readOnly />
                </td>
                <td className="py-3 px-4 text-center align-middle">
                  {lang.status === 'Active' ? (
                    <Badge className="bg-[#2f4cdd] text-white px-4 py-1 rounded-full text-xs">Active</Badge>
                  ) : (
                    <Badge className="bg-gray-200 text-gray-700 px-4 py-1 rounded-full text-xs">Inactive</Badge>
                  )}
                </td>
                <td className="py-3 px-4 text-center align-middle">
                  <button
                    className="hover:bg-[#f3f5ff] p-2 rounded-full"
                    title="Edit"
                    onClick={() => window.location.assign(`/language/edit/${lang.id}`)}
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
