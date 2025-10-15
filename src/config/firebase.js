// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
import {getFirestore} from "firebase/firestore"
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBGvuW4YW7fnEJDAcS2qw0WQ55xfQEg3Vs",
  authDomain: "vite-contacts-87c77.firebaseapp.com",
  projectId: "vite-contacts-87c77",
  storageBucket: "vite-contacts-87c77.firebasestorage.app",
  messagingSenderId: "925752122607",
  appId: "1:925752122607:web:fb4ab1dd30f1dac9910f1a",
  measurementId: "G-PE8WC20RQE"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app)
