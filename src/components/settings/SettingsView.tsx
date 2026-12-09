"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, CardTitle } from "@/components/ui/Card";
import { FormField, inputClass } from "@/components/ui/FormField";
import { user } from "@/data/user";
import { cn } from "@/lib/utils";

const reminders = [
  { id: "workout", label: "Workout reminders" },
  { id: "weekly", label: "Weekly summary email" },
];

export function SettingsView() {
  const [prefs, setPrefs] = useState<Record<string, boolean>>({ workout: true, weekly: false });

  return (
    <div className="max-w-3xl space-y-4">
      <Card className="space-y-4">
        <CardTitle>Account</CardTitle>
        <FormField label="Email" htmlFor="email">
          <input id="email" type="email" defaultValue={user.email} className={inputClass} />
        </FormField>
        <div className="grid gap-4 sm:grid-cols-2">
          <FormField label="New password" htmlFor="new-password">
            <input id="new-password" type="password" autoComplete="new-password" className={inputClass} />
          </FormField>
          <FormField label="Confirm password" htmlFor="confirm-password">
            <input id="confirm-password" type="password" autoComplete="new-password" className={inputClass} />
          </FormField>
        </div>
        <Button variant="secondary">Update account</Button>
      </Card>

      <Card>
        <CardTitle>Notifications</CardTitle>
        <ul className="mt-2 divide-y divide-line">
          {reminders.map((r) => (
            <li key={r.id} className="flex items-center justify-between py-3 text-sm">
              {r.label}
              <button
                type="button"
                role="switch"
                aria-checked={prefs[r.id]}
                aria-label={r.label}
                onClick={() => setPrefs((p) => ({ ...p, [r.id]: !p[r.id] }))}
                className={cn(
                  "relative h-6 w-11 rounded-full transition-colors",
                  prefs[r.id] ? "bg-primary" : "bg-line",
                )}
              >
                <span
                  className={cn(
                    "absolute top-0.5 size-5 rounded-full bg-white shadow transition-all",
                    prefs[r.id] ? "left-[22px]" : "left-0.5",
                  )}
                />
              </button>
            </li>
          ))}
        </ul>
      </Card>

      <Card>
        <div className="flex items-center justify-between">
          <CardTitle>AI coach</CardTitle>
          <Badge tone="success">Online</Badge>
        </div>
        <dl className="mt-3 grid grid-cols-[120px_1fr] gap-y-2 text-sm">
          <dt className="text-muted">Provider</dt>
          <dd>Local (Ollama)</dd>
          <dt className="text-muted">Model</dt>
          <dd>demo-model</dd>
        </dl>
      </Card>

      <Card className="space-y-3">
        <CardTitle>Your data</CardTitle>
        <p className="text-sm text-muted">Export a copy of your records or permanently delete your account.</p>
        <div className="flex flex-wrap gap-3">
          <Button variant="secondary">Export data</Button>
          <Button variant="danger">Delete account</Button>
        </div>
      </Card>
    </div>
  );
}
