import { useEffect, useState } from "react";
import { addDoc, collection, getDocs, query, where } from "firebase/firestore";
import { db } from "@/firebase";

export function useWorkouts(userId: string | null) {
  const [workouts, setWorkouts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  /* ===== Derived State ===== */
  const workoutsThisWeek = (() => {
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);

    return workouts.filter(
      (w) => new Date(w.createdAt.seconds * 1000) >= weekAgo
    ).length;
  })();

  const weeklyWorkoutCount = (() => {
    const start = new Date();
    start.setDate(start.getDate() - start.getDay());
    start.setHours(0, 0, 0, 0);

    return workouts.filter(
      (w) => new Date(w.createdAt.seconds * 1000) >= start
    ).length;
  })();

  const lastWorkoutDate =
    workouts.length > 0
      ? new Date(
          workouts.sort(
            (a, b) => b.createdAt.seconds - a.createdAt.seconds
          )[0].createdAt.seconds * 1000
        )
      : null;

  const { currentStreak, daysSinceLastWorkout } = (() => {
    if (workouts.length === 0) {
      return { currentStreak: 0, daysSinceLastWorkout: null };
    }

    const dates = Array.from(
      new Set(
        workouts.map((w) =>
          new Date(w.createdAt.seconds * 1000)
            .toISOString()
            .split("T")[0]
        )
      )
    ).sort().reverse();

    const daysSince =
      Math.floor(
        (Date.now() - new Date(dates[0]).getTime()) / 86400000
      );

    let streak = 0;
    let check = new Date();

    for (const d of dates) {
      const diff =
        (check.setHours(0, 0, 0, 0) -
          new Date(d).setHours(0, 0, 0, 0)) / 86400000;

      if (diff === 0 || diff === 1) {
        streak++;
        check = new Date(d);
      } else break;
    }

    return { currentStreak: streak, daysSinceLastWorkout: daysSince };
  })();

  /* ===== Fetch ===== */
  const fetchWorkouts = async () => {
    if (!userId) return;
    setLoading(true);

    const q = query(
      collection(db, "workouts"),
      where("userId", "==", userId)
    );

    const snap = await getDocs(q);
    setWorkouts(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    setLoading(false);
  };

  /* ===== Add ===== */
  const addWorkout = async (
    exercise: string,
    sets: number,
    reps: number,
    weight: number
  ) => {
    if (!userId) return;

    await addDoc(collection(db, "workouts"), {
      userId,
      exercise,
      sets,
      reps,
      weight,
      createdAt: new Date(),
    });

    fetchWorkouts();
  };

  useEffect(() => {
    fetchWorkouts();
  }, [userId]);

  return {
    workouts,
    loading,
    workoutsThisWeek,
    weeklyWorkoutCount,
    lastWorkoutDate,
    currentStreak,
    daysSinceLastWorkout,
    addWorkout,
  };
}
