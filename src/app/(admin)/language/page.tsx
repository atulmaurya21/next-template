"use client";
import Badge from "@qcVkyc/components/ui/Badges";
import NewButton from "@qcVkyc/components/ui/Buttons";
import { Checkbox } from "@qcVkyc/components/ui/TickBox";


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
    <div className="max-w-3xl mx-auto p-4 ">
      <h1 className="text-5xl font-extrabold text-[#2F4CDD] text-center mb-4">Languages</h1>
      <div className="flex items-center justify-end mb-4">
        <NewButton
  variant="primary"
  size="sm"
  className="!rounded-lg !px-2 !py-2 !text-xs"
  onClick={() => window.location.assign('/language/create')}
>
  + Create New Language
</NewButton>
      </div>
      <div className="bg-white rounded-xl shadow border">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">S.No</th>
              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Unicode Name</th>
              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Short Code</th>
              <th className="px-4 py-2 text-center text-xs font-medium text-gray-500 uppercase">Is Default</th>
              <th className="px-4 py-2 text-center text-xs font-medium text-gray-500 uppercase">Status</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-100">
            {languages.map((lang, idx) => (
              <tr key={lang.id}>
                <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-700">{idx + 1}</td>
                <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-gray-900">{lang.name}</td>
                <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-700">{lang.unicodeName}</td>
                <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-700">{lang.shortCode}</td>
                <td className="px-4 py-3 whitespace-nowrap text-center">
                  <Checkbox checked={lang.isDefault} readOnly />
                </td>
                <td className="px-4 py-3 whitespace-nowrap text-center">
                  <Badge variant="default" className="bg-[#2F4CDD] text-white px-4 py-1 rounded-full">
                    {lang.status}
                  </Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
