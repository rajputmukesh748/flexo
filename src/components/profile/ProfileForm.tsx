"use client";

import { useState } from "react";
import { NutritionTargets } from "@/components/nutrition/NutritionTargets";
import { Button } from "@/components/ui/Button";
import { Card, CardTitle } from "@/components/ui/Card";
import { FormField, inputClass } from "@/components/ui/FormField";
import { activityLevels, equipmentOptions, experienceLevels, fitnessGoals, user, weekDays } from "@/data/user";
import { calculateNutrition, type Gender } from "@/lib/nutrition";
import { cn } from "@/lib/utils";

function toggle(list: string[], item: string) {
  return list.includes(item) ? list.filter((x) => x !== item) : [...list, item];
}

export function ProfileForm() {
  const [days, setDays] = useState(user.trainingDays);
  const [equipment, setEquipment] = useState(user.equipment);
  const [saved, setSaved] = useState(false);

  // These drive the daily targets shown on the right.
  const [age, setAge] = useState(user.age);
  const [gender, setGender] = useState<Gender>(user.gender);
  const [heightCm, setHeightCm] = useState(user.heightCm);
  const [weightKg, setWeightKg] = useState(user.currentWeightKg);
  const [goal, setGoal] = useState(user.fitnessGoal);
  const [activity, setActivity] = useState(user.activityLevel);

  const valid = age >= 14 && age <= 100 && heightCm >= 120 && heightCm <= 230 && weightKg >= 30 && weightKg <= 250;
  const nutrition = valid ? calculateNutrition({ gender, age, heightCm, weightKg, activity, goal }) : null;

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  }

  return (
    <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_380px]">
      <form onSubmit={submit} className="space-y-4">
        <Card className="space-y-4">
          <CardTitle>About you</CardTitle>
          <div className="grid gap-4 sm:grid-cols-3">
            <FormField label="Display name" htmlFor="name" className="sm:col-span-3">
              <input id="name" defaultValue={user.fullName} className={inputClass} />
            </FormField>
            <FormField label="Age" htmlFor="age" hint="Used for daily targets">
              <input
                id="age"
                type="number"
                value={age || ""}
                onChange={(e) => setAge(Number(e.target.value))}
                className={inputClass}
              />
            </FormField>
            <FormField label="Gender" htmlFor="gender" hint="Used for daily targets">
              <select
                id="gender"
                value={gender}
                onChange={(e) => setGender(e.target.value as Gender)}
                className={inputClass}
              >
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
            </FormField>
            <FormField label="Height (cm)" htmlFor="height">
              <input
                id="height"
                type="number"
                value={heightCm || ""}
                onChange={(e) => setHeightCm(Number(e.target.value))}
                className={inputClass}
              />
            </FormField>
            <FormField label="Weight (kg)" htmlFor="weight">
              <input
                id="weight"
                type="number"
                step="0.1"
                value={weightKg || ""}
                onChange={(e) => setWeightKg(Number(e.target.value))}
                className={inputClass}
              />
            </FormField>
            <FormField label="Goal weight (kg)" htmlFor="goal-weight" hint="Optional">
              <input
                id="goal-weight"
                type="number"
                step="0.1"
                defaultValue={user.goalWeightKg}
                className={inputClass}
              />
            </FormField>
          </div>
        </Card>

        <Card className="space-y-4">
          <CardTitle>Training</CardTitle>
          <div className="grid gap-4 sm:grid-cols-3">
            <FormField label="Fitness goal" htmlFor="goal">
              <select id="goal" value={goal} onChange={(e) => setGoal(e.target.value)} className={inputClass}>
                {fitnessGoals.map((g) => (
                  <option key={g.value} value={g.value}>
                    {g.label}
                  </option>
                ))}
              </select>
            </FormField>
            <FormField label="Experience" htmlFor="experience">
              <select id="experience" defaultValue={user.experience} className={inputClass}>
                {experienceLevels.map((g) => (
                  <option key={g.value} value={g.value}>
                    {g.label}
                  </option>
                ))}
              </select>
            </FormField>
            <FormField label="Activity level" htmlFor="activity">
              <select
                id="activity"
                value={activity}
                onChange={(e) => setActivity(e.target.value)}
                className={inputClass}
              >
                {activityLevels.map((g) => (
                  <option key={g.value} value={g.value}>
                    {g.label}
                  </option>
                ))}
              </select>
            </FormField>
          </div>

          <Chips
            legend="Preferred training days"
            options={weekDays}
            selected={days}
            onToggle={(d) => setDays(toggle(days, d))}
          />
          <Chips
            legend="Available equipment"
            options={equipmentOptions}
            selected={equipment}
            onToggle={(d) => setEquipment(toggle(equipment, d))}
          />
        </Card>

        <Card className="space-y-2">
          <CardTitle>Limitations or injuries</CardTitle>
          <p className="text-sm text-muted">
            Optional. We use this only to keep coach suggestions cautious. It stays private to your account.
          </p>
          <label htmlFor="limitations" className="sr-only">
            Limitations or injuries
          </label>
          <textarea
            id="limitations"
            rows={3}
            defaultValue={user.limitations}
            placeholder="e.g. mild knee discomfort when running"
            className="w-full rounded-control border border-line p-3 text-sm focus-visible:outline-primary"
          />
        </Card>

        <div className="flex items-center justify-end gap-3">
          {saved && (
            <span role="status" className="text-sm text-success">
              Profile saved
            </span>
          )}
          <Button type="submit">Save profile</Button>
        </div>
      </form>

      <aside className="xl:sticky xl:top-8">
        <h2 className="mb-3 text-base font-semibold">Your daily targets</h2>
        <NutritionTargets result={nutrition} />
      </aside>
    </div>
  );
}

function Chips({
  legend,
  options,
  selected,
  onToggle,
}: {
  legend: string;
  options: string[];
  selected: string[];
  onToggle: (value: string) => void;
}) {
  return (
    <fieldset>
      <legend className="mb-2 text-sm font-medium">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => {
          const on = selected.includes(o);
          return (
            <button
              key={o}
              type="button"
              aria-pressed={on}
              onClick={() => onToggle(o)}
              className={cn(
                "rounded-full border px-3.5 py-1.5 text-sm",
                on ? "border-primary bg-primary-soft text-primary-hover" : "border-line hover:border-ink/30",
              )}
            >
              {o}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
