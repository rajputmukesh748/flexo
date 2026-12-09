export type Difficulty = "Beginner" | "Intermediate" | "Advanced";

export type MuscleGroup =
  "Chest" | "Back" | "Shoulders" | "Biceps" | "Triceps" | "Legs" | "Forearms" | "Core" | "Full body" | "Mobility";

export interface Exercise {
  id: string;
  name: string;
  description: string;
  muscle: MuscleGroup;
  secondary: string[];
  equipment: string;
  difficulty: Difficulty;
  instructions: string[];
  mistakes: string[];
  safety: string;
}

export interface PlanExercise {
  exerciseId: string;
  sets: number;
  repMin: number;
  repMax: number;
  restSeconds: number;
  /** Reps are seconds (e.g. plank holds). */
  timed?: boolean;
}

export interface PlanDay {
  name: string;
  focus: string;
  exercises: PlanExercise[];
}

export type PlanStatus = "draft" | "active" | "archived" | "template";

export interface WorkoutPlan {
  id: string;
  title: string;
  description: string;
  goal: string;
  source: "manual" | "ai" | "template";
  status: PlanStatus;
  /** Set on recommended (template) plans. */
  level?: Difficulty;
  days: PlanDay[];
}

export interface WorkoutSession {
  id: string;
  title: string;
  date: string; // ISO date
  durationMin: number;
  sets: number;
}

export interface ProgressEntry {
  id: string;
  date: string; // ISO date
  weightKg: number;
  waistCm?: number;
  chestCm?: number;
  armCm?: number;
  notes?: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
}
