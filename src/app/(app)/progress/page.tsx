import type { Metadata } from "next";
import { ProgressView } from "@/components/progress/ProgressView";
import { PageHeading } from "@/components/ui/PageHeading";

export const metadata: Metadata = { title: "Progress" };

export default function ProgressPage() {
  return (
    <>
      <PageHeading title="Progress" description="Track your weight and body measurements over time." />
      <ProgressView />
    </>
  );
}
