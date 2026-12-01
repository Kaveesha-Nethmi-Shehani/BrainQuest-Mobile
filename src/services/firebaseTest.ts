import { auth, db } from "./firebaseConfig";
import { doc, getDocFromServer } from "firebase/firestore";

export const testFirebaseConnection = async () => {
  console.log("Firebase Project:", auth.app.options.projectId);

  try {
    await getDocFromServer(doc(db, "connectionTest", "test"));

    console.log("Firebase Firestore: Connected Successfully!");
  } catch (error: any) {
    if (error.code === "permission-denied") {
      console.log("Firebase Server: Connected!");
      console.log("Firestore rules are blocking this read.");
    } else {
      console.log("Firebase Connection Error:", error.message);
    }
  }
};