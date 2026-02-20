import { useState, useEffect, useRef, useCallback } from "react";
import { View, Text, StyleSheet, Pressable, Platform } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  Easing,
} from "react-native-reanimated";
import Colors from "@/constants/colors";

interface Props {
  seconds: number;
  onComplete: () => void;
  autoStart?: boolean;
}

export default function RestTimer({ seconds, onComplete, autoStart = false }: Props) {
  const [timeLeft, setTimeLeft] = useState(seconds);
  const [isRunning, setIsRunning] = useState(autoStart);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const progress = useSharedValue(autoStart ? 1 : 0);

  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      progress.value = withTiming(timeLeft / seconds, {
        duration: 300,
        easing: Easing.out(Easing.quad),
      });
      intervalRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(intervalRef.current!);
            setIsRunning(false);
            if (Platform.OS !== "web") {
              Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
            }
            onComplete();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isRunning]);

  useEffect(() => {
    if (isRunning) {
      progress.value = withTiming(timeLeft / seconds, {
        duration: 950,
        easing: Easing.linear,
      });
    }
  }, [timeLeft]);

  const startTimer = useCallback(() => {
    setTimeLeft(seconds);
    setIsRunning(true);
    progress.value = 1;
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }
  }, [seconds]);

  const resetTimer = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    setIsRunning(false);
    setTimeLeft(seconds);
    progress.value = 0;
  }, [seconds]);

  const progressStyle = useAnimatedStyle(() => ({
    width: `${progress.value * 100}%`,
  }));

  const formatTime = (s: number) => {
    const mins = Math.floor(s / 60);
    const secs = s % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <View style={styles.container}>
      <View style={styles.timerRow}>
        <Text style={[styles.timeText, timeLeft <= 5 && timeLeft > 0 && isRunning && styles.timeTextUrgent]}>
          {formatTime(timeLeft)}
        </Text>
        {!isRunning && timeLeft === seconds ? (
          <Pressable onPress={startTimer} style={styles.actionButton}>
            <Ionicons name="play" size={18} color="#fff" />
          </Pressable>
        ) : isRunning ? (
          <Pressable onPress={resetTimer} style={[styles.actionButton, styles.resetButton]}>
            <Ionicons name="refresh" size={18} color={Colors.light.textSecondary} />
          </Pressable>
        ) : (
          <View style={styles.doneIndicator}>
            <Ionicons name="checkmark" size={18} color={Colors.light.success} />
          </View>
        )}
      </View>
      <View style={styles.progressTrack}>
        <Animated.View style={[styles.progressFill, progressStyle]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.light.surfaceSecondary,
    borderRadius: 12,
    padding: 12,
    gap: 8,
  },
  timerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  timeText: {
    fontSize: 28,
    fontWeight: "700",
    color: Colors.light.text,
    fontVariant: ["tabular-nums"],
  },
  timeTextUrgent: {
    color: Colors.light.error,
  },
  actionButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.light.accent,
    alignItems: "center",
    justifyContent: "center",
  },
  resetButton: {
    backgroundColor: Colors.light.border,
  },
  doneIndicator: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#E8F8EE",
    alignItems: "center",
    justifyContent: "center",
  },
  progressTrack: {
    height: 4,
    borderRadius: 2,
    backgroundColor: Colors.light.border,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    backgroundColor: Colors.light.accent,
    borderRadius: 2,
  },
});
