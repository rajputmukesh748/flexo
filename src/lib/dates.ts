// The app runs on dummy data, so "today" is pinned to keep the demo populated.
export const DEMO_TODAY = new Date("2026-12-09T09:00:00");

const DAY_MS = 24 * 60 * 60 * 1000;

export function startOfWeek(date: Date) {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  const offset = (d.getDay() + 6) % 7; // Monday = 0
  return new Date(d.getTime() - offset * DAY_MS);
}

export function daysAgo(n: number, from: Date = DEMO_TODAY) {
  return new Date(from.getTime() - n * DAY_MS);
}

export function formatLong(date: Date) {
  return date.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });
}

export function formatShort(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

export function greeting(date: Date = DEMO_TODAY) {
  const h = date.getHours();
  if (h < 12) return "Good morning";
  if (h < 18) return "Good afternoon";
  return "Good evening";
}
