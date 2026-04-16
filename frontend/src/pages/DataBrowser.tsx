import { useQuery ,keepPreviousData} from "@tanstack/react-query";
import { api } from "../api/api";
import { useEffect, useState } from "react";
import Filters from "../components/data/Filters";
import VillageTable from "../components/data/VillageTable";
import { Pagination } from "../components/data/Pagination";


export default function DataBrowser(){
    const [filters, setFilters] = useState({ stateId: "", districtId: "", subdistrictId: "", search: "" });
    const [page,setPage] = useState(1);
    const [limit,setLimit] = useState(500);
    const [debouncedSearch, setDebouncedSearch] = useState("");

    useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(filters.search);
    }, 500);

    return () => clearTimeout(handler); // Cleanup if user types again within 500ms
  }, [filters.search]);

    useEffect(() => {
    setPage(1);
  }, [filters, limit]);

  const { data, isPlaceholderData, isLoading } = useQuery({
    // ⚡️ Key includes all variables to trigger fresh fetches automatically
  queryKey: ["villages", page, limit, filters.stateId, filters.districtId, filters.subdistrictId, debouncedSearch],
    queryFn: async () => {
      const { data } = await api.get("/villages", {
        params: {
          page,
          limit,
          ...(filters.stateId && { stateId: filters.stateId }),
  ...(filters.districtId && { districtId: filters.districtId }),
  ...(filters.subdistrictId && { subdistrictId: filters.subdistrictId }),
  ...(debouncedSearch && { search: debouncedSearch })
        }
      });
      return data;
    },
    placeholderData: keepPreviousData,
    staleTime: 1000 * 60 * 5, // Cache for 5 mins
  });

    const exportCSV = () => {
      const records = data?.data;
  if (!records || !Array.isArray(records) || records.length === 0) return;

   const rows = records.map((row: any) => [
  row.subdistrict?.district?.state?.name || "",
  row.subdistrict?.district?.name || "",
  row.subdistrict?.name || "",
  row.code,
  row.name
].map(v => `"${v}"`).join(",")).join("\n");

const headers = "State,District,SubDistrict,Code,Village";

  const csvContent = `${headers}\n${rows}`;
  const blob = new Blob([csvContent], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  
  const a = document.createElement("a");
  a.href = url;
  a.download = `villages_page_${page}.csv`;
  a.click();
  URL.revokeObjectURL(url); // Clean up memory
};

// Inside your DataBrowser component
const { data: states } = useQuery({
  queryKey: ["states"],
  queryFn: async () => (await api.get("/states")).data.data,
  
});

const { data: districts } = useQuery({
  queryKey: ["districts", filters.stateId],
  queryFn: async () => (await api.get(`/states/${filters.stateId}/districts`)).data.data,
  enabled: !!filters.stateId // Only fetch if state is selected
});

const { data: subdistricts } = useQuery({
  queryKey: ["subdistricts", filters.districtId],
  queryFn: async () => (await api.get(`/districts/${filters.districtId}/subdistricts`)).data.data,
  enabled: !!filters.districtId
});
   return (
    <div className="p-6 space-y-4">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Village Master List</h1>
        
        <span className="text-sm text-gray-500">
          Showing {data?.data?.length || 0} of {data?.total?.toLocaleString() || 0} records
        </span>

          <button
      onClick={exportCSV}
      className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600"
    >
      Export CSV
    </button>
      </div>

     <div className="bg-white p-4 rounded-xl shadow-sm border flex flex-wrap gap-3 items-center">

  {/* 🔥 State */}
  <select
    value={filters.stateId}
    onChange={(e) =>
      setFilters({ ...filters, stateId: e.target.value, districtId: "", subdistrictId: "" })
    }
    className="px-3 py-2 border rounded-lg"
  >
   <option>
  {states ? "Select State" : "Loading states..."}
</option>
    {states?.map((s: any) => (
    <option key={s.id} value={s.id}>{s.name}</option>
  ))}

  </select>

  {/* 🔥 District */}
  <select
    value={filters.districtId}
    disabled={!filters.stateId}
    onChange={(e) =>
      setFilters({ ...filters, districtId: e.target.value, subdistrictId: "" })
    }
    className="px-3 py-2 border rounded-lg disabled:bg-gray-100"
  >
   <option>
  {states ? "Select District" : "Loading Districts..."}
</option>
    {districts?.map((d: any) => (
    <option key={d.id} value={d.id}>{d.name}</option>
  ))}
  </select>

  {/* 🔥 SubDistrict */}
  <select
    value={filters.subdistrictId}
    disabled={!filters.districtId}
    onChange={(e) =>
      setFilters({ ...filters, subdistrictId: e.target.value })
    }
    className="px-3 py-2 border rounded-lg"
  >
   <option>
  {states ? "Select SubDistrict" : "Loading SubDistricts..."}
</option>
     {subdistricts?.map((d: any) => (
    <option key={d.id} value={d.id}>{d.name}</option>
  ))}
  </select>

  {/* 🔍 Search */}
  <input
    placeholder="Search village..."
    value={filters.search}
    onChange={(e) =>
      setFilters({ ...filters, search: e.target.value })
    }
    className="px-3 py-2 border rounded-lg w-60 "
  />
  {!isLoading && (data?.data?.length === 0) && (
  <div className="text-center py-10 text-gray-500">
    🚫 No villages found for selected filters
  </div>
)}

  {/* 🔄 Clear */}
  <button
    onClick={() =>
      setFilters({ stateId: "", districtId: "", subdistrictId: "", search: "" })
    }
    className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300"
  >
    Clear
  </button>

</div>

      <div className={`transition-opacity duration-200 ${isPlaceholderData ? "opacity-50" : "opacity-100"}`}>
        {isLoading ? (
          <div className="h-64 flex items-center justify-center">Loading village data...</div>
        ) : (
          <VillageTable data={data?.data || []} />
        )}
      </div>

      <Pagination
        page={page}
        setPage={setPage}
        total={data?.total || 0}
        limit={limit}
        setLimit={setLimit}
      />
   
    </div>
  );
}