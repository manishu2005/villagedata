import { useQuery } from "@tanstack/react-query";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { api } from "../../api/api";

export default function KeyUsage({ keyId, keyName }: any) {
  const { data = [], isLoading } = useQuery({
    queryKey: ["key-usage", keyId],
    queryFn: async () => (await api.get(`/keys/usage/${keyId}`)).data.data,
  });

  return (
    <div className="mt-8 bg-white p-6 rounded-xl border">
      <h3 className="font-bold text-gray-700 mb-4 uppercase text-xs tracking-widest">
        Usage Trends: {keyName}
      </h3>
      <div className="h-48 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <XAxis dataKey="date" hide />
            <YAxis hide />
            <Tooltip />
            <Line type="monotone" dataKey="count" stroke="#3b82f6" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}