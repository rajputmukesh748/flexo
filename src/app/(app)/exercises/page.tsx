import type { Metadata } from "next";
import { ExerciseBrowser } from "@/components/exercises/ExerciseBrowser";
import { PageHeading } from "@/components/ui/PageHeading";

export const metadata: Metadata = { title: "Exercise Library" };

export default function ExercisesPage() {
  return (
    <>
      <PageHeading title="Exercise Library" description="Browse exercises and learn how to perform them safely." />
      <ExerciseBrowser />
    </>
  );
}
