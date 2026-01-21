import { useState } from "react";
import { joinGymWithCode } from "../../hooks/useJoinGym";
import { auth } from "../../firebase";
import { router } from "expo-router";

export default function JoinGymForm() {
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleJoin = async () => {
    if (!auth.currentUser) return;

    if (!code.trim()) {
      setError("Please enter a join code");
      return;
    }

    setLoading(true);
    setError("");

    try {
      await joinGymWithCode(auth.currentUser.uid, code.trim());

      // ✅ Show success
      setSuccess(true);

      // ✅ Redirect after short delay
      setTimeout(() => {
        router.replace("/(auth)/complete-profile");
      }, 1200);
    } catch (err: any) {
      setError(err.message || "Invalid join code");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 400 }}>
      <h2>Join Your Gym</h2>

      <input
        placeholder="Enter gym join code"
        value={code}
        onChange={(e) => setCode(e.target.value)}
      />

      <button onClick={handleJoin} disabled={loading}>
        {loading ? "Joining..." : "Join Gym"}
      </button>

      {/* ❌ Error */}
      {error && (
        <p style={{ color: "red", marginTop: 8 }}>
          ❌ {error}
        </p>
      )}

      {/* ✅ Success */}
      {success && (
        <p style={{ color: "green", marginTop: 8 }}>
          ✅ Joined gym successfully! Redirecting...
        </p>
      )}
    </div>
  );
}
