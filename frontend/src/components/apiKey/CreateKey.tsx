// CreateKey.tsx
import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "../../api/api";
import toast from "react-hot-toast";
import SecretModal from "./SecretModal";

export default function CreateKey() {
  const [name, setName] = useState("");
  const [newSecret, setNewSecret] = useState("");
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: async () => (await api.post("/keys/create", { name })).data,
    onSuccess: (data) => {
      setNewSecret(data.apiSecret);
      queryClient.invalidateQueries({ queryKey: ["keys"] });
      toast.success("API Key generated!");
    },
  });

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border mb-6">
      <h3 className="font-bold mb-4">Generate New API Key</h3>
      <div className="flex gap-3">
        <input
          className="flex-1 border p-2 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="e.g., Production Server"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button 
          onClick={() => mutation.mutate()}
          disabled={!name || mutation.isPending}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 disabled:bg-gray-300 transition-colors"
        >
          {mutation.isPending ? "Generating..." : "Generate Key"}
        </button>
      </div>

      {newSecret && (
        <SecretModal 
          secret={newSecret} 
          onClose={() => setNewSecret("")} 
        />
      )}
    </div>
  );
}

