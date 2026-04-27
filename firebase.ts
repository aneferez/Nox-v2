import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBiQ-IduaMJSzkOGs3gB6Wh9RGUly4_EuY",
  authDomain: "nox-742ea.firebaseapp.com",
  projectId: "nox-742ea",
  storageBucket: "nox-742ea.firebasestorage.app",
  messagingSenderId: "104991202309",
  appId: "1:104991202309:web:25b2f03cc83af24cb9106c",
  measurementId: "G-4T4VLM9EDP"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

// ✅ CRITICAL FIX: Export provider for compatibility with auth.ts
export const provider = googleProvider;

googleProvider.setCustomParameters({
  prompt: "select_account",
});