

import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import { useRequestTrend } from "../../api/hooks";

export default function RequestsLine() {
    const { data = [] } = useRequestTrend();
    console.log("data",data)
    if (!data || data.length === 0) {
  return (
    <div className="bg-white p-4 shadow rounded-xl h-80 flex items-center justify-center text-gray-400">
      No data available
    </div>
  );
}
    return (
        <div className="bg-white p-4 shadow rounded-xl h-80">
           <h3 className="font-bold text-gray-700 mb-1 text-sm">
  API Requests (30 Days)
</h3>
<p className="text-xs text-gray-400 mb-3">
  Total: {data.reduce((a: number, b: { count: number }) => a + b.count, 0)} requests
</p>
            <ResponsiveContainer width="100%" height="90%">
                <LineChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                    <XAxis dataKey="date" fontSize={10} tickMargin={10} tickFormatter={(date) => date.slice(5)}/>
                    <YAxis fontSize={10} />
                    <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} formatter={(value) => [`${value} requests`, "Requests"]}/>
                    <Line type="monotone" dataKey="count" stroke="#3b82f6" strokeWidth={3} dot={{ r: 3 }}
  activeDot={{ r: 6 }} />
  
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
}