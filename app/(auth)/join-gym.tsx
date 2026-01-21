import { Redirect } from "expo-router";
import { useAuth } from "@/hooks/useAuth";
import JoinGymForm from "@/components/member/JoinGymForm";

export default function JoinGymScreen() {
  const { user, userData, loading } = useAuth();

  if (loading) return null;

  // 🚫 Not logged in
  if (!user) {
    return <Redirect href="/(auth)/login" />;
  }

  // 🚫 Already joined gym → skip
  if (userData?.gymId) {
    return <Redirect href="/(auth)/complete-profile" />;
  }

  // ✅ Correct state
  return <JoinGymForm />;
}
