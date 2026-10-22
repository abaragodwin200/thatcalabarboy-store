import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { getAuth } from "firebase/auth";

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDjp48Z1OIzZ6BreRY6mTQ94bZqLGWS12Q",
  authDomain: "thatcalabarboystore-4da0f.firebaseapp.com",
  projectId: "thatcalabarboystore-4da0f",
  storageBucket: "thatcalabarboystore-4da0f.firebasestorage.app",
  messagingSenderId: "650087892006",
  appId: "1:650087892006:web:58dab466e27106b4f692e7",
  measurementId: "G-4Y1KW1JLWF"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getFirestore(app);
const storage = getStorage(app);
const auth = getAuth(app);



export { app, db, storage, auth };
