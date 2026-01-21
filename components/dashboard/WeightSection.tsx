import { View, Text, TextInput, Button } from "react-native";
import { useState } from "react";
import { useWeights } from "@/hooks/useWeights";
import WeightChart from "./WeightChart";


interface Props {
  userId: string;
}

export default function WeightSection({ userId }: Props) {
  const [input, setInput] = useState("");
  const { weights, addWeight, loading } = useWeights(userId);

  return (
    <View style={{ marginTop: 20 }}>
      <Text style={{ fontWeight: "bold" }}>Log Weight</Text>

      <TextInput
        value={input}
        onChangeText={setInput}
        keyboardType="numeric"
        placeholder="Enter weight (kg)"
        style={{ borderWidth: 1, padding: 8, marginTop: 8 }}
      />

      <Button
        title="Save Weight"
        onPress={() => {
          addWeight(Number(input));
          setInput("");
        }}
      />

      <Text style={{ marginTop: 15, fontWeight: "bold" }}>
        Weight History
      </Text>
        
        <WeightChart data={weights} />

      {loading && <Text>Loading...</Text>}

      {[...weights].reverse().map((w) => (
        <Text key={w.id}>{w.weight} kg</Text>
      ))}
    </View>
  );
}
