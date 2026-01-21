import { Stack, Redirect } from "expo-router";
import { useAuth } from "@/hooks/useAuth";

export default function AuthLayout() {
  const { user, loading } = useAuth();

  if (loading) return null;

  // 🚫 Not logged in → only login allowed
  if (!user) {
    return <Stack />;
  }

  // ✅ Logged in → auth pages allowed
  return <Stack />;
}
