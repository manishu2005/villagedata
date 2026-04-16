import { useParams } from "react-router-dom";
import { useUserDetail,useUpdateUser } from "../api/hooks";
import { useState } from "react";
import { api } from "../api/api";
import ApprovalActions from "../components/user/ApprovalActions";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import StateAccess from "./StateAccess";

export default function AdminUserDetail() {
  const { id } = useParams();
  const { data, isLoading,error } = useUserDetail(id!);
  const updateUser = useUpdateUser();
  const queryClient = useQueryClient();

  const [note,setNote]  = useState("");

  const handleSaveNote = ()=>{
    updateUser.mutate({
        userId:id!,
        updateData:{adminNote:note}
    })
  }

  const keyMutation = useMutation({
  mutationFn: async ({ action, keyId }: { action: 'create' | 'revoke', keyId?: string }) => {
    if (action === 'revoke') return api.post(`/admin/keys/${keyId}/revoke`);
    return api.post(`/admin/keys/create`, { userId: id });
  },
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ["user", id] });
    toast.success("API Keys updated");
  }
});
 if (isLoading) return <div className="p-6">Loading User Data...</div>;
  if (error) return <div className="p-6 text-red-500">Error loading user.</div>;
  if (!data) return <div className="p-6">No user found.</div>;

  return (
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
        <h1 className="text-2xl font-bold">Manage User:{data.email}</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">


                 {/*  PROFILE */}
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <h2 className="text-lg font-semibold mb-4 border-b pb-2">User Profile</h2>
        <div className="space-y-2">
            <p><span className="font-medium text-gray-500">Email:</span> {data.email}</p>
            <p><span className="font-medium text-gray-500">Business:</span> {data.businessName}</p>
            <p><span className="font-medium text-gray-500">Phone:</span> {data.phone}</p>
            <p>
              <span className="font-medium text-gray-500">Status:</span> 
              <span className={`ml-2 px-2 py-1 rounded text-xs ${data.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                {data.status}
              </span>
              </p>
        </div>
        
      </div>

{/* plan and usages */}
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <h2 className="text-lg font-semibold mb-4 border-b pb-2">Plan & Usage</h2>
        <div className="space-y-2">
            <p><span className="font-medium text-gray-500">Current Plan:</span> {data.plan}</p>
            <p><span className="font-medium text-gray-500">Total Requests:</span> {data.usage?.toLocaleString()}</p>
        </div>
      </div>
        </div>

     
{/* state access */}
<div className="bg-white p-6 rounded-lg shadow-sm border">
        <h2 className="text-lg font-semibold mb-4 border-b pb-2">Authorized States</h2>
        <div className="flex flex-wrap gap-2">
          {data.states?.map((s: any) => (
            <span key={s.id} className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm border border-blue-100">
              {s.name}
            </span>
          ))}
        </div>
      </div>
 {/* api keys */}
 <div className="bg-white p-6 rounded-lg shadow-sm border">
  <div className="flex justify-between items-center mb-4 border-b pb-2">
    <h2 className="text-lg font-semibold">API Keys</h2>
    <button 
      onClick={() => keyMutation.mutate({ action: 'create' })}
      className="text-xs bg-blue-600 text-white px-3 py-1 rounded"
    >
      + Generate New Key
    </button>
  </div>
  <div className="space-y-3">
    {data.keys?.map((k: any) => (
      <div key={k.id} className="flex justify-between items-center bg-gray-50 p-3 rounded">
        <div>
          <p className="text-sm font-mono font-bold">{k.apiKey.slice(0, 8)}••••••••</p>
          <p className="text-[10px] text-gray-400">Created: {new Date(k.createdAt).toLocaleDateString()}</p>
        </div>
        <button 
          onClick={() => keyMutation.mutate({ action: 'revoke', keyId: k.id })}
          className="text-xs text-red-500 hover:underline"
        >
          Revoke
        </button>
      </div>
    ))}
  </div>
</div>
    
{/* Request history */}
 <div className="bg-white p-6 rounded-lg shadow-sm border">
        <h2 className="text-lg font-semibold mb-4 border-b pb-2">Request History</h2>
        <div className="flex flex-wrap gap-2">
          {data.logs?.slice(0, 10).map((log: any) => (
          <div key={log.id}>
            {log.endpoint} - {log.statusCode}
          </div>
        ))}
        </div>
      </div>

      {/*  ADMIN NOTES */}
      <div className="bg-white p-4 shadow rounded-lg">
        <div className="flex justify-between items-center mb-4">
          <h2 className="font-bold">Admin Notes</h2>
          {updateUser.isPending && <span className="text-sm text-blue-500">Saving...</span>}
        </div>
        
        <textarea 
          className="w-full border p-2 rounded focus:ring-2 focus:ring-blue-500 outline-none" 
          rows={4}
          placeholder="Add internal notes about this user..."
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />
<button 
          onClick={handleSaveNote}
          disabled={updateUser.isPending}
          className="mt-2 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:bg-gray-400"
        >
          {updateUser.isPending ? "Saving..." : "Save Notes"}
        </button>
        <ApprovalActions userId={id}/>
        <StateAccess userId={id}/>
      </div>
    </div>
    
  );
}