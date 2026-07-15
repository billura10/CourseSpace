import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyB8AGlIahaz8IfZ6X3nVgXu2tTCFnl7aRg",
  authDomain: "coursesplace-9fe2d.firebaseapp.com",
  projectId: "coursesplace-9fe2d",
  storageBucket: "coursesplace-9fe2d.firebasestorage.app",
  messagingSenderId: "909322360937",
  appId: "1:909322360937:web:56aa1de433711ffe606af8",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();