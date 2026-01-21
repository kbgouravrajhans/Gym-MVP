import { View, Text } from "react-native";

interface Props {
  currentStreak: number;
  daysSinceLastWorkout: number | null;
  weeklyWorkoutCount: number;
  weeklyGoal: number;
  recentWeightTrend: string;
  overallWeightTrend: string;
  latestWeight: number | null;
  weightChange: number | null;
  workoutsThisWeek: number;
  lastWorkoutDate: Date | null;
}

export default function ProgressSummary({
  currentStreak,
  daysSinceLastWorkout,
  weeklyWorkoutCount,
  weeklyGoal,
  recentWeightTrend,
  overallWeightTrend,
  latestWeight,
  weightChange,
  workoutsThisWeek,
  lastWorkoutDate,
}: Props) {
  return (
    <View
      style={{
        marginTop: 20,
        padding: 15,
        borderWidth: 1,
        borderRadius: 8,
      }}
    >
      <Text style={{ fontSize: 16, fontWeight: "bold" }}>
        Progress Summary
      </Text>

      <Text style={{ marginTop: 5 }}>
        🔥 Current Streak: {currentStreak} day
        {currentStreak === 1 ? "" : "s"}
      </Text>

      <Text>
        {daysSinceLastWorkout === null
          ? "No workouts yet"
          : daysSinceLastWorkout === 0
          ? "💪 You worked out today!"
          : daysSinceLastWorkout <= 2
          ? `⏱️ Last workout: ${daysSinceLastWorkout} day(s) ago`
          : `😬 No workout in ${daysSinceLastWorkout} days`}
      </Text>

      <View style={{ marginTop: 10 }}>
        <Text>
          🎯 Weekly Goal: {weeklyWorkoutCount}/{weeklyGoal}
        </Text>

        <View
          style={{
            height: 10,
            width: "100%",
            backgroundColor: "#ddd",
            borderRadius: 5,
            marginTop: 5,
          }}
        >
          <View
            style={{
              height: "100%",
              width: `${Math.min(
                (weeklyWorkoutCount / weeklyGoal) * 100,
                100
              )}%`,
              backgroundColor: "#4CAF50",
              borderRadius: 5,
            }}
          />
        </View>
      </View>

      <Text style={{ marginTop: 10 }}>
        ⚡ Recent Trend: {recentWeightTrend}
      </Text>

      <Text style={{ marginTop: 4 }}>
        📊 Overall Trend: {overallWeightTrend}
      </Text>

      <Text style={{ marginTop: 10 }}>
        Latest Weight:{" "}
        {latestWeight !== null ? `${latestWeight} kg` : "-"}
      </Text>

      <Text>
        Weight Change:{" "}
        {weightChange !== null
          ? `${weightChange > 0 ? "+" : ""}${weightChange} kg`
          : "-"}
      </Text>

      <Text>Workouts This Week: {workoutsThisWeek}</Text>

      <Text>
        Last Workout:{" "}
        {lastWorkoutDate
          ? lastWorkoutDate.toDateString()
          : "-"}
      </Text>
    </View>
  );
}
