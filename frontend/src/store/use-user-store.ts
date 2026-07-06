import { create } from "zustand";
import { api } from "@/lib/api-client";
import { UserProfileDTO } from "../../../shared/types/user";

interface UserState {
  profile: UserProfileDTO | null;
  isLoading: boolean;
  error: string | null;
  fetchProfile: () => Promise<UserProfileDTO | null>;
  updateProfile: (data: Partial<Omit<UserProfileDTO, "id" | "userId">>) => Promise<boolean>;
  uploadAvatar: (file: File) => Promise<boolean>;
}

export const useUserStore = create<UserState>((set, get) => ({
  profile: null,
  isLoading: false,
  error: null,

  fetchProfile: async () => {
    set({ isLoading: true, error: null });
    try {
      const data = await api.get<UserProfileDTO>("/profile");
      set({ profile: data, isLoading: false });
      return data;
    } catch (err: any) {
      set({ error: err.message || "Failed to fetch profile data.", isLoading: false });
      return null;
    }
  },

  updateProfile: async (data) => {
    set({ isLoading: true, error: null });
    try {
      const updated = await api.put<UserProfileDTO>("/profile", data);
      set({ profile: updated, isLoading: false });
      return true;
    } catch (err: any) {
      set({ error: err.message || "Failed to update profile data.", isLoading: false });
      return false;
    }
  },

  uploadAvatar: async (file) => {
    set({ isLoading: true, error: null });
    try {
      const formData = new FormData();
      formData.append("file", file);

      const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api/v1";
      const token = localStorage.getItem("aegis_access_token");

      // Custom fetch for multipart form upload
      const response = await fetch(`${API_BASE_URL}/profile/avatar`, {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${token}`,
        },
        body: formData,
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.detail || "Failed to upload profile picture");
      }

      const updatedProfile = await response.json();
      set({ profile: updatedProfile, isLoading: false });
      return true;
    } catch (err: any) {
      set({ error: err.message || "Avatar upload failed.", isLoading: false });
      return false;
    }
  },
}));
