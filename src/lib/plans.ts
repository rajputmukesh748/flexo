import { getExercise } from "@/data/exercises";
import { workoutSessions } from "@/data/workouts";
import type { MuscleGroup, PlanDay, WorkoutPlan } from "@/types";

/** Rough session length: about 40s of work per set plus the rest between sets, plus a warm-up. */
export function dayMinutes(day: PlanDay) {
  const seconds = day.exercises.reduce((sum, e) => sum + e.sets * (40 + e.restSeconds), 0);
  return Math.round(seconds / 60 / 5) * 5 + 5;
}

export function planStats(plan: WorkoutPlan) {
  const exercises = plan.days.reduce((sum, d) => sum + d.exercises.length, 0);
  const sets = plan.days.reduce((sum, d) => sum + d.exercises.reduce((s, e) => s + e.sets, 0), 0);
  const minutes = Math.round(plan.days.reduce((sum, d) => sum + dayMinutes(d), 0) / plan.days.length);
  return { days: plan.days.length, exercises, sets, minutes };
}

/** Muscles a plan trains, most-worked first. */
export function planMuscles(plan: WorkoutPlan) {
  const setsByMuscle = new Map<MuscleGroup, number>();
  const secondary = new Set<string>();

  for (const day of plan.days) {
    for (const item of day.exercises) {
      const exercise = getExercise(item.exerciseId);
      if (!exercise) continue;
      setsByMuscle.set(exercise.muscle, (setsByMuscle.get(exercise.muscle) ?? 0) + item.sets);
      exercise.secondary.forEach((m) => secondary.add(m));
    }
  }

  const primary = [...setsByMuscle.entries()].sort((a, b) => b[1] - a[1]).map(([m]) => m);
  return { primary, secondary: [...secondary].filter((m) => !primary.includes(m as MuscleGroup)) };
}

/** Sessions are newest first: the next day follows the most recent session. */
export function getNextDay(plan: WorkoutPlan) {
  const last = plan.days.findIndex((d) => d.name === workoutSessions[0]?.title);
  return plan.days[(last + 1) % plan.days.length];
}
