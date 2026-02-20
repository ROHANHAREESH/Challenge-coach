import { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ScrollView,
  Linking,
  Platform,
} from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import Colors from "@/constants/colors";
import { useApp } from "@/context/AppContext";
import { EXERCISE_CARDS } from "@/data/demoData";
import ExerciseCardModal from "@/components/ExerciseCardModal";

export default function ResultsScreen() {
  const { currentTier, baselinePushups, baselinePullups, activeChallenge, demoMode } = useApp();
  const [modalExercise, setModalExercise] = useState<string | null>(null);

  if (!currentTier) {
    return (
      <View style={[styles.screen, styles.centered]}>
        <Ionicons name="analytics-outline" size={48} color={Colors.light.textMuted} />
        <Text style={styles.emptyTitle}>No results yet</Text>
        <Text style={styles.emptyDesc}>Complete the baseline test first.</Text>
      </View>
    );
  }

  const goal = activeChallenge?.goal || "50 Push-ups";
  const goalNumber = parseInt(goal) || 50;
  const weeksToGoal = currentTier.goalWeeks;

  const timelineWeeks = Array.from({ length: Math.min(weeksToGoal, 12) }, (_, i) => {
    const progress = ((i + 1) / weeksToGoal) * 100;
    const estimated = Math.round(baselinePushups + ((goalNumber - baselinePushups) * (i + 1)) / weeksToGoal);
    return { week: i + 1, progress: Math.min(progress, 100), estimated };
  });

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.heading}>Your Plan</Text>

      <LinearGradient
        colors={[Colors.light.cardGradientStart, Colors.light.cardGradientEnd]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.etaCard}
      >
        <Text style={styles.etaLabel}>Estimated Time to Goal</Text>
        <Text style={styles.etaValue}>{weeksToGoal} weeks</Text>
        <View style={styles.etaRow}>
          <View style={styles.etaStat}>
            <Text style={styles.etaStatValue}>{baselinePushups}</Text>
            <Text style={styles.etaStatLabel}>Current Max</Text>
          </View>
          <Ionicons name="arrow-forward" size={20} color="rgba(255,255,255,0.7)" />
          <View style={styles.etaStat}>
            <Text style={styles.etaStatValue}>{goalNumber}</Text>
            <Text style={styles.etaStatLabel}>Goal</Text>
          </View>
        </View>
        <View style={styles.tierRow}>
          <Text style={styles.tierLabel}>Tier: {currentTier.tier}</Text>
          {demoMode && (
            <View style={styles.demoBadge}>
              <Text style={styles.demoText}>Demo</Text>
            </View>
          )}
        </View>
      </LinearGradient>

      <Text style={styles.sectionTitle}>ETA Timeline</Text>
      <View style={styles.timeline}>
        {timelineWeeks.map((tw, i) => (
          <View key={tw.week} style={styles.timelineItem}>
            <View style={styles.timelineLeft}>
              <View
                style={[
                  styles.timelineDot,
                  tw.week === 1 && styles.timelineDotActive,
                  tw.progress >= 100 && styles.timelineDotGoal,
                ]}
              />
              {i < timelineWeeks.length - 1 && <View style={styles.timelineLine} />}
            </View>
            <View style={styles.timelineContent}>
              <Text style={styles.timelineWeek}>
                Week {tw.week}
                {tw.week === 1 && " (current)"}
                {tw.progress >= 100 && " (goal!)"}
              </Text>
              <Text style={styles.timelineEstimate}>~{tw.estimated} push-ups</Text>
              <View style={styles.miniProgress}>
                <View style={[styles.miniProgressFill, { width: `${tw.progress}%` }]} />
              </View>
            </View>
          </View>
        ))}
      </View>

      <Text style={styles.sectionTitle}>Week 1 Plan (3 Sessions)</Text>

      {currentTier.weekPlan.sessions.map((session, si) => (
        <View key={si} style={styles.sessionCard}>
          <View style={styles.sessionHeader}>
            <View style={styles.sessionDayBadge}>
              <Text style={styles.sessionDayText}>{session.label}</Text>
            </View>
            <Text style={styles.sessionSets}>
              {session.sets.length} sets | {session.sets.reduce((a, s) => a + s.reps, 0)} total reps
            </Text>
          </View>
          {session.sets.map((set, setIdx) => (
            <View key={setIdx} style={styles.setRow}>
              <View style={styles.setDot} />
              <Text style={styles.setDetail}>
                {set.reps} x {set.exercise}
              </Text>
              {set.restSeconds > 0 && (
                <Text style={styles.restLabel}>{set.restSeconds}s rest</Text>
              )}
            </View>
          ))}
          <View style={styles.sessionActions}>
            <Pressable
              style={styles.actionBtn}
              onPress={() => Linking.openURL(EXERCISE_CARDS.pushup.youtubeUrl)}
            >
              <Ionicons name="play-circle-outline" size={16} color={Colors.light.accent} />
              <Text style={styles.actionBtnText}>Form video</Text>
            </Pressable>
            <Pressable style={styles.actionBtn} onPress={() => setModalExercise("pushup")}>
              <Ionicons name="information-circle-outline" size={16} color="#4285F4" />
              <Text style={[styles.actionBtnText, { color: "#4285F4" }]}>Exercise info</Text>
            </Pressable>
          </View>
        </View>
      ))}

      <Pressable
        style={({ pressed }) => [styles.startButton, pressed && { opacity: 0.85 }]}
        onPress={() => router.back()}
      >
        <Text style={styles.startButtonText}>Back to Home</Text>
      </Pressable>

      {modalExercise && (
        <ExerciseCardModal
          exerciseId={modalExercise}
          visible={!!modalExercise}
          onClose={() => setModalExercise(null)}
        />
      )}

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
    gap: 8,
    padding: 40,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: Colors.light.text,
  },
  emptyDesc: {
    fontSize: 14,
    color: Colors.light.textSecondary,
    textAlign: "center",
  },
  content: {
    padding: 24,
  },
  heading: {
    fontSize: 26,
    fontWeight: "700",
    color: Colors.light.text,
    marginBottom: 16,
  },
  etaCard: {
    borderRadius: 20,
    padding: 24,
    marginBottom: 24,
  },
  etaLabel: {
    color: "rgba(255,255,255,0.8)",
    fontSize: 13,
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  etaValue: {
    color: "#fff",
    fontSize: 36,
    fontWeight: "800",
    marginBottom: 16,
  },
  etaRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 20,
    marginBottom: 12,
  },
  etaStat: {
    alignItems: "center",
  },
  etaStatValue: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "700",
  },
  etaStatLabel: {
    color: "rgba(255,255,255,0.7)",
    fontSize: 12,
  },
  tierRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  tierLabel: {
    color: "rgba(255,255,255,0.9)",
    fontSize: 14,
    fontWeight: "600",
    textTransform: "capitalize",
  },
  demoBadge: {
    backgroundColor: "rgba(255,255,255,0.25)",
    paddingVertical: 3,
    paddingHorizontal: 8,
    borderRadius: 6,
  },
  demoText: {
    color: "#fff",
    fontSize: 11,
    fontWeight: "600",
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: Colors.light.text,
    marginBottom: 14,
  },
  timeline: {
    marginBottom: 24,
  },
  timelineItem: {
    flexDirection: "row",
  },
  timelineLeft: {
    width: 24,
    alignItems: "center",
  },
  timelineDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: Colors.light.border,
    marginTop: 4,
  },
  timelineDotActive: {
    backgroundColor: Colors.light.accent,
  },
  timelineDotGoal: {
    backgroundColor: Colors.light.success,
  },
  timelineLine: {
    flex: 1,
    width: 2,
    backgroundColor: Colors.light.border,
    marginVertical: 2,
  },
  timelineContent: {
    flex: 1,
    paddingLeft: 10,
    paddingBottom: 16,
  },
  timelineWeek: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.light.text,
    marginBottom: 2,
  },
  timelineEstimate: {
    fontSize: 13,
    color: Colors.light.textSecondary,
    marginBottom: 6,
  },
  miniProgress: {
    height: 4,
    borderRadius: 2,
    backgroundColor: Colors.light.surfaceSecondary,
    overflow: "hidden",
    width: "80%",
  },
  miniProgressFill: {
    height: "100%",
    backgroundColor: Colors.light.accent,
    borderRadius: 2,
  },
  sessionCard: {
    backgroundColor: Colors.light.surface,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
  sessionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  sessionDayBadge: {
    backgroundColor: Colors.light.accent,
    paddingVertical: 4,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  sessionDayText: {
    color: "#fff",
    fontSize: 13,
    fontWeight: "600",
  },
  sessionSets: {
    fontSize: 12,
    color: Colors.light.textSecondary,
  },
  setRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 6,
    paddingLeft: 4,
  },
  setDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.light.accent,
  },
  setDetail: {
    fontSize: 14,
    color: Colors.light.text,
    flex: 1,
  },
  restLabel: {
    fontSize: 12,
    color: Colors.light.textMuted,
  },
  sessionActions: {
    flexDirection: "row",
    gap: 16,
    marginTop: 10,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: Colors.light.surfaceSecondary,
  },
  actionBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  actionBtnText: {
    fontSize: 12,
    color: Colors.light.accent,
    fontWeight: "500",
  },
  startButton: {
    alignItems: "center",
    paddingVertical: 16,
    backgroundColor: Colors.light.surfaceSecondary,
    borderRadius: 14,
    marginTop: 8,
  },
  startButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.light.textSecondary,
  },
});
