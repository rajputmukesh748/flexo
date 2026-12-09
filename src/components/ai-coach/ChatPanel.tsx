"use client";

import { useEffect, useRef, useState } from "react";
import { Send } from "lucide-react";
import { suggestedPrompts } from "@/data/coach";
import { useChat } from "@/hooks/useChat";
import { cn } from "@/lib/utils";
import type { ChatMessage as Message } from "@/types";
import { ChatMessage } from "./ChatMessage";

export function ChatPanel({ initialMessages, className }: { initialMessages: Message[]; className?: string }) {
  const { messages, thinking, send } = useChat(initialMessages);
  const [draft, setDraft] = useState("");
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, thinking]);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    send(draft);
    setDraft("");
  }

  const isFresh = messages.length <= 1;

  return (
    <div className={cn("flex min-h-0 flex-col", className)}>
      <div ref={listRef} className="flex-1 space-y-4 overflow-y-auto pr-1" aria-live="polite">
        {messages.map((m) => (
          <ChatMessage key={m.id} message={m} />
        ))}
        {thinking && <p className="pl-10 text-sm text-muted">Coach is typing…</p>}
      </div>

      {isFresh && (
        <div className="mt-4 flex flex-wrap gap-2">
          {suggestedPrompts.map((prompt) => (
            <button
              key={prompt}
              type="button"
              onClick={() => send(prompt)}
              className="rounded-full border border-line bg-white px-3 py-1.5 text-xs text-ink/80 hover:border-primary hover:text-primary"
            >
              {prompt}
            </button>
          ))}
        </div>
      )}

      <form onSubmit={submit} className="mt-4 flex items-center gap-2">
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Ask your coach…"
          aria-label="Message"
          className="h-11 min-w-0 flex-1 rounded-control border border-line bg-white px-3 text-sm focus-visible:outline-primary"
        />
        <button
          type="submit"
          disabled={!draft.trim() || thinking}
          aria-label="Send message"
          className="flex size-11 shrink-0 items-center justify-center rounded-control bg-primary text-white hover:bg-primary-hover disabled:opacity-50"
        >
          <Send className="size-4" />
        </button>
      </form>
      <p className="mt-2 text-center text-[11px] text-muted">
        AI-generated guidance. Not medical advice. Stop and seek help if you feel pain or unwell.
      </p>
    </div>
  );
}
