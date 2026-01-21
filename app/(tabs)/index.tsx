import { useEffect, useState } from "react";
import {
  View,
  Text,
  Button,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "../../firebase";

import AuthForm from "@/components/auth/AuthForm";
import ProgressSummary from "@/components/dashboard/ProgressSummary";
import WeightSection from "@/components/dashboard/WeightSection";
import WorkoutSection from "@/components/dashboard/WorkoutSection";

import { useWeights } from "@/hooks/useWeights";
import { useWorkouts } from "@/hooks/useWorkouts";

export default function HomeScreen() {
  /* ================= AUTH ================= */
  const [user, setUser] = useState<any>(null);
  const [authChecked, setAuthChecked] = useState(false);

  /* ================= AUTH LISTENER ================= */
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setAuthChecked(true);
    });
    return unsub;
  }, []);

  /* ================= HOOKS ================= */
  const {
    latestWeight,
    weightChange,
    recentTrend,
    overallTrend,
  } = useWeights(user?.uid ?? null);

  const {
    workoutsThisWeek,
    weeklyWorkoutCount,
    lastWorkoutDate,
    currentStreak,
    daysSinceLastWorkout,
  } = useWorkouts(user?.uid ?? null);

  const WEEKLY_GOAL = 5;

  /* ================= UI ================= */
  if (!authChecked) return <Text>Loading...</Text>;

  if (!user) {
    return <AuthForm />;
  }

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView contentContainerStyle={{ padding: 40 }}>
        <Text style={{ fontSize: 20, fontWeight: "bold" }}>
          Welcome 👋
        </Text>

        <ProgressSummary
          currentStreak={currentStreak}
          daysSinceLastWorkout={daysSinceLastWorkout}
          weeklyWorkoutCount={weeklyWorkoutCount}
          weeklyGoal={WEEKLY_GOAL}
          workoutsThisWeek={workoutsThisWeek}
          lastWorkoutDate={lastWorkoutDate}
          latestWeight={latestWeight}
          weightChange={weightChange}
          recentWeightTrend={recentTrend}
          overallWeightTrend={overallTrend}
        />

        <WeightSection userId={user.uid} />
        <WorkoutSection userId={user.uid} />

        <Button
          title="Logout"
          color="red"
          onPress={() => signOut(auth)}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
