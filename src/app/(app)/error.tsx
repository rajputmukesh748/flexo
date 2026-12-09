"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/Button";
import { StatusScreen } from "@/components/ui/StatusScreen";

export default function AppError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    // Hook up an error reporting service here.
    console.error(error);
  }, [error]);

  return (
    <StatusScreen
      title="Something went wrong"
      description="We couldn't load this page. Try again, and if it keeps happening, come back in a few minutes."
      actions={
        <>
          <Button onClick={reset}>Try again</Button>
          <Button href="/dashboard" variant="secondary">
            Go to dashboard
          </Button>
        </>
      }
    />
  );
}
