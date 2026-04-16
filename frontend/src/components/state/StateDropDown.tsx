import { useQuery } from "@tanstack/react-query";
import { api } from "../../api/api";

export default function StateDropdown({ userId }: any) {

  const { data: states = [] } = useQuery({
    queryKey: ["states"],
    queryFn: async () => (await api.get("/states")).data.data,
    staleTime:Infinity,
  });

  const grant = async (stateId: number) => {
    await api.post("/admin/state/grant", { userId, stateId });
  };

  return (
    <div>
      <h3>Select States</h3>

      <select onChange={(e) => grant(Number(e.target.value))}>
        <option>Select State</option>
        {states.map((s: any) => (
          <option key={s.id} value={s.id}>
            {s.name}
          </option>
        ))}
      </select>

    </div>
  );
}