import { db, auth } from "./firebase";
import { collection, addDoc, getDocs } from "firebase/firestore";

export const addApplication = async (data) => {

  const user = auth.currentUser;

  if (!user) throw new Error("Not authenticated");

  const ref = collection(db, "users", user.uid, "applications");

  await addDoc(ref, {
    ...data,
    createdAt: new Date()
  });
};

export const getApplications = async () => {

  const user = auth.currentUser;

  if (!user) throw new Error("Not authenticated");

  const ref = collection(db, "users", user.uid, "applications");

  const snapshot = await getDocs(ref);

  return snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  }));
};
