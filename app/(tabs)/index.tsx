import { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ScrollView,
  Platform,
} from "react-native";
import { router } from "expo-router";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import * as Haptics from "expo-haptics";
import Colors from "@/constants/colors";
import { useApp } from "@/context/AppContext";

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const { activeChallenge, userName, hasCompletedBaseline, currentTier, getCompletionPercent } = useApp();
  const webTopInset = Platform.OS === "web" ? 67 : 0;

  const handleCreateChallenge = () => {
    if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    router.push("/create-challenge");
  };

  const handleJoinChallenge = () => {
    if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.push("/join-challenge");
  };

  const handleBaseline = () => {
    if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.push("/baseline-test");
  };

  const handleViewResults = () => {
    if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.push("/results");
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={[
        styles.content,
        { paddingTop: insets.top + 16 + webTopInset },
      ]}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.greeting}>
        <View>
          <Text style={styles.greetingLabel}>Welcome back</Text>
          <Text style={styles.greetingName}>{userName}</Text>
        </View>
        <View style={styles.avatarCircle}>
          <Text style={styles.avatarText}>{userName[0]?.toUpperCase() || "U"}</Text>
        </View>
      </View>

      {activeChallenge && (
        <LinearGradient
          colors={[Colors.light.cardGradientStart, Colors.light.cardGradientEnd]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.challengeCard}
        >
          <View style={styles.challengeCardHeader}>
            <MaterialCommunityIcons name="trophy" size={20} color="#fff" />
            <Text style={styles.challengeCardLabel}>Active Challenge</Text>
          </View>
          <Text style={styles.challengeCardTitle}>{activeChallenge.name}</Text>
          <View style={styles.challengeCardMeta}>
            <View style={styles.metaItem}>
              <Ionicons name="flag" size={14} color="rgba(255,255,255,0.8)" />
              <Text style={styles.metaText}>{activeChallenge.goal}</Text>
            </View>
            <View style={styles.metaItem}>
              <Ionicons name="people" size={14} color="rgba(255,255,255,0.8)" />
              <Text style={styles.metaText}>{activeChallenge.participants.length} members</Text>
            </View>
          </View>
          <View style={styles.progressSection}>
            <View style={styles.progressTrack}>
              <View
                style={[styles.progressFill, { width: `${getCompletionPercent()}%` }]}
              />
            </View>
            <Text style={styles.progressText}>{getCompletionPercent()}% complete</Text>
          </View>
          <View style={styles.challengeCardFooter}>
            <Text style={styles.codeLabel}>
              Code: <Text style={styles.codeValue}>{activeChallenge.joinCode}</Text>
            </Text>
            {currentTier && (
              <View style={styles.tierBadge}>
                <Text style={styles.tierText}>{currentTier.tier}</Text>
              </View>
            )}
          </View>
        </LinearGradient>
      )}

      <Text style={styles.sectionTitle}>Quick Actions</Text>

      <Pressable
        style={({ pressed }) => [styles.actionCard, pressed && styles.actionCardPressed]}
        onPress={handleCreateChallenge}
      >
        <View style={[styles.actionIcon, { backgroundColor: "#FFF0E8" }]}>
          <Ionicons name="add-circle" size={24} color={Colors.light.accent} />
        </View>
        <View style={styles.actionContent}>
          <Text style={styles.actionTitle}>Create Challenge</Text>
          <Text style={styles.actionDesc}>Start a new challenge and invite friends</Text>
        </View>
        <Ionicons name="chevron-forward" size={20} color={Colors.light.textMuted} />
      </Pressable>

      <Pressable
        style={({ pressed }) => [styles.actionCard, pressed && styles.actionCardPressed]}
        onPress={handleJoinChallenge}
      >
        <View style={[styles.actionIcon, { backgroundColor: "#E8F0FE" }]}>
          <Ionicons name="enter" size={24} color="#4285F4" />
        </View>
        <View style={styles.actionContent}>
          <Text style={styles.actionTitle}>Join Challenge</Text>
          <Text style={styles.actionDesc}>Enter a code to join a friend's challenge</Text>
        </View>
        <Ionicons name="chevron-forward" size={20} color={Colors.light.textMuted} />
      </Pressable>

      <Pressable
        style={({ pressed }) => [styles.actionCard, pressed && styles.actionCardPressed]}
        onPress={handleBaseline}
      >
        <View style={[styles.actionIcon, { backgroundColor: "#E8F8EE" }]}>
          <MaterialCommunityIcons name="arm-flex" size={24} color={Colors.light.success} />
        </View>
        <View style={styles.actionContent}>
          <Text style={styles.actionTitle}>Baseline Test</Text>
          <Text style={styles.actionDesc}>
            {hasCompletedBaseline ? "Update your max reps" : "Set your starting max reps"}
          </Text>
        </View>
        <Ionicons name="chevron-forward" size={20} color={Colors.light.textMuted} />
      </Pressable>

      {hasCompletedBaseline && (
        <Pressable
          style={({ pressed }) => [styles.actionCard, pressed && styles.actionCardPressed]}
          onPress={handleViewResults}
        >
          <View style={[styles.actionIcon, { backgroundColor: "#F3E8FE" }]}>
            <Ionicons name="analytics" size={24} color="#8B5CF6" />
          </View>
          <View style={styles.actionContent}>
            <Text style={styles.actionTitle}>View Results & Plan</Text>
            <Text style={styles.actionDesc}>See your ETA and weekly training plan</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color={Colors.light.textMuted} />
        </Pressable>
      )}

      <View style={{ height: 100 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  content: {
    paddingHorizontal: 20,
  },
  greeting: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 24,
  },
  greetingLabel: {
    fontSize: 14,
    color: Colors.light.textSecondary,
    marginBottom: 2,
  },
  greetingName: {
    fontSize: 26,
    fontWeight: "700",
    color: Colors.light.text,
  },
  avatarCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.light.accent,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
  },
  challengeCard: {
    borderRadius: 20,
    padding: 20,
    marginBottom: 24,
  },
  challengeCardHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 8,
  },
  challengeCardLabel: {
    color: "rgba(255,255,255,0.9)",
    fontSize: 13,
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  challengeCardTitle: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 12,
  },
  challengeCardMeta: {
    flexDirection: "row",
    gap: 16,
    marginBottom: 14,
  },
  metaItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  metaText: {
    color: "rgba(255,255,255,0.85)",
    fontSize: 13,
  },
  progressSection: {
    marginBottom: 12,
  },
  progressTrack: {
    height: 6,
    borderRadius: 3,
    backgroundColor: "rgba(255,255,255,0.3)",
    marginBottom: 6,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    backgroundColor: "#fff",
    borderRadius: 3,
  },
  progressText: {
    color: "rgba(255,255,255,0.9)",
    fontSize: 12,
    fontWeight: "500",
  },
  challengeCardFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  codeLabel: {
    color: "rgba(255,255,255,0.7)",
    fontSize: 12,
  },
  codeValue: {
    fontWeight: "700",
    color: "#fff",
    letterSpacing: 1,
  },
  tierBadge: {
    backgroundColor: "rgba(255,255,255,0.25)",
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 8,
  },
  tierText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "600",
    textTransform: "capitalize",
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: Colors.light.text,
    marginBottom: 12,
  },
  actionCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.light.surface,
    borderRadius: 16,
    padding: 16,
    marginBottom: 10,
    gap: 14,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
  actionCardPressed: {
    opacity: 0.85,
    transform: [{ scale: 0.98 }],
  },
  actionIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  actionContent: {
    flex: 1,
  },
  actionTitle: {
    fontSize: 15,
    fontWeight: "600",
    color: Colors.light.text,
    marginBottom: 2,
  },
  actionDesc: {
    fontSize: 13,
    color: Colors.light.textSecondary,
  },
});
