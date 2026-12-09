import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Plus, TriangleAlert, X } from "lucide-react";
import { difficultyTone, ExerciseCard } from "@/components/exercises/ExerciseCard";
import { ExerciseFigure } from "@/components/exercises/ExerciseFigure";
import { MuscleLegend, MuscleMap } from "@/components/exercises/MuscleMap";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, CardTitle } from "@/components/ui/Card";
import { exercises, getExercise } from "@/data/exercises";

type Props = { params: Promise<{ exerciseId: string }> };

export function generateStaticParams() {
  return exercises.map((e) => ({ exerciseId: e.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { exerciseId } = await params;
  return { title: getExercise(exerciseId)?.name ?? "Exercise" };
}

export default async function ExerciseDetailPage({ params }: Props) {
  const { exerciseId } = await params;
  const exercise = getExercise(exerciseId);
  if (!exercise) notFound();

  const related = exercises.filter((e) => e.muscle === exercise.muscle && e.id !== exercise.id).slice(0, 3);

  return (
    <div className="mx-auto max-w-6xl">
      <Link href="/exercises" className="mb-4 inline-flex items-center gap-1.5 text-sm text-muted hover:text-ink">
        <ArrowLeft className="size-4" aria-hidden /> Exercise library
      </Link>

      <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-2xl">
          <h1 className="text-3xl font-semibold tracking-tight">{exercise.name}</h1>
          <p className="mt-2 text-muted">{exercise.description}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Badge tone="primary">{exercise.muscle}</Badge>
            <Badge>{exercise.equipment}</Badge>
            <Badge tone={difficultyTone[exercise.difficulty]}>{exercise.difficulty}</Badge>
          </div>
        </div>
        <Button href="/workouts/new">
          <Plus className="size-4" aria-hidden /> Add to a plan
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
        <div className="space-y-6">
          <Card className="overflow-hidden p-0">
            <ExerciseFigure
              exerciseId={exercise.id}
              muscle={exercise.muscle}
              label={exercise.name}
              controls
              className="aspect-4/3 w-full bg-linear-to-br from-primary-soft to-white p-4"
            />
            <p className="border-t border-line px-5 py-3 text-xs text-muted">
              Looping demo. The highlighted body part is the main area worked.
            </p>
          </Card>

          <Card>
            <CardTitle>Muscles worked</CardTitle>
            <div className="my-4">
              <MuscleMap primary={[exercise.muscle]} secondary={exercise.secondary} view="both" className="h-64" />
            </div>
            <MuscleLegend />
            <dl className="mt-4 grid grid-cols-[90px_1fr] gap-y-2 border-t border-line pt-4 text-sm">
              <dt className="text-muted">Primary</dt>
              <dd className="font-medium">{exercise.muscle}</dd>
              <dt className="text-muted">Secondary</dt>
              <dd>{exercise.secondary.length ? exercise.secondary.join(", ") : "None"}</dd>
            </dl>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardTitle>How to do it</CardTitle>
            <ol className="mt-4 space-y-4">
              {exercise.instructions.map((step, i) => (
                <li key={step} className="flex gap-3 text-sm">
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary-soft text-xs font-semibold text-primary-hover">
                    {i + 1}
                  </span>
                  <span className="pt-0.5">{step}</span>
                </li>
              ))}
            </ol>
          </Card>

          <Card>
            <CardTitle>Common mistakes</CardTitle>
            <ul className="mt-4 space-y-3">
              {exercise.mistakes.map((m) => (
                <li key={m} className="flex items-start gap-3 text-sm">
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-red-50 text-danger">
                    <X className="size-3" aria-hidden />
                  </span>
                  {m}
                </li>
              ))}
            </ul>
          </Card>

          <Card className="flex gap-3 border-amber-200 bg-amber-50">
            <TriangleAlert className="mt-0.5 size-5 shrink-0 text-warning" aria-hidden />
            <div>
              <CardTitle>Safety</CardTitle>
              <p className="mt-1 text-sm">{exercise.safety}</p>
            </div>
          </Card>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-10">
          <h2 className="mb-4 text-lg font-semibold">More {exercise.muscle.toLowerCase()} exercises</h2>
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {related.map((e) => (
              <ExerciseCard key={e.id} exercise={e} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
