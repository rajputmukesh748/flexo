import type { Metadata } from "next";
import { PlanBuilder } from "@/components/workouts/PlanBuilder";
import { PageHeading } from "@/components/ui/PageHeading";

export const metadata: Metadata = { title: "New workout plan" };

export default function NewWorkoutPage() {
  return (
    <>
      <PageHeading title="New workout plan" description="Pick exercises from the library and set your volume." />
      <PlanBuilder />
    </>
  );
}
