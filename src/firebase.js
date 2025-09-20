import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// 👇 Replace with your Firebase config from console
const firebaseConfig = {
  apiKey: "AIzaSyBSjrGgUNy1KelypSB6r_rsLLv2Ii89cPo",
  authDomain: "rakshak-jalnidhi-123.firebaseapp.com",
  projectId: "rakshak-jalnidhi-123",
  storageBucket: "rakshak-jalnidhi-123.appspot.com", // ✅ fixed here
  messagingSenderId: "452307912290",
  appId: "1:452307912290:web:e6eb6a4cb708c67422f33b",
  measurementId: "G-SY8XWNELNE"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Firestore + Storage
export const db = getFirestore(app);
export const storage = getStorage(app);
