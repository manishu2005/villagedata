import { useState } from "react";
import { api } from "../../api/api";
import toast from "react-hot-toast";

export default function PlanActions({ userId }: { userId: number }) {
  const [tempLimit, setTempLimit] = useState({ amount: 0, days: 7 });

  const grantTemp = async () => {
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + tempLimit.days);

    await api.post("/admin/temp-limit", {
      userId,
      extraLimit: tempLimit.amount,
      expiresAt
    });
    toast.success("Temporary limit granted!");
  };

  return (
    <div className="bg-white p-4 rounded-xl border space-y-4">
      <h3 className="font-bold">Grant Temporary Boost</h3>
      <div className="flex gap-2">
        <input 
          type="number" 
          placeholder="Extra Requests" 
          className="border p-2 rounded w-full"
          onChange={(e) => setTempLimit({...tempLimit, amount: Number(e.target.value)})}
        />
        <select 
          className="border p-2 rounded"
          onChange={(e) => setTempLimit({...tempLimit, days: Number(e.target.value)})}
        >
          <option value={7}>7 Days</option>
          <option value={30}>30 Days</option>
        </select>
        <button onClick={grantTemp} className="bg-orange-500 text-white px-4 py-2 rounded">
          Grant
        </button>
      </div>
    </div>
  );
}