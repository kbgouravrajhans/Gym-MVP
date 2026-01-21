import { Redirect } from "expo-router";
import { useAuth } from "@/hooks/useAuth";

export default function Index() {
  const { user, userData, loading } = useAuth();

  if (loading) return null;

  if (!user) return <Redirect href="/login" />;

  if (!userData?.gymId) return <Redirect href="/join-gym" />;

  if (!userData?.profileCompleted)
    return <Redirect href="/complete-profile" />;

  return <Redirect href="/(tabs)" />;
}
