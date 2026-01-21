import { useEffect, useState } from "react";
import { onAuthStateChanged, User } from "firebase/auth";
import { doc, onSnapshot } from "firebase/firestore";
import { auth, db } from "@/firebase";

interface UserData {
  profileCompleted: any;
  gymId?: string;
}

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [userData, setUserData] = useState<UserData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubAuth = onAuthStateChanged(auth, (u) => {
      setUser(u);

      if (!u) {
        setUserData(null);
        setLoading(false);
        return;
      }

      // 🔥 REAL-TIME listener
      const unsubUser = onSnapshot(
        doc(db, "users", u.uid),
        (snap) => {
          setUserData(snap.exists() ? (snap.data() as UserData) : null);
          setLoading(false);
        }
      );

      return () => unsubUser();
    });

    return () => unsubAuth();
  }, []);

  return { user, userData, loading };
}
