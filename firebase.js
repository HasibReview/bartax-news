import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBz79HEyRCvrFSlCS8exwjh_dk_rp_Dp1Q",
  authDomain: "bartax-48791.firebaseapp.com",
  projectId: "bartax-48791",
  storageBucket: "bartax-48791.firebasestorage.app",
  messagingSenderId: "212699242782",
  appId: "1:212699242782:web:895f4c085ca6e87511a90f"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
