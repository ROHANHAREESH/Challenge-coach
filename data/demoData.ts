export interface ExerciseCard {
  id: string;
  name: string;
  youtubeUrl: string;
  steps: string[];
  formCues: string[];
  commonMistakes: string[];
  primaryMuscles: string[];
  secondaryMuscles: string[];
}

export interface WorkoutSession {
  day: number;
  label: string;
  sets: WorkoutSet[];
}

export interface WorkoutSet {
  exercise: string;
  reps: number;
  restSeconds: number;
}

export interface WeekPlan {
  week: number;
  sessions: WorkoutSession[];
}

export interface PlanTier {
  tier: string;
  minMax: number;
  maxMax: number;
  goalWeeks: number;
  weekPlan: WeekPlan;
}

export interface Participant {
  id: string;
  name: string;
  avatar: string;
  bestPushups: number;
  bestPullups: number;
  completionPercent: number;
  joinedAt: string;
}

export interface Challenge {
  id: string;
  name: string;
  goal: string;
  durationWeeks: number;
  joinCode: string;
  createdAt: string;
  participants: Participant[];
}

export const EXERCISE_CARDS: Record<string, ExerciseCard> = {
  pushup: {
    id: "pushup",
    name: "Push-up",
    youtubeUrl: "https://www.youtube.com/watch?v=IODxDxX7oi4",
    steps: [
      "Place hands slightly wider than shoulder-width apart",
      "Extend legs back, balancing on toes and hands",
      "Keep body in a straight line from head to heels",
      "Lower chest toward the floor by bending elbows",
      "Push back up to starting position",
    ],
    formCues: [
      "Engage your core throughout the movement",
      "Keep elbows at 45-degree angle, not flared out",
      "Look slightly ahead, not straight down",
      "Full range of motion: chest nearly touches floor",
      "Exhale on the push up, inhale on the way down",
    ],
    commonMistakes: [
      "Sagging hips (weak core engagement)",
      "Flaring elbows out to 90 degrees",
      "Not going low enough (partial reps)",
      "Piking hips up too high",
      "Holding breath during the movement",
    ],
    primaryMuscles: ["Chest", "Triceps", "Anterior Deltoids"],
    secondaryMuscles: ["Core", "Serratus Anterior"],
  },
  pullup: {
    id: "pullup",
    name: "Pull-up",
    youtubeUrl: "https://www.youtube.com/watch?v=eGo4IYlbE5g",
    steps: [
      "Grip the bar with hands shoulder-width apart, palms facing away",
      "Hang with arms fully extended, shoulders engaged",
      "Pull yourself up until chin clears the bar",
      "Pause briefly at the top",
      "Lower yourself with control back to full hang",
    ],
    formCues: [
      "Initiate the pull by engaging your lats, not just arms",
      "Drive elbows down and back",
      "Keep core tight to prevent swinging",
      "Retract shoulder blades at the top",
      "Control the descent (2-3 seconds)",
    ],
    commonMistakes: [
      "Kipping or swinging for momentum",
      "Not achieving full range of motion",
      "Using only arm muscles instead of back",
      "Shrugging shoulders up to ears",
      "Rushing the negative/lowering phase",
    ],
    primaryMuscles: ["Latissimus Dorsi", "Biceps", "Posterior Deltoids"],
    secondaryMuscles: ["Forearms", "Rhomboids", "Core"],
  },
};

