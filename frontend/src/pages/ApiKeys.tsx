// src/components/settings/ApiKeys.tsx
import { useState } from "react";
import { useApiKeys, useCreateKey, useRegenerateSecret, useRevokeKey } from "../api/Keys";

export default function ApiKeys() {
  const { data: keys = [], isPending } = useApiKeys();
  const createKey = useCreateKey();
  const revokeKey = useRevokeKey();
  const regenerate = useRegenerateSecret();

  const [name, setName] = useState("");
  const [newSecret, setNewSecret] = useState<string | null>(null);

  const handleCreate = async () => {
    const res = await createKey.mutateAsync(name || "New Key");
    setNewSecret(res.apiSecret);
    setName("");
  };

  const handleRegenerate = async (id: Number) => {
    if (!confirm("Regenerate secret? The old one will stop working immediately.")) return;
    const res = await regenerate.mutateAsync(Number(id));
    setNewSecret(res.apiSecret);
  };

  const copy = (text: string) => {
    navigator.clipboard.writeText(text);
    alert("Copied to clipboard!");
  };

  return (
    <div className="space-y-6">
     
      <div className="flex flex-col gap-2">
        <div className="flex gap-2">
          <input
            placeholder="Key name (e.g., Production)"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="border px-3 py-2 rounded flex-1"
          />
          <button
            onClick={handleCreate}
            disabled={keys.length >= 5 || createKey.isPending}
            className={`px-4 py-2 rounded text-white font-medium ${
              keys.length >= 5 ? "bg-gray-400 cursor-not-allowed" : "bg-green-600 hover:bg-green-700"
            }`}
          >
            {createKey.isPending ? "Creating..." : "Create Key"}
          </button>
        </div>
        {keys.length >= 5 && (
          <p className="text-xs text-red-500 font-medium">⚠️ Maximum limit of 5 API keys reached.</p>
        )}
      </div>

      {/* ⚠️ One-time Secret Display */}
      {newSecret && (
        <div className="bg-amber-50 border-2 border-amber-200 p-4 rounded-lg animate-pulse">
          <div className="flex justify-between items-center mb-2">
            <p className="text-sm font-bold text-amber-800">
              ⚠️ Copy your secret now. You won't be able to see it again!
            </p>
            <button 
              onClick={() => setNewSecret(null)}
              className="text-amber-800 text-xs hover:underline"
            >
              Done
            </button>
          </div>
          <div className="flex items-center justify-between bg-white p-2 border rounded">
            <code className="text-sm break-all">{newSecret}</code>
            <button 
              onClick={() => copy(newSecret)}
              className="ml-4 bg-gray-100 px-3 py-1 rounded hover:bg-gray-200 text-sm"
            >
              Copy
            </button>
          </div>
        </div>
      )}

      {/* 📋 Keys Table */}
      <div className="overflow-x-auto border rounded-lg">
        {isPending ? (
          <div className="p-8 text-center text-gray-500">Loading keys...</div>
        ) : (
          <table className="w-full text-left">
            <thead className="bg-gray-50 border-b text-xs uppercase text-gray-600">
              <tr>
                <th className="p-3">Name</th>
                <th className="p-3">API Key</th>
                <th className="p-3">Created</th>
                <th className="p-3">Status</th>
                <th className="p-3 text-right">Actions</th>
                <th className="p-3">Last Used</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {keys.map((k: any) => (
                <tr key={k.id} className="text-sm hover:bg-gray-50">
                  <td className="p-3 font-medium">{k.name}</td>
                  <td className="p-3 font-mono text-gray-600">
                    {k.apiKey.slice(0, 8)}...
                    <button onClick={() => copy(k.apiKey)} className="ml-2 text-blue-600 hover:underline">Copy</button>
                  </td>
                  <td className="p-3 text-gray-500">{new Date(k.createdAt).toLocaleDateString()}</td>
                  <td className="p-3">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      k.status === "ACTIVE" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                    }`}>
                      {k.status}
                    </span>
                  </td>
                  <td className="p-3 text-right space-x-3">
                    {k.status === "ACTIVE" && (
                      <>
                        <button
                          onClick={() => handleRegenerate(k.id)}
                          className="text-amber-600 hover:text-amber-700 text-xs font-semibold"
                          disabled={regenerate.isPending}
                        >
                          Regenerate
                        </button>
                        <button
                          onClick={() => revokeKey.mutate(Number(k.id))}
                          className="text-red-500 hover:text-red-700 text-xs font-semibold"
                        >
                          Revoke
                        </button>
                      </>
                    )}
                  </td>
                  <td className="p-3 text-gray-500">
  {k.lastUsed ? new Date(k.lastUsed).toLocaleString() : "Never"}
</td>
                </tr>
              ))}
              {keys.length === 0 && (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-gray-400">No API keys found.</td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}