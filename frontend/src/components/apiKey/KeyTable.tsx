import KeyActions from "./KeyAction";


export default function KeyTable({ data }: any) {
  return (
    <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
      <table className="w-full text-left">
        <thead className="bg-gray-50 text-gray-500 text-xs font-bold uppercase">
          <tr>
            <th className="p-4">Key Name</th>
            <th className="p-4">API Key</th>
            <th className="p-4">Created</th>
            <th className="p-4">Last Used</th>
            <th className="p-4">Status</th>
            <th className="p-4 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {data.map((k: any) => (
            <tr key={k.id} className="hover:bg-gray-50 transition-colors">
              <td className="p-4 font-medium">{k.name}</td>
              <td className="p-4 font-mono text-sm text-blue-600">
                {k.apiKey.slice(0, 4)}••••{k.apiKey.slice(-4)}
              </td>
              <td className="p-4 text-sm text-gray-500">{new Date(k.createdAt).toLocaleDateString()}</td>
              <td className="p-4 text-sm text-gray-500">{k.lastUsed ? new Date(k.lastUsed).toLocaleDateString() : "Never"}</td>
              <td className="p-4">
                <span className={`px-2 py-1 rounded-full text-[10px] font-bold ${
                  k.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                }`}>
                  {k.status}
                </span>
              </td>
              <td className="p-4 text-right">
                <KeyActions keyData={k} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}