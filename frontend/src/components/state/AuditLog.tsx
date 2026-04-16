import { useQuery } from "@tanstack/react-query";
import { api } from "../../api/api";

export default function AuditLog({ userId }: any) {
  const { data = [], isLoading } = useQuery({
    queryKey: ["audit", userId],
    queryFn: async () => (await api.get(`/admin/state/audit/${userId}`)).data.data,
  });

  if (isLoading) return <p className="text-sm text-gray-400">Loading history...</p>;

  return (
    <div className="space-y-4">
      <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wider">Access Audit Log</h3>
      <div className="relative border-l-2 border-gray-200 ml-2 pl-4 space-y-6">
        {data.map((log: any) => (
          <div key={log.id} className="relative">
            <div className="absolute -left-[25px] mt-1.5 w-3 h-3 rounded-full bg-gray-300 border-2 border-white" />
            <p className="text-sm font-medium text-gray-800">
              {log.action} <span className="text-blue-600">{log.state || log.region || 'Full Access'}</span>
            </p>
            <p className="text-[10px] text-gray-400">
              {new Date(log.createdAt).toLocaleString()} • Admin: {log.adminName || 'System'}
            </p>
          </div>
        ))}
        {data.length === 0 && <p className="text-xs text-gray-400">No changes recorded yet.</p>}
      </div>
    </div>
  );
}