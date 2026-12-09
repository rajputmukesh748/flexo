import type { Metadata } from "next";
import { Plus } from "lucide-react";
import { WorkoutList } from "@/components/workouts/WorkoutList";
import { Button } from "@/components/ui/Button";
import { PageHeading } from "@/components/ui/PageHeading";

export const metadata: Metadata = { title: "Workout Plans" };

export default function WorkoutsPage() {
  return (
    <>
      <PageHeading
        title="Workout Plans"
        description="Create, review and manage your training plans."
        action={
          <Button href="/workouts/new">
            <Plus className="size-4" aria-hidden /> New plan
          </Button>
        }
      />
      <WorkoutList />
    </>
  );
}
