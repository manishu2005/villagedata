import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend,
} from "recharts";
import { useResponseTime } from "../../api/hooks";

export default function ResponseArea() {
  const { data = [], isLoading } = useResponseTime();

  if (isLoading) return <p>Loading...</p>;

  return (
    <div className="w-full h-[300px]">
      <h3 className="text-lg font-semibold mb-2 text-gray-700">
        Response Time Trends (p95 / p99)
      </h3>

      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <defs>
            <linearGradient id="colorP95" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.4}/>
              <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
            </linearGradient>

            <linearGradient id="colorP99" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#ef4444" stopOpacity={0.4}/>
              <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
            </linearGradient>
          </defs>

          <CartesianGrid strokeDasharray="3 3" />

          <XAxis
            dataKey="time"
            tickFormatter={(t) =>
              new Date(t).toLocaleTimeString([], { hour: "2-digit" })
            }
          />

          <YAxis />

          <Tooltip
            labelFormatter={(label) =>
              new Date(label).toLocaleString()
            }
          />

          <Legend />

          <Area
            type="monotone"
            dataKey="p95"
            stroke="#4f46e5"
            fill="url(#colorP95)"
            name="P95"
          />

          <Area
            type="monotone"
            dataKey="p99"
            stroke="#ef4444"
            fill="url(#colorP99)"
            name="P99"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}