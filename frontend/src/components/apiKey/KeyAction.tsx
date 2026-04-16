import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { api } from "../../api/api";

export default function KeyActions({ keyData }: any) {
  const queryClient = useQueryClient();

  const revokeMutation = useMutation({
    mutationFn: () => api.post("/keys/revoke", { keyId: keyData.id }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["keys"] });
      toast.success("Key Revoked");
    }
  });

  const handleCopy = () => {
    navigator.clipboard.writeText(keyData.apiKey);
    toast.success("API Key Copied!");
  };

  return (
    <div className="flex justify-end gap-3">
      <button onClick={handleCopy} className="text-gray-400 hover:text-blue-600">Copy ID</button>
      <button 
        onClick={() => window.confirm("Regenerate Secret? Old secret will stop working.")}
        className="text-gray-400 hover:text-orange-600"
      >
        Regenerate
      </button>
      <button 
        disabled={keyData.status === 'Revoked'}
        onClick={() => window.confirm("Revoke this key? This cannot be undone.") && revokeMutation.mutate()}
        className="text-gray-400 hover:text-red-600 disabled:opacity-30"
      >
        Revoke
      </button>
    </div>
  );
}