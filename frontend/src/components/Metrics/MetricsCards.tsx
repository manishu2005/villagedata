import type { ReactNode } from "react";
import CountUp from "react-countup";
import { Map, Building2, Layers, Home } from "lucide-react";
import { useTotalcountVillage, useTotalDistricts, useTotalStates, useTotalSubDistricts, useTotalVillages } from "../../api/hooks";
interface CardProps {
  title: string;
  value: string | number;
  icon?: ReactNode;
  trend?: string; // e.g. "+12%"
}
const formatNumber = (num: number) =>
  new Intl.NumberFormat("en-IN").format(num);
export default function MetricsCards() {
    // Calling each hook individually
    const { data: villages, isLoading: loadV } = useTotalcountVillage();
    console.log("Village Data:", villages);
    const { data: states, isLoading: loadS } = useTotalStates();
    const { data: districts, isLoading: loadD } = useTotalDistricts();
    const { data: subDistricts, isLoading: loadSD } = useTotalSubDistricts();

    // Show skeleton if any of the data is still loading
   if (loadV || loadS || loadD || loadSD) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[...Array(4)].map((_, i) => (
          <div
            key={i}
            className="h-28 rounded-2xl bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 animate-pulse"
          />
        ))}
      </div>
    );
  }

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card 
                title="Total States" 
                value={states?.length || states || 0}
                icon={<Map size={18} />}
            />
            <Card 
                title="Total Districts" 
                value={districts?.length || districts || 0}
                icon={<Building2 size={18} />}
            />
            <Card 
                title="Total Sub-Districts" 
                value={subDistricts?.length || subDistricts || 0}
                icon={<Layers size={18} />} 
            />
           <Card 
            title="Total Villages" 
            /* Fix: villages is an object { villages: [], total: X }, not an array */
            value={villages?.total || 0}
            icon={<Home size={18} />} 
        />
        </div>
    );
}

const Card = ({ title, value, icon, trend }: CardProps) => {
  return (
    <div className="
      group relative overflow-hidden
      rounded-2xl border border-gray-200
      bg-gradient-to-br from-white via-gray-50 to-gray-100
      p-5
      shadow-sm
      transition-all duration-300
      hover:shadow-xl hover:-translate-y-1
      w-full
    ">
      
      {/* Glow Effect */}
      <div className="
        absolute inset-0 opacity-0 group-hover:opacity-100
        bg-gradient-to-r from-blue-500/10 to-purple-500/10
        transition duration-300
      " />

      {/* Content */}
      <div className="relative flex items-start justify-between">
        
        {/* Left */}
        <div>
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
            {title}
          </p>


          <h2 className="
            text-2xl sm:text-3xl font-bold text-gray-800 mt-1
          ">
            {value}
          </h2>

          {/* Trend */}
          {trend && (
            <p className="text-xs mt-1 text-green-500 font-medium">
              {trend}
            </p>
          )}
        </div>

        {/* Right Icon */}
        {icon && (
          <div className="
            p-2 rounded-xl bg-gray-100
            group-hover:bg-white transition
          ">
            {icon}
          </div>
        )}
      </div>
    </div>
  );
};