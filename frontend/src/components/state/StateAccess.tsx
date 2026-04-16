// import StateDropdown from "./StateDropDown";
// import RegionSelector from "./RegionSelector";
// import AuditLog from "./AuditLog";
// import { api } from "../../api/api";

// export default function StateAccess({ userId }: any) {

//   // OPTION 1: Grant All India
//   const grantAll = async () => {
//     await api.post("/admin/state/grant-all", { userId });
//   };

//   return (
//     <div className="space-y-4">

//       <h2 className="font-bold text-lg">State Access</h2>

//       {/* OPTION 1 */}
//       <button
//         onClick={grantAll}
//         className="bg-blue-500 text-white px-4 py-2"
//       >
//         Grant All India Access
//       </button>

//       {/* OPTION 2 */}
//       <StateDropdown userId={userId} />

//       {/* OPTION 3 */}
//       <RegionSelector userId={userId} />

//       {/* AUDIT LOG */}
//       <AuditLog userId={userId} />

//     </div>
//   );
// }

import StateDropdown from "./StateDropDown";
import RegionSelector from "./RegionSelector";
import AuditLog from "./AuditLog";
import { api } from "../../api/api";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

export default function StateAccess({ userId }: any) {
  const queryClient = useQueryClient();

  const accessMutation = useMutation({
    mutationFn: async ({ type, payload }: any) => {
      if (type === 'ALL') return api.post("/admin/state/grant-all", { userId });
      if (type === 'REVOKE_ALL') return api.post("/admin/state/revoke-all", { userId });
    },
    onSuccess: () => {
      // Refresh user detail (Authorized States list) and Audit Log
      queryClient.invalidateQueries({ queryKey: ["user", userId] });
      queryClient.invalidateQueries({ queryKey: ["audit", userId] });
      toast.success("Access permissions updated");
    }
  });

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border space-y-6">
      <div className="flex justify-between items-center border-b pb-2">
        <h2 className="font-bold text-lg">State Access Management</h2>
        <button 
          onClick={() => accessMutation.mutate({ type: 'REVOKE_ALL' })}
          className="text-xs text-red-500 hover:bg-red-50 px-2 py-1 rounded"
        >
          Revoke All Access
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <section>
            <h3 className="text-sm font-semibold text-gray-500 mb-2">Bulk Actions</h3>
            <button
              onClick={() => accessMutation.mutate({ type: 'ALL' })}
              disabled={accessMutation.isPending}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded transition-colors disabled:bg-blue-300"
            >
              {accessMutation.isPending ? "Processing..." : "Grant Full India Access"}
            </button>
          </section>

          <StateDropdown userId={userId} />
          <RegionSelector userId={userId} />
        </div>

        <div className="bg-gray-50 p-4 rounded-lg overflow-y-auto max-h-[400px]">
          <AuditLog userId={userId} />
        </div>
      </div>
    </div>
  );
}