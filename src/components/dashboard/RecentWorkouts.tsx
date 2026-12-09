import { Card, CardTitle } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { formatShort } from "@/lib/dates";
import type { WorkoutSession } from "@/types";

export function RecentWorkouts({ sessions }: { sessions: WorkoutSession[] }) {
  if (sessions.length === 0) {
    return (
      <EmptyState
        title="No workouts logged yet"
        description="Start a session from one of your plans and it will show up here."
      />
    );
  }

  return (
    <Card>
      <CardTitle>Recent workouts</CardTitle>
      <ul className="mt-3 divide-y divide-line">
        {sessions.map((s) => (
          <li key={s.id} className="flex items-center justify-between py-3 text-sm">
            <div>
              <p className="font-medium">{s.title}</p>
              <p className="text-xs text-muted">{formatShort(s.date)}</p>
            </div>
            <p className="text-right text-muted">
              {s.durationMin} min · {s.sets} sets
            </p>
          </li>
        ))}
      </ul>
    </Card>
  );
}
