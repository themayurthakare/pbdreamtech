import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBPDcs5OG4BiFaFheBE_Lollao4ZeLmkqQ",
  authDomain: "pbdreamtech-976b8.firebaseapp.com",
  projectId: "pbdreamtech-976b8",
  storageBucket: "pbdreamtech-976b8.firebasestorage.app",
  messagingSenderId: "357939064372",
  appId: "1:357939064372:web:dd07162c7c98e824e5a461",
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);