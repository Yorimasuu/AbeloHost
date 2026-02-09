'use client';

import { useEffect } from 'react';

import { useNotificationStore } from '@/store/notification';

import CloseButton from '../CloseButton/CloseButton';
import { NotificationType } from './model/notification';
import classes from './Notification.module.scss';

const Notification = () => {
  const { type, visible, description, hideNotification } = useNotificationStore();

  const titleMap: Record<string, string> = {
    [NotificationType.error]: 'Error',
    [NotificationType.success]: 'Success',
    [NotificationType.warning]: 'Warning',
  };

  const colorMap: Record<string, string> = {
    [NotificationType.error]: '#EE2024',
    [NotificationType.success]: '#0FA54D',
    [NotificationType.warning]: '#E49800',
  };

  useEffect(() => {
    if (visible) {
      const timer = setTimeout(() => {
        hideNotification();
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [visible, hideNotification]);

  if (!visible) return null;

  return (
    <div className={`${classes.notification_cont} ${classes[type]}`}>
      <span className={classes.text_cont}>
        <p className={classes.title} style={{ color: colorMap[type] }}>
          {titleMap[type]}
        </p>
        {description && <p className={classes.description}>{description}</p>}
      </span>
      <CloseButton
        action={hideNotification}
        className={classes.close}
        style={{
          alignSelf: description ? 'flex-start' : 'center',
        }}
      />
    </div>
  );
};

export default Notification;
