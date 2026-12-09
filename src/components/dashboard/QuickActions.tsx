import Link from "next/link";
import { BookOpen, Play, Scale, Sparkles } from "lucide-react";

const actions = [
  { href: "/workouts", label: "Start workout", icon: Play },
  { href: "/exercises", label: "Browse exercises", icon: BookOpen },
  { href: "/progress", label: "Log progress", icon: Scale },
  { href: "/ai-coach", label: "Open AI coach", icon: Sparkles },
];

export function QuickActions() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {actions.map(({ href, label, icon: Icon }) => (
        <Link
          key={href}
          href={href}
          className="flex flex-col items-center gap-2 rounded-card border border-line bg-white px-3 py-4 text-center text-sm font-medium shadow-sm transition-colors hover:border-primary hover:text-primary"
        >
          <Icon className="size-5 text-primary" aria-hidden />
          {label}
        </Link>
      ))}
    </div>
  );
}
