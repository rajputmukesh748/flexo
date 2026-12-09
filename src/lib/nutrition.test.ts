import { describe, expect, it } from "vitest";
import { bmiCategory, calculateNutrition } from "./nutrition";

const base = {
  gender: "male",
  age: 28,
  heightCm: 178,
  weightKg: 76.8,
  activity: "moderate",
  goal: "muscle_gain",
} as const;

describe("calculateNutrition", () => {
  it("uses Mifflin-St Jeor for a male on a muscle gain goal", () => {
    const result = calculateNutrition(base);
    expect(result.bmr).toBe(1746);
    expect(result.tdee).toBe(2706);
    expect(result.calories).toBe(2976); // +10%
    expect(result.proteinG).toBe(154); // 2.0 g per kg
  });

  it("uses the female constant", () => {
    const result = calculateNutrition({ ...base, gender: "female", weightKg: 60, heightCm: 165, age: 30 });
    expect(result.bmr).toBe(1320);
  });

  it("lowers calories and raises protein for fat loss", () => {
    const gain = calculateNutrition(base);
    const loss = calculateNutrition({ ...base, goal: "fat_loss" });
    expect(loss.calories).toBeLessThan(loss.tdee);
    expect(Math.abs(loss.calories - loss.tdee * 0.8)).toBeLessThanOrEqual(1); // 20% deficit, allowing for rounding
    expect(loss.proteinG).toBeGreaterThan(gain.proteinG);
  });

  it("keeps maintenance for general fitness", () => {
    const result = calculateNutrition({ ...base, goal: "general" });
    expect(result.calories).toBe(result.tdee);
  });

  it("makes the macros add up to the calorie target", () => {
    const { calories, proteinG, carbsG, fatG } = calculateNutrition(base);
    const fromMacros = proteinG * 4 + carbsG * 4 + fatG * 9;
    expect(Math.abs(fromMacros - calories)).toBeLessThan(15); // rounding only
  });

  it("raises calories with a higher activity level", () => {
    const light = calculateNutrition({ ...base, activity: "light" });
    const high = calculateNutrition({ ...base, activity: "high" });
    expect(high.tdee).toBeGreaterThan(light.tdee);
  });

  it("falls back to moderate activity and general goal for unknown values", () => {
    const result = calculateNutrition({ ...base, activity: "unknown", goal: "unknown" });
    expect(result.tdee).toBe(2706);
    expect(result.calories).toBe(2706);
  });
});

describe("bmiCategory", () => {
  it.each([
    [17, "Underweight range"],
    [22, "Healthy range"],
    [27, "Overweight range"],
    [31, "Obese range"],
  ])("labels %s", (bmi, label) => {
    expect(bmiCategory(bmi)).toBe(label);
  });
});
