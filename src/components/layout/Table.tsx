"use client"
import Badge from '@qcVkyc/components/ui/Badges';
import NewButton from '../ui/Buttons';

type Column = {
  label: string;
  accessor: string;
};

type CommonTableProps = {
  readonly title: string;
  readonly buttonName : string;
  readonly columns: Column[];
  readonly data: Record<string, any>[];
  readonly onClick : () => void;
  readonly customCellRenderers?: {
    [accessor: string]: (item: Record<string, any>, idx: number) => React.ReactNode;
  };
};

export default function CommonTable({ title, columns, data, onClick, buttonName, customCellRenderers }: CommonTableProps) {
  

  return (
    <div className="flex flex-col items-center min-h-[70vh] w-full bg-white pt-8">
      <h1 className="text-3xl font-bold text-[#2f4cdd] mb-2">{title}</h1>

      <div className="w-full flex justify-end max-w-4xl mb-6">
        <NewButton
          variant="primary"
          size="sm"
          className="!rounded-lg !px-2 !py-2 !text-xs"
          onClick={onClick}
        >
         {buttonName}
        </NewButton>
      </div>

      <div className="w-full max-w-4xl bg-white rounded-xl shadow border border-[#e5eaf2]">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-[#f3f5ff] text-[#435179] text-sm">
              <th className="py-3 px-4 font-medium">S.No</th>
              {columns?.map((col) => (
                <th key={col.accessor} className="py-3 px-4 font-medium">{col.label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data?.map((item, idx) => (
              <tr key={item.id ?? idx} className={idx % 2 === 1 ? 'bg-[#f9fafd]' : 'bg-white'}>
                <td className="py-3 px-4 text-center align-middle">{idx + 1}</td>

                {columns?.map((col) => {
                  let cellContent;
                  if (customCellRenderers && customCellRenderers[col.accessor]) {
                    cellContent = customCellRenderers[col.accessor](item, idx);
                  } else if (col.accessor === 'status') {
                    const isActive = item[col.accessor] === 'Active';
                    cellContent = isActive ? (
                      <Badge className="bg-[#2f4cdd] text-white px-4 py-1 rounded-full text-xs">Active</Badge>
                    ) : (
                      <Badge className="bg-gray-200 text-gray-700 px-4 py-1 rounded-full text-xs">Inactive</Badge>
                    );
                  } else {
                    cellContent = item[col.accessor];
                  }

                  return (
                    <td key={col.accessor} className="py-3 px-4 align-middle">
                      {cellContent}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
