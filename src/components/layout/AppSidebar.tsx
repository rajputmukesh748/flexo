import Link from "next/link";
import { LogOut } from "lucide-react";
import { user } from "@/data/user";
import { Logo } from "./Logo";
import { NavLinks } from "./NavLinks";

export function AppSidebar() {
  return (
    <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col bg-sidebar p-5 lg:flex">
      <div className="mb-8 px-1">
        <Logo />
      </div>

      <NavLinks />

      <div className="mt-auto flex items-center gap-3 rounded-control bg-white/60 p-3">
        <span className="flex size-9 items-center justify-center rounded-full bg-primary text-sm font-semibold text-white">
          {user.firstName[0]}
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium">{user.fullName}</p>
          <p className="truncate text-xs text-muted">{user.email}</p>
        </div>
        <Link
          href="/login"
          aria-label="Log out"
          className="rounded-lg p-1.5 text-muted hover:bg-black/5 hover:text-ink"
        >
          <LogOut className="size-4" />
        </Link>
      </div>
    </aside>
  );
}