export const PUSHUP_PLAN_TIERS: PlanTier[] = [
  {
    tier: "beginner",
    minMax: 0,
    maxMax: 15,
    goalWeeks: 12,
    weekPlan: {
      week: 1,
      sessions: [
        {
          day: 1,
          label: "Monday",
          sets: [
            { exercise: "Push-up", reps: 5, restSeconds: 60 },
            { exercise: "Push-up", reps: 5, restSeconds: 60 },
            { exercise: "Push-up", reps: 4, restSeconds: 60 },
            { exercise: "Push-up", reps: 3, restSeconds: 0 },
          ],
        },
        {
          day: 3,
          label: "Wednesday",
          sets: [
            { exercise: "Push-up", reps: 6, restSeconds: 60 },
            { exercise: "Push-up", reps: 5, restSeconds: 60 },
            { exercise: "Push-up", reps: 5, restSeconds: 60 },
            { exercise: "Push-up", reps: 4, restSeconds: 0 },
          ],
        },
        {
          day: 5,
          label: "Friday",
          sets: [
            { exercise: "Push-up", reps: 7, restSeconds: 60 },
            { exercise: "Push-up", reps: 6, restSeconds: 60 },
            { exercise: "Push-up", reps: 5, restSeconds: 60 },
            { exercise: "Push-up", reps: 5, restSeconds: 0 },
          ],
        },
      ],
    },
  },
  {
    tier: "intermediate",
    minMax: 16,
    maxMax: 35,
    goalWeeks: 8,
    weekPlan: {
      week: 1,
      sessions: [
        {
          day: 1,
          label: "Monday",
          sets: [
            { exercise: "Push-up", reps: 12, restSeconds: 45 },
            { exercise: "Push-up", reps: 10, restSeconds: 45 },
            { exercise: "Push-up", reps: 10, restSeconds: 45 },
            { exercise: "Push-up", reps: 8, restSeconds: 45 },
            { exercise: "Push-up", reps: 8, restSeconds: 0 },
          ],
        },
        {
          day: 3,
          label: "Wednesday",
          sets: [
            { exercise: "Push-up", reps: 14, restSeconds: 45 },
            { exercise: "Push-up", reps: 12, restSeconds: 45 },
            { exercise: "Push-up", reps: 10, restSeconds: 45 },
            { exercise: "Push-up", reps: 10, restSeconds: 45 },
            { exercise: "Push-up", reps: 8, restSeconds: 0 },
          ],
        },
        {
          day: 5,
          label: "Friday",
          sets: [
            { exercise: "Push-up", reps: 15, restSeconds: 45 },
            { exercise: "Push-up", reps: 13, restSeconds: 45 },
            { exercise: "Push-up", reps: 12, restSeconds: 45 },
            { exercise: "Push-up", reps: 10, restSeconds: 45 },
            { exercise: "Push-up", reps: 10, restSeconds: 0 },
          ],
        },
      ],
    },
  },
  {
    tier: "advanced",
    minMax: 36,
    maxMax: 100,
    goalWeeks: 5,
    weekPlan: {
      week: 1,
      sessions: [
        {
          day: 1,
          label: "Monday",
          sets: [
            { exercise: "Push-up", reps: 20, restSeconds: 30 },
            { exercise: "Push-up", reps: 18, restSeconds: 30 },
            { exercise: "Push-up", reps: 16, restSeconds: 30 },
            { exercise: "Push-up", reps: 14, restSeconds: 30 },
            { exercise: "Push-up", reps: 12, restSeconds: 0 },
          ],
        },
        {
          day: 3,
          label: "Wednesday",
          sets: [
            { exercise: "Push-up", reps: 22, restSeconds: 30 },
            { exercise: "Push-up", reps: 20, restSeconds: 30 },
            { exercise: "Push-up", reps: 18, restSeconds: 30 },
            { exercise: "Push-up", reps: 16, restSeconds: 30 },
            { exercise: "Push-up", reps: 14, restSeconds: 0 },
          ],
        },
        {
          day: 5,
          label: "Friday",
          sets: [
            { exercise: "Push-up", reps: 25, restSeconds: 30 },
            { exercise: "Push-up", reps: 22, restSeconds: 30 },
            { exercise: "Push-up", reps: 20, restSeconds: 30 },
            { exercise: "Push-up", reps: 18, restSeconds: 30 },
            { exercise: "Push-up", reps: 15, restSeconds: 0 },
          ],
        },
      ],
    },
  },
];

export const DEMO_PARTICIPANTS: Participant[] = [
  {
    id: "p1",
    name: "You",
    avatar: "Y",
    bestPushups: 22,
    bestPullups: 8,
    completionPercent: 85,
    joinedAt: "2026-02-15",
  },
  {
    id: "p2",
    name: "Alex",
    avatar: "A",
    bestPushups: 30,
    bestPullups: 12,
    completionPercent: 92,
    joinedAt: "2026-02-15",
  },
  {
    id: "p3",
    name: "Jordan",
    avatar: "J",
    bestPushups: 18,
    bestPullups: 5,
    completionPercent: 68,
    joinedAt: "2026-02-16",
  },
  {
    id: "p4",
    name: "Sam",
    avatar: "S",
    bestPushups: 25,
    bestPullups: 10,
    completionPercent: 78,
    joinedAt: "2026-02-17",
  },
];

export const DEMO_CHALLENGE: Challenge = {
  id: "demo-challenge-1",
  name: "50 Push-up Challenge",
  goal: "50 Push-ups",
  durationWeeks: 8,
  joinCode: "PUSH50",
  createdAt: "2026-02-15",
  participants: DEMO_PARTICIPANTS,
};

export function getTierForMax(max: number): PlanTier {
  for (const tier of PUSHUP_PLAN_TIERS) {
    if (max >= tier.minMax && max <= tier.maxMax) {
      return tier;
    }
  }
  return PUSHUP_PLAN_TIERS[PUSHUP_PLAN_TIERS.length - 1];
}

export function generateJoinCode(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  for (let i = 0; i < 6; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return code;
}
