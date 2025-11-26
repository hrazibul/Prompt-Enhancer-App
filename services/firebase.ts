import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBszHJb_TkYgUHdm4535gcJxoGMW2ykt64",
  authDomain: "gen-lang-client-0892572518.firebaseapp.com",
  projectId: "gen-lang-client-0892572518",
  storageBucket: "gen-lang-client-0892572518.firebasestorage.app",
  messagingSenderId: "1067732485196",
  appId: "1:1067732485196:web:72384b4f3fabbc1485a0e9",
  measurementId: "G-GZ2ZSE2K7G"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const analytics = getAnalytics(app);