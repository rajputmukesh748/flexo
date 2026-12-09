import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import type { Difficulty, Exercise } from "@/types";
import { ExerciseFigure } from "./ExerciseFigure";
import { MuscleMap, viewFor } from "./MuscleMap";

export const difficultyTone: Record<Difficulty, "success" | "warning" | "danger"> = {
  Beginner: "success",
  Intermediate: "warning",
  Advanced: "danger",
};

export function ExerciseCard({ exercise }: { exercise: Exercise }) {
  return (
    <Link
      href={`/exercises/${exercise.id}`}
      className="group flex flex-col overflow-hidden rounded-card border border-line bg-white shadow-sm transition hover:-translate-y-0.5 hover:border-primary hover:shadow-md"
    >
      <div className="flex h-44 items-center gap-2 bg-linear-to-br from-primary-soft to-white px-4 py-3">
        <ExerciseFigure
          exerciseId={exercise.id}
          muscle={exercise.muscle}
          label={exercise.name}
          className="h-full min-w-0 flex-1"
        />
        <div className="flex h-full shrink-0 flex-col items-center justify-center rounded-control bg-white/80 px-3 py-2">
          <MuscleMap
            primary={[exercise.muscle]}
            secondary={exercise.secondary}
            view={viewFor(exercise.muscle)}
            className="h-28"
          />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <h3 className="font-semibold group-hover:text-primary">{exercise.name}</h3>
        <p className="mt-1 line-clamp-2 text-sm text-muted">{exercise.description}</p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          <Badge tone="primary">{exercise.muscle}</Badge>
          <Badge>{exercise.equipment}</Badge>
          <Badge tone={difficultyTone[exercise.difficulty]}>{exercise.difficulty}</Badge>
        </div>
      </div>
    </Link>
  );
}
