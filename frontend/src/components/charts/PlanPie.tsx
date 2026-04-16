import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { usePlans } from "../../api/hooks";

const COLORS = ["#3b82f6", "#22c55e", "#f59e0b", "#ef4444"];

export default function PlanPie() {
  const { data = [],isLoading } = usePlans();
  if (isLoading) return <p>Loading...</p>;


  if (!data.length) {
    return (
      <div className="bg-white p-4 shadow rounded-xl h-80 flex items-center justify-center text-gray-400">
        No data available
      </div>
    );
  }

  const total = data.reduce((sum: number, item: any) => sum + item.count, 0);

  return (
    <div className="bg-white p-5 shadow rounded-2xl h-80 flex flex-col">
      <h3 className="font-semibold text-gray-700 mb-4">
        User Plan Distribution
      </h3>

      <div className="relative flex-1">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="count"
              nameKey="plan"
              cx="50%"
              cy="50%"
              innerRadius={60}   // 🔥 Donut
              outerRadius={90}
              paddingAngle={3}
            >
              {data.map((_: any, index: number) => (
                <Cell
                  key={`cell-${index}`}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>

            <Tooltip
              formatter={(value, name, props) => {
                const percent = (
                  (props.payload.count / total) *
                  100
                ).toFixed(1);

                return [`${value} users (${percent}%)`, name];
              }}
              contentStyle={{
                borderRadius: "10px",
                border: "none",
                boxShadow: "0 6px 20px rgba(0,0,0,0.1)",
              }}
            />

            <Legend />
          </PieChart>
        </ResponsiveContainer>

        {/* 🔥 CENTER TEXT */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <p className="text-xl font-bold text-gray-800">{total}</p>
          <p className="text-xs text-gray-400">Total Users</p>
        </div>
      </div>
    </div>
  );
}