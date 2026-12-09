import { MuscleMap } from "@/components/exercises/MuscleMap";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { dayMinutes, getNextDay, planMuscles, planStats } from "@/lib/plans";
import type { WorkoutPlan } from "@/types";

export function ActivePlanHero({ plan }: { plan: WorkoutPlan }) {
  const stats = planStats(plan);
  const muscles = planMuscles(plan);
  const next = getNextDay(plan);

  return (
    <section className="overflow-hidden rounded-card bg-linear-to-br from-primary to-[#f29166] p-6 text-white shadow-sm sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-6">
        <div className="min-w-0 max-w-lg">
          <Badge className="bg-white/20 text-white">Active plan</Badge>
          <h2 className="mt-3 text-2xl font-semibold">{plan.title}</h2>
          <p className="mt-1 text-sm text-white/85">{plan.description}</p>

          <dl className="mt-5 flex gap-6 text-sm">
            <Stat label="Days / week" value={stats.days} />
            <Stat label="Exercises" value={stats.exercises} />
            <Stat label="Per session" value={`~${stats.minutes} min`} />
          </dl>

          <div className="mt-5 rounded-control bg-white/15 px-4 py-3 text-sm">
            <p className="text-xs text-white/75">Next up</p>
            <p className="font-semibold">
              {next.name}{" "}
              <span className="font-normal text-white/85">
                · {next.focus} · ~{dayMinutes(next)} min
              </span>
            </p>
          </div>

          <div className="mt-5 flex flex-wrap gap-3">
            <Button href={`/workouts/${plan.id}`} variant="secondary">
              View plan
            </Button>
          </div>
        </div>

        <div className="rounded-2xl bg-white/95 px-5 py-3 text-ink">
          <MuscleMap primary={muscles.primary} secondary={muscles.secondary} view="both" className="h-44" />
        </div>
      </div>
    </section>
  );
}

function Stat({ label, value }: { label: string; value: string | number }) {
  return (
    <div>
      <dt className="text-xs text-white/75">{label}</dt>
      <dd className="text-lg font-semibold">{value}</dd>
    </div>
  );
}
