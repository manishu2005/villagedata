import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "../../api/api";

export default function ApiKeys() {
  const qc = useQueryClient();

  const { data } = useQuery({
    queryKey: ["keys"],
    queryFn: async () => (await api.get("/keys")).data,
  });

  const createKey = useMutation({
    mutationFn: () => api.post("/create-key"),
    onSuccess: () => qc.invalidateQueries({queryKey:["keys"]}),
  });

  const revokeKey = useMutation({
    mutationFn: (id: number) => api.delete(`/key/${id}`),
    onSuccess: () => qc.invalidateQueries({queryKey:["keys"]}),
  });

  return (
    <div>
      <button
        onClick={() => createKey.mutate()}
        className="mb-4 bg-green-500 text-white px-4 py-2 rounded"
      >
        Create Key
      </button>

      {data?.map((k: any) => (
        <div key={k.id} className="flex justify-between border p-3 mb-2">
          <span>{k.name}</span>
          <span>{k.apiKey.slice(0, 6)}****</span>

          <button
            onClick={() => revokeKey.mutate(k.id)}
            className="text-red-500"
          >
            Revoke
          </button>
        </div>
      ))}
    </div>
  );
}