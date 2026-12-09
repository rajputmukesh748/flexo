import type { ChatMessage } from "@/types";

export const suggestedPrompts = [
  "Help me plan my next workout.",
  "Explain how to perform a squat.",
  "Summarise my recent workout activity.",
];

export const welcomeMessage: ChatMessage = {
  id: "welcome",
  role: "assistant",
  content:
    "Hi Alex! I'm your Flexo coach. I can explain exercises, help you plan sessions and talk through your logged training. What would you like to work on?",
};

export const pastConversations: { id: string; title: string; messages: ChatMessage[] }[] = [
  {
    id: "c1",
    title: "Plan my next workout",
    messages: [
      welcomeMessage,
      { id: "c1-1", role: "user", content: "Help me plan my next workout." },
      {
        id: "c1-2",
        role: "assistant",
        content:
          "Based on your active plan, Upper Body B is up next: incline dumbbell press, lat pulldown, lateral raises and bicep curls. Warm up with two light sets of the press first.",
      },
    ],
  },
  {
    id: "c2",
    title: "Squat technique",
    messages: [
      { id: "c2-0", role: "user", content: "Explain how to perform a squat." },
      {
        id: "c2-1",
        role: "assistant",
        content:
          "Brace your core, sit down and back until your thighs are about parallel, keep your knees tracking over your toes, then drive through your mid-foot to stand. Start light and build up gradually.",
      },
    ],
  },
];

const urgentWords = ["chest pain", "dizzy", "dizziness", "faint", "sharp pain", "can't breathe", "shortness of breath"];

// Canned replies standing in for the real AI service.
export function getCoachReply(input: string): string {
  const text = input.toLowerCase();

  if (urgentWords.some((w) => text.includes(w))) {
    return "Please stop exercising now. Symptoms like that need proper medical attention, so contact a doctor or local emergency services. I can't coach you through them.";
  }
  if (text.includes("squat")) {
    return "Brace your core, sit down and back until your thighs are about parallel, keep your knees tracking over your toes, then drive through your mid-foot to stand. Start with a light load and film a set to check your depth.";
  }
  if (text.includes("plan") || text.includes("next workout")) {
    return "Your active Upper / Lower Split has Upper Body B next: incline dumbbell press, lat pulldown, lateral raise and bicep curl. Aim for 3–4 sets each and stop a rep or two before failure.";
  }
  if (text.includes("summar") || text.includes("recent") || text.includes("progress")) {
    return "This week you've logged 2 sessions for about 103 minutes in total. That's halfway to your 4-session goal, so two more sessions would keep you on track.";
  }
  if (text.includes("protein") || text.includes("diet") || text.includes("calorie")) {
    return "Your Profile page works out calorie and macro targets from your height, weight, age and goal. Treat them as a starting point; for a personalised eating plan, a registered dietitian is the best person to ask.";
  }
  return "Good question. I'm a demo coach with a small set of answers, so try asking about planning a workout, squat technique or your recent activity.";
}
