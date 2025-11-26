// firebase.js

import { initializeApp } from "firebase/app";
import { 
  getAuth, 
  GoogleAuthProvider, 
  signInWithPopup 
} from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBmZ-6DlRRIavPX1l7Ji2StmD27el-t8TI",
  authDomain: "recipeshare-9b244.firebaseapp.com",
  projectId: "recipeshare-9b244",
  storageBucket: "recipeshare-9b244.firebasestorage.app",
  messagingSenderId: "658381977146",
  appId: "1:658381977146:web:0dbc51e553f2e489b36703"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Auth
export const auth = getAuth(app);

// Google Provider
export const googleProvider = new GoogleAuthProvider();

// Function for Google Sign-In
export const signInWithGoogle = () => signInWithPopup(auth, googleProvider);

export default app;
