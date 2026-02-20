import { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  Pressable,
  Platform,
} from "react-native";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import Colors from "@/constants/colors";
import { useApp } from "@/context/AppContext";

export default function JoinChallengeScreen() {
  const { joinChallenge } = useApp();
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleJoin = () => {
    if (!code.trim()) return;
    const challenge = joinChallenge(code.trim());
    if (challenge) {
      if (Platform.OS !== "web") Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      setSuccess(true);
      setError("");
      setTimeout(() => router.back(), 1500);
    } else {
      if (Platform.OS !== "web") Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      setError("No challenge found with that code. Try PUSH50 for the demo.");
    }
  };

  if (success) {
    return (
      <View style={[styles.screen, styles.centered]}>
        <Ionicons name="checkmark-circle" size={64} color={Colors.light.success} />
        <Text style={styles.successTitle}>Joined!</Text>
        <Text style={styles.successDesc}>You're in. Let's go!</Text>
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <View style={styles.content}>
        <Text style={styles.heading}>Join Challenge</Text>
        <Text style={styles.subtitle}>
          Enter the 6-character code from your friend to join their challenge.
        </Text>

        <View style={styles.codeInputWrapper}>
          <TextInput
            style={styles.codeInput}
            value={code}
            onChangeText={(t) => {
              setCode(t.toUpperCase());
              setError("");
            }}
            placeholder="XXXXXX"
            placeholderTextColor={Colors.light.textMuted}
            maxLength={6}
            autoCapitalize="characters"
            autoCorrect={false}
            textAlign="center"
          />
        </View>

        {!!error && (
          <View style={styles.errorRow}>
            <Ionicons name="alert-circle" size={16} color={Colors.light.error} />
            <Text style={styles.errorText}>{error}</Text>
          </View>
        )}

        <Pressable
          style={({ pressed }) => [
            styles.joinButton,
            code.length < 4 && styles.joinButtonDisabled,
            pressed && code.length >= 4 ? { opacity: 0.85, transform: [{ scale: 0.98 }] } : {},
          ]}
          onPress={handleJoin}
          disabled={code.length < 4}
        >
          <Ionicons name="enter" size={20} color="#fff" />
          <Text style={styles.joinButtonText}>Join Challenge</Text>
        </Pressable>

        <View style={styles.hintCard}>
          <Ionicons name="bulb-outline" size={18} color={Colors.light.warning} />
          <Text style={styles.hintText}>
            Try code <Text style={styles.hintCode}>PUSH50</Text> to join the demo challenge
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  centered: {
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  content: {
    padding: 24,
    flex: 1,
  },
  heading: {
    fontSize: 26,
    fontWeight: "700",
    color: Colors.light.text,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 15,
    color: Colors.light.textSecondary,
    marginBottom: 32,
    lineHeight: 22,
  },
  codeInputWrapper: {
    marginBottom: 16,
  },
  codeInput: {
    backgroundColor: Colors.light.surface,
    borderRadius: 16,
    paddingVertical: 18,
    paddingHorizontal: 24,
    fontSize: 28,
    fontWeight: "700",
    color: Colors.light.text,
    borderWidth: 2,
    borderColor: Colors.light.border,
    letterSpacing: 6,
  },
  errorRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 16,
  },
  errorText: {
    fontSize: 13,
    color: Colors.light.error,
    flex: 1,
  },
  joinButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.light.accent,
    borderRadius: 14,
    paddingVertical: 16,
    gap: 8,
    marginBottom: 24,
  },
  joinButtonDisabled: {
    opacity: 0.4,
  },
  joinButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  successTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: Colors.light.text,
  },
  successDesc: {
    fontSize: 16,
    color: Colors.light.textSecondary,
  },
  hintCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: "#FFFBEB",
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: "#FEF3C7",
  },
  hintText: {
    fontSize: 13,
    color: Colors.light.textSecondary,
    flex: 1,
    lineHeight: 18,
  },
  hintCode: {
    fontWeight: "700",
    color: Colors.light.accent,
  },
});
