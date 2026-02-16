import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// 👇 paste YOUR firebase config here
const firebaseConfig = {
  apiKey: "AIzaSyDF0AYbZGnYCY5qNNs9PKlO5IQCy4Qsb0w",
  authDomain: "job-application-tracker-4a9a0.firebaseapp.com",
  projectId: "job-application-tracker-4a9a0",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
