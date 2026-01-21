import { useEffect, useState } from "react";
import {
  addDoc,
  collection,
  getDocs,
  query,
  where,
  Timestamp,
} from "firebase/firestore";
import { db } from "@/firebase";

interface WeightEntry {
  id: string;
  userId: string;
  weight: number;
  createdAt: Timestamp;
}

export function useWeights(userId: string | null) {
  const [weights, setWeights] = useState<WeightEntry[]>([]);
  const [loading, setLoading] = useState(true);

  /* ===== Derived State ===== */
  const latestWeight =
    weights.length > 0 ? weights[weights.length - 1].weight : null;

  const weightChange =
    weights.length > 1
      ? latestWeight! - weights[0].weight
      : null;

  const recentTrend = (() => {
    if (weights.length < 2) return "Not enough data";
    const diff =
      weights[weights.length - 1].weight -
      weights[weights.length - 2].weight;

    if (diff < 0) return `📉 Down ${Math.abs(diff)} kg since last entry`;
    if (diff > 0) return `📈 Up ${diff} kg since last entry`;
    return "➖ No change since last entry";
  })();

  const overallTrend = (() => {
    if (weights.length < 2) return "Not enough data";
    const lastTen = weights.length > 10 ? weights.slice(-10) : weights;
    const diff =
      lastTen[lastTen.length - 1].weight -
      lastTen[0].weight;

    if (diff < 0)
      return `📉 Down ${Math.abs(diff)} kg over last ${lastTen.length} entries`;
    if (diff > 0)
      return `📈 Up ${diff} kg over last ${lastTen.length} entries`;
    return `➖ No significant change over last ${lastTen.length} entries`;
  })();

  /* ===== Fetch ===== */
  const fetchWeights = async () => {
    if (!userId) return;
    setLoading(true);

    const q = query(
      collection(db, "weights"),
      where("userId", "==", userId)
    );

    const snap = await getDocs(q);

    const data: WeightEntry[] = snap.docs
      .map((d) => ({
        id: d.id,
        ...(d.data() as Omit<WeightEntry, "id">),
      }))
      .sort((a, b) => a.createdAt.seconds - b.createdAt.seconds);

    setWeights(data);
    setLoading(false);
  };

  /* ===== Add ===== */
  const addWeight = async (weight: number) => {
    if (!userId) return;

    await addDoc(collection(db, "weights"), {
      userId,
      weight,
      createdAt: new Date(),
    });

    fetchWeights();
  };

  useEffect(() => {
    fetchWeights();
  }, [userId]);

  return {
    weights,
    loading,
    latestWeight,
    weightChange,
    recentTrend,
    overallTrend,
    addWeight,
  };
}
