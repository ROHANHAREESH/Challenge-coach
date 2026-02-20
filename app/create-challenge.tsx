import { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  Pressable,
  ScrollView,
  Platform,
  Share,
} from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import Colors from "@/constants/colors";
import { useApp } from "@/context/AppContext";

export default function CreateChallengeScreen() {
  const insets = useSafeAreaInsets();
  const { createChallenge } = useApp();
  const [name, setName] = useState("");
  const [goal, setGoal] = useState("50 Push-ups");
  const [weeks, setWeeks] = useState("8");
  const [created, setCreated] = useState<{ joinCode: string; name: string } | null>(null);

  const handleCreate = () => {
    if (!name.trim()) return;
    if (Platform.OS !== "web") Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    const challenge = createChallenge(name.trim(), goal, parseInt(weeks) || 8);
    setCreated({ joinCode: challenge.joinCode, name: challenge.name });
  };

  const handleShare = async () => {
    if (!created) return;
    try {
      await Share.share({
        message: `Join my "${created.name}" challenge on Challenge Coach! Use code: ${created.joinCode}`,
      });
    } catch {}
  };

  if (created) {
    return (
      <View style={[styles.screen, styles.centered]}>
        <View style={styles.successCard}>
          <View style={styles.successIcon}>
            <Ionicons name="checkmark-circle" size={56} color={Colors.light.success} />
          </View>
          <Text style={styles.successTitle}>Challenge Created!</Text>
          <Text style={styles.successDesc}>
            Share this code with your friends to join:
          </Text>
          <View style={styles.codeContainer}>
            <Text style={styles.codeText}>{created.joinCode}</Text>
          </View>
          <Pressable
            style={({ pressed }) => [styles.shareButton, pressed && { opacity: 0.85 }]}
            onPress={handleShare}
          >
            <Ionicons name="share-outline" size={20} color="#fff" />
            <Text style={styles.shareButtonText}>Share Code</Text>
          </Pressable>
          <Pressable
            style={({ pressed }) => [styles.doneButton, pressed && { opacity: 0.85 }]}
            onPress={() => router.back()}
          >
            <Text style={styles.doneButtonText}>Done</Text>
          </Pressable>
        </View>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.heading}>Create Challenge</Text>
      <Text style={styles.subtitle}>Set up a new challenge for your crew</Text>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Challenge Name</Text>
        <TextInput
          style={styles.input}
          value={name}
          onChangeText={setName}
          placeholder="e.g., Summer Push-up Blitz"
          placeholderTextColor={Colors.light.textMuted}
        />
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Goal</Text>
        <View style={styles.goalOptions}>
          {["50 Push-ups", "100 Push-ups", "20 Pull-ups"].map((g) => (
            <Pressable
              key={g}
              style={[styles.goalChip, goal === g && styles.goalChipActive]}
              onPress={() => setGoal(g)}
            >
              <Text style={[styles.goalChipText, goal === g && styles.goalChipTextActive]}>
                {g}
              </Text>
            </Pressable>
          ))}
        </View>
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Duration (weeks)</Text>
        <View style={styles.weekSelector}>
          {["4", "6", "8", "12"].map((w) => (
            <Pressable
              key={w}
              style={[styles.weekChip, weeks === w && styles.weekChipActive]}
              onPress={() => setWeeks(w)}
            >
              <Text style={[styles.weekChipText, weeks === w && styles.weekChipTextActive]}>
                {w}
              </Text>
            </Pressable>
          ))}
        </View>
      </View>

      <Pressable
        style={({ pressed }) => [
          styles.createButton,
          !name.trim() && styles.createButtonDisabled,
          pressed && name.trim() ? { opacity: 0.85, transform: [{ scale: 0.98 }] } : {},
        ]}
        onPress={handleCreate}
        disabled={!name.trim()}
      >
        <Ionicons name="add-circle" size={20} color="#fff" />
        <Text style={styles.createButtonText}>Create Challenge</Text>
      </Pressable>

      <View style={{ height: 40 }} />
    </ScrollView>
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
    padding: 24,
  },
  content: {
    padding: 24,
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
    marginBottom: 28,
  },
  formGroup: {
    marginBottom: 24,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.light.text,
    marginBottom: 8,
  },
  input: {
    backgroundColor: Colors.light.surface,
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: Colors.light.text,
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  goalOptions: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  goalChip: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 12,
    backgroundColor: Colors.light.surface,
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  goalChipActive: {
    backgroundColor: Colors.light.accent,
    borderColor: Colors.light.accent,
  },
  goalChipText: {
    fontSize: 14,
    fontWeight: "500",
    color: Colors.light.text,
  },
  goalChipTextActive: {
    color: "#fff",
  },
  weekSelector: {
    flexDirection: "row",
    gap: 10,
  },
  weekChip: {
    flex: 1,
    paddingVertical: 12,
    alignItems: "center",
    borderRadius: 12,
    backgroundColor: Colors.light.surface,
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  weekChipActive: {
    backgroundColor: Colors.light.accent,
    borderColor: Colors.light.accent,
  },
  weekChipText: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.light.text,
  },
  weekChipTextActive: {
    color: "#fff",
  },
  createButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.light.accent,
    borderRadius: 14,
    paddingVertical: 16,
    gap: 8,
    marginTop: 8,
  },
  createButtonDisabled: {
    opacity: 0.4,
  },
  createButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  successCard: {
    backgroundColor: Colors.light.surface,
    borderRadius: 24,
    padding: 32,
    alignItems: "center",
    width: "100%",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 4,
  },
  successIcon: {
    marginBottom: 16,
  },
  successTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: Colors.light.text,
    marginBottom: 8,
  },
  successDesc: {
    fontSize: 15,
    color: Colors.light.textSecondary,
    textAlign: "center",
    marginBottom: 16,
  },
  codeContainer: {
    backgroundColor: Colors.light.surfaceSecondary,
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 28,
    marginBottom: 20,
  },
  codeText: {
    fontSize: 28,
    fontWeight: "800",
    color: Colors.light.accent,
    letterSpacing: 4,
  },
  shareButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.light.accent,
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 24,
    gap: 8,
    width: "100%",
    marginBottom: 10,
  },
  shareButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  doneButton: {
    paddingVertical: 14,
    width: "100%",
    alignItems: "center",
  },
  doneButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.light.textSecondary,
  },
});
