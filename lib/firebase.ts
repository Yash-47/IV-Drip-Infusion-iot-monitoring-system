import { initializeApp, getApps, getApp } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyCUXu_VQSng1yf3EFtZYQlHTj9crYsvS8k",
  authDomain: "dummy-testing-2d6b4.firebaseapp.com",
  databaseURL: "https://dummy-testing-2d6b4-default-rtdb.firebaseio.com",
  projectId: "dummy-testing-2d6b4",
  storageBucket: "dummy-testing-2d6b4.firebasestorage.app",
  messagingSenderId: "1031544015294",
  appId: "1:1031544015294:web:c550b856232736fd44d1ef",
  measurementId: "G-F514SM06XR"
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
export const db = getDatabase(app);
