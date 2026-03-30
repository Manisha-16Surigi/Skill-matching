// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCCq2gG37WdbcDUS5MzgjyglVdiSYbGZsI",
  authDomain: "skillswap-project-9d61c.firebaseapp.com",
  projectId: "skillswap-project-9d61c",
  storageBucket: "skillswap-project-9d61c.firebasestorage.app",
  messagingSenderId: "87239400138",
  appId: "1:87239400138:web:cda8882178a17b2a4a7233"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
const db = getFirestore(app);
export {db};