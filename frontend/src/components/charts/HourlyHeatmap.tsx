import { useState } from "react";
import { useHeatmap } from "../../api/hooks";

const getColor = (value: number, max: number): string => {
  const intensity = value / max;

  if (intensity > 0.75) return "#1e3a8a";
  if (intensity > 0.5) return "#2563eb";
  if (intensity > 0.25) return "#60a5fa";
  if (intensity > 0) return "#bfdbfe";
  return "#f1f5f9"; // no data
};

export default function Heatmap() {
  const [format, setFormat] = useState("1-24");
  const { data = [] } = useHeatmap();

  // flatten to get max
  const btn = (type: string) =>
  `px-2 py-1 rounded text-sm ${
    format === type
      ? "bg-blue-600 text-white"
      : "bg-gray-200 text-gray-700"
  }`;
  const allValues = data.flatMap((d: { day: string; hours: number[] }) => d.hours);
  const max = Math.max(...allValues, 1);
  const formatHour = (h: number) => {
  // if (format === "0-23") return h;
  if (format === "1-24") return h + 1;

  // AM/PM
  if (h === 0) return "12 AM";
  if (h < 12) return `${h} AM`;
  if (h === 12) return "12 PM";
  return `${h - 12} PM`;
  
};

  return (
    <div className="space-y-2 ">
      <div className="flex gap-2 mb-2 ">
  {/* <button onClick={() => setFormat("0-23")} className={btn("px-2 py-1 bg-gray-200 rounded")}>
    0–23
  </button> */}
  <button onClick={() => setFormat("1-24")} className={btn("px-2 py-1 bg-gray-200 rounded")}>
    1–24
  </button>
  <button onClick={() => setFormat("ampm")} className={btn("px-2 py-1 bg-gray-200 rounded")}>
    AM/PM
  </button>
</div>

      {/* Hour labels */}
      <div className="grid grid-cols-24 text-xs text-gray-500 pl-12 cursor-pointer ">
        {Array.from({ length: 24 }).map((_, i) => (
  <span key={i} className="text-center">
    {formatHour(i)}
  </span>
))}
      </div>

      {/* Rows */}
      {data.map((dayData: { day: string; hours: number[] }, i: number) => (
        <div key={i} className="flex items-center gap-2">

          {/* Day label */}
          <span className="w-10 text-xs text-gray-500">
            {new Date(dayData.day).toLocaleDateString("en-IN", {
              weekday: "short",
            })}
          </span>

          {/* Heat blocks */}
          <div className="grid grid-cols-24 gap-1 flex-1">
            {dayData.hours.map((value, h) => (
              <div
                key={h}
                className="h-4 rounded-sm cursor-pointer transition"
                style={{
                  background: getColor(value, max),
                }}
                title={`${dayData.day} ${h+1}:00 → ${value} requests`}
              />
            ))}
            
          </div>
        </div>
        
      ))}

    </div>
  );
}