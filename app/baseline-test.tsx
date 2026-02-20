import { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  Pressable,
  ScrollView,
  Platform,
} from "react-native";
import { router } from "expo-router";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import Colors from "@/constants/colors";
import { useApp } from "@/context/AppContext";
import { getTierForMax } from "@/data/demoData";

export default function BaselineTestScreen() {
  const { submitBaseline, baselinePushups, baselinePullups } = useApp();
  const [pushups, setPushups] = useState(baselinePushups.toString());
  const [pullups, setPullups] = useState(baselinePullups.toString());

  const pushupVal = parseInt(pushups) || 0;
  const pullupVal = parseInt(pullups) || 0;
  const tier = getTierForMax(pushupVal);

  const handleSubmit = () => {
    if (Platform.OS !== "web") Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    submitBaseline(pushupVal, pullupVal);
    router.push("/results");
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.heading}>Baseline Test</Text>
      <Text style={styles.subtitle}>
        Enter your current max reps for each exercise. This determines your training tier and personalized plan.
      </Text>

      <View style={styles.exerciseSection}>
        <View style={styles.exerciseHeader}>
          <MaterialCommunityIcons name="arm-flex" size={24} color={Colors.light.accent} />
          <Text style={styles.exerciseName}>Push-ups</Text>
        </View>
        <Text style={styles.exerciseHint}>
          How many push-ups can you do in one set without stopping?
        </Text>
        <View style={styles.inputRow}>
          <Pressable
            style={styles.stepButton}
            onPress={() => setPushups(Math.max(0, pushupVal - 1).toString())}
          >
            <Ionicons name="remove" size={20} color={Colors.light.text} />
          </Pressable>
          <TextInput
            style={styles.numberInput}
            value={pushups}
            onChangeText={setPushups}
            keyboardType="number-pad"
            textAlign="center"
          />
          <Pressable
            style={styles.stepButton}
            onPress={() => setPushups((pushupVal + 1).toString())}
          >
            <Ionicons name="add" size={20} color={Colors.light.text} />
          </Pressable>
        </View>
      </View>

      <View style={styles.exerciseSection}>
        <View style={styles.exerciseHeader}>
          <MaterialCommunityIcons name="arm-flex-outline" size={24} color="#4285F4" />
          <Text style={styles.exerciseName}>Pull-ups</Text>
        </View>
        <Text style={styles.exerciseHint}>
          How many pull-ups can you do in one set without stopping?
        </Text>
        <View style={styles.inputRow}>
          <Pressable
            style={styles.stepButton}
            onPress={() => setPullups(Math.max(0, pullupVal - 1).toString())}
          >
            <Ionicons name="remove" size={20} color={Colors.light.text} />
          </Pressable>
          <TextInput
            style={styles.numberInput}
            value={pullups}
            onChangeText={setPullups}
            keyboardType="number-pad"
            textAlign="center"
          />
          <Pressable
            style={styles.stepButton}
            onPress={() => setPullups((pullupVal + 1).toString())}
          >
            <Ionicons name="add" size={20} color={Colors.light.text} />
          </Pressable>
        </View>
      </View>

      {pushupVal > 0 && (
        <View style={styles.tierPreview}>
          <Ionicons name="trophy" size={20} color={Colors.light.accent} />
          <View style={{ flex: 1 }}>
            <Text style={styles.tierPreviewLabel}>Your tier</Text>
            <Text style={styles.tierPreviewValue}>
              {tier.tier.charAt(0).toUpperCase() + tier.tier.slice(1)} ({tier.goalWeeks} weeks to goal)
            </Text>
          </View>
        </View>
      )}

      <Pressable
        style={({ pressed }) => [
          styles.submitButton,
          pushupVal === 0 && styles.submitButtonDisabled,
          pressed && pushupVal > 0 ? { opacity: 0.85, transform: [{ scale: 0.98 }] } : {},
        ]}
        onPress={handleSubmit}
        disabled={pushupVal === 0}
      >
        <Text style={styles.submitButtonText}>Save & View Plan</Text>
        <Ionicons name="arrow-forward" size={20} color="#fff" />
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
    lineHeight: 22,
  },
  exerciseSection: {
    backgroundColor: Colors.light.surface,
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
  exerciseHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 6,
  },
  exerciseName: {
    fontSize: 18,
    fontWeight: "700",
    color: Colors.light.text,
  },
  exerciseHint: {
    fontSize: 13,
    color: Colors.light.textMuted,
    marginBottom: 16,
    lineHeight: 18,
  },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 16,
  },
  stepButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.light.surfaceSecondary,
    alignItems: "center",
    justifyContent: "center",
  },
  numberInput: {
    fontSize: 36,
    fontWeight: "700",
    color: Colors.light.text,
    minWidth: 80,
    fontVariant: ["tabular-nums"],
  },
  tierPreview: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: "#FFF8F3",
    borderRadius: 14,
    padding: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#FFE4D6",
  },
  tierPreviewLabel: {
    fontSize: 12,
    color: Colors.light.textMuted,
  },
  tierPreviewValue: {
    fontSize: 15,
    fontWeight: "600",
    color: Colors.light.text,
  },
  submitButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.light.accent,
    borderRadius: 14,
    paddingVertical: 16,
    gap: 8,
  },
  submitButtonDisabled: {
    opacity: 0.4,
  },
  submitButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});
