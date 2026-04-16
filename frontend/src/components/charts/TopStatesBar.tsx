import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { useTopStates } from "../../api/hooks";

export default function TopStatesBar() {
  const { data = [] } = useTopStates();

  if (!data.length) {
    return (
      <div className="bg-white p-4 shadow rounded-xl h-80 flex items-center justify-center text-gray-400">
        No data available
      </div>
    );
  }

  return (
    <div className="bg-white p-4 shadow rounded-xl h-80">
      <h3 className="font-bold text-gray-700 mb-4 text-sm">
        Top 10 States by Villages
      </h3>

        <ResponsiveContainer width="100%" height="85%">
        <BarChart
          data={data}
          layout="vertical"   // 🔥 IMPORTANT (fixes label issue)
          margin={{ top: 10, right: 20, left: 40, bottom: 10 }}
        >
          <CartesianGrid strokeDasharray="3 3" horizontal={false} />

          {/* Y Axis = State Names */}
          <YAxis
            dataKey="state"
            type="category"
            width={120}
            tick={{ fontSize: 12 }}
            interval={1}
          />

          {/* X Axis = Count */}
          <XAxis type="number" tick={{ fontSize: 12 }} />

          <Tooltip
            formatter={(value) => [`${value} villages`, "Count"]}
            contentStyle={{
              borderRadius: "8px",
              border: "none",
              boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
            }}
          />

          <Bar
            dataKey="count"
            radius={[0, 8, 8, 0]}
            barSize={18}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}