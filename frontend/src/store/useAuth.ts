import { create } from "zustand";

export const useAuth = create((set) => ({
  token: localStorage.getItem("token"),

  setToken: (token: string) => {
    localStorage.setItem("token", token);
    set({ token });
  },

  logout: () => {
    localStorage.removeItem("token");
    set({ token: null });
  },
}));