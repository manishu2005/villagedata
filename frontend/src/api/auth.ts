import { api } from "./api";

export const registerUser = (data:any) => api.post("/auth/register", data);

export const loginUser = async(data:any) => {
  const res = await api.post("/auth/login", data);
  localStorage.setItem("token", res.data.token); 
  return res.data;
};