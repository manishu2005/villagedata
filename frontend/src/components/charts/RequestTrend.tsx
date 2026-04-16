import { useMemo } from "react";
import { useRequestTrend } from "../../api/hooks";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

export default function RequestsTrend(){
    const {data = []} = useRequestTrend();

    const formatted = useMemo(()=>{
        return data.map((d:any)=>({
            date:new Date(d.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
            value:d._count,
        }));
    },[data]);

    return(
<div className="bg-white p-4 rounded-lg shadow h-[350px]">
      <h3 className="font-bold mb-4">Request Volume</h3>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={formatted}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="date" tick={{fontSize: 12}} />
          <YAxis tick={{fontSize: 12}} />
          <Tooltip />
          <Line 
            type="monotone" 
            dataKey="value" 
            stroke="#3b82f6" 
            strokeWidth={2} 
            dot={false} // Improves rendering performance for large datasets
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
    )
}
