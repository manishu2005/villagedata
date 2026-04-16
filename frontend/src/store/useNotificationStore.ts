// store/useNotificationStore.ts
import { create } from 'zustand';

interface Notification {
  id: string;
  message: string;
  type: 'info' | 'success';
}

interface NotificationState {
  notifications: Notification[];
  addNotification: (note: Notification) => void;
  clearNotifications: () => void;
}

export const useNotificationStore = create<NotificationState>((set) => ({
  notifications: [],
  addNotification: (note: Notification) => set((state: NotificationState) => ({ 
    notifications: [note, ...state.notifications] 
  })),
  clearNotifications: () => set({ notifications: [] }),
}));