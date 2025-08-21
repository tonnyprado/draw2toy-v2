// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBupN862XwfqCRX87z2s2QDdELKMzZahh8",
  authDomain: "draw2toy.firebaseapp.com",
  projectId: "draw2toy",
  storageBucket: "draw2toy.firebasestorage.app",
  messagingSenderId: "404216038049",
  appId: "1:404216038049:web:c30e278be4a30c971a66e0",
  measurementId: "G-CWT5SH6PR4"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app)