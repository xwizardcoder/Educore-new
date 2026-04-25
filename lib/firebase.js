import { initializeApp } from "firebase/app";
import { getAnalytics, isSupported } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCr-57Zp8YR_4Pqk2qodmwuXn-xLmamj0o",
  authDomain: "educore-fd986.firebaseapp.com",
  databaseURL: "https://educore-fd986-default-rtdb.firebaseio.com",
  projectId: "educore-fd986",
  storageBucket: "educore-fd986.firebasestorage.app",
  messagingSenderId: "890743330544",
  appId: "1:890743330544:web:12b6dfee2cdd8d9439d435",
  measurementId: "G-Y0B958DKXS"
};

const app = initializeApp(firebaseConfig);

let analytics;
if (typeof window !== "undefined") {
  isSupported().then((yes) => {
    if (yes) analytics = getAnalytics(app);
  });
}

export const auth = getAuth(app);
export const db = getFirestore(app); 