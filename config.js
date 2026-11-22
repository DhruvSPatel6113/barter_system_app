import firebase from 'firebase';

// Secure environment configuration
// In production, populate these from your .env file or native keystore
const firebaseConfig = {
  apiKey: process.env.FIREBASE_API_KEY || 'YOUR_FIREBASE_API_KEY',
  authDomain: process.env.FIREBASE_AUTH_DOMAIN || 'your-app.firebaseapp.com',
  projectId: process.env.FIREBASE_PROJECT_ID || 'your-app-id',
  storageBucket: process.env.FIREBASE_STORAGE_BUCKET || 'your-app.appspot.com',
  messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID || '000000000000',
  appId: process.env.FIREBASE_APP_ID || '1:000000000000:web:000000000000',
};

if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}

export default firebase;
