"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { inputClass } from "@/components/ui/FormField";
import { equipmentTypes, exercises, muscleGroups } from "@/data/exercises";
import { cn } from "@/lib/utils";
import { ExerciseCard } from "./ExerciseCard";

const difficulties = ["Beginner", "Intermediate", "Advanced"];

export function ExerciseBrowser() {
  const [query, setQuery] = useState("");
  const [muscle, setMuscle] = useState("");
  const [equipment, setEquipment] = useState("");
  const [difficulty, setDifficulty] = useState("");

  const results = exercises.filter(
    (e) =>
      e.name.toLowerCase().includes(query.trim().toLowerCase()) &&
      (!muscle || e.muscle === muscle) &&
      (!equipment || e.equipment === equipment) &&
      (!difficulty || e.difficulty === difficulty),
  );

  const hasFilters = query || muscle || equipment || difficulty;

  function reset() {
    setQuery("");
    setMuscle("");
    setEquipment("");
    setDifficulty("");
  }

  return (
    <div className="space-y-5">
      <div className="grid gap-3 md:grid-cols-[1fr_180px_180px]">
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted"
            aria-hidden
          />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search exercises"
            aria-label="Search exercises"
            className={`${inputClass} pl-9`}
          />
        </div>
        <Select label="All equipment" value={equipment} onChange={setEquipment} options={equipmentTypes} />
        <Select label="All levels" value={difficulty} onChange={setDifficulty} options={difficulties} />
      </div>

      <div role="group" aria-label="Muscle group" className="flex flex-wrap gap-2">
        {["", ...muscleGroups].map((g) => (
          <button
            key={g}
            type="button"
            aria-pressed={muscle === g}
            onClick={() => setMuscle(g)}
            className={cn(
              "rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors",
              muscle === g
                ? "border-primary bg-primary text-white"
                : "border-line bg-white text-ink/70 hover:border-primary hover:text-primary",
            )}
          >
            {g || "All"}
          </button>
        ))}
      </div>

      {results.length === 0 ? (
        <EmptyState
          title="No exercises found"
          description="Try a different search or clear your filters."
          action={
            hasFilters && (
              <Button variant="secondary" size="sm" onClick={reset}>
                Clear filters
              </Button>
            )
          }
        />
      ) : (
        <>
          <p className="text-sm text-muted">{results.length} exercises</p>
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
            {results.map((e) => (
              <ExerciseCard key={e.id} exercise={e} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function Select({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: string[];
}) {
  return (
    <select value={value} onChange={(e) => onChange(e.target.value)} aria-label={label} className={inputClass}>
      <option value="">{label}</option>
      {options.map((o) => (
        <option key={o} value={o}>
          {o}
        </option>
      ))}
    </select>
  );
}
