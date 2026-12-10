"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useState } from "react";

import { SpoolGlyph } from "@/components/shared/SpoolGlyph";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { buttonVariants } from "@/components/ui/button";
import { formatCurrency } from "@/lib/currency";
import { calculateFilamentCost } from "@/lib/formulas/filamentCost";
import { cn } from "@/lib/utils";

type Props = {
  className?: string;
};

function toNumber(raw: string): number | null {
  if (raw.trim() === "") return null;
  const value = Number(raw);
  return Number.isFinite(value) && value >= 0 ? value : null;
}

// Two-field material cost on the homepage, using the same formula as the full
// calculator with no extra waste. Weight starts blank: nothing is shown until
// the visitor types a real number.
export function QuickCost({ className }: Props) {
  const [grams, setGrams] = useState("");
  const [price, setPrice] = useState("20");
  const gramsNum = toNumber(grams);
  const priceNum = toNumber(price);
  const ready = gramsNum !== null && gramsNum > 0 && priceNum !== null;
  const cost = ready
    ? calculateFilamentCost({ gramsUsed: gramsNum, pricePerKg: priceNum, wasteFactor: 0 }).cost
    : null;
  const href = ready
    ? `/tools/filament-cost-calculator?${new URLSearchParams({ g: String(gramsNum), p: String(priceNum), w: "0", c: "USD", pm: "kg" })}`
    : "/tools/filament-cost-calculator";

  return (
    <section
      aria-label="Quick filament cost"
      data-accent="lime"
      className={cn("glass-card relative overflow-hidden rounded-2xl p-5", className)}
    >
      <span aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/70 to-transparent" />
      <span aria-hidden className="pointer-events-none absolute -right-12 -top-16 size-44 rounded-full bg-primary/15 blur-3xl" />
      <div className="flex items-center gap-2.5">
        <SpoolGlyph size={30} className="text-foreground" />
        <h2 className="text-base font-semibold tracking-tight">Quick filament cost</h2>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="space-y-1.5">
          <Label htmlFor="quick-grams">Print weight (g)</Label>
          <Input id="quick-grams" type="number" inputMode="decimal" min={0} placeholder="e.g. 100" value={grams} onChange={(event) => setGrams(event.target.value)} className="font-mono text-base tabular-nums placeholder:font-sans placeholder:text-muted-foreground/60" />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="quick-price">Price per kg (USD)</Label>
          <Input id="quick-price" type="number" inputMode="decimal" min={0} step={0.01} value={price} onChange={(event) => setPrice(event.target.value)} className="font-mono text-base tabular-nums" />
        </div>
      </div>
      <div className="mt-4 rounded-xl border border-primary/30 bg-primary/5 px-4 py-3" aria-live="polite">
        <p className="text-[0.7rem] font-medium uppercase tracking-wide text-muted-foreground">Material cost (USD)</p>
        <p key={cost ?? "empty"} className="fc-result-value mt-1 font-mono text-3xl font-medium tabular-nums leading-none text-primary">
          {cost === null ? "-" : formatCurrency(cost, "USD")}
        </p>
        <p className="mt-1.5 text-xs leading-5 text-muted-foreground">
          {cost === null ? "Enter a print weight and a price per kg." : "Material only, no extra waste added."}
        </p>
      </div>
      <Link href={href} prefetch={false} className={buttonVariants({ className: "mt-4 h-10 w-full" })}>
        {ready ? "Open with these numbers" : "Open the full calculator"} <ArrowRight className="size-4" aria-hidden="true" />
      </Link>
    </section>
  );
}
