// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.15.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/9.15.0/firebase-auth.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/9.15.0/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyA-lHiT9-Ma7h0OxbcGLbEDFSZxbEvZwLE",
  authDomain: "autenticacao-firebase-96560.firebaseapp.com",
  projectId: "autenticacao-firebase-96560",
  storageBucket: "autenticacao-firebase-96560.firebasestorage.app",
  messagingSenderId: "1076585028545",
  appId: "1:1076585028545:web:5e75701bc9156d0efe6d40"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const database = getDatabase(app);

export { auth, database };
