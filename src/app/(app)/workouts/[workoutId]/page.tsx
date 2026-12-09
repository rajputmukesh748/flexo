import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Play } from "lucide-react";
import { MuscleLegend, MuscleMap } from "@/components/exercises/MuscleMap";
import { difficultyTone } from "@/components/exercises/ExerciseCard";
import { PlanDays } from "@/components/workouts/PlanDays";
import { UsePlanButton } from "@/components/workouts/UsePlanButton";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, CardTitle } from "@/components/ui/Card";
import { getPlan, recommendedPlans, workoutPlans } from "@/data/workouts";
import { planMuscles, planStats } from "@/lib/plans";

type Props = { params: Promise<{ workoutId: string }> };

export function generateStaticParams() {
  return [...workoutPlans, ...recommendedPlans].map((p) => ({ workoutId: p.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { workoutId } = await params;
  return { title: getPlan(workoutId)?.title ?? "Workout plan" };
}

export default async function WorkoutDetailPage({ params }: Props) {
  const { workoutId } = await params;
  const plan = getPlan(workoutId);
  if (!plan) notFound();

  const stats = planStats(plan);
  const muscles = planMuscles(plan);

  return (
    <div className="mx-auto max-w-6xl">
      <Link href="/workouts" className="mb-4 inline-flex items-center gap-1.5 text-sm text-muted hover:text-ink">
        <ArrowLeft className="size-4" aria-hidden /> Workout plans
      </Link>

      <Card className="mb-6 flex flex-wrap items-start justify-between gap-6 p-6">
        <div className="max-w-xl">
          <div className="flex flex-wrap gap-2">
            {plan.level ? (
              <>
                <Badge tone={difficultyTone[plan.level]}>{plan.level}</Badge>
                <Badge tone="primary">Recommended</Badge>
              </>
            ) : (
              <Badge
                tone={plan.status === "active" ? "success" : plan.status === "draft" ? "warning" : "neutral"}
                className="capitalize"
              >
                {plan.status}
              </Badge>
            )}
            <Badge>{plan.goal}</Badge>
            {plan.source === "ai" && <Badge tone="primary">AI generated</Badge>}
          </div>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight">{plan.title}</h1>
          <p className="mt-2 text-muted">{plan.description}</p>

          <dl className="mt-5 flex flex-wrap gap-x-8 gap-y-3">
            <Stat label="Days" value={stats.days} />
            <Stat label="Exercises" value={stats.exercises} />
            <Stat label="Total sets" value={stats.sets} />
            <Stat label="Per session" value={`~${stats.minutes} min`} />
          </dl>
        </div>

        {plan.status === "template" && <UsePlanButton />}
        {plan.status === "draft" && <Button>Approve plan</Button>}
        {plan.status === "active" && (
          <Button>
            <Play className="size-4" aria-hidden /> Start workout
          </Button>
        )}
      </Card>

      {plan.status === "draft" && (
        <p className="mb-6 rounded-control bg-primary-soft px-4 py-3 text-sm">
          This is a draft. Review the exercises below, then approve it to make it active.
        </p>
      )}

      <div className="grid gap-6 lg:grid-cols-[1fr_300px]">
        <PlanDays days={plan.days} />

        <aside className="lg:sticky lg:top-8 lg:self-start">
          <Card>
            <CardTitle>Muscles targeted</CardTitle>
            <div className="my-4">
              <MuscleMap primary={muscles.primary} secondary={muscles.secondary} view="both" className="h-48" />
            </div>
            <MuscleLegend />
            <div className="mt-4 flex flex-wrap gap-1.5 border-t border-line pt-4">
              {muscles.primary.map((m) => (
                <Badge key={m} tone="primary">
                  {m}
                </Badge>
              ))}
            </div>
          </Card>
        </aside>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string | number }) {
  return (
    <div>
      <dt className="text-xs text-muted">{label}</dt>
      <dd className="text-xl font-semibold">{value}</dd>
    </div>
  );
}
