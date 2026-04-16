import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend,
} from "recharts";
import { useEndpointUsage } from "../../api/hooks";

export default function EndpointStacked() {
  const { data = [], isLoading } = useEndpointUsage();
  console.log(data);

  if (isLoading) return <p>Loading...</p>;

  return (
    <div className="w-full h-[300px]">
      <h3 className="text-lg font-semibold mb-2 text-gray-700">
        Endpoint Usage (Success vs Errors)
      </h3>

      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />

  <XAxis
  dataKey="endpoint"
  tickFormatter={(val) => {
    const clean = val.replace("/api/v1/", "").split("?")[0];
    return clean.charAt(0).toUpperCase() + clean.slice(1);
  }}
/>

          <YAxis />

          <Tooltip />

          <Legend />

          <Bar
            dataKey="success"
            stackId="a"
            fill="#22c55e"
            name="Success"
            radius={[4, 4, 0, 0]}
          />

          <Bar
            dataKey="error"
            stackId="a"
            fill="#ef4444"
            name="Error"
            radius={[4, 4, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}