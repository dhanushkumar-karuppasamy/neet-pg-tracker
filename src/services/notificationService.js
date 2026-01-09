import { getToken, onMessage } from 'firebase/messaging';
import { messaging } from '../firebase/config';

// Request notification permission and get FCM token
export const requestNotificationPermission = async () => {
  try {
    const permission = await Notification.requestPermission();
    
    if (permission === 'granted') {
      console.log('Notification permission granted');
      
      // Get FCM token
      const token = await getToken(messaging, {
        vapidKey: 'BCNK7C18PD4W3M7aRvxOE-Ok-Wzr6wZj4tkJz-cXWXoUDq5gDwQJm2yDABgZapOnH1a8MwgK9InWFYM8BUnk5mo'
      });
      console.log('FCM Token:', token);
      return token;
    } else {
      console.log('Notification permission denied');
      return null;
    }
  } catch (error) {
    console.error('Error requesting notification permission:', error);
    return null;
  }
};

// Show browser notification
export const showNotification = (title, body, icon = '/logo192.png') => {
  if ('Notification' in window && Notification.permission === 'granted') {
    new Notification(title, {
      body,
      icon,
      badge: icon,
      vibrate: [200, 100, 200]
    });
  }
};

// Listen for foreground messages
export const onMessageListener = () =>
  new Promise((resolve) => {
    onMessage(messaging, (payload) => {
      console.log('Foreground message received:', payload);
      resolve(payload);
    });
  });

// Schedule block start notification
export const scheduleBlockNotification = (blockName, startTime) => {
  const now = new Date();
  const [hours, minutes] = startTime.split(':');
  const blockTime = new Date();
  blockTime.setHours(parseInt(hours), parseInt(minutes), 0);
  
  const timeUntilBlock = blockTime - now;
  
  if (timeUntilBlock > 0 && timeUntilBlock < 24 * 60 * 60 * 1000) {
    setTimeout(() => {
      showNotification(
        `Time to Start: ${blockName}`,
        `Your ${blockName} block is starting now!`,
        '/logo192.png'
      );
    }, timeUntilBlock);
  }
};

// Show revision reminder
export const showRevisionReminder = (topic) => {
  showNotification(
    'Revision Reminder 📚',
    `Time to revise:  ${topic}`,
    '/logo192.png'
  );
};