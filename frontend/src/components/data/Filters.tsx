import { useQuery } from "@tanstack/react-query";
import { api } from "../../api/api";

export default function Filters({ filters, setFilters }: any) {

  // STATES
  const { data: states = [] } = useQuery({
    queryKey: ["states"],
    queryFn: async () => (await api.get("/states")).data.data,
  });

  // DISTRICTS (dependent)
  const { data: districts = [] } = useQuery({
    queryKey: ["districts", filters.stateId],
    queryFn: async () =>
      (await api.get(`/districts/${filters.stateId}`)).data.data,
    enabled: !!filters.stateId,
  });

  // SUBDISTRICTS (dependent)
  const { data: subdistricts = [] } = useQuery({
    queryKey: ["subdistricts", filters.districtId],
    queryFn: async () =>
      (await api.get(`/subdistricts/${filters.districtId}`)).data.data,
    enabled: !!filters.districtId,
  });

return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 bg-white p-4 shadow-sm rounded-lg">
      <select 
        className="border p-2 rounded"
        onChange={(e) => setFilters({ ...filters, stateId: e.target.value, districtId: "", subdistrictId: "" })}
      >
        <option value="">All States</option>
        {states.map((s: any) => <option key={s.id} value={s.id}>{s.name}</option>)}
      </select>

      <select 
        className="border p-2 rounded"
        disabled={!filters.stateId}
        onChange={(e) => setFilters({ ...filters, districtId: e.target.value, subdistrictId: "" })}
      >
        <option value="">All Districts</option>
        {districts.map((d: any) => <option key={d.id} value={d.id}>{d.name}</option>)}
      </select>

      <select 
        className="border p-2 rounded"
        disabled={!filters.districtId}
        onChange={(e) => setFilters({ ...filters, subdistrictId: e.target.value })}
      >
        <option value="">All SubDistricts</option>
        {subdistricts.map((sd: any) => <option key={sd.id} value={sd.id}>{sd.name}</option>)}
      </select>

      <input
        className="border p-2 rounded"
        placeholder="Search village name..."
        onChange={(e) => setFilters({ ...filters, search: e.target.value })}
      />
    </div>
  );
}