import { createContext, useContext, useState, useMemo, useCallback, ReactNode, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  Challenge,
  Participant,
  WorkoutSession,
  DEMO_CHALLENGE,
  DEMO_PARTICIPANTS,
  getTierForMax,
  generateJoinCode,
  PlanTier,
} from "@/data/demoData";

interface CompletedSet {
  sessionDay: number;
  setIndex: number;
  completedAt: string;
}

interface AppState {
  demoMode: boolean;
  challenges: Challenge[];
  activeChallenge: Challenge | null;
  userName: string;
  baselinePushups: number;
  baselinePullups: number;
  completedSets: CompletedSet[];
  currentTier: PlanTier | null;
  hasCompletedBaseline: boolean;
}

interface AppContextValue extends AppState {
  setDemoMode: (v: boolean) => void;
  setUserName: (name: string) => void;
  createChallenge: (name: string, goal: string, weeks: number) => Challenge;
  joinChallenge: (code: string) => Challenge | null;
  setActiveChallenge: (c: Challenge | null) => void;
  submitBaseline: (pushups: number, pullups: number) => void;
  markSetComplete: (sessionDay: number, setIndex: number) => void;
  isSetCompleted: (sessionDay: number, setIndex: number) => boolean;
  getTodaySession: () => WorkoutSession | null;
  getCompletionPercent: () => number;
}

const AppContext = createContext<AppContextValue | null>(null);

const STORAGE_KEY = "@challenge_coach_state";

