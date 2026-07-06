import { create } from "zustand";
import { api } from "@/lib/api-client";
import { UserSettingsDTO } from "../../../shared/types/user";

interface SettingsState {
  settings: UserSettingsDTO | null;
  isLoading: boolean;
  error: string | null;
  fetchSettings: () => Promise<UserSettingsDTO | null>;
  updateSettings: (data: Partial<Omit<UserSettingsDTO, "id" | "userId">>) => Promise<boolean>;
}

export const useSettingsStore = create<SettingsState>((set) => ({
  settings: null,
  isLoading: false,
  error: null,

  fetchSettings: async () => {
    set({ isLoading: true, error: null });
    try {
      const data = await api.get<UserSettingsDTO>("/settings");
      set({ settings: data, isLoading: false });
      return data;
    } catch (err: any) {
      set({ error: err.message || "Failed to fetch settings.", isLoading: false });
      return null;
    }
  },

  updateSettings: async (data) => {
    set({ isLoading: true, error: null });
    try {
      const updated = await api.put<UserSettingsDTO>("/settings", data);
      set({ settings: updated, isLoading: false });
      return true;
    } catch (err: any) {
      set({ error: err.message || "Failed to update settings.", isLoading: false });
      return false;
    }
  },
}));
