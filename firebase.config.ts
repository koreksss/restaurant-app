import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBs8f4T6rHYbK5PIwbAqTJXHBvQWWe1J60",
  authDomain: "restaurant-app-1a807.firebaseapp.com",
  projectId: "restaurant-app-1a807",
  storageBucket: "restaurant-app-1a807.firebasestorage.app",
  messagingSenderId: "881886647034",
  appId: "1:881886647034:web:f1be6757c61d111ab32f43"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);