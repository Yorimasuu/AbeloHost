import { create } from 'zustand';

import { NotificationType } from '@/shared/ui/Notification/model/notification';

interface NotificationState {
  type: NotificationType;
  description: string;
  visible: boolean;

  setType: (type: NotificationType) => void;
  setDescription: (description: string) => void;
  setVisible: (visible: boolean) => void;

  showNotification: (type: NotificationType, description: string) => void;
  showError: (description: string) => void;
  showSuccess: (description: string) => void;
  showWarning: (description: string) => void;
  hideNotification: () => void;
  clearNotification: () => void;
}

export const useNotificationStore = create<NotificationState>((set) => ({
  type: NotificationType.error,
  description: '',
  visible: false,

  setType: (type) => set({ type }),
  setDescription: (description) => set({ description }),
  setVisible: (visible) => set({ visible }),

  showNotification: (type, description) =>
    set({
      type,
      description,
      visible: true,
    }),

  showError: (description) =>
    set({
      type: NotificationType.error,
      description,
      visible: true,
    }),

  showSuccess: (description) =>
    set({
      type: NotificationType.success,
      description,
      visible: true,
    }),

  showWarning: (description) =>
    set({
      type: NotificationType.warning,
      description,
      visible: true,
    }),

  hideNotification: () => set({ visible: false }),

  clearNotification: () =>
    set({
      type: NotificationType.error,
      description: '',
      visible: false,
    }),
}));
