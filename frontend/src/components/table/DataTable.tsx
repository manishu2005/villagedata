import { useState } from "react";
import TableHeader from "./TableHeader";
import TableToolbar from "./TableToolbar";
export default function DataTable({data}:any){
    const [search,setSearch] = useState("")
    const [selected,setSelected] = useState<number[]>([]);
    const[sortKey,setSortKey] = useState("")

    const filtered = data.filter((row: any) =>
    Object.values(row).some((val: any) => 
      String(val).toLowerCase().includes(search.toLowerCase())
    )
  );

   const sorted = [...filtered].sort((a: any, b: any) => {
    if (!sortKey) return 0;
    return a[sortKey] > b[sortKey] ? 1 : -1;
  });

   const exportCSV = () => {
    if (filtered.length === 0) return;
    const headers = Object.keys(filtered[0]).join(",");
    const rows = filtered.map((r: any) => Object.values(r).join(",")).join("\n");
    const blob = new Blob([`${headers}\n${rows}`], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "village_data.csv";
    a.click();
  };

  return(
    <div className="bg-white rounded-lg shadow overflow-hidden">
      <TableToolbar onSearch={setSearch} onExport={exportCSV} />
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <TableHeader 
            columns={Object.keys(data[0] || {})} 
            onSort={setSortKey} 
          />
      <tbody className="divide-y divide-gray-200">
            {sorted.map((row: any, i: number) => (
              <tr key={i} className={selected.includes(i) ? "bg-blue-50" : "hover:bg-gray-50"}>
                <td className="p-3 border-b">
                  <input 
                    type="checkbox" 
                    checked={selected.includes(i)}
                    onChange={() => setSelected(prev => 
                      prev.includes(i) ? prev.filter(x => x !== i) : [...prev, i]
                    )} 
                  />
                </td>
                {Object.values(row).map((val: any, j: number) => (
                 <td key={j} className="p-3 border-b text-sm text-gray-700">
  {typeof val === 'object' ? val : String(val)}
</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}