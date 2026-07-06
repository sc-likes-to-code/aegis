import { create } from "zustand";
import { api } from "@/lib/api-client";

export interface NotificationItem {
  id: string;
  userId: string;
  title: string;
  message: string;
  severity: "info" | "warning" | "critical" | "success";
  is_read: boolean;
  created_at: string;
}

interface NotificationState {
  notifications: NotificationItem[];
  unreadCount: number;
  isLoading: boolean;
  error: string | null;
  fetchNotifications: () => Promise<NotificationItem[]>;
  markAsRead: (id: string) => Promise<boolean>;
  markAllAsRead: () => Promise<boolean>;
}

export const useNotificationStore = create<NotificationState>((set, get) => ({
  notifications: [],
  unreadCount: 0,
  isLoading: false,
  error: null,

  fetchNotifications: async () => {
    set({ isLoading: true, error: null });
    try {
      const data = await api.get<NotificationItem[]>("/notifications");
      const unread = data.filter((n) => !n.is_read).length;
      set({ notifications: data, unreadCount: unread, isLoading: false });
      return data;
    } catch (err: any) {
      set({ error: err.message || "Failed to fetch notifications.", isLoading: false });
      return [];
    }
  },

  markAsRead: async (id) => {
    try {
      const updated = await api.post<NotificationItem>(`/notifications/${id}/read`);
      const currentNotifs = get().notifications.map((n) => (n.id === id ? updated : n));
      const unread = currentNotifs.filter((n) => !n.is_read).length;
      set({ notifications: currentNotifs, unreadCount: unread });
      return true;
    } catch (err: any) {
      set({ error: err.message || "Failed to mark notification as read." });
      return false;
    }
  },

  markAllAsRead: async () => {
    set({ isLoading: true });
    try {
      const data = await api.post<NotificationItem[]>("/notifications/read-all");
      set({ notifications: data, unreadCount: 0, isLoading: false });
      return true;
    } catch (err: any) {
      set({ error: err.message || "Failed to clear notifications.", isLoading: false });
      return false;
    }
  },
}));
