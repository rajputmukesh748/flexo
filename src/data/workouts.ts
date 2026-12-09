import type { PlanExercise, WorkoutPlan, WorkoutSession } from "@/types";

export const workoutPlans: WorkoutPlan[] = [
  {
    id: "upper-lower-split",
    title: "Upper / Lower Split",
    description: "Four days a week alternating upper and lower body sessions for steady muscle gain.",
    goal: "Muscle gain",
    source: "manual",
    status: "active",
    days: [
      {
        name: "Upper Body A",
        focus: "Chest and back",
        exercises: [
          { exerciseId: "bench-press", sets: 4, repMin: 6, repMax: 8, restSeconds: 120 },
          { exerciseId: "barbell-row", sets: 4, repMin: 8, repMax: 10, restSeconds: 90 },
          { exerciseId: "overhead-press", sets: 3, repMin: 8, repMax: 10, restSeconds: 90 },
          { exerciseId: "bicep-curl", sets: 3, repMin: 10, repMax: 12, restSeconds: 60 },
          { exerciseId: "tricep-pushdown", sets: 3, repMin: 10, repMax: 12, restSeconds: 60 },
        ],
      },
      {
        name: "Lower Body A",
        focus: "Quads and core",
        exercises: [
          { exerciseId: "back-squat", sets: 4, repMin: 6, repMax: 8, restSeconds: 150 },
          { exerciseId: "leg-press", sets: 3, repMin: 10, repMax: 12, restSeconds: 90 },
          { exerciseId: "walking-lunge", sets: 3, repMin: 10, repMax: 12, restSeconds: 60 },
          { exerciseId: "plank", sets: 3, repMin: 30, repMax: 45, timed: true, restSeconds: 45 },
        ],
      },
      {
        name: "Upper Body B",
        focus: "Shoulders and arms",
        exercises: [
          { exerciseId: "incline-db-press", sets: 4, repMin: 8, repMax: 10, restSeconds: 90 },
          { exerciseId: "lat-pulldown", sets: 4, repMin: 10, repMax: 12, restSeconds: 90 },
          { exerciseId: "lateral-raise", sets: 4, repMin: 12, repMax: 15, restSeconds: 45 },
          { exerciseId: "bicep-curl", sets: 3, repMin: 10, repMax: 12, restSeconds: 60 },
        ],
      },
      {
        name: "Lower Body B",
        focus: "Hamstrings and glutes",
        exercises: [
          { exerciseId: "romanian-deadlift", sets: 4, repMin: 6, repMax: 8, restSeconds: 120 },
          { exerciseId: "leg-press", sets: 3, repMin: 12, repMax: 15, restSeconds: 90 },
          { exerciseId: "hanging-leg-raise", sets: 3, repMin: 8, repMax: 12, restSeconds: 60 },
        ],
      },
    ],
  },
  {
    id: "beginner-full-body",
    title: "Beginner Full Body",
    description: "A three-day starter plan that covers every major muscle group.",
    goal: "General fitness",
    source: "ai",
    status: "draft",
    days: [
      {
        name: "Day 1",
        focus: "Full body",
        exercises: [
          { exerciseId: "worlds-greatest-stretch", sets: 2, repMin: 6, repMax: 8, restSeconds: 30 },
          { exerciseId: "leg-press", sets: 3, repMin: 10, repMax: 12, restSeconds: 90 },
          { exerciseId: "push-up", sets: 3, repMin: 8, repMax: 12, restSeconds: 60 },
          { exerciseId: "lat-pulldown", sets: 3, repMin: 10, repMax: 12, restSeconds: 90 },
        ],
      },
      {
        name: "Day 2",
        focus: "Full body",
        exercises: [
          { exerciseId: "cat-cow", sets: 2, repMin: 10, repMax: 10, restSeconds: 30 },
          { exerciseId: "walking-lunge", sets: 3, repMin: 10, repMax: 12, restSeconds: 60 },
          { exerciseId: "incline-db-press", sets: 3, repMin: 10, repMax: 12, restSeconds: 90 },
          { exerciseId: "plank", sets: 3, repMin: 30, repMax: 45, timed: true, restSeconds: 45 },
        ],
      },
      {
        name: "Day 3",
        focus: "Full body",
        exercises: [
          { exerciseId: "romanian-deadlift", sets: 3, repMin: 8, repMax: 10, restSeconds: 90 },
          { exerciseId: "overhead-press", sets: 3, repMin: 8, repMax: 10, restSeconds: 90 },
          { exerciseId: "bicep-curl", sets: 2, repMin: 12, repMax: 15, restSeconds: 60 },
        ],
      },
    ],
  },
  {
    id: "summer-conditioning",
    title: "Summer Conditioning",
    description: "Short, high-effort sessions built around bodyweight movements.",
    goal: "Fat loss",
    source: "manual",
    status: "archived",
    days: [
      {
        name: "Circuit A",
        focus: "Conditioning",
        exercises: [
          { exerciseId: "burpee", sets: 4, repMin: 10, repMax: 12, restSeconds: 45 },
          { exerciseId: "push-up", sets: 4, repMin: 12, repMax: 15, restSeconds: 45 },
          { exerciseId: "plank", sets: 4, repMin: 30, repMax: 45, timed: true, restSeconds: 30 },
        ],
      },
    ],
  },
];

