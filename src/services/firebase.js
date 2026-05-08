import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getAnalytics, logEvent } from "firebase/analytics";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const analytics = typeof window !== 'undefined' ? getAnalytics(app) : null;

export const logSearch = (destination) => {
  if (analytics) {
    console.log("Logging Analytics Event: search_destination", destination);
    logEvent(analytics, 'search_destination', {
      destination_name: destination,
      timestamp: new Date().toISOString()
    });
  } else {
    console.warn("Analytics not initialized. Check your VITE_FIREBASE_MEASUREMENT_ID.");
  }
};

export const logTripGeneration = (destination, vibe) => {
  if (analytics) {
    console.log("Logging Analytics Event: generate_trip", destination);
    logEvent(analytics, 'generate_trip', {
      destination: destination,
      vibe: vibe
    });
  }
};

export default app;
