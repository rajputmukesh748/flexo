"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { FormField, inputClass } from "@/components/ui/FormField";

export function AuthForm({ mode }: { mode: "login" | "register" }) {
  const router = useRouter();
  const isLogin = mode === "login";

  function submit(e: React.FormEvent) {
    e.preventDefault();
    // No backend: any valid form goes straight to the app.
    router.push("/dashboard");
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      {!isLogin && (
        <FormField label="Name" htmlFor="name">
          <input id="name" required autoComplete="name" className={inputClass} />
        </FormField>
      )}
      <FormField label="Email" htmlFor="email">
        <input id="email" type="email" required autoComplete="email" className={inputClass} />
      </FormField>
      <FormField label="Password" htmlFor="password" hint={isLogin ? undefined : "At least 8 characters"}>
        <input
          id="password"
          type="password"
          required
          minLength={8}
          autoComplete={isLogin ? "current-password" : "new-password"}
          className={inputClass}
        />
      </FormField>

      <Button type="submit" className="w-full">
        {isLogin ? "Log in" : "Create account"}
      </Button>

      <p className="text-center text-sm text-muted">
        {isLogin ? "New to Flexo? " : "Already have an account? "}
        <Link href={isLogin ? "/register" : "/login"} className="font-medium text-primary hover:underline">
          {isLogin ? "Create an account" : "Log in"}
        </Link>
      </p>
    </form>
  );
}
