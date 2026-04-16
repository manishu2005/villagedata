import { useUsageSummary } from "../../api/hooks";

export default function UsageCards() {
  const { data } = useUsageSummary();

  if (!data) return <div className="grid grid-cols-4 gap-4 animate-pulse">{[...Array(4)].map((_, i) => <div key={i} className="h-24 bg-gray-200 rounded-xl" />)}</div>;

  const usagePercent = (data.today / data.limit) * 100;

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      <div className="bg-white shadow-sm border border-gray-100 p-4 rounded-xl">
        <p className="text-xs font-semibold text-gray-400 uppercase">Today's Usage</p>
        <h2 className="text-xl font-bold mt-1">{data.today.toLocaleString()} <span className="text-sm font-normal text-gray-400">/ {data.limit.toLocaleString()}</span></h2>
        <div className="w-full bg-gray-100 h-1.5 mt-3 rounded-full overflow-hidden">
          <div 
            className={`h-full transition-all duration-500 ${usagePercent > 90 ? 'bg-red-500' : 'bg-blue-500'}`} 
            style={{ width: `${usagePercent}%` }} 
          />
        </div>
      </div>

      <Card title="This Month" value={data.month.toLocaleString()} />
      <Card title="Avg Latency (24h)" value={`${data.avgResponse}ms`} />
      
      <div className="bg-white shadow-sm border border-gray-100 p-4 rounded-xl">
        <p className="text-xs font-semibold text-gray-400 uppercase">Success Rate</p>
        <h2 className={`text-xl font-bold mt-1 ${data.successRate < 95 ? 'text-orange-500' : 'text-green-600'}`}>
          {data.successRate}%
        </h2>
        <p className="text-[10px] text-gray-400 mt-1">Target SLA: {'>'} 99.9%</p>
      </div>
    </div>
  );
}

function Card({ title, value }: { title: string; value: string | number }) {
  return (
    <div className="bg-white shadow-sm border border-gray-100 p-4 rounded-xl">
      <p className="text-xs font-semibold text-gray-400 uppercase">{title}</p>
      <h2 className="text-xl font-bold mt-1 text-gray-800">{value}</h2>
    </div>
  );
}