export const workoutSessions: WorkoutSession[] = [
  { id: "s1", title: "Lower Body A", date: "2026-12-08", durationMin: 48, sets: 14 },
  { id: "s2", title: "Upper Body A", date: "2026-12-07", durationMin: 55, sets: 18 },
  { id: "s3", title: "Lower Body B", date: "2026-12-04", durationMin: 50, sets: 13 },
  { id: "s4", title: "Upper Body B", date: "2026-12-02", durationMin: 52, sets: 15 },
  { id: "s5", title: "Lower Body A", date: "2026-11-30", durationMin: 46, sets: 14 },
  { id: "s6", title: "Upper Body A", date: "2026-11-27", durationMin: 58, sets: 18 },
  { id: "s7", title: "Lower Body B", date: "2026-11-24", durationMin: 49, sets: 13 },
];

// Shorthand for the recommended plans below.
const ex = (
  exerciseId: string,
  sets: number,
  repMin: number,
  repMax: number,
  restSeconds: number,
  timed?: boolean,
): PlanExercise => ({
  exerciseId,
  sets,
  repMin,
  repMax,
  restSeconds,
  ...(timed && { timed }),
});

export const recommendedPlans: WorkoutPlan[] = [
  {
    id: "rec-beginner-6day",
    title: "Beginner 6-Day Foundation",
    description:
      "Light volume across six days so you learn each movement. Four lifting days, one conditioning day and one mobility day.",
    goal: "General fitness",
    source: "template",
    status: "template",
    level: "Beginner",
    days: [
      {
        name: "Day 1",
        focus: "Chest and triceps",
        exercises: [
          ex("push-up", 3, 8, 12, 60),
          ex("incline-db-press", 3, 10, 12, 75),
          ex("tricep-pushdown", 2, 12, 15, 60),
          ex("plank", 3, 30, 45, 45, true),
        ],
      },
      {
        name: "Day 2",
        focus: "Back and biceps",
        exercises: [
          ex("cat-cow", 2, 10, 10, 30),
          ex("lat-pulldown", 3, 10, 12, 75),
          ex("bicep-curl", 3, 12, 15, 60),
          ex("wrist-curl", 2, 15, 15, 45),
        ],
      },
      {
        name: "Day 3",
        focus: "Legs",
        exercises: [
          ex("leg-press", 3, 10, 12, 90),
          ex("walking-lunge", 3, 10, 12, 60),
          ex("romanian-deadlift", 2, 10, 12, 90),
          ex("plank", 3, 30, 45, 45, true),
        ],
      },
      {
        name: "Day 4",
        focus: "Shoulders and core",
        exercises: [
          ex("overhead-press", 3, 10, 12, 75),
          ex("lateral-raise", 3, 12, 15, 45),
          ex("hanging-leg-raise", 2, 6, 10, 60),
          ex("plank", 3, 30, 45, 45, true),
        ],
      },
      {
        name: "Day 5",
        focus: "Full-body conditioning",
        exercises: [
          ex("worlds-greatest-stretch", 2, 6, 8, 30),
          ex("burpee", 3, 8, 10, 60),
          ex("push-up", 3, 8, 12, 60),
          ex("walking-lunge", 3, 10, 12, 60),
        ],
      },
      {
        name: "Day 6",
        focus: "Mobility and recovery",
        exercises: [
          ex("cat-cow", 3, 10, 10, 30),
          ex("worlds-greatest-stretch", 3, 6, 8, 30),
          ex("plank", 2, 30, 30, 45, true),
        ],
      },
    ],
  },
  {
    id: "rec-intermediate-ppl",
    title: "Intermediate Push / Pull / Legs",
    description:
      "A classic push, pull and legs rotation run twice a week. Moderate volume with heavier compound lifts.",
    goal: "Muscle gain",
    source: "template",
    status: "template",
    level: "Intermediate",
    days: [
      {
        name: "Day 1",
        focus: "Push A",
        exercises: [
          ex("bench-press", 4, 6, 8, 120),
          ex("overhead-press", 3, 8, 10, 90),
          ex("incline-db-press", 3, 10, 12, 75),
          ex("lateral-raise", 3, 12, 15, 45),
          ex("tricep-pushdown", 3, 10, 12, 60),
        ],
      },
      {
        name: "Day 2",
        focus: "Pull A",
        exercises: [
          ex("barbell-row", 4, 6, 8, 120),
          ex("lat-pulldown", 3, 8, 12, 90),
          ex("bicep-curl", 3, 10, 12, 60),
          ex("wrist-curl", 2, 15, 15, 45),
        ],
      },
      {
        name: "Day 3",
        focus: "Legs A",
        exercises: [
          ex("back-squat", 4, 6, 8, 150),
          ex("romanian-deadlift", 3, 8, 10, 120),
          ex("leg-press", 3, 10, 12, 90),
          ex("plank", 3, 30, 45, 45, true),
        ],
      },
      {
        name: "Day 4",
        focus: "Push B",
        exercises: [
          ex("incline-db-press", 4, 8, 10, 90),
          ex("push-up", 3, 12, 15, 60),
          ex("lateral-raise", 4, 12, 15, 45),
          ex("tricep-pushdown", 3, 10, 12, 60),
        ],
      },
      {
        name: "Day 5",
        focus: "Pull B",
        exercises: [
          ex("pull-up", 4, 6, 10, 120),
          ex("barbell-row", 3, 8, 10, 90),
          ex("bicep-curl", 3, 10, 12, 60),
          ex("hanging-leg-raise", 3, 8, 12, 60),
        ],
      },
      {
        name: "Day 6",
        focus: "Legs B",
        exercises: [
          ex("romanian-deadlift", 4, 6, 8, 120),
          ex("walking-lunge", 3, 10, 12, 75),
          ex("leg-press", 4, 12, 15, 90),
          ex("plank", 3, 30, 45, 45, true),
        ],
      },
    ],
  },
  {
    id: "rec-advanced-ppl",
    title: "Advanced 6-Day Hypertrophy",
    description:
      "High-volume push, pull and legs with a heavy day and a volume day for each. Built for lifters with solid technique.",
    goal: "Muscle gain",
    source: "template",
    status: "template",
    level: "Advanced",
    days: [
      {
        name: "Day 1",
        focus: "Push (heavy)",
        exercises: [
          ex("bench-press", 5, 4, 6, 150),
          ex("overhead-press", 4, 6, 8, 120),
          ex("incline-db-press", 4, 8, 10, 90),
          ex("lateral-raise", 4, 12, 15, 45),
          ex("tricep-pushdown", 4, 10, 12, 60),
        ],
      },
      {
        name: "Day 2",
        focus: "Pull (heavy)",
        exercises: [
          ex("barbell-row", 5, 4, 6, 150),
          ex("pull-up", 4, 6, 10, 120),
          ex("lat-pulldown", 3, 10, 12, 75),
          ex("bicep-curl", 4, 8, 12, 60),
          ex("wrist-curl", 3, 12, 15, 45),
        ],
      },
      {
        name: "Day 3",
        focus: "Legs (heavy)",
        exercises: [
          ex("back-squat", 5, 4, 6, 180),
          ex("romanian-deadlift", 4, 6, 8, 150),
          ex("leg-press", 4, 10, 12, 90),
          ex("walking-lunge", 3, 10, 12, 75),
          ex("hanging-leg-raise", 3, 8, 12, 60),
        ],
      },
      {
        name: "Day 4",
        focus: "Push (volume)",
        exercises: [
          ex("incline-db-press", 4, 8, 10, 90),
          ex("bench-press", 3, 8, 10, 90),
          ex("overhead-press", 3, 10, 12, 75),
          ex("lateral-raise", 4, 12, 15, 45),
          ex("tricep-pushdown", 4, 10, 12, 60),
          ex("push-up", 3, 15, 20, 45),
        ],
      },
      {
        name: "Day 5",
        focus: "Pull (volume)",
        exercises: [
          ex("pull-up", 4, 8, 12, 90),
          ex("barbell-row", 4, 8, 10, 90),
          ex("lat-pulldown", 4, 10, 12, 75),
          ex("bicep-curl", 4, 10, 12, 60),
          ex("hanging-leg-raise", 3, 10, 15, 60),
        ],
      },
      {
        name: "Day 6",
        focus: "Legs and core (volume)",
        exercises: [
          ex("back-squat", 4, 8, 10, 120),
          ex("romanian-deadlift", 3, 8, 10, 120),
          ex("leg-press", 4, 12, 15, 90),
          ex("walking-lunge", 3, 12, 12, 60),
          ex("plank", 4, 45, 60, 45, true),
        ],
      },
    ],
  },
];

export function getPlan(id: string) {
  return [...workoutPlans, ...recommendedPlans].find((p) => p.id === id);
}
