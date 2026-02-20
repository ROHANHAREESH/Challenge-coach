import { View, Text, StyleSheet, ScrollView, Platform } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import Colors from "@/constants/colors";
import { useApp } from "@/context/AppContext";

export default function LeaderboardScreen() {
  const insets = useSafeAreaInsets();
  const webTopInset = Platform.OS === "web" ? 67 : 0;
  const { activeChallenge } = useApp();

  const participants = activeChallenge
    ? [...activeChallenge.participants].sort((a, b) => b.bestPushups - a.bestPushups)
    : [];

  if (!activeChallenge || participants.length === 0) {
    return (
      <View style={[styles.screen, styles.emptyContainer]}>
        <View style={{ paddingTop: insets.top + webTopInset }} />
        <Ionicons name="podium-outline" size={48} color={Colors.light.textMuted} />
        <Text style={styles.emptyTitle}>No leaderboard yet</Text>
        <Text style={styles.emptyDesc}>
          Join or create a challenge to see the leaderboard.
        </Text>
      </View>
    );
  }

  const getMedalColor = (rank: number) => {
    if (rank === 0) return "#FFD700";
    if (rank === 1) return "#C0C0C0";
    if (rank === 2) return "#CD7F32";
    return Colors.light.textMuted;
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
      <Text style={styles.pageTitle}>Leaderboard</Text>
      <Text style={styles.challengeName}>{activeChallenge.name}</Text>

      <View style={styles.podium}>
        {participants.slice(0, 3).map((p, rank) => {
          const height = rank === 0 ? 100 : rank === 1 ? 75 : 55;
          const order = rank === 0 ? 1 : rank === 1 ? 0 : 2;
          return (
            <View key={p.id} style={[styles.podiumItem, { order }]}>
              <View style={[styles.podiumAvatar, { borderColor: getMedalColor(rank) }]}>
                <Text style={styles.podiumAvatarText}>{p.avatar}</Text>
                {rank < 3 && (
                  <View style={[styles.medalBadge, { backgroundColor: getMedalColor(rank) }]}>
                    <Text style={styles.medalText}>{rank + 1}</Text>
                  </View>
                )}
              </View>
              <Text style={styles.podiumName} numberOfLines={1}>
                {p.name}
              </Text>
              <Text style={styles.podiumScore}>{p.bestPushups} max</Text>
              <View style={[styles.podiumBar, { height, backgroundColor: `${getMedalColor(rank)}30` }]}>
                <Text style={[styles.podiumBarText, { color: getMedalColor(rank) }]}>
                  {p.completionPercent}%
                </Text>
              </View>
            </View>
          );
        })}
      </View>

      <Text style={styles.sectionTitle}>All Participants</Text>

      {participants.map((p, index) => (
        <View key={p.id} style={styles.participantRow}>
          <Text style={styles.rankNumber}>{index + 1}</Text>
          <View style={[styles.rowAvatar, index < 3 && { borderColor: getMedalColor(index) }]}>
            <Text style={styles.rowAvatarText}>{p.avatar}</Text>
          </View>
          <View style={styles.rowInfo}>
            <Text style={styles.rowName}>{p.name}</Text>
            <Text style={styles.rowJoined}>Joined {p.joinedAt}</Text>
          </View>
          <View style={styles.rowStats}>
            <View style={styles.statColumn}>
              <Text style={styles.statValue}>{p.bestPushups}</Text>
              <Text style={styles.statLabel}>Push-ups</Text>
            </View>
            <View style={styles.statColumn}>
              <Text style={styles.statValue}>{p.bestPullups}</Text>
              <Text style={styles.statLabel}>Pull-ups</Text>
            </View>
            <View style={styles.statColumn}>
              <Text style={[styles.statValue, { color: Colors.light.accent }]}>
                {p.completionPercent}%
              </Text>
              <Text style={styles.statLabel}>Done</Text>
            </View>
          </View>
        </View>
      ))}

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
  challengeName: {
    fontSize: 15,
    color: Colors.light.textSecondary,
    marginBottom: 24,
  },
  podium: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "flex-end",
    gap: 12,
    marginBottom: 28,
    paddingHorizontal: 10,
  },
  podiumItem: {
    alignItems: "center",
    flex: 1,
  },
  podiumAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.light.surfaceSecondary,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: Colors.light.border,
    marginBottom: 6,
  },
  podiumAvatarText: {
    fontSize: 18,
    fontWeight: "700",
    color: Colors.light.text,
  },
  medalBadge: {
    position: "absolute",
    bottom: -4,
    right: -4,
    width: 20,
    height: 20,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: "#fff",
  },
  medalText: {
    fontSize: 10,
    fontWeight: "700",
    color: "#fff",
  },
  podiumName: {
    fontSize: 13,
    fontWeight: "600",
    color: Colors.light.text,
    marginBottom: 2,
  },
  podiumScore: {
    fontSize: 11,
    color: Colors.light.textSecondary,
    marginBottom: 6,
  },
  podiumBar: {
    width: "100%",
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "flex-end",
    paddingBottom: 8,
  },
  podiumBarText: {
    fontSize: 12,
    fontWeight: "700",
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: Colors.light.text,
    marginBottom: 12,
  },
  participantRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.light.surface,
    borderRadius: 16,
    padding: 14,
    marginBottom: 8,
    gap: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
  rankNumber: {
    fontSize: 16,
    fontWeight: "700",
    color: Colors.light.textMuted,
    width: 24,
    textAlign: "center",
  },
  rowAvatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: Colors.light.surfaceSecondary,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: Colors.light.border,
  },
  rowAvatarText: {
    fontSize: 15,
    fontWeight: "700",
    color: Colors.light.text,
  },
  rowInfo: {
    flex: 1,
  },
  rowName: {
    fontSize: 15,
    fontWeight: "600",
    color: Colors.light.text,
  },
  rowJoined: {
    fontSize: 11,
    color: Colors.light.textMuted,
  },
  rowStats: {
    flexDirection: "row",
    gap: 12,
  },
  statColumn: {
    alignItems: "center",
  },
  statValue: {
    fontSize: 15,
    fontWeight: "700",
    color: Colors.light.text,
  },
  statLabel: {
    fontSize: 10,
    color: Colors.light.textMuted,
  },
});
