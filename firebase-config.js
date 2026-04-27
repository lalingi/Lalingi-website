// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-analytics.js";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCptXaIRXOlqFW3nqIEysa7elVYnQwxJno",
  authDomain: "lalingiwebsite.firebaseapp.com",
  projectId: "lalingiwebsite",
  storageBucket: "lalingiwebsite.firebasestorage.app",
  messagingSenderId: "961980843012",
  appId: "1:961980843012:web:7c89ffe889d6c346a8a151",
  measurementId: "G-X3XPV2G70K"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
