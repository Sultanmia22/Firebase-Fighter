// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDyhqGqVUwZELEf_bPD-MQupwBQbzKBIxU",
  authDomain: "fir-fighter-da21c.firebaseapp.com",
  projectId: "fir-fighter-da21c",
  storageBucket: "fir-fighter-da21c.firebasestorage.app",
  messagingSenderId: "260040962901",
  appId: "1:260040962901:web:99bd8fd5e93700deb335dc"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);