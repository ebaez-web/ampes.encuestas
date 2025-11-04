// src/firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBEue7x1_9kpuwN1r8xOSA2t3uS685WLPQ",
  authDomain: "encuesta-ampes.firebaseapp.com",
  projectId: "encuesta-ampes",
  storageBucket: "encuesta-ampes.firebasestorage.app",
  messagingSenderId: "550898951593",
  appId: "1:550898951593:web:5ed2b118885ca145ded0b8",
  measurementId: "G-ZC412L92VN",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore
export const db = getFirestore(app);

// Initialize Auth (para el admin después)
export const auth = getAuth(app);

export default app;
