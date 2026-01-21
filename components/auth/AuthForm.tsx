import { View, Text, TextInput, Button } from "react-native";
import { useState } from "react";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { auth, db } from "@/firebase";
import { doc, setDoc } from "firebase/firestore";
import { router } from "expo-router";

export default function AuthForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const signup = async () => {
    try {
      const cred = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      // ✅ CREATE USER IN FIRESTORE
      await setDoc(doc(db, "users", cred.user.uid), {
        role: "member",      // important for future logic
        gymId: null,         // not joined yet
        createdAt: new Date(),
      });

      // ✅ REDIRECT TO JOIN GYM
      router.replace("/(auth)/join-gym");
    } catch (err: any) {
      alert(err.message);
    }
  };

  const login = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, password);

      // After login, we still go to join-gym
      // (later we’ll auto-skip if gymId exists)
      router.replace("/(auth)/join-gym");
    } catch (err: any) {
      alert(err.message);
    }
  };

  return (
    <View style={{ padding: 40 }}>
      <Text style={{ fontSize: 18, fontWeight: "bold", marginBottom: 10 }}>
        Welcome 👋
      </Text>

      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        style={{ borderWidth: 1, marginBottom: 10, padding: 8 }}
      />

      <TextInput
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={{ borderWidth: 1, marginBottom: 20, padding: 8 }}
      />

      <Button title="Login" onPress={login} />
      <View style={{ height: 10 }} />
      <Button title="Sign Up" onPress={signup} />
    </View>
  );
}
