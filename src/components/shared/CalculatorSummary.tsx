"use client";

import type { ReactNode } from "react";

type Props = { label: string; value: string; detail?: ReactNode };

/** Stays above the inputs on phones, never over the keyboard at the bottom. */
export function CalculatorSummary({ label, value, detail }: Props) {
  return (
    <div className="sticky top-16 z-20 flex items-center justify-between gap-3 rounded-xl border border-primary/40 bg-background/95 px-4 py-3 shadow-lg shadow-black/30 backdrop-blur lg:hidden">
      <div className="min-w-0">
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="break-words font-mono text-xl font-medium tabular-nums text-primary">{value}</p>
        {detail && <p className="text-xs text-muted-foreground">{detail}</p>}
      </div>
      <a href="#calculator-results" className="shrink-0 rounded-md px-2 py-2 text-sm font-medium text-primary underline underline-offset-4">Details</a>
    </div>
  );
}
