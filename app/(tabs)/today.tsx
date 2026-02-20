import { useState, useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ScrollView,
  Platform,
  Linking,
} from "react-native";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import * as Haptics from "expo-haptics";
import Colors from "@/constants/colors";
import { useApp } from "@/context/AppContext";
import { EXERCISE_CARDS } from "@/data/demoData";
import RestTimer from "@/components/RestTimer";
import ExerciseCardModal from "@/components/ExerciseCardModal";

export default function TodayScreen() {
  const insets = useSafeAreaInsets();
  const webTopInset = Platform.OS === "web" ? 67 : 0;
  const { currentTier, getTodaySession, markSetComplete, isSetCompleted, hasCompletedBaseline } = useApp();
  const session = getTodaySession();
  const [activeRestIndex, setActiveRestIndex] = useState<number | null>(null);
  const [modalExercise, setModalExercise] = useState<string | null>(null);

  const handleMarkComplete = useCallback(
    (setIndex: number) => {
      if (!session) return;
      if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
      markSetComplete(session.day, setIndex);
      if (session.sets[setIndex].restSeconds > 0) {
        setActiveRestIndex(setIndex);
      }
    },
    [session, markSetComplete]
  );

  const getExerciseId = (name: string): string => {
    return name.toLowerCase().replace("-", "").replace(" ", "");
  };

  if (!hasCompletedBaseline || !session) {
    return (
      <View style={[styles.screen, styles.emptyContainer]}>
        <View style={{ paddingTop: insets.top + webTopInset }} />
        <MaterialCommunityIcons name="dumbbell" size={48} color={Colors.light.textMuted} />
        <Text style={styles.emptyTitle}>No workout yet</Text>
        <Text style={styles.emptyDesc}>
          Complete the baseline test first to get your personalized training plan.
        </Text>
      </View>
    );
  }

  const completedCount = session.sets.filter((_, i) => isSetCompleted(session.day, i)).length;
  const totalSets = session.sets.length;
  const allDone = completedCount === totalSets;

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={[
        styles.content,
        { paddingTop: insets.top + 16 + webTopInset },
      ]}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.pageTitle}>Today's Workout</Text>
      <Text style={styles.dayLabel}>{session.label} - Week 1</Text>

      <View style={styles.progressCard}>
        <View style={styles.progressHeader}>
          <Text style={styles.progressTitle}>
            {allDone ? "Workout Complete" : "Progress"}
          </Text>
          <Text style={styles.progressCount}>
            {completedCount}/{totalSets} sets
          </Text>
        </View>
        <View style={styles.progressTrack}>
          <View
            style={[
              styles.progressFill,
              { width: `${(completedCount / totalSets) * 100}%` },
              allDone && styles.progressFillDone,
            ]}
          />
        </View>
      </View>

      {session.sets.map((set, index) => {
        const completed = isSetCompleted(session.day, index);
        const exerciseId = getExerciseId(set.exercise);
        const card = EXERCISE_CARDS[exerciseId];

        return (
          <View key={index} style={[styles.setCard, completed && styles.setCardDone]}>
            <View style={styles.setHeader}>
              <View style={styles.setNumberBadge}>
                <Text style={styles.setNumberText}>{index + 1}</Text>
              </View>
              <View style={styles.setInfo}>
                <Text style={[styles.setExercise, completed && styles.setExerciseDone]}>
                  {set.exercise}
                </Text>
                <Text style={styles.setReps}>{set.reps} reps</Text>
              </View>
              {completed ? (
                <View style={styles.completedBadge}>
                  <Ionicons name="checkmark" size={18} color={Colors.light.success} />
                </View>
              ) : (
                <Pressable
                  style={({ pressed }) => [
                    styles.completeButton,
                    pressed && { opacity: 0.8, transform: [{ scale: 0.95 }] },
                  ]}
                  onPress={() => handleMarkComplete(index)}
                >
                  <Ionicons name="checkmark" size={18} color="#fff" />
                </Pressable>
              )}
            </View>

            <View style={styles.setActions}>
              {card && (
                <>
                  <Pressable
                    style={styles.smallAction}
                    onPress={() => Linking.openURL(card.youtubeUrl)}
                  >
                    <Ionicons name="play-circle-outline" size={16} color={Colors.light.accent} />
                    <Text style={styles.smallActionText}>Form video</Text>
                  </Pressable>
                  <Pressable
                    style={styles.smallAction}
                    onPress={() => setModalExercise(exerciseId)}
                  >
                    <Ionicons name="information-circle-outline" size={16} color="#4285F4" />
                    <Text style={[styles.smallActionText, { color: "#4285F4" }]}>Exercise info</Text>
                  </Pressable>
                </>
              )}
            </View>

            {completed && set.restSeconds > 0 && activeRestIndex === index && (
              <RestTimer
                seconds={set.restSeconds}
                onComplete={() => setActiveRestIndex(null)}
                autoStart
              />
            )}

            {!completed && set.restSeconds > 0 && (
              <Text style={styles.restNote}>
                {set.restSeconds}s rest after this set
              </Text>
            )}
          </View>
        );
      })}

      {allDone && (
        <View style={styles.doneCard}>
          <MaterialCommunityIcons name="party-popper" size={32} color={Colors.light.accent} />
          <Text style={styles.doneTitle}>Great work!</Text>
          <Text style={styles.doneDesc}>You crushed today's session. Rest up and come back stronger.</Text>
        </View>
      )}

      {modalExercise && (
        <ExerciseCardModal
          exerciseId={modalExercise}
          visible={!!modalExercise}
          onClose={() => setModalExercise(null)}
        />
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
  emptyContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 40,
    gap: 12,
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
    lineHeight: 20,
  },
  pageTitle: {
    fontSize: 26,
    fontWeight: "700",
    color: Colors.light.text,
    marginBottom: 4,
  },
  dayLabel: {
    fontSize: 15,
    color: Colors.light.textSecondary,
    marginBottom: 20,
  },
  progressCard: {
    backgroundColor: Colors.light.surface,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
  progressHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  progressTitle: {
    fontSize: 15,
    fontWeight: "600",
    color: Colors.light.text,
  },
  progressCount: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.light.accent,
  },
  progressTrack: {
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.light.surfaceSecondary,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    backgroundColor: Colors.light.accent,
    borderRadius: 4,
  },
  progressFillDone: {
    backgroundColor: Colors.light.success,
  },
  setCard: {
    backgroundColor: Colors.light.surface,
    borderRadius: 16,
    padding: 16,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
  setCardDone: {
    opacity: 0.7,
  },
  setHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  setNumberBadge: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: Colors.light.surfaceSecondary,
    alignItems: "center",
    justifyContent: "center",
  },
  setNumberText: {
    fontSize: 14,
    fontWeight: "700",
    color: Colors.light.text,
  },
  setInfo: {
    flex: 1,
  },
  setExercise: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.light.text,
  },
  setExerciseDone: {
    textDecorationLine: "line-through",
    color: Colors.light.textMuted,
  },
  setReps: {
    fontSize: 14,
    color: Colors.light.textSecondary,
    marginTop: 1,
  },
  completeButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.light.accent,
    alignItems: "center",
    justifyContent: "center",
  },
  completedBadge: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#E8F8EE",
    alignItems: "center",
    justifyContent: "center",
  },
  setActions: {
    flexDirection: "row",
    gap: 12,
    marginTop: 10,
    paddingLeft: 44,
  },
  smallAction: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  smallActionText: {
    fontSize: 12,
    color: Colors.light.accent,
    fontWeight: "500",
  },
  restNote: {
    fontSize: 12,
    color: Colors.light.textMuted,
    marginTop: 8,
    paddingLeft: 44,
  },
  doneCard: {
    alignItems: "center",
    backgroundColor: "#FFF8F3",
    borderRadius: 16,
    padding: 24,
    marginTop: 8,
    gap: 8,
  },
  doneTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: Colors.light.text,
  },
  doneDesc: {
    fontSize: 14,
    color: Colors.light.textSecondary,
    textAlign: "center",
    lineHeight: 20,
  },
});
