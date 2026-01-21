import { View, Text, TextInput, Button } from "react-native";
import { useState } from "react";
import { auth, db } from "@/firebase";
import {
  doc,
  setDoc,
  getDocs,
  query,
  where,
  collection,
  updateDoc,
} from "firebase/firestore";
import { router } from "expo-router";

export default function CompleteProfile() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [goal, setGoal] = useState("");
  const [experience, setExperience] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSave = async () => {
    if (!auth.currentUser) return;

    if (!name || !age || !goal) {
      setError("Please fill all required fields");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const userId = auth.currentUser.uid;

      // 1️⃣ Find member document
      const q = query(
        collection(db, "members"),
        where("userId", "==", userId)
      );

      const snap = await getDocs(q);

      if (snap.empty) {
        throw new Error("Member record not found");
      }

      const memberDoc = snap.docs[0];

      // 2️⃣ Update MEMBER profile (important)
      await updateDoc(doc(db, "members", memberDoc.id), {
        "profile.name": name,
        "profile.age": Number(age),
        "profile.goal": goal,
        "profile.experience": experience,
      });

      // 3️⃣ Mark profile completed on USER (routing only)
      await updateDoc(doc(db, "users", userId), {
        profileCompleted: true,
      });

      // 4️⃣ Move into app
      router.replace("/(tabs)");
    } catch (err: any) {
      setError(err.message || "Failed to save profile");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={{ padding: 40 }}>
      <Text style={{ fontSize: 20, fontWeight: "bold", marginBottom: 20 }}>
        Complete Your Profile
      </Text>

      <TextInput
        placeholder="Name"
        value={name}
        onChangeText={setName}
        style={{ borderWidth: 1, padding: 8, marginBottom: 10 }}
      />

      <TextInput
        placeholder="Age"
        value={age}
        onChangeText={setAge}
        keyboardType="numeric"
        style={{ borderWidth: 1, padding: 8, marginBottom: 10 }}
      />

      <TextInput
        placeholder="Fitness Goal (e.g. Fat loss)"
        value={goal}
        onChangeText={setGoal}
        style={{ borderWidth: 1, padding: 8, marginBottom: 10 }}
      />

      <TextInput
        placeholder="Experience (Beginner / Intermediate / Advanced)"
        value={experience}
        onChangeText={setExperience}
        style={{ borderWidth: 1, padding: 8, marginBottom: 20 }}
      />

      {error ? (
        <Text style={{ color: "red", marginBottom: 10 }}>
          ❌ {error}
        </Text>
      ) : null}

      <Button
        title={loading ? "Saving..." : "Continue"}
        onPress={handleSave}
        disabled={loading}
      />
    </View>
  );
}
