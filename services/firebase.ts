import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyD4wdtwTEd-JmxnKk5tylO0XmD40nXXjnw",
  authDomain: "unied-c2058.firebaseapp.com",
  projectId: "unied-c2058",
  storageBucket: "unied-c2058.firebasestorage.app",
  messagingSenderId: "621120974771",
  appId: "1:621120974771:web:21ad837cf1e8695e9965c6",
  measurementId: "G-EH1DV5XT8N"
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

export const db = getFirestore(app);
export const auth = getAuth(app);
