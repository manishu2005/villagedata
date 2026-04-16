import { api } from "../../api/api.ts";

export default function BulkActions({ selected }: any) {
  const approve = async () => {
    await api.post("/admin/bulk-approve", { ids: selected });
  };

  const reject = async () => {
    await api.post("/admin/bulk-reject", { ids: selected });
  };
  

  return (
    <div className="mt-2 flex gap-2">
      <button onClick={approve}>Approve</button>
      <button > Suspend</button>
      <button onClick={reject}> Rejected</button>
    </div>
  );
}