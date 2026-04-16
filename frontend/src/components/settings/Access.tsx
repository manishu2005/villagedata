
import { useQuery } from "@tanstack/react-query";
import { api } from "../../api/api";
import { useAccess, useUpdateAccess } from "../../api/hooks";
import { useEffect, useState } from "react";

export default function Access() {
  const { data: selected = [] } = useAccess();
  const [localSelected, setLocalSelected] = useState<number[]>([]);
  const update = useUpdateAccess();

  useEffect(() => {
  setLocalSelected(selected);
}, [selected]);
  const { data: states = [] } = useQuery({
    queryKey: ["states"],
    queryFn: async () => (await api.get("/states")).data.data,
  });

const handleChange = (e: any) => {
  const values = Array.from(e.target.selectedOptions).map(
    (o: any) => Number(o.value) // 👈 MUST BE NUMBER
  );
setLocalSelected(values);
  update.mutate(values);
};
  return (
    <div className="space-y-4 max-w-md">

      <label className="font-semibold">Select States</label>

      <select
        multiple
        value={localSelected.map(String)}
        onChange={handleChange}
        className="w-full border p-2 rounded h-40"
      >
        {states.map((s: any) => (
         <option value={s.id}>
  {s.name}
</option>
        ))}
      </select>

      <p className="text-sm text-gray-500">
        Hold Ctrl (Windows) / Cmd (Mac) to select multiple
      </p>
    </div>
  );
}