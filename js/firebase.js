// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-app.js";
import { getAuth, GoogleAuthProvider } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-firestore.js";

// TODO: Replace with your actual Firebase project configuration
const firebaseConfig = {
  apiKey: "AIzaSyDcisokWUW2SSkisyeDKKM2U794FPuwIyQ",
  authDomain: "ai-279af.firebaseapp.com",
  projectId: "ai-279af",
  storageBucket: "ai-279af.firebasestorage.app",
  messagingSenderId: "538789777400",
  appId: "1:538789777400:web:58493791d45d49f8c2500d",
  measurementId: "G-W6QQ2YRBB2"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const googleProvider = new GoogleAuthProvider();
