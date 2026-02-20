import { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Modal,
  Pressable,
  ScrollView,
  Linking,
  Platform,
} from "react-native";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Colors from "@/constants/colors";
import { ExerciseCard, EXERCISE_CARDS } from "@/data/demoData";

const MUSCLE_MAP: Record<string, string> = {
  Chest: "chest-outline",
  Triceps: "arm-flex-outline",
  "Anterior Deltoids": "arm-flex",
  Core: "human",
  "Serratus Anterior": "human",
  "Latissimus Dorsi": "human-handsup",
  Biceps: "arm-flex",
  "Posterior Deltoids": "arm-flex-outline",
  Forearms: "hand-back-right-outline",
  Rhomboids: "human-handsup",
};

interface Props {
  exerciseId: string;
  visible: boolean;
  onClose: () => void;
}

export default function ExerciseCardModal({
  exerciseId,
  visible,
  onClose,
}: Props) {
  const card = EXERCISE_CARDS[exerciseId];
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState<"steps" | "muscles">("steps");

  if (!card) return null;

  const openYoutube = () => {
    Linking.openURL(card.youtubeUrl);
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={[styles.container, { paddingBottom: insets.bottom + 16 }]}>
          <View style={styles.grabber} />
          <View style={styles.header}>
            <Text style={styles.title}>{card.name}</Text>
            <Pressable onPress={onClose} hitSlop={12}>
              <Ionicons
                name="close"
                size={24}
                color={Colors.light.textSecondary}
              />
            </Pressable>
          </View>

          <Pressable style={styles.youtubeButton} onPress={openYoutube}>
            <Ionicons name="play-circle" size={22} color="#fff" />
            <Text style={styles.youtubeText}>Watch perfect form</Text>
          </Pressable>

          <View style={styles.tabRow}>
            <Pressable
              style={[styles.tab, activeTab === "steps" && styles.tabActive]}
              onPress={() => setActiveTab("steps")}
            >
              <Text
                style={[
                  styles.tabText,
                  activeTab === "steps" && styles.tabTextActive,
                ]}
              >
                Steps & Cues
              </Text>
            </Pressable>
            <Pressable
              style={[styles.tab, activeTab === "muscles" && styles.tabActive]}
              onPress={() => setActiveTab("muscles")}
            >
              <Text
                style={[
                  styles.tabText,
                  activeTab === "muscles" && styles.tabTextActive,
                ]}
              >
                Muscle Focus
              </Text>
            </Pressable>
          </View>

          <ScrollView
            style={styles.scrollContent}
            showsVerticalScrollIndicator={false}
            bounces={false}
          >
            {activeTab === "steps" ? (
              <>
                <Text style={styles.sectionTitle}>How to Perform</Text>
                {card.steps.map((step, i) => (
                  <View key={i} style={styles.stepRow}>
                    <View style={styles.stepNumber}>
                      <Text style={styles.stepNumberText}>{i + 1}</Text>
                    </View>
                    <Text style={styles.stepText}>{step}</Text>
                  </View>
                ))}

                <Text style={[styles.sectionTitle, { marginTop: 20 }]}>
                  Form Cues
                </Text>
                {card.formCues.map((cue, i) => (
                  <View key={i} style={styles.cueRow}>
                    <Ionicons
                      name="checkmark-circle"
                      size={18}
                      color={Colors.light.success}
                    />
                    <Text style={styles.cueText}>{cue}</Text>
                  </View>
                ))}

                <Text style={[styles.sectionTitle, { marginTop: 20 }]}>
                  Common Mistakes
                </Text>
                {card.commonMistakes.map((mistake, i) => (
                  <View key={i} style={styles.cueRow}>
                    <Ionicons
                      name="close-circle"
                      size={18}
                      color={Colors.light.error}
                    />
                    <Text style={styles.cueText}>{mistake}</Text>
                  </View>
                ))}
              </>
            ) : (
              <>
                <Text style={styles.sectionTitle}>Primary Muscles</Text>
                <View style={styles.muscleGrid}>
                  {card.primaryMuscles.map((muscle) => (
                    <View key={muscle} style={styles.muscleChipPrimary}>
                      <MaterialCommunityIcons
                        name={(MUSCLE_MAP[muscle] || "human") as any}
                        size={20}
                        color={Colors.light.error}
                      />
                      <Text style={styles.muscleChipPrimaryText}>{muscle}</Text>
                    </View>
                  ))}
                </View>

                <Text style={[styles.sectionTitle, { marginTop: 20 }]}>
                  Secondary Muscles
                </Text>
                <View style={styles.muscleGrid}>
                  {card.secondaryMuscles.map((muscle) => (
                    <View key={muscle} style={styles.muscleChipSecondary}>
                      <MaterialCommunityIcons
                        name={(MUSCLE_MAP[muscle] || "human") as any}
                        size={20}
                        color={Colors.light.textSecondary}
                      />
                      <Text style={styles.muscleChipSecondaryText}>
                        {muscle}
                      </Text>
                    </View>
                  ))}
                </View>

                <View style={styles.bodyDiagram}>
                  <Text style={styles.diagramTitle}>Muscle Activation Map</Text>
                  <View style={styles.diagramBody}>
                    <View style={styles.diagramSide}>
                      <Text style={styles.diagramLabel}>Front</Text>
                      {["Chest", "Anterior Deltoids", "Core", "Biceps"].map(
                        (m) => {
                          const isPrimary = card.primaryMuscles.includes(m);
                          const isSecondary = card.secondaryMuscles.includes(m);
                          return (
                            <View
                              key={m}
                              style={[
                                styles.muscleBar,
                                isPrimary && styles.muscleBarPrimary,
                                isSecondary && styles.muscleBarSecondary,
                              ]}
                            >
                              <Text
                                style={[
                                  styles.muscleBarText,
                                  (isPrimary || isSecondary) &&
                                    styles.muscleBarTextActive,
                                ]}
                              >
                                {m}
                              </Text>
                              {isPrimary && (
                                <View style={styles.intensityDots}>
                                  <View
                                    style={[styles.dot, styles.dotActive]}
                                  />
                                  <View
                                    style={[styles.dot, styles.dotActive]}
                                  />
                                  <View
                                    style={[styles.dot, styles.dotActive]}
                                  />
                                </View>
                              )}
                              {isSecondary && (
                                <View style={styles.intensityDots}>
                                  <View
                                    style={[styles.dot, styles.dotActive]}
                                  />
                                  <View style={[styles.dot, styles.dotMuted]} />
                                  <View style={[styles.dot, styles.dotMuted]} />
                                </View>
                              )}
                            </View>
                          );
                        },
                      )}
                    </View>
                    <View style={styles.diagramSide}>
                      <Text style={styles.diagramLabel}>Back</Text>
                      {[
                        "Latissimus Dorsi",
                        "Posterior Deltoids",
                        "Rhomboids",
                        "Triceps",
                      ].map((m) => {
                        const isPrimary = card.primaryMuscles.includes(m);
                        const isSecondary = card.secondaryMuscles.includes(m);
                        return (
                          <View
                            key={m}
                            style={[
                              styles.muscleBar,
                              isPrimary && styles.muscleBarPrimary,
                              isSecondary && styles.muscleBarSecondary,
                            ]}
                          >
                            <Text
                              style={[
                                styles.muscleBarText,
                                (isPrimary || isSecondary) &&
                                  styles.muscleBarTextActive,
                              ]}
                            >
                              {m}
                            </Text>
                            {isPrimary && (
                              <View style={styles.intensityDots}>
                                <View style={[styles.dot, styles.dotActive]} />
                                <View style={[styles.dot, styles.dotActive]} />
                                <View style={[styles.dot, styles.dotActive]} />
                              </View>
                            )}
                            {isSecondary && (
                              <View style={styles.intensityDots}>
                                <View style={[styles.dot, styles.dotActive]} />
                                <View style={[styles.dot, styles.dotMuted]} />
                                <View style={[styles.dot, styles.dotMuted]} />
                              </View>
                            )}
                          </View>
                        );
                      })}
                    </View>
                  </View>
                </View>
              </>
            )}
            <View style={{ height: 24 }} />
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "flex-end",
  },
  container: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: "90%",
    paddingHorizontal: 20,
  },
  grabber: {
    width: 36,
    height: 4,
    borderRadius: 2,
    backgroundColor: Colors.light.border,
    alignSelf: "center",
    marginTop: 10,
    marginBottom: 12,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    color: Colors.light.text,
  },
  youtubeButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#E0245E",
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 12,
    gap: 8,
    marginBottom: 16,
  },
  youtubeText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 14,
  },
  tabRow: {
    flexDirection: "row",
    backgroundColor: Colors.light.surfaceSecondary,
    borderRadius: 10,
    padding: 3,
    marginBottom: 16,
  },
  tab: {
    flex: 1,
    paddingVertical: 8,
    alignItems: "center",
    borderRadius: 8,
  },
  tabActive: {
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 2,
  },
  tabText: {
    fontSize: 14,
    fontWeight: "500",
    color: Colors.light.textSecondary,
  },
  tabTextActive: {
    color: Colors.light.text,
    fontWeight: "600",
  },
  scrollContent: {
    flex: 1,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: Colors.light.text,
    marginBottom: 10,
  },
  stepRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
    marginBottom: 10,
  },
  stepNumber: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: Colors.light.accent,
    alignItems: "center",
    justifyContent: "center",
  },
  stepNumberText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "700",
  },
  stepText: {
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
    color: Colors.light.text,
  },
  cueRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 8,
    marginBottom: 8,
  },
  cueText: {
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
    color: Colors.light.text,
  },
  muscleGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  muscleChipPrimary: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#FDE8E8",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#F5C6C6",
  },
  muscleChipPrimaryText: {
    fontSize: 13,
    fontWeight: "600",
    color: Colors.light.error,
  },
  muscleChipSecondary: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: Colors.light.surfaceSecondary,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  muscleChipSecondaryText: {
    fontSize: 13,
    fontWeight: "500",
    color: Colors.light.textSecondary,
  },
  bodyDiagram: {
    marginTop: 20,
    backgroundColor: Colors.light.surfaceSecondary,
    borderRadius: 16,
    padding: 16,
  },
  diagramTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.light.text,
    marginBottom: 12,
    textAlign: "center",
  },
  diagramBody: {
    flexDirection: "row",
    gap: 12,
  },
  diagramSide: {
    flex: 1,
  },
  diagramLabel: {
    fontSize: 12,
    fontWeight: "700",
    color: Colors.light.textMuted,
    textTransform: "uppercase",
    letterSpacing: 1,
    marginBottom: 8,
  },
  muscleBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 6,
    paddingHorizontal: 8,
    borderRadius: 6,
    marginBottom: 4,
    backgroundColor: "transparent",
  },
  muscleBarPrimary: {
    backgroundColor: "#FDE8E8",
  },
  muscleBarSecondary: {
    backgroundColor: "#E8F0FE",
  },
  muscleBarText: {
    fontSize: 11,
    color: Colors.light.textMuted,
    flex: 1,
  },
  muscleBarTextActive: {
    color: Colors.light.text,
    fontWeight: "600",
  },
  intensityDots: {
    flexDirection: "row",
    gap: 3,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  dotActive: {
    backgroundColor: Colors.light.error,
  },
  dotMuted: {
    backgroundColor: Colors.light.border,
  },
});
