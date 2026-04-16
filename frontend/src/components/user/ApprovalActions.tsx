import { api } from "../../api/api";

export default function ApprovalActions({ userId }: any) {

  const approve = async () => {
    await api.post("/admin/approve", { userId });
  };

  const reject = async () => {
    await api.post("/admin/reject", { userId });
  };

  return (
    <div className="flex gap-2 mt-2">
      <button onClick={approve} className="bg-green-500 text-white px-3 py-1">
        Approve
      </button>

      <button onClick={reject} className="bg-red-500 text-white px-3 py-1">
        Reject
      </button>
    </div>
  );
}