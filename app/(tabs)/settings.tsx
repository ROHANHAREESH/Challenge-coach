import { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ScrollView,
  Switch,
  TextInput,
  Alert,
  Platform,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import Colors from "@/constants/colors";
import { useApp } from "@/context/AppContext";

export default function SettingsScreen() {
  const insets = useSafeAreaInsets();
  const webTopInset = Platform.OS === "web" ? 67 : 0;
  const { demoMode, setDemoMode, userName, setUserName, baselinePushups, baselinePullups, currentTier } = useApp();
  const [editingName, setEditingName] = useState(false);
  const [nameInput, setNameInput] = useState(userName);

  const handleToggleDemo = (value: boolean) => {
    if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setDemoMode(value);
  };

  const handleSaveName = () => {
    if (nameInput.trim()) {
      setUserName(nameInput.trim());
    }
    setEditingName(false);
  };

  const handleRegenerate = () => {
    Alert.alert(
      "Regenerate with AI",
      "This feature requires AI integration. Enable Demo Mode for cached results.",
      [{ text: "OK" }]
    );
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
      <Text style={styles.pageTitle}>Settings</Text>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Profile</Text>
        <View style={styles.card}>
          <View style={styles.row}>
            <View style={styles.rowLeft}>
              <Ionicons name="person" size={20} color={Colors.light.accent} />
              <Text style={styles.rowLabel}>Display Name</Text>
            </View>
            {editingName ? (
              <View style={styles.editRow}>
                <TextInput
                  style={styles.nameInput}
                  value={nameInput}
                  onChangeText={setNameInput}
                  autoFocus
                  returnKeyType="done"
                  onSubmitEditing={handleSaveName}
                />
                <Pressable onPress={handleSaveName} hitSlop={8}>
                  <Ionicons name="checkmark-circle" size={24} color={Colors.light.success} />
                </Pressable>
              </View>
            ) : (
              <Pressable onPress={() => setEditingName(true)} style={styles.editButton}>
                <Text style={styles.rowValue}>{userName}</Text>
                <Ionicons name="pencil" size={16} color={Colors.light.textMuted} />
              </Pressable>
            )}
          </View>

          <View style={styles.divider} />

          <View style={styles.row}>
            <View style={styles.rowLeft}>
              <MaterialCommunityIcons name="arm-flex" size={20} color={Colors.light.accent} />
              <Text style={styles.rowLabel}>Baseline Push-ups</Text>
            </View>
            <Text style={styles.rowValue}>{baselinePushups} max</Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.row}>
            <View style={styles.rowLeft}>
              <MaterialCommunityIcons name="arm-flex-outline" size={20} color={Colors.light.accent} />
              <Text style={styles.rowLabel}>Baseline Pull-ups</Text>
            </View>
            <Text style={styles.rowValue}>{baselinePullups} max</Text>
          </View>

          {currentTier && (
            <>
              <View style={styles.divider} />
              <View style={styles.row}>
                <View style={styles.rowLeft}>
                  <Ionicons name="trophy" size={20} color={Colors.light.accent} />
                  <Text style={styles.rowLabel}>Training Tier</Text>
                </View>
                <View style={styles.tierBadge}>
                  <Text style={styles.tierText}>{currentTier.tier}</Text>
                </View>
              </View>
            </>
          )}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Demo Controls</Text>
        <View style={styles.card}>
          <View style={styles.row}>
            <View style={styles.rowLeft}>
              <Ionicons name="flask" size={20} color="#8B5CF6" />
              <View>
                <Text style={styles.rowLabel}>Demo Mode</Text>
                <Text style={styles.rowHint}>Uses cached data for instant results</Text>
              </View>
            </View>
            <Switch
              value={demoMode}
              onValueChange={handleToggleDemo}
              trackColor={{ false: Colors.light.border, true: Colors.light.accentLight }}
              thumbColor={demoMode ? Colors.light.accent : "#f4f4f4"}
            />
          </View>

          {!demoMode && (
            <>
              <View style={styles.divider} />
              <Pressable
                style={({ pressed }) => [styles.regenerateButton, pressed && { opacity: 0.8 }]}
                onPress={handleRegenerate}
              >
                <Ionicons name="sparkles" size={18} color="#fff" />
                <Text style={styles.regenerateText}>Regenerate with AI</Text>
              </Pressable>
            </>
          )}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>About</Text>
        <View style={styles.card}>
          <View style={styles.row}>
            <View style={styles.rowLeft}>
              <Ionicons name="information-circle" size={20} color={Colors.light.textSecondary} />
              <Text style={styles.rowLabel}>Version</Text>
            </View>
            <Text style={styles.rowValue}>1.0.0</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.row}>
            <View style={styles.rowLeft}>
              <Ionicons name="heart" size={20} color={Colors.light.error} />
              <Text style={styles.rowLabel}>Challenge Coach</Text>
            </View>
            <Text style={styles.rowValue}>Made for gym friends</Text>
          </View>
        </View>
      </View>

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
  pageTitle: {
    fontSize: 26,
    fontWeight: "700",
    color: Colors.light.text,
    marginBottom: 24,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: "600",
    color: Colors.light.textMuted,
    textTransform: "uppercase",
    letterSpacing: 0.5,
    marginBottom: 8,
    paddingLeft: 4,
  },
  card: {
    backgroundColor: Colors.light.surface,
    borderRadius: 16,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 16,
  },
  rowLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    flex: 1,
  },
  rowLabel: {
    fontSize: 15,
    color: Colors.light.text,
    fontWeight: "500",
  },
  rowHint: {
    fontSize: 12,
    color: Colors.light.textMuted,
    marginTop: 1,
  },
  rowValue: {
    fontSize: 15,
    color: Colors.light.textSecondary,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.light.surfaceSecondary,
    marginLeft: 46,
  },
  editRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  nameInput: {
    fontSize: 15,
    color: Colors.light.text,
    borderBottomWidth: 1,
    borderBottomColor: Colors.light.accent,
    paddingVertical: 2,
    minWidth: 100,
    textAlign: "right",
  },
  editButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  tierBadge: {
    backgroundColor: Colors.light.accent,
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
  regenerateButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#8B5CF6",
    margin: 16,
    padding: 14,
    borderRadius: 12,
    gap: 8,
  },
  regenerateText: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "600",
  },
});
