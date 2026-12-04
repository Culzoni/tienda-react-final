import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyD7uTKXa7dYJpcZvKB5lQg9kest6-ab4jo",
  authDomain: "https://firebaseapp.com",
  projectId: "tienda-react-592e9",
  storageBucket: "tienda-react-592e9.firebasestorage.app",
  messagingSenderId: "927885202779",
  appId: "1:927885202779:web:e6719638a300c17e01767e",
  measurementId: "G-Y5QNBFCZWB"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);
