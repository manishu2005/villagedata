import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "./api";

// 🔹 Get keys
export const useApiKeys = () => {
  return useQuery({
    queryKey: ["api-keys"],
   queryFn: async () => {
  const res = await api.get("/keys");
  console.log("TOKEN:", localStorage.getItem("token"));
  console.log("DATA:", res.data);
  return res.data.data;
}
  });
};

// 🔹 Create key
export const useCreateKey = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: async (name: string) =>
      (await api.post("/create-key", { name })).data.data,

    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["api-keys"] });
    },
  });
};

// 🔹 Revoke key
export const useRevokeKey = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: async (id: number) =>
      await api.delete(`/key/${id}`),

    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["api-keys"] });
    },
  });
};

export const useRegenerateSecret = () => {
  return useMutation({
    mutationFn: async (id: number) =>
      (await api.post(`/key/${id}/regenerate`)).data.data,
  });
};