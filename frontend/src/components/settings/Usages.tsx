import { useUsage, useUsageTrend } from "../../api/hooks";
import {
  LineChart,
  Line,
  XAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function Usage() {
  const { data, isLoading } = useUsage();
   const { data: trend = [] } = useUsageTrend();

  if (isLoading) return <div>Loading usage...</div>;

  const percent = Math.min(
    Math.round((data.used / data.limit) * 100),
    100
  );

  return (
    <div className="space-y-6 max-w-xl">

      {/* Plan */}
      <div className="text-lg font-semibold">
        Plan: <span className="text-blue-600">{data.plan}</span>
      </div>

      {/* Usage */}
      <div className="text-sm text-gray-600">
        Usage: {data.used} / {data.limit}
      </div>

      {/* Progress bar */}
      <div className="w-full bg-gray-200 h-4 rounded overflow-hidden">
        <div
          className="bg-blue-500 h-4 transition-all"
          style={{ width: `${percent}%` }}
        />
      </div>

      {/* Percentage */}
      <div className="text-sm text-gray-500">
        {percent}% of daily limit used
      </div>


    <div className="text-sm text-gray-500">
        {percent}% of daily limit used
      </div>

      {/* 🔥 CHART */}
      <div className="bg-white p-4 border rounded-lg shadow-sm">
        <h2 className="text-sm font-semibold mb-3">
          Requests (Last 7 Days)
        </h2>

        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={trend}>
            <XAxis dataKey="day" />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="requests"
              strokeWidth={2}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}