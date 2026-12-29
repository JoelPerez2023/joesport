import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js";
import {getAuth,GoogleAuthProvider,} from "https://www.gstatic.com/firebasejs/11.6.0/firebase-auth.js";

// Reemplaza estos valores por los de tu App Web en Firebase Console
const firebaseConfig = {
  apiKey: "AIzaSyDUbp0lx7BptSuibaL3kP1RKzhDcUmz8Js",
  authDomain: "joesports.firebaseapp.com",
  projectId: "joesports",
  storageBucket: "joesports.firebasestorage.app",
  messagingSenderId: "563923696280",
  appId: "1:563923696280:web:982a94f7af9cebdeb82eed",
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: "select_account" });
