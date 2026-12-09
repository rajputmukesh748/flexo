import type { Metadata } from "next";
import { AICoachView } from "@/components/ai-coach/AICoachView";
import { PageHeading } from "@/components/ui/PageHeading";

export const metadata: Metadata = { title: "AI Fitness Coach" };

export default function AICoachPage() {
  return (
    <>
      <PageHeading
        title="AI Fitness Coach"
        description="Ask about exercises, planning or your recent training. Replies here are demo responses."
      />
      <AICoachView />
    </>
  );
}
