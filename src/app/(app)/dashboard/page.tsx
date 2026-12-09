import type { Metadata } from "next";
import { Clock, Dumbbell, Play, Scale } from "lucide-react";
import { CoachPanel } from "@/components/dashboard/CoachPanel";
import { GoalProgressCard } from "@/components/dashboard/GoalProgressCard";
import { QuickActions } from "@/components/dashboard/QuickActions";
import { RecentWorkouts } from "@/components/dashboard/RecentWorkouts";
import { WeeklyActivityChart } from "@/components/dashboard/WeeklyActivityChart";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, CardTitle } from "@/components/ui/Card";
import { StatCard } from "@/components/ui/StatCard";
import { progressEntries } from "@/data/progress";
import { user } from "@/data/user";
import { workoutPlans, workoutSessions } from "@/data/workouts";
import { DEMO_TODAY, formatLong, greeting, startOfWeek } from "@/lib/dates";
import { getNextDay } from "@/lib/plans";

export const metadata: Metadata = { title: "Dashboard" };

const dayLabels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export default function DashboardPage() {
  // Everything below is derived from the dummy records, not hard-coded.
  const weekStart = startOfWeek(DEMO_TODAY);
  const thisWeek = workoutSessions.filter((s) => new Date(s.date) >= weekStart);
  const totalMinutes = thisWeek.reduce((sum, s) => sum + s.durationMin, 0);

  const weeklyMinutes = dayLabels.map((day, i) => ({
    day,
    minutes: thisWeek
      .filter((s) => (new Date(s.date).getDay() + 6) % 7 === i)
      .reduce((sum, s) => sum + s.durationMin, 0),
  }));

  const [latestWeight, previousWeight] = progressEntries;
  const weightChange = latestWeight.weightKg - previousWeight.weightKg;

  const activePlan = workoutPlans.find((p) => p.status === "active");
  const nextDay = activePlan && getNextDay(activePlan);

  return (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
      <div className="space-y-6">
        <header>
          <h1 className="text-2xl font-semibold tracking-tight">
            {greeting()}, {user.firstName}
          </h1>
          <p className="mt-1 text-sm text-muted">{formatLong(DEMO_TODAY)}</p>
        </header>

        <div className="grid gap-4 md:grid-cols-2">
          <GoalProgressCard
            title="Weekly training goal"
            value={totalMinutes}
            target={user.weeklyMinutesGoal}
            unit="min"
          />
          {activePlan && nextDay && (
            <Card className="flex flex-col">
              <div className="flex items-center justify-between">
                <CardTitle>Next workout</CardTitle>
                <Badge tone="primary">{activePlan.title}</Badge>
              </div>
              <p className="mt-3 text-xl font-semibold">{nextDay.name}</p>
              <p className="text-sm text-muted">
                {nextDay.focus} · {nextDay.exercises.length} exercises
              </p>
              <Button href={`/workouts/${activePlan.id}`} className="mt-auto self-start" size="sm">
                <Play className="size-4" aria-hidden /> View plan
              </Button>
            </Card>
          )}
        </div>

        <QuickActions />

        <div className="grid gap-4 sm:grid-cols-3">
          <StatCard
            label="Sessions this week"
            value={`${thisWeek.length} / ${user.weeklySessionGoal}`}
            icon={Dumbbell}
          />
          <StatCard label="Training time" value={`${totalMinutes} min`} hint="This week" icon={Clock} />
          <StatCard
            label="Body weight"
            value={`${latestWeight.weightKg} kg`}
            hint={`${weightChange >= 0 ? "+" : ""}${weightChange.toFixed(1)} kg since last entry`}
            icon={Scale}
          />
        </div>

        <Card>
          <CardTitle>Weekly activity</CardTitle>
          <p className="mb-2 text-xs text-muted">Minutes trained per day</p>
          <WeeklyActivityChart data={weeklyMinutes} />
        </Card>

        <RecentWorkouts sessions={workoutSessions.slice(0, 5)} />
      </div>

      <CoachPanel />
    </div>
  );
}
