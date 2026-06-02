// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyA_jdXdDEHs3phZw3tnbzein28CVoucxLM",
  authDomain: "azurec-9ed91.firebaseapp.com",
  projectId: "azurec-9ed91",
  storageBucket: "azurec-9ed91.firebasestorage.app",
  messagingSenderId: "52542965704",
  appId: "1:52542965704:web:e42654f37bb640cbd1a2fd",
  measurementId: "G-2CYVV6X5HX"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app);