import axios from "axios";

// 🔥 base URL from environment
export const api = axios.create({
  baseURL: "http://localhost:5000/api/v1", // 👈 MUST MATCH BACKEND
});


api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token"); // or wherever you store it

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

