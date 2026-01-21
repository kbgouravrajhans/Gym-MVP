import {
  collection,
  getDocs,
  query,
  where,
  addDoc,
  Timestamp,
  doc,
  setDoc,
} from "firebase/firestore";
import { db } from "@/firebase";

export async function joinGymWithCode(
  userId: string,
  joinCode: string
) {
  const q = query(
    collection(db, "gyms"),
    where("joinCode", "==", joinCode)
  );

  const snap = await getDocs(q);

  if (snap.empty) {
    throw new Error("Invalid join code");
  }

  const gymDoc = snap.docs[0];
  const gymId = gymDoc.id;

  // Create member entry
  await addDoc(collection(db, "members"), {
    userId,
    gymId,
    joinedAt: Timestamp.now(),
    active: true,
  // 🧠 Member profile (editable later)
  profile: {
    name: "",
    age: null,
    gender: "",
    goal: "",
  },
});

  // Attach gymId to user
  await setDoc(
  doc(db, "users", userId),
  {
    gymId,
    profileCompleted: false,
  },
  { merge: true }
);


  return gymId;
}
