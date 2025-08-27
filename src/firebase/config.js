// src/firebase/config.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// ⬇️ Replace these with your real values from Firebase Console
export const firebaseConfig = {
  apiKey: "AIzaSyA2Jip7Pop8il7cXDQZK58PoL6CHi0UPTs",
  authDomain: "student-rms-be686.firebaseapp.com",
  projectId: "student-rms-be686",
  storageBucket: "student-rms-be686.firebasestorage.app",
  messagingSenderId: "943918932954",
  appId: "1:943918932954:web:66fbcf1a5e598718d796e3",
  measurementId: "G-RWC8SCEJW6"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);