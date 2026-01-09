import React, { useEffect, useState } from 'react';
import { onMessageListener } from '../../firebase/config';
import NotificationBanner from './NotificationBanner';

const NotificationManager = () => {
  const [notification, setNotification] = useState(null);

  useEffect(() => {
    const setupNotifications = async () => {
      try {
        const payload = await onMessageListener();
        setNotification({
          type: 'info',
          message: payload.notification.body,
        });
      } catch (error) {
        console.error('Notification error:', error);
      }
    };

    setupNotifications();
  }, []);

  return (
    <NotificationBanner
      notification={notification}
      onClose={() => setNotification(null)}
    />
  );
};

export default NotificationManager;
