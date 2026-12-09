import { describe, expect, it } from "vitest";
import { exercises } from "./exercises";
import { motions } from "./motions";
import { recommendedPlans, workoutPlans } from "./workouts";

const exerciseIds = new Set(exercises.map((e) => e.id));
const allPlans = [...workoutPlans, ...recommendedPlans];

describe("exercise library", () => {
  it("has unique ids", () => {
    expect(exerciseIds.size).toBe(exercises.length);
  });

  it.each(exercises.map((e) => [e.id, e] as const))("%s has complete details", (_id, e) => {
    expect(e.description).toBeTruthy();
    expect(e.instructions.length).toBeGreaterThan(0);
    expect(e.mistakes.length).toBeGreaterThan(0);
    expect(e.safety).toBeTruthy();
  });

  it("has an animation for every exercise and no orphan animations", () => {
    expect(exercises.filter((e) => !motions[e.id]).map((e) => e.id)).toEqual([]);
    expect(Object.keys(motions).filter((id) => !exerciseIds.has(id))).toEqual([]);
  });
});

describe("animations", () => {
  const required = ["head", "shoulder", "hip", "elbow", "hand", "knee", "foot"];

  it.each(Object.entries(motions))("%s defines every joint in every frame", (_id, motion) => {
    for (const frame of motion.frames) {
      for (const joint of required) expect(frame[joint], joint).toBeDefined();
    }
    // The animation interpolates joint by joint, so all frames must use the same joints.
    const shapes = new Set(motion.frames.map((f) => Object.keys(f).sort().join()));
    expect(shapes.size).toBe(1);
  });

  it("only links joints that exist", () => {
    for (const motion of Object.values(motions)) {
      const joints = Object.keys(motion.frames[0]);
      for (const [a, b] of motion.extras ?? []) {
        expect(joints).toContain(a);
        expect(joints).toContain(b);
      }
    }
  });
});

describe("workout plans", () => {
  it("only reference exercises that exist", () => {
    const unknown = allPlans.flatMap((p) =>
      p.days.flatMap((d) =>
        d.exercises.filter((e) => !exerciseIds.has(e.exerciseId)).map((e) => `${p.id}:${e.exerciseId}`),
      ),
    );
    expect(unknown).toEqual([]);
  });

  it("have unique ids", () => {
    expect(new Set(allPlans.map((p) => p.id)).size).toBe(allPlans.length);
  });

  it("use sensible set, rep and rest values", () => {
    for (const plan of allPlans) {
      for (const day of plan.days) {
        for (const e of day.exercises) {
          expect(e.sets).toBeGreaterThan(0);
          expect(e.repMin).toBeLessThanOrEqual(e.repMax);
          expect(e.restSeconds).toBeGreaterThanOrEqual(0);
        }
      }
    }
  });

  it("offers a 6-day plan for each level", () => {
    expect(recommendedPlans.map((p) => p.level)).toEqual(["Beginner", "Intermediate", "Advanced"]);
    for (const plan of recommendedPlans) expect(plan.days).toHaveLength(6);
  });
});
