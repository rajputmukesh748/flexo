export const user = {
  firstName: "Alex",
  fullName: "Alex Morgan",
  email: "alex.morgan@example.com",
  age: 28,
  gender: "male" as "male" | "female",
  heightCm: 178,
  currentWeightKg: 76.8,
  goalWeightKg: 80,
  fitnessGoal: "muscle_gain",
  experience: "intermediate",
  activityLevel: "moderate",
  trainingDays: ["Mon", "Tue", "Thu", "Fri"],
  equipment: ["Full gym"],
  limitations: "",
  weeklySessionGoal: 4,
  weeklyMinutesGoal: 220,
};

export const fitnessGoals = [
  { value: "muscle_gain", label: "Build muscle" },
  { value: "fat_loss", label: "Lose fat" },
  { value: "strength", label: "Get stronger" },
  { value: "general", label: "General fitness" },
];

export const experienceLevels = [
  { value: "beginner", label: "Beginner" },
  { value: "intermediate", label: "Intermediate" },
  { value: "advanced", label: "Advanced" },
];

export const activityLevels = [
  { value: "light", label: "Lightly active" },
  { value: "moderate", label: "Moderately active" },
  { value: "high", label: "Very active" },
];

export const equipmentOptions = ["Full gym", "Dumbbells", "Barbell", "Resistance bands", "Bodyweight only"];
export const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
