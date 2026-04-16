import { useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "../../api/api";
import toast from "react-hot-toast";
export default function RegionSelector({ userId }: any) {
  const queryClient = useQueryClient();
  const regions = ["NORTH", "SOUTH", "EAST", "WEST", "CENTRAL"];

  const mutation = useMutation({
    mutationFn: (region: string) => api.post("/admin/state/grant-region", { userId, region }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["user", userId] });
      queryClient.invalidateQueries({ queryKey: ["audit", userId] });
      toast.success("Region access granted");
    }
  });

  return (
    <section>
      <h3 className="text-sm font-semibold text-gray-500 mb-2">Grant by Region</h3>
      <div className="grid grid-cols-3 gap-2">
        {regions.map(r => (
          <button 
            key={r}
            onClick={() => mutation.mutate(r)}
            disabled={mutation.isPending}
            className="text-xs border border-gray-200 hover:border-blue-500 p-2 rounded bg-white transition-all disabled:opacity-50"
          >
            {r}
          </button>
        ))}
      </div>
    </section>
  );
}