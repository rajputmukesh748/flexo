"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowDown, ArrowUp, Plus, Sparkles, Trash2 } from "lucide-react";
import { ExerciseFigure } from "@/components/exercises/ExerciseFigure";
import { Button } from "@/components/ui/Button";
import { Card, CardTitle } from "@/components/ui/Card";
import { FormField, inputClass } from "@/components/ui/FormField";
import { exercises, getExercise } from "@/data/exercises";
import { fitnessGoals } from "@/data/user";
import { uid } from "@/lib/utils";

interface Row {
  key: string;
  exerciseId: string;
  sets: number;
  repMin: number;
  repMax: number;
  restSeconds: number;
}

const newRow = (exerciseId = exercises[0].id): Row => ({
  key: uid("row"),
  exerciseId,
  sets: 3,
  repMin: 8,
  repMax: 12,
  restSeconds: 90,
});

// Stand-in for the AI generator until a backend exists.
const aiDraft = ["back-squat", "bench-press", "barbell-row", "plank"];

export function PlanBuilder() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [goal, setGoal] = useState(fitnessGoals[0].label);
  const [rows, setRows] = useState<Row[]>([newRow()]);

  function update(key: string, patch: Partial<Row>) {
    setRows((prev) => prev.map((r) => (r.key === key ? { ...r, ...patch } : r)));
  }

  function move(index: number, dir: -1 | 1) {
    const target = index + dir;
    if (target < 0 || target >= rows.length) return;
    const next = [...rows];
    [next[index], next[target]] = [next[target], next[index]];
    setRows(next);
  }

  function generateDraft() {
    setTitle((t) => t || "AI draft: full body strength");
    setRows(aiDraft.map((id) => newRow(id)));
  }

  function save(e: React.FormEvent) {
    e.preventDefault();
    // No backend yet: nothing is persisted.
    router.push("/workouts");
  }

  return (
    <form onSubmit={save} className="mx-auto max-w-3xl space-y-4">
      <Card className="space-y-4">
        <div className="flex items-center justify-between">
          <CardTitle>Plan details</CardTitle>
          <Button type="button" variant="secondary" size="sm" onClick={generateDraft}>
            <Sparkles className="size-4 text-primary" aria-hidden /> Generate with AI
          </Button>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <FormField label="Plan title" htmlFor="title">
            <input
              id="title"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Push / Pull / Legs"
              className={inputClass}
            />
          </FormField>
          <FormField label="Goal" htmlFor="goal">
            <select id="goal" value={goal} onChange={(e) => setGoal(e.target.value)} className={inputClass}>
              {fitnessGoals.map((g) => (
                <option key={g.value}>{g.label}</option>
              ))}
            </select>
          </FormField>
        </div>
      </Card>

      <Card className="space-y-4">
        <CardTitle>Exercises</CardTitle>

        {rows.map((row, i) => {
          const picked = getExercise(row.exerciseId);
          return (
            <div key={row.key} className="flex gap-4 rounded-control border border-line p-3">
              {picked && (
                <ExerciseFigure
                  exerciseId={picked.id}
                  muscle={picked.muscle}
                  label={picked.name}
                  className="hidden h-24 w-32 shrink-0 rounded-control bg-linear-to-br from-primary-soft to-white sm:block"
                />
              )}
              <div className="min-w-0 flex-1 space-y-3">
                <div className="flex items-center gap-2">
                  <select
                    value={row.exerciseId}
                    onChange={(e) => update(row.key, { exerciseId: e.target.value })}
                    aria-label={`Exercise ${i + 1}`}
                    className={inputClass}
                  >
                    {exercises.map((ex) => (
                      <option key={ex.id} value={ex.id}>
                        {ex.name}
                      </option>
                    ))}
                  </select>
                  <IconButton label="Move up" onClick={() => move(i, -1)} disabled={i === 0}>
                    <ArrowUp className="size-4" />
                  </IconButton>
                  <IconButton label="Move down" onClick={() => move(i, 1)} disabled={i === rows.length - 1}>
                    <ArrowDown className="size-4" />
                  </IconButton>
                  <IconButton
                    label={`Remove ${getExercise(row.exerciseId)?.name}`}
                    onClick={() => setRows((prev) => prev.filter((r) => r.key !== row.key))}
                  >
                    <Trash2 className="size-4" />
                  </IconButton>
                </div>

                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  <NumberField
                    label="Sets"
                    value={row.sets}
                    min={1}
                    max={10}
                    onChange={(v) => update(row.key, { sets: v })}
                  />
                  <NumberField
                    label="Min reps"
                    value={row.repMin}
                    min={1}
                    max={50}
                    onChange={(v) => update(row.key, { repMin: v })}
                  />
                  <NumberField
                    label="Max reps"
                    value={row.repMax}
                    min={1}
                    max={50}
                    onChange={(v) => update(row.key, { repMax: v })}
                  />
                  <NumberField
                    label="Rest (s)"
                    value={row.restSeconds}
                    min={0}
                    max={600}
                    step={15}
                    onChange={(v) => update(row.key, { restSeconds: v })}
                  />
                </div>
              </div>
            </div>
          );
        })}

        <Button type="button" variant="secondary" size="sm" onClick={() => setRows((prev) => [...prev, newRow()])}>
          <Plus className="size-4" aria-hidden /> Add exercise
        </Button>
      </Card>

      <div className="flex justify-end gap-3">
        <Button href="/workouts" variant="ghost">
          Cancel
        </Button>
        <Button type="submit" disabled={!title.trim() || rows.length === 0}>
          Save as draft
        </Button>
      </div>
    </form>
  );
}

function IconButton({ label, children, ...props }: { label: string } & React.ComponentProps<"button">) {
  return (
    <button
      type="button"
      aria-label={label}
      className="flex size-11 shrink-0 items-center justify-center rounded-control border border-line text-muted hover:text-ink disabled:opacity-40"
      {...props}
    >
      {children}
    </button>
  );
}

function NumberField({
  label,
  value,
  onChange,
  ...props
}: { label: string; value: number; onChange: (v: number) => void } & Omit<
  React.ComponentProps<"input">,
  "onChange" | "value"
>) {
  return (
    <label className="space-y-1 text-xs text-muted">
      {label}
      <input
        type="number"
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className={inputClass}
        {...props}
      />
    </label>
  );
}
