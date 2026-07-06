import { create } from "zustand";
import { api } from "@/lib/api-client";
import { UserDTO, UserSessionDTO } from "../../../shared/types/user";

interface AuthState {
  accessToken: string | null;
  user: UserDTO | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, token: string, password: string) => Promise<boolean>;
  logout: () => void;
  fetchMe: () => Promise<UserSessionDTO | null>;
  clearError: () => void;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  accessToken: typeof window !== "undefined" ? localStorage.getItem("aegis_access_token") : null,
  user: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,

  clearError: () => set({ error: null }),

  login: async (email, password) => {
    set({ isLoading: true, error: null });
    try {
      const data = await api.post<{ access_token: string; refresh_token: string }>("/auth/login", { email, password });
      
      localStorage.setItem("aegis_access_token", data.access_token);
      localStorage.setItem("aegis_refresh_token", data.refresh_token);
      
      set({ accessToken: data.access_token, isAuthenticated: true });
      
      // Fetch session data immediately
      const session = await get().fetchMe();
      set({ isLoading: false });
      return !!session;
    } catch (err: any) {
      set({ error: err.message || "Login authentication failed.", isLoading: false });
      return false;
    }
  },

  register: async (name, email, token, password) => {
    set({ isLoading: true, error: null });
    try {
      await api.post<UserSessionDTO>("/auth/register", { name, email, token, password });
      set({ isLoading: false });
      return true;
    } catch (err: any) {
      set({ error: err.message || "Registration failed.", isLoading: false });
      return false;
    }
  },

  logout: () => {
    localStorage.removeItem("aegis_access_token");
    localStorage.removeItem("aegis_refresh_token");
    set({ accessToken: null, user: null, isAuthenticated: false });
  },

  fetchMe: async () => {
    const token = localStorage.getItem("aegis_access_token");
    if (!token) return null;
    
    set({ isLoading: true });
    try {
      const session = await api.get<UserSessionDTO>("/auth/me");
      set({ user: session.user, isAuthenticated: true, isLoading: false });
      return session;
    } catch (err: any) {
      localStorage.removeItem("aegis_access_token");
      localStorage.removeItem("aegis_refresh_token");
      set({ accessToken: null, user: null, isAuthenticated: false, error: err.message, isLoading: false });
      return null;
    }
  },
}));
