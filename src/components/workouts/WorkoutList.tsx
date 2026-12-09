"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { recommendedPlans, workoutPlans } from "@/data/workouts";
import { cn } from "@/lib/utils";
import type { PlanStatus } from "@/types";
import { ActivePlanHero } from "./ActivePlanHero";
import { WorkoutCard } from "./WorkoutCard";

const tabs: { value: PlanStatus | "all"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "active", label: "Active" },
  { value: "draft", label: "Drafts" },
  { value: "archived", label: "Archived" },
];

export function WorkoutList() {
  const [tab, setTab] = useState<PlanStatus | "all">("all");

  const activePlan = workoutPlans.find((p) => p.status === "active");
  const showHero = !!activePlan && (tab === "all" || tab === "active");
  const gridPlans = workoutPlans.filter(
    (p) => (tab === "all" || p.status === tab) && !(showHero && p.id === activePlan?.id),
  );

  return (
    <div className="space-y-6">
      <div role="tablist" aria-label="Filter plans" className="flex gap-1 rounded-control bg-sidebar p-1 sm:w-fit">
        {tabs.map((t) => (
          <button
            key={t.value}
            role="tab"
            aria-selected={tab === t.value}
            onClick={() => setTab(t.value)}
            className={cn(
              "flex-1 rounded-[9px] px-4 py-1.5 text-sm font-medium sm:flex-none",
              tab === t.value ? "bg-white shadow-sm" : "text-muted hover:text-ink",
            )}
          >
            {t.label}
          </button>
        ))}
      </div>

      {showHero && activePlan && <ActivePlanHero plan={activePlan} />}

      {gridPlans.length > 0 && (
        <div className="grid gap-5 lg:grid-cols-2 2xl:grid-cols-3">
          {gridPlans.map((p) => (
            <WorkoutCard key={p.id} plan={p} />
          ))}
        </div>
      )}

      {tab === "all" && (
        <section className="space-y-4 pt-2">
          <div>
            <h2 className="text-lg font-semibold">Recommended plans</h2>
            <p className="text-sm text-muted">
              Ready-made 6-day programs for every level. Open one to preview each day.
            </p>
          </div>
          <div className="grid gap-5 lg:grid-cols-2 2xl:grid-cols-3">
            {recommendedPlans.map((p) => (
              <WorkoutCard key={p.id} plan={p} />
            ))}
          </div>
        </section>
      )}

      {!showHero && gridPlans.length === 0 && tab !== "all" && (
        <EmptyState
          title="Nothing here yet"
          description="Create a plan to get started."
          action={<Button href="/workouts/new">New plan</Button>}
        />
      )}
    </div>
  );
}
