import { Sparkles } from "lucide-react";
import { ChatPanel } from "@/components/ai-coach/ChatPanel";
import { Card } from "@/components/ui/Card";
import { welcomeMessage } from "@/data/coach";

export function CoachPanel() {
  return (
    <Card className="flex h-[560px] flex-col xl:sticky xl:top-8 xl:h-[calc(100vh-4rem)]">
      <div className="mb-4 flex items-center gap-2">
        <span className="flex size-8 items-center justify-center rounded-full bg-primary text-white">
          <Sparkles className="size-4" aria-hidden />
        </span>
        <div>
          <h2 className="text-base font-semibold leading-tight">AI Coach</h2>
          <p className="text-xs text-muted">AI-generated responses</p>
        </div>
      </div>
      <ChatPanel initialMessages={[welcomeMessage]} className="flex-1" />
    </Card>
  );
}
