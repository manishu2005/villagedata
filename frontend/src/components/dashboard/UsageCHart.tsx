import { useState } from "react";
import { useUsageChart } from "../../api/hooks";
import { LineChart, Line, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, CartesianGrid } from "recharts";

export default function UsageChart() {
  const [range, setRange] = useState("7d");
  const { data = [] } = useUsageChart(range);

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h3 className="font-bold text-gray-800">Request Volume</h3>
          <p className="text-xs text-gray-500">Breakdown by endpoint type</p>
        </div>
        
        <div className="flex bg-gray-100 p-1 rounded-lg">
          {["7d", "30d"].map((r) => (
            <button
              key={r}
              onClick={() => setRange(r)}
              className={`px-4 py-1 text-xs font-medium rounded-md transition-all ${
                range === r ? "bg-white text-blue-600 shadow-sm" : "text-gray-500 hover:text-gray-700"
              }`}
            >
              {r === "7d" ? "Last 7 Days" : "Last 30 Days"}
            </button>
          ))}
        </div>
      </div>

      <div className="h-[350px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
            <XAxis 
              dataKey="date" 
              fontSize={11} 
              tickMargin={10} 
              axisLine={false} 
              tickLine={false} 
            />
            <YAxis 
              fontSize={11} 
              axisLine={false} 
              tickLine={false} 
            />
            <Tooltip 
              contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
            />
            <Legend iconType="circle" wrapperStyle={{ paddingTop: '20px' }} />

            <Line type="monotone" dataKey="village" name="Village Data" stroke="#3b82f6" strokeWidth={3} dot={false} />
            <Line type="monotone" dataKey="district" name="District Data" stroke="#10b981" strokeWidth={3} dot={false} />
            <Line type="monotone" dataKey="search" name="Global Search" stroke="#f59e0b" strokeWidth={3} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}