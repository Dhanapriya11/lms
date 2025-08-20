// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyABMNaTuVifSjZvGdKGGNFbXdC3MFL-6EE",
  authDomain: "lmswebapp-synapslogic.firebaseapp.com",
  projectId: "lmswebapp-synapslogic",
  storageBucket: "lmswebapp-synapslogic.firebasestorage.app",
  messagingSenderId: "117046623268",
  appId: "1:117046623268:web:5eb47a88eff34ab1e9acb1"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;