import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import { getMessaging, getToken, onMessage } from 'firebase/messaging';

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD4CVAhZJsn-yfENmv_uJhLH3N0zzktYN8",
  authDomain: "neet-pg-tracker-44b59.firebaseapp.com",
  projectId: "neet-pg-tracker-44b59",
  storageBucket: "neet-pg-tracker-44b59.firebasestorage.app",
  messagingSenderId: "305136995802",
  appId: "1:305136995802:web:5db0c68d77f1d9523d04e3",
  measurementId: "G-WRDSCGSTG5"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize services
export const db = getFirestore(app);
export const auth = getAuth(app);
export const messaging = getMessaging(app);

// Request notification permission
export const requestNotificationPermission = async () => {
  try {
    const permission = await Notification.requestPermission();
    if (permission === 'granted') {
      const token = await getToken(messaging, {
        vapidKey: 'BCNK7C18PD4W3M7aRvxOE-Ok-Wzr6wZj4tkJz-cXWXoUDq5gDwQJm2yDABgZapOnH1a8MwgK9InWFYM8BUnk5mo'
      });
      console.log('FCM Token:', token);
      return token;
    }
  } catch (error) {
    console.error('Notification permission error:', error);
  }
};

// Handle foreground messages
export const onMessageListener = () =>
  new Promise((resolve) => {
    onMessage(messaging, (payload) => {
      resolve(payload);
    });
  });
