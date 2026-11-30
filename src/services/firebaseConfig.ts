import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAldsTIFRiJ_og4Lr7SsU3HhC2f88iF4Bg",
  authDomain: "brainquest-5c06e.firebaseapp.com",
  projectId: "brainquest-5c06e",
  storageBucket: "brainquest-5c06e.firebasestorage.app",
  messagingSenderId: "588819602233",
  appId: "1:588819602233:web:dd8d5c9b89b138753a66e",
};

const app = getApps().length === 0
  ? initializeApp(firebaseConfig)
  : getApp();

export const auth = getAuth(app);
export const db = getFirestore(app);