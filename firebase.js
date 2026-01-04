import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { initializeAuth, getReactNativePersistence, getAuth } from "firebase/auth";
import AsyncStorage from "@react-native-async-storage/async-storage";
const firebaseConfig = {
  apiKey: "AIzaSyD5K_JRY5HALF6-G47P3K6bhU4AXBIGI2I",
  authDomain: "taniltsuulga0910.firebaseapp.com",
  projectId: "taniltsuulga0910",
  storageBucket: "taniltsuulga0910.firebasestorage.app",
  messagingSenderId: "443902333992",
  appId: "1:443902333992:web:579462a066d0477df7911d"
};
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export let auth;
try {
  auth = initializeAuth(app, {
    persistence: getReactNativePersistence(AsyncStorage),
  });
} catch (err) {
  if (err.code === "auth/already-initialized") {
    auth = getAuth(app);
  } else {
    throw err;
  }
}
