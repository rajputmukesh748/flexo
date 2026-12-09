"use client";

import { useState } from "react";
import { MessageSquarePlus, Trash2 } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { pastConversations, welcomeMessage } from "@/data/coach";
import { cn, uid } from "@/lib/utils";
import { ChatPanel } from "./ChatPanel";

interface Conversation {
  id: string;
  title: string;
  messages: (typeof pastConversations)[number]["messages"];
}

export function AICoachView() {
  const [conversations, setConversations] = useState<Conversation[]>(pastConversations);
  const [activeId, setActiveId] = useState(pastConversations[0].id);

  function newChat() {
    const id = uid("c");
    setConversations((prev) => [{ id, title: "New conversation", messages: [welcomeMessage] }, ...prev]);
    setActiveId(id);
  }

  function remove(id: string) {
    const rest = conversations.filter((c) => c.id !== id);
    setConversations(rest);
    if (id === activeId) setActiveId(rest[0]?.id ?? "");
  }

  return (
    <div className="grid gap-4 lg:grid-cols-[260px_1fr]">
      <Card className="p-3">
        <button
          type="button"
          onClick={newChat}
          className="mb-2 flex w-full items-center gap-2 rounded-control bg-primary px-3 py-2.5 text-sm font-medium text-white hover:bg-primary-hover"
        >
          <MessageSquarePlus className="size-4" aria-hidden /> New chat
        </button>

        <ul className="space-y-1">
          {conversations.map((c) => (
            <li key={c.id} className="group flex items-center">
              <button
                type="button"
                onClick={() => setActiveId(c.id)}
                className={cn(
                  "min-w-0 flex-1 truncate rounded-control px-3 py-2 text-left text-sm",
                  c.id === activeId ? "bg-primary-soft font-medium text-primary-hover" : "hover:bg-canvas",
                )}
              >
                {c.title}
              </button>
              <button
                type="button"
                onClick={() => remove(c.id)}
                aria-label={`Delete ${c.title}`}
                className="rounded-lg p-2 text-muted hover:text-danger lg:opacity-0 lg:group-hover:opacity-100"
              >
                <Trash2 className="size-4" />
              </button>
            </li>
          ))}
        </ul>
        {conversations.length === 0 && <p className="px-3 py-2 text-sm text-muted">No conversations yet.</p>}
      </Card>

      <Card className="h-[calc(100vh-12rem)] min-h-[420px] p-4 sm:p-5">
        {/* Every conversation stays mounted so unsent state survives switching. */}
        {conversations.map((c) => (
          <ChatPanel key={c.id} initialMessages={c.messages} className={cn("h-full", c.id !== activeId && "hidden")} />
        ))}
      </Card>
    </div>
  );
}
