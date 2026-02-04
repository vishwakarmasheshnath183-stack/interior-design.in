// Firebase Import (Module Based)
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyAgv7o78jUjaNcY_VHojmZQUUsoecvyffs",
  authDomain: "sheshnath-interior-design.firebaseapp.com",
  projectId: "sheshnath-interior-design",
  storageBucket: "sheshnath-interior-design.firebasestorage.app",
  messagingSenderId: "892563236863",
  appId: "1:892563236863:web:9597977e43d2f3d290e9ca"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
