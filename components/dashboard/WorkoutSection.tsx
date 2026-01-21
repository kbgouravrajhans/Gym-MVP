import { useWorkouts } from "@/hooks/useWorkouts";
import { useState } from "react";
import { Button, Text, TextInput, View } from "react-native";

interface Props {
  userId: string;
}

export default function WorkoutSection({ userId }: Props) {
  const { workouts, addWorkout, loading } = useWorkouts(userId);

  const [exercise, setExercise] = useState("");
  const [sets, setSets] = useState("");
  const [reps, setReps] = useState("");
  const [weight, setWeight] = useState("");

  return (
    <View style={{ marginTop: 30 }}>
      <Text style={{ fontWeight: "bold" }}>Log Workout</Text>

      <TextInput placeholder="Exercise" value={exercise} onChangeText={setExercise} />
      <TextInput placeholder="Sets" value={sets} onChangeText={setSets} keyboardType="numeric" />
      <TextInput placeholder="Reps" value={reps} onChangeText={setReps} keyboardType="numeric" />
      <TextInput placeholder="Weight (kg)" value={weight} onChangeText={setWeight} keyboardType="numeric" />

      <Button
        title="Save Workout"
        onPress={() => {
          addWorkout(exercise, Number(sets), Number(reps), Number(weight));
          setExercise(""); setSets(""); setReps(""); setWeight("");
        }}
      />

      <Text style={{ marginTop: 15, fontWeight: "bold" }}>
        Workout History
      </Text>

      {loading && <Text>Loading...</Text>}

      {workouts.map((w) => (
        <Text key={w.id}>
          {w.exercise} — {w.sets}×{w.reps} @ {w.weight}kg
        </Text>
      ))}
    </View>
  );
}
