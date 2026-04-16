import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { api } from "../api/api";

import LogsFilters from "../components/logs/LogsFilters";
import LogsTable from "../components/logs/LogsTable";
import ExportButtons from "../components/logs/ExportButton";
import LogsChart from "../components/logs/LogsChart";
import ErrorPanel from "../components/logs/ErrorPanel";
import TopEndpoints from "../components/logs/TopEndPoints";

export default function Logs() {

  const [filters, setFilters] = useState({});

  const { data = [] } = useQuery({
    queryKey: ["logs", filters],
    queryFn: async () =>
    (await api.get("/admin/logs", { params: filters })).data.data,
refetchInterval: 3000,
  });

  return (
   <div className="p-4 space-y-6">

  <LogsFilters filters={filters} setFilters={setFilters} />

  {/*  Analytics Row */}
  <div className="grid md:grid-cols-3 gap-4">
    <LogsChart data={data} />
    <ErrorPanel data={data} />
    <TopEndpoints data={data} />
  </div>

  <ExportButtons data={data} />

  <LogsTable data={data} />

</div>
  );
}