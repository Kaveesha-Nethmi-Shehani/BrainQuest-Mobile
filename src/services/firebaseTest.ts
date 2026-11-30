import { auth, db } from "./firebaseConfig";

import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

export const testFirebaseConnection = () => {
  console.log("Firebase Auth Connected:", auth instanceof getAuth().constructor);
  console.log("Firebase Firestore Connected:", db instanceof getFirestore().constructor);
};