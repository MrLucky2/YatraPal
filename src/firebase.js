// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAQfxRGA-b29m5maJgujiMaLu8ntQdhzKg",
  authDomain: "yatrapal-c5f7f.firebaseapp.com",
  projectId: "yatrapal-c5f7f",
  storageBucket: "yatrapal-c5f7f.firebasestorage.app",
  messagingSenderId: "76518490190",
  appId: "1:76518490190:web:8d7b8d4a0d4b3bd804c31f"
};

console.log("Firebase API KEY:", firebaseConfig.apiKey);

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
