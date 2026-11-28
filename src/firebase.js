import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCmQ1HbrVitxNdypQi4s7B9ymHbPpB1ZYw",
  authDomain: "pbdreamtech-dcd18.firebaseapp.com",
  projectId: "pbdreamtech-dcd18",
  storageBucket: "pbdreamtech-dcd18.firebasestorage.app",
  messagingSenderId: "67372131374",
  appId: "1:67372131374:web:0f7751668ac17616f42bbf",
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);