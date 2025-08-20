// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyABMNaTuVifSjZvGdKGGNFbXdC3MFL-6EE",
  authDomain: "lmswebapp-synapslogic.firebaseapp.com",
  projectId: "lmswebapp-synapslogic",
  storageBucket: "lmswebapp-synapslogic.firebasestorage.app",
  messagingSenderId: "117046623268",
  appId: "1:117046623268:web:5eb47a88eff34ab1e9acb1"
};

// Initialize Firebase
const app = firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.firestore();

// Export the initialized services
export { auth, db, app };