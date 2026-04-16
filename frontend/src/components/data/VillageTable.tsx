export default function VillageTable({ data }: any) {
  return (
    <div className="bg-white border rounded-lg overflow-hidden">
      <table className="w-full text-left border-collapse">
        <thead className="bg-gray-50 text-gray-600 uppercase text-xs font-bold">
          <tr>
            <th className="p-3 border-b">State</th>
            <th className="p-3 border-b">District</th>
            <th className="p-3 border-b">Sub-District</th>
            <th className="p-3 border-b">Code</th>
            <th className="p-3 border-b">Village Name</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {data.map((v: any) => (
            <tr key={v.id} className="hover:bg-blue-50/50 transition-colors">
              <td className="p-3 text-sm">{v.subdistrict?.district?.state?.name}</td>
              <td className="p-3 text-sm">{v.subdistrict?.district?.name}</td>
              <td className="p-3 text-sm">{v.subdistrict?.name}</td>
              <td className="p-3 text-sm font-mono text-blue-600">{v.code}</td>
              <td className="p-3 text-sm font-medium">{v.name}</td>
            </tr>
          ))}
          {data.length === 0 && (
            <tr>
              <td colSpan={5} className="p-10 text-center text-gray-400">No villages found for the selected filters.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}