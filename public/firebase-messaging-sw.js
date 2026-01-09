/* eslint-disable no-undef */
// Firebase Cloud Messaging Service Worker
importScripts('https://www.gstatic.com/firebasejs/9.0.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/9.0.0/firebase-messaging-compat.js');

// Initialize Firebase in the service worker
firebase.initializeApp({
  apiKey: "AIzaSyD4CVAhZJsn-yfENmv_uJhLH3N0zzktYN8",
  authDomain: "neet-pg-tracker-44b59.firebaseapp.com",
  projectId: "neet-pg-tracker-44b59",
  storageBucket: "neet-pg-tracker-44b59.firebasestorage.app",
  messagingSenderId: "305136995802",
  appId: "1:305136995802:web:5db0c68d77f1d9523d04e3"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  console.log('Received background message:', payload);
  
  const notificationTitle = payload.notification.title;
  const notificationOptions = {
    body: payload.notification.body,
    icon: '/logo192.png',
  };

  // eslint-disable-next-line no-restricted-globals
  self.registration.showNotification(notificationTitle, notificationOptions);
});
