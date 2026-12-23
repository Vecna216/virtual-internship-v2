import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAUi4dVvkajJXVERbwx_bO2OooUM_ibCEI",
  authDomain: "summarist-515bf.firebaseapp.com",
  projectId: "summarist-515bf",
  storageBucket: "summarist-515bf.firebasestorage.app",
  messagingSenderId: "757330480254",
  appId: "1:757330480254:web:c34a6f2004fc1abf40dc2f"
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
export const auth = getAuth(app);
export const db = getFirestore(app);