import Link from "next/link";
import { Clock, Dumbbell } from "lucide-react";
import { difficultyTone } from "@/components/exercises/ExerciseCard";
import { MuscleMap } from "@/components/exercises/MuscleMap";
import { Badge } from "@/components/ui/Badge";
import { user } from "@/data/user";
import { planMuscles, planStats } from "@/lib/plans";
import type { PlanStatus, WorkoutPlan } from "@/types";

const statusTone: Record<PlanStatus, "success" | "warning" | "neutral"> = {
  active: "success",
  draft: "warning",
  archived: "neutral",
  template: "neutral",
};

export function WorkoutCard({ plan }: { plan: WorkoutPlan }) {
  const stats = planStats(plan);
  const muscles = planMuscles(plan);

  return (
    <Link
      href={`/workouts/${plan.id}`}
      className="group flex flex-col rounded-card border border-line bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-primary hover:shadow-md"
    >
      <div className="flex gap-4">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            {plan.source === "template" && plan.level ? (
              <>
                <Badge tone={difficultyTone[plan.level]}>{plan.level}</Badge>
                <Badge tone="primary">Recommended</Badge>
                {plan.level.toLowerCase() === user.experience && <Badge tone="success">Best match for you</Badge>}
              </>
            ) : (
              <>
                <Badge tone={statusTone[plan.status]} className="capitalize">
                  {plan.status}
                </Badge>
                {plan.source === "ai" && <Badge tone="primary">AI generated</Badge>}
              </>
            )}
          </div>
          <h3 className="mt-3 text-lg font-semibold group-hover:text-primary">{plan.title}</h3>
          <p className="mt-1 line-clamp-2 text-sm text-muted">{plan.description}</p>
        </div>

        <div className="flex h-28 shrink-0 items-center rounded-control bg-linear-to-br from-primary-soft to-white px-3">
          <MuscleMap primary={muscles.primary} secondary={muscles.secondary} className="h-24" />
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {muscles.primary.slice(0, 5).map((m) => (
          <Badge key={m} tone="primary">
            {m}
          </Badge>
        ))}
      </div>

      <div className="mt-4 flex items-center gap-4 border-t border-line pt-4 text-xs text-muted">
        <span className="flex items-center gap-1.5">
          <Dumbbell className="size-3.5" aria-hidden /> {stats.days} {stats.days === 1 ? "day" : "days"} ·{" "}
          {stats.exercises} exercises
        </span>
        <span className="flex items-center gap-1.5">
          <Clock className="size-3.5" aria-hidden /> ~{stats.minutes} min
        </span>
      </div>
    </Link>
  );
}
