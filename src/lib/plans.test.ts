import { describe, expect, it } from "vitest";
import { getPlan } from "@/data/workouts";
import type { PlanDay } from "@/types";
import { dayMinutes, getNextDay, planMuscles, planStats } from "./plans";

const split = getPlan("upper-lower-split")!;

describe("dayMinutes", () => {
  it("adds work and rest time for every set, plus a warm-up", () => {
    const day: PlanDay = {
      name: "Test",
      focus: "Test",
      exercises: [{ exerciseId: "bench-press", sets: 3, repMin: 8, repMax: 10, restSeconds: 60 }],
    };
    // 3 sets x (40s work + 60s rest) = 5 min, plus 5 min warm-up
    expect(dayMinutes(day)).toBe(10);
  });
});

describe("planStats", () => {
  it("counts days, exercises and sets", () => {
    const stats = planStats(split);
    expect(stats.days).toBe(4);
    expect(stats.exercises).toBe(16);
    expect(stats.sets).toBe(55);
  });
});

describe("planMuscles", () => {
  it("lists the primary muscles the plan trains", () => {
    const { primary } = planMuscles(split);
    expect(primary).toEqual(expect.arrayContaining(["Chest", "Back", "Legs", "Shoulders"]));
  });

  it("does not repeat a primary muscle as secondary", () => {
    const { primary, secondary } = planMuscles(split);
    expect(secondary.filter((m) => primary.includes(m as never))).toEqual([]);
  });
});

describe("getNextDay", () => {
  it("returns the day after the most recent session", () => {
    // The latest dummy session is "Lower Body A", so Upper Body B is next.
    expect(getNextDay(split).name).toBe("Upper Body B");
  });
});
