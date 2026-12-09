"use client";

import { useEffect, useRef, useState } from "react";
import { getCoachReply } from "@/data/coach";
import { uid } from "@/lib/utils";
import type { ChatMessage } from "@/types";

export function useChat(initial: ChatMessage[]) {
  const [messages, setMessages] = useState(initial);
  const [thinking, setThinking] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  function send(text: string) {
    const content = text.trim();
    if (!content || thinking) return;

    setMessages((prev) => [...prev, { id: uid("u"), role: "user", content }]);
    setThinking(true);

    timer.current = setTimeout(() => {
      setMessages((prev) => [...prev, { id: uid("a"), role: "assistant", content: getCoachReply(content) }]);
      setThinking(false);
    }, 900);
  }

  return { messages, thinking, send };
}
