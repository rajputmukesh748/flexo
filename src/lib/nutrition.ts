export type Gender = "male" | "female";

export interface NutritionInput {
  gender: Gender;
  age: number;
  heightCm: number;
  weightKg: number;
  activity: string; // light | moderate | high
  goal: string; // muscle_gain | fat_loss | strength | general
}

// How much daily energy use rises with activity (multiplies BMR).
const activityFactor: Record<string, number> = {
  light: 1.375,
  moderate: 1.55,
  high: 1.725,
};

// Calorie change vs. maintenance, and protein per kg of body weight.
const goalPlan: Record<string, { calorieShift: number; proteinPerKg: number; label: string }> = {
  muscle_gain: { calorieShift: 0.1, proteinPerKg: 2.0, label: "10% surplus" },
  fat_loss: { calorieShift: -0.2, proteinPerKg: 2.2, label: "20% deficit" },
  strength: { calorieShift: 0.05, proteinPerKg: 1.8, label: "5% surplus" },
  general: { calorieShift: 0, proteinPerKg: 1.6, label: "maintenance" },
};

const FAT_SHARE = 0.25; // share of calories from fat

export function calculateNutrition({ gender, age, heightCm, weightKg, activity, goal }: NutritionInput) {
  // Mifflin-St Jeor equation for resting energy use.
  const bmr = 10 * weightKg + 6.25 * heightCm - 5 * age + (gender === "male" ? 5 : -161);
  const tdee = bmr * (activityFactor[activity] ?? 1.55);

  const plan = goalPlan[goal] ?? goalPlan.general;
  const calories = tdee * (1 + plan.calorieShift);

  const proteinG = weightKg * plan.proteinPerKg;
  const fatG = (calories * FAT_SHARE) / 9;
  const carbsG = Math.max(0, (calories - proteinG * 4 - fatG * 9) / 4);

  const heightM = heightCm / 100;

  return {
    bmr: Math.round(bmr),
    tdee: Math.round(tdee),
    calories: Math.round(calories),
    proteinG: Math.round(proteinG),
    fatG: Math.round(fatG),
    carbsG: Math.round(carbsG),
    waterL: Math.round(weightKg * 0.035 * 10) / 10,
    bmi: Math.round((weightKg / (heightM * heightM)) * 10) / 10,
    adjustment: plan.label,
  };
}

export function bmiCategory(bmi: number) {
  if (bmi < 18.5) return "Underweight range";
  if (bmi < 25) return "Healthy range";
  if (bmi < 30) return "Overweight range";
  return "Obese range";
}
