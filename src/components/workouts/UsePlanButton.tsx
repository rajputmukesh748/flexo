"use client";

import { useState } from "react";
import { Check, Plus } from "lucide-react";
import { Button } from "@/components/ui/Button";

// Dummy action: nothing is saved without a backend.
export function UsePlanButton() {
  const [added, setAdded] = useState(false);

  return (
    <Button onClick={() => setAdded(true)} disabled={added}>
      {added ? <Check className="size-4" aria-hidden /> : <Plus className="size-4" aria-hidden />}
      {added ? "Added to my plans" : "Use this plan"}
    </Button>
  );
}
