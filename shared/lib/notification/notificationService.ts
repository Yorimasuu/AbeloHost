import { useNotificationStore } from '@/store/notification';

import { NotificationType } from '@/shared/ui/Notification/model/notification';

export class NotificationService {
  static showError(message: string) {
    useNotificationStore.getState().showNotification(NotificationType.error, message);
  }

  static showSuccess(message: string) {
    useNotificationStore.getState().showNotification(NotificationType.success, message);
  }

  static showWarning(message: string) {
    useNotificationStore.getState().showNotification(NotificationType.warning, message);
  }

  static hide() {
    useNotificationStore.getState().hideNotification();
  }
}
