import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth, setPersistence, browserSessionPersistence } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAAMUTy2HsagLJIxQ2KrEiXctdOLJQ5QgU",
  authDomain: "daktars-b77fc.firebaseapp.com",
  projectId: "daktars-b77fc"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);

export const auth = getAuth(app);

// ✅ IMPORTANT: Session-only login (logout when tab closes)
setPersistence(auth, browserSessionPersistence)
  .then(() => {
    console.log("✅ Session persistence enabled");
  })
  .catch((error) => {
    console.error("❌ Persistence error:", error);
  });