export function AppProvider({ children }: { children: ReactNode }) {
  const [demoMode, setDemoModeState] = useState(true);
  const [challenges, setChallenges] = useState<Challenge[]>([DEMO_CHALLENGE]);
  const [activeChallenge, setActiveChallengeState] = useState<Challenge | null>(DEMO_CHALLENGE);
  const [userName, setUserNameState] = useState("You");
  const [baselinePushups, setBaselinePushups] = useState(22);
  const [baselinePullups, setBaselinePullups] = useState(8);
  const [completedSets, setCompletedSets] = useState<CompletedSet[]>([]);
  const [currentTier, setCurrentTier] = useState<PlanTier | null>(getTierForMax(22));
  const [hasCompletedBaseline, setHasCompletedBaseline] = useState(true);

  useEffect(() => {
    loadState();
  }, []);

  const loadState = async () => {
    try {
      const stored = await AsyncStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed.demoMode !== undefined) setDemoModeState(parsed.demoMode);
        if (parsed.userName) setUserNameState(parsed.userName);
        if (parsed.baselinePushups !== undefined) setBaselinePushups(parsed.baselinePushups);
        if (parsed.baselinePullups !== undefined) setBaselinePullups(parsed.baselinePullups);
        if (parsed.completedSets) setCompletedSets(parsed.completedSets);
        if (parsed.hasCompletedBaseline !== undefined) setHasCompletedBaseline(parsed.hasCompletedBaseline);
        if (parsed.baselinePushups !== undefined) {
          setCurrentTier(getTierForMax(parsed.baselinePushups));
        }
      }
    } catch {}
  };

  const saveState = useCallback(async (state: Partial<AppState>) => {
    try {
      const stored = await AsyncStorage.getItem(STORAGE_KEY);
      const current = stored ? JSON.parse(stored) : {};
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify({ ...current, ...state }));
    } catch {}
  }, []);

  const setDemoMode = useCallback((v: boolean) => {
    setDemoModeState(v);
    saveState({ demoMode: v });
  }, [saveState]);

  const setUserName = useCallback((name: string) => {
    setUserNameState(name);
    saveState({ userName: name });
  }, [saveState]);

  const createChallenge = useCallback((name: string, goal: string, weeks: number): Challenge => {
    const challenge: Challenge = {
      id: `ch-${Date.now()}`,
      name,
      goal,
      durationWeeks: weeks,
      joinCode: generateJoinCode(),
      createdAt: new Date().toISOString().split("T")[0],
      participants: [
        {
          id: "p1",
          name: userName,
          avatar: userName[0]?.toUpperCase() || "U",
          bestPushups: baselinePushups,
          bestPullups: baselinePullups,
          completionPercent: 0,
          joinedAt: new Date().toISOString().split("T")[0],
        },
      ],
    };
    setChallenges((prev) => [...prev, challenge]);
    setActiveChallengeState(challenge);
    return challenge;
  }, [userName, baselinePushups, baselinePullups]);

  const joinChallenge = useCallback((code: string): Challenge | null => {
    const found = challenges.find((c) => c.joinCode.toUpperCase() === code.toUpperCase());
    if (found) {
      const alreadyJoined = found.participants.some((p) => p.id === "p1");
      if (!alreadyJoined) {
        found.participants.push({
          id: "p1",
          name: userName,
          avatar: userName[0]?.toUpperCase() || "U",
          bestPushups: baselinePushups,
          bestPullups: baselinePullups,
          completionPercent: 0,
          joinedAt: new Date().toISOString().split("T")[0],
        });
      }
      setActiveChallengeState(found);
      return found;
    }
    return null;
  }, [challenges, userName, baselinePushups, baselinePullups]);

  const setActiveChallenge = useCallback((c: Challenge | null) => {
    setActiveChallengeState(c);
  }, []);

  const submitBaseline = useCallback((pushups: number, pullups: number) => {
    setBaselinePushups(pushups);
    setBaselinePullups(pullups);
    const tier = getTierForMax(pushups);
    setCurrentTier(tier);
    setHasCompletedBaseline(true);
    saveState({ baselinePushups: pushups, baselinePullups: pullups, hasCompletedBaseline: true });
  }, [saveState]);

  const markSetComplete = useCallback((sessionDay: number, setIndex: number) => {
    const newSet: CompletedSet = {
      sessionDay,
      setIndex,
      completedAt: new Date().toISOString(),
    };
    setCompletedSets((prev) => {
      const updated = [...prev, newSet];
      saveState({ completedSets: updated });
      return updated;
    });
  }, [saveState]);

  const isSetCompleted = useCallback((sessionDay: number, setIndex: number): boolean => {
    return completedSets.some((s) => s.sessionDay === sessionDay && s.setIndex === setIndex);
  }, [completedSets]);

  const getTodaySession = useCallback((): WorkoutSession | null => {
    if (!currentTier) return null;
    const dayOfWeek = new Date().getDay();
    const sessionIndex = dayOfWeek <= 2 ? 0 : dayOfWeek <= 4 ? 1 : 2;
    return currentTier.weekPlan.sessions[sessionIndex] || currentTier.weekPlan.sessions[0];
  }, [currentTier]);

  const getCompletionPercent = useCallback((): number => {
    if (!currentTier) return 0;
    const totalSets = currentTier.weekPlan.sessions.reduce((acc, s) => acc + s.sets.length, 0);
    if (totalSets === 0) return 0;
    return Math.round((completedSets.length / totalSets) * 100);
  }, [currentTier, completedSets]);

  const value = useMemo(
    () => ({
      demoMode,
      challenges,
      activeChallenge,
      userName,
      baselinePushups,
      baselinePullups,
      completedSets,
      currentTier,
      hasCompletedBaseline,
      setDemoMode,
      setUserName,
      createChallenge,
      joinChallenge,
      setActiveChallenge,
      submitBaseline,
      markSetComplete,
      isSetCompleted,
      getTodaySession,
      getCompletionPercent,
    }),
    [
      demoMode,
      challenges,
      activeChallenge,
      userName,
      baselinePushups,
      baselinePullups,
      completedSets,
      currentTier,
      hasCompletedBaseline,
      setDemoMode,
      setUserName,
      createChallenge,
      joinChallenge,
      setActiveChallenge,
      submitBaseline,
      markSetComplete,
      isSetCompleted,
      getTodaySession,
      getCompletionPercent,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used within AppProvider");
  return context;
}
