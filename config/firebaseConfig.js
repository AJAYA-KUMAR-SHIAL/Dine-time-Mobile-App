// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
import {getFirestore} from "firebase/firestore"
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBYeR4V4ZyyjO7mKddH0hBPZdMrNUqOBI8",
  authDomain: "dine-time-1f9f8.firebaseapp.com",
  projectId: "dine-time-1f9f8",
  storageBucket: "dine-time-1f9f8.firebasestorage.app",
  messagingSenderId: "222548626573",
  appId: "1:222548626573:web:d5ecbc7266b8af19a826c4",
  measurementId: "G-W68LHW1F6R"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);