import { Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ChatMessage as Message } from "@/types";

export function ChatMessage({ message }: { message: Message }) {
  const isUser = message.role === "user";

  return (
    <div className={cn("flex gap-2.5", isUser && "flex-row-reverse")}>
      {!isUser && (
        <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-primary-soft text-primary">
          <Sparkles className="size-3.5" aria-hidden />
        </span>
      )}
      <p
        className={cn(
          "max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed",
          isUser ? "rounded-tr-sm bg-primary text-white" : "rounded-tl-sm bg-canvas text-ink",
        )}
      >
        {message.content}
      </p>
    </div>
  );
}
