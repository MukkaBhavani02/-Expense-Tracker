importScripts('https://www.gstatic.com/firebasejs/10.8.1/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.8.1/firebase-messaging-compat.js');

// Firebase Configuration
firebase.initializeApp({
    apiKey: "AIzaSyCLfgyg-2KIOfK57ujN5altUa8B5YN2fJM",
    authDomain: "expensetracker-31193.firebaseapp.com",
    projectId: "expensetracker-31193",
    storageBucket: "expensetracker-31193.firebasestorage.app",
    messagingSenderId: "23205363490",
    appId: "1:23205363490:web:3e7828776a84b99f85af7b"
  
});

// Initialize Firebase Messaging
const messaging = firebase.messaging();

// Handle Background Push Notifications
messaging.onBackgroundMessage((payload) => {
  console.log('Received background message: ', payload);
  self.registration.showNotification(payload.notification.title, {
    body: payload.notification.body,
    icon: '/assets/icons/budget-alert.png'
  });
});
