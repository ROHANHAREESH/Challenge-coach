import { useRef, useEffect, useState, useCallback } from "react";
import {
  View,
  Pressable,
  StyleSheet,
  Animated,
  Platform,
  LayoutChangeEvent,
} from "react-native";
import { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import { BlurView } from "expo-blur";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import Colors from "@/constants/colors";

const TABS = [
  { name: "index",       label: "Home",     icon: "home"     as const, iconOutline: "home-outline"     as const },
  { name: "today",       label: "Today",    icon: "flame"    as const, iconOutline: "flame-outline"    as const },
  { name: "leaderboard", label: "Ranks",    icon: "podium"   as const, iconOutline: "podium-outline"   as const },
  { name: "settings",    label: "Settings", icon: "settings" as const, iconOutline: "settings-outline" as const },
];

export default function GlassTabBar({ state, navigation }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  const [barWidth, setBarWidth] = useState(0);
  const tabWidth = barWidth / TABS.length;

  const slideX = useRef(new Animated.Value(0)).current;
  const scaleAnims = useRef(TABS.map((_, i) => new Animated.Value(i === 0 ? 1 : 0))).current;

  useEffect(() => {
    if (tabWidth === 0) return;
    const useNative = Platform.OS !== "web";

    Animated.spring(slideX, {
      toValue: state.index * tabWidth,
      useNativeDriver: useNative,
      stiffness: 300,
      damping: 26,
      mass: 0.85,
    }).start();

    scaleAnims.forEach((anim, i) => {
      Animated.spring(anim, {
        toValue: i === state.index ? 1 : 0,
        useNativeDriver: useNative,
        stiffness: 280,
        damping: 22,
        mass: 0.7,
      }).start();
    });
  }, [state.index, tabWidth]);

  useEffect(() => {
    if (tabWidth > 0) {
      slideX.setValue(state.index * tabWidth);
    }
  }, [tabWidth]);

  const handleLayout = useCallback((e: LayoutChangeEvent) => {
    const w = e.nativeEvent.layout.width;
    setBarWidth(w);
  }, []);

  const handlePress = (index: number, routeName: string) => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    const isFocused = state.index === index;
    const event = navigation.emit({
      type: "tabPress",
      target: state.routes[index]?.key,
      canPreventDefault: true,
    });
    if (!isFocused && !event.defaultPrevented) {
      navigation.navigate(routeName);
    }
  };

  const bottomPadding = Platform.OS === "web" ? 34 : Math.max(insets.bottom, 12);

  return (
    <View style={[styles.outerContainer, { paddingBottom: bottomPadding }]}>
      <View style={styles.barWrapper} onLayout={handleLayout}>
        {Platform.OS === "ios" ? (
          <BlurView
            intensity={85}
            tint="extraLight"
            style={StyleSheet.absoluteFill}
          />
        ) : (
          <View style={[StyleSheet.absoluteFill, styles.nonIosBg]} />
        )}

        <View style={[StyleSheet.absoluteFill, styles.glassOverlay]} />

        {barWidth > 0 && (
          <Animated.View
            style={[
              styles.slidingPill,
              {
                width: tabWidth - 10,
                transform: [{ translateX: slideX }],
              },
            ]}
          >
            {Platform.OS === "ios" ? (
              <BlurView
                intensity={30}
                tint="light"
                style={[StyleSheet.absoluteFill, { borderRadius: 28 }]}
              />
            ) : (
              <View style={styles.pillAndroid} />
            )}
            <View style={styles.pillInner} />
          </Animated.View>
        )}

        {TABS.map((tab, index) => {
          const isFocused = state.index === index;

          const scale = scaleAnims[index].interpolate({
            inputRange: [0, 1],
            outputRange: [0.85, 1.15],
          });
          const opacity = scaleAnims[index].interpolate({
            inputRange: [0, 1],
            outputRange: [0.45, 1],
          });
          const labelOpacity = scaleAnims[index].interpolate({
            inputRange: [0, 0.5, 1],
            outputRange: [0, 0, 1],
          });
          const labelTranslate = scaleAnims[index].interpolate({
            inputRange: [0, 1],
            outputRange: [4, 0],
          });

          return (
            <Pressable
              key={tab.name}
              style={styles.tabItem}
              onPress={() => handlePress(index, tab.name)}
              accessibilityRole="tab"
              accessibilityState={{ selected: isFocused }}
              accessibilityLabel={tab.label}
            >
              <Animated.View
                style={[
                  styles.tabContent,
                  { transform: [{ scale }], opacity },
                ]}
              >
                <Ionicons
                  name={isFocused ? tab.icon : tab.iconOutline}
                  size={22}
                  color={isFocused ? Colors.light.accent : Colors.light.tabIconDefault}
                />
                <Animated.Text
                  style={[
                    styles.tabLabel,
                    {
                      opacity: labelOpacity,
                      transform: [{ translateY: labelTranslate }],
                      color: Colors.light.accent,
                    },
                  ]}
                  numberOfLines={1}
                >
                  {tab.label}
                </Animated.Text>
              </Animated.View>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  outerContainer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    alignItems: "center",
    paddingHorizontal: 18,
    pointerEvents: "box-none",
  },
  barWrapper: {
    width: "100%",
    flexDirection: "row",
    borderRadius: 40,
    height: 66,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.7)",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.14,
    shadowRadius: 28,
    elevation: 16,
  },
  nonIosBg: {
    backgroundColor: "rgba(255, 255, 255, 0.96)",
    borderRadius: 40,
  },
  glassOverlay: {
    backgroundColor: "rgba(255, 255, 255, 0.18)",
    borderRadius: 40,
  },
  slidingPill: {
    position: "absolute",
    top: 5,
    bottom: 5,
    left: 5,
    borderRadius: 32,
    overflow: "hidden",
  },
  pillInner: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(255, 255, 255, 0.6)",
    borderRadius: 32,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.9)",
  },
  pillAndroid: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(255, 107, 53, 0.1)",
    borderRadius: 32,
    borderWidth: 1.5,
    borderColor: "rgba(255, 107, 53, 0.22)",
  },
  tabItem: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    zIndex: 2,
  },
  tabContent: {
    alignItems: "center",
    justifyContent: "center",
    gap: 2,
    minHeight: 36,
  },
  tabLabel: {
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 0.3,
  },
});
