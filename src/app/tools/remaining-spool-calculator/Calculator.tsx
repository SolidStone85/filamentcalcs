"use client";

import { useMemo } from "react";
import Link from "next/link";
import { CalculatorSettings } from "@/components/shared/CalculatorSettings";
import { CalculatorSummary } from "@/components/shared/CalculatorSummary";
import { useCalculatorState } from "@/lib/useCalculatorState";
import { savedAmountNotice } from "@/lib/savedAmountNotice";

import { FormulaBreakdown } from "@/components/shared/FormulaBreakdown";
import { InputWithUnit } from "@/components/shared/InputWithUnit";
import { ResultDisplay } from "@/components/shared/ResultDisplay";
import { ShareButton } from "@/components/shared/ShareButton";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CURRENCIES, formatCurrency, type CurrencyCode } from "@/lib/currency";
import { calculateRemainingSpool } from "@/lib/formulas/remainingSpool";
import { SPOOL_PRESETS, getSpoolPreset } from "@/lib/presets/spools";
import { cn } from "@/lib/utils";

// --- URL state -----------------------------------------------------------
//   c = current total weight (g)
//   e = empty spool weight (g)
//   o = original filament weight (g)
//   p = price per kg
//   cur = currency
//   sp = spool preset id

type State = {
  currentWeight: number | "";
  emptySpoolWeight: number | "";
  originalWeight: number | "";
  pricePerKg: number | "";
  examplePrice: boolean;
  currency: CurrencyCode;
  spoolPresetId: string;
};

const DEFAULT_STATE: State = {
  currentWeight: "",
  emptySpoolWeight: 220,
  originalWeight: 1000,
  pricePerKg: 22,
  examplePrice: true,
  currency: "USD",
  spoolPresetId: "standard-plastic",
};

function parseStateFromParams(params: URLSearchParams): State {
  const toNumOrEmpty = (s: string | null): number | "" => {
    if (s === null || s === "") return "";
    const n = Number(s);
    return Number.isFinite(n) ? n : "";
  };

  const cur = params.get("cur") as CurrencyCode | null;
  const spId = params.get("sp");
  const currency = cur && CURRENCIES.some((x) => x.code === cur) ? cur : DEFAULT_STATE.currency;
  const price = params.get("p");
  // A saved or explicitly entered 22 is real. Only our own example carries ex=p.
  const sample = price === null || (params.get("ex") === "p" && price === String(DEFAULT_STATE.pricePerKg));

  return {
    currentWeight: toNumOrEmpty(params.get("c")),
    emptySpoolWeight:
      params.get("e") === null
        ? getSpoolPreset(spId ?? DEFAULT_STATE.spoolPresetId).emptyWeightGrams
        : toNumOrEmpty(params.get("e")),
    originalWeight:
      params.get("o") === null
        ? DEFAULT_STATE.originalWeight
        : toNumOrEmpty(params.get("o")),
    pricePerKg: sample ? (currency === "USD" ? DEFAULT_STATE.pricePerKg : "") : toNumOrEmpty(price),
    examplePrice: sample && currency === "USD",
    currency,
    spoolPresetId:
      spId && SPOOL_PRESETS.some((p) => p.id === spId)
        ? spId
        : DEFAULT_STATE.spoolPresetId,
  };
}

function encodeState(state: State): string {
  const p = new URLSearchParams();
  p.set("c", String(state.currentWeight));
  p.set("e", String(state.emptySpoolWeight));
  p.set("o", String(state.originalWeight));
  p.set("p", String(state.pricePerKg));
  if (state.examplePrice) p.set("ex", "p");
  p.set("cur", state.currency);
  p.set("sp", state.spoolPresetId);
  return p.toString();
}

const SPOOL_ITEMS = SPOOL_PRESETS.map((p) => ({
  value: p.id,
  label: p.label,
}));

const CURRENCY_ITEMS = CURRENCIES.map((c) => ({
  value: c.code,
  label: `${c.symbol} ${c.code}`,
}));

const STATUS_COLORS: Record<"plenty" | "low" | "near-empty", string> = {
  plenty: "text-emerald-500",
  low: "text-amber-500",
  "near-empty": "text-destructive",
};

// -----------------------------------------------------------------------

type CalculatorProps = {
  /**
   * Preset to start on when the URL carries no spool state. Used by the
   * per-brand landing pages; the shared calculator page passes nothing.
   * Display-level default only: any `sp` URL param still wins.
   */
  initialSpoolPresetId?: string;
};

export function Calculator({ initialSpoolPresetId }: CalculatorProps = {}) {
  const { state, setState, settings } = useCalculatorState((params) => {
    const parsed = parseStateFromParams(params);
    // Apply the brand-page default only when the URL carries no explicit
    // spool state at all. Any bookmarked `sp` or `e` param must still win.
    if (
      initialSpoolPresetId &&
      !params.has("sp") &&
      !params.has("e") &&
      SPOOL_PRESETS.some((p) => p.id === initialSpoolPresetId)
    ) {
      const preset = getSpoolPreset(initialSpoolPresetId);
      return {
        ...parsed,
        spoolPresetId: preset.id,
        emptySpoolWeight: preset.emptyWeightGrams,
      };
    }
    return parsed;
  }, encodeState, initialSpoolPresetId
    ? { cur: "currency", p: "pricePerKg", o: "originalSpoolWeight" }
    : { cur: "currency", p: "pricePerKg", e: "emptySpoolWeight", o: "originalSpoolWeight", sp: "spoolPresetId" }, [["e", "sp"]]);

  const currentWeight =
    typeof state.currentWeight === "number" ? state.currentWeight : 0;
  const emptySpoolWeight =
    typeof state.emptySpoolWeight === "number" ? state.emptySpoolWeight : 0;
  const originalWeight =
    typeof state.originalWeight === "number" ? state.originalWeight : 1000;
  const pricePerKg =
    typeof state.pricePerKg === "number" ? state.pricePerKg : 0;

  const validInputs = state.currentWeight !== "" && state.emptySpoolWeight !== "" && state.originalWeight !== "" &&
    [currentWeight, emptySpoolWeight, originalWeight, pricePerKg].every((v) => Number.isFinite(v) && v >= 0) && originalWeight > 0;

  const result = useMemo(
    () =>
      calculateRemainingSpool({
        currentTotalWeightGrams: currentWeight,
        emptySpoolWeightGrams: emptySpoolWeight,
        originalFilamentWeightGrams: originalWeight,
        pricePerKg,
      }),
    [currentWeight, emptySpoolWeight, originalWeight, pricePerKg],
  );
  const hasInput = validInputs && Object.values(result).every((value) => typeof value !== "number" || Number.isFinite(value));

  const status: "plenty" | "low" | "near-empty" =
    result.percentRemaining >= 30
      ? "plenty"
      : result.percentRemaining >= 10
        ? "low"
        : "near-empty";

  const statusLabel: Record<typeof status, string> = {
    plenty: "Plenty left",
    low: "Getting low",
    "near-empty": "Near empty",
  };

  const presetIsCustom = state.spoolPresetId === "custom";
  const selectedPreset = getSpoolPreset(state.spoolPresetId);

  return (
    <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
      <CalculatorSummary label="Filament remaining" value={hasInput ? `${result.remainingGrams.toFixed(0)} g` : "Enter spool weight"} />
      <Card className="glass-card">
        <CardHeader>
          <CardTitle>Inputs</CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <InputWithUnit
            id="current-weight"
            label="Current total weight on scale"
            value={state.currentWeight}
            onValueChange={(v) =>
              setState((s) => ({ ...s, currentWeight: v }))
            }
            unit="g"
            min={0}
            step={1}
            placeholder="540"
            hint="Weigh the spool with filament still on it. A kitchen scale is plenty accurate."
          />

          <div className="space-y-2">
            <Label htmlFor="spool-type">Spool type</Label>
            <Select
              value={state.spoolPresetId}
              items={SPOOL_ITEMS}
              onValueChange={(v) => {
                if (v === null) return;
                const preset = getSpoolPreset(v);
                setState((s) => ({
                  ...s,
                  spoolPresetId: v,
                  emptySpoolWeight:
                    v === "custom" ? s.emptySpoolWeight : preset.emptyWeightGrams,
                }));
              }}
            >
              <SelectTrigger id="spool-type" className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {SPOOL_PRESETS.map((p) => (
                  <SelectItem key={p.id} value={p.id}>
                    {p.label}
                    {p.id !== "custom" && (
                      <span className="ml-2 text-muted-foreground">
                        ~{p.emptyWeightGrams} g
                      </span>
                    )}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <InputWithUnit
            id="empty-spool"
            label="Empty spool weight"
            value={state.emptySpoolWeight}
            onValueChange={(v) =>
              setState((s) => ({
                ...s,
                emptySpoolWeight: v,
                spoolPresetId: "custom",
              }))
            }
            unit="g"
            min={0}
            step={5}
            placeholder="220"
            hint={
              presetIsCustom
                ? "Weigh an empty spool of the same type once. Save the number for next time."
                : state.emptySpoolWeight !== "" &&
                    state.emptySpoolWeight !== selectedPreset.emptyWeightGrams
                  ? `Differs from the current ${selectedPreset.label} preset (${selectedPreset.emptyWeightGrams} g), for example from an older shared link. Enter ${selectedPreset.emptyWeightGrams} to use the preset.`
                  : "Auto-set from spool type. Override if your spool weighs differently."
            }
          />

          <InputWithUnit
            id="original-weight"
            label="Original filament weight"
            value={state.originalWeight}
            onValueChange={(v) => setState((s) => ({ ...s, originalWeight: v }))}
            unit="g"
            min={0}
            step={50}
            placeholder="1000"
            hint="Filament weight when the spool was new. Standard 1 kg spool = 1000 g."
          />

          <InputWithUnit
            id="price"
            label="Spool price per kg (optional)"
            value={state.pricePerKg} notice={savedAmountNotice(settings.withheld, "p")}
            onValueChange={(v) => setState((s) => ({ ...s, pricePerKg: v, examplePrice: false }))}
            min={0}
            step={0.5}
            hint={state.examplePrice ? "Example price in USD. Enter your own price per kg." : "Used to estimate the dollar value of filament left on the spool."}
          />

          <div className="space-y-2">
            <Label htmlFor="currency">Currency</Label>
            <Select
              value={state.currency}
              items={CURRENCY_ITEMS}
              onValueChange={(v) => {
                if (v !== null && v !== state.currency)
                  setState((s) => ({
                    ...s, currency: v as CurrencyCode,
                    pricePerKg: s.examplePrice ? "" : s.pricePerKg, examplePrice: false,
                  }));
              }}
            >
              <SelectTrigger id="currency" className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {CURRENCIES.map((c) => (
                  <SelectItem key={c.code} value={c.code}>
                    {c.symbol} {c.code}, {c.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <p className="text-xs text-muted-foreground">
              Sets the symbol. Your numbers stay in the currency you type,
              nothing is converted.
            </p>
          </div>
          <CalculatorSettings {...settings} />
        </CardContent>
      </Card>

      <div id="calculator-results" tabIndex={-1} className="scroll-mt-40 space-y-4 lg:sticky lg:top-24 lg:self-start">
        <ResultDisplay
          prominent
          label="Filament remaining"
          value={hasInput ? result.remainingGrams.toFixed(0) : "-"}
          unit={hasInput ? "g" : undefined}
          sublabel={
            hasInput
              ? `${result.percentRemaining.toFixed(1)}% of original ${originalWeight} g spool`
              : "Enter current weight + spool type to calculate."
          }
          copyValue={
            hasInput ? `${result.remainingGrams.toFixed(0)} g` : undefined
          }
        />

        {hasInput && (
          <>
            {!result.belowEmpty && !result.overFull && <Link href={`/tools/enough-filament-calculator?${new URLSearchParams({ r: String(result.remainingGrams) })}`} className="flex min-h-11 items-center justify-center fc-glow-strong rounded-lg bg-primary px-4 py-3 text-center text-sm font-semibold text-primary-foreground">Check whether this will finish my print</Link>}
            {!result.belowEmpty && (
              <Link
                href={`/tools/filament-length-converter?${new URLSearchParams({
                  d: "g", a: String(result.remainingGrams), p: state.examplePrice ? "" : String(state.pricePerKg), cur: state.currency,
                })}`}
                className="block text-center text-sm text-primary underline underline-offset-4"
              >
                How many meters is that?
              </Link>
            )}
            <Card className="glass-card gap-2 p-5">
              <div className="text-xs uppercase tracking-wide text-muted-foreground">
                Status
              </div>
              <div
                className={cn("text-lg font-medium", STATUS_COLORS[status])}
              >
                {statusLabel[status]}
              </div>
              <div className="text-xs text-muted-foreground">
                Plenty: 30%+ remaining. Low: 10 to 30%. Near empty: under
                10%, time to think about ordering more.
              </div>
            </Card>

            {pricePerKg > 0 && (
              <ResultDisplay
                label="Approximate value remaining"
                value={formatCurrency(result.valueRemaining, state.currency)}
                sublabel={`At ${formatCurrency(pricePerKg, state.currency)} per kg`}
              />
            )}

            {result.belowEmpty && (
              <Card className="glass-card gap-2 border-destructive/40 p-5">
                <div className="text-xs font-medium uppercase tracking-wide text-destructive">
                  Input check
                </div>
                <div className="text-sm text-destructive">
                  The loaded spool cannot weigh less than its empty tare.
                  Check the scale reading, its zero setting and the empty
                  weight for this spool. Equal weights indicate no filament left.
                </div>
              </Card>
            )}

            {result.overFull && !result.belowEmpty && (
              <Card className="glass-card gap-2 border-amber-500/40 p-5">
                <div className="text-xs font-medium uppercase tracking-wide text-amber-500">
                  Input check
                </div>
                <div className="text-sm text-amber-500">
                  Calculated remaining exceeds the original net filament
                  weight. Check the loaded weight, empty tare and original
                  net fill before using this estimate.
                </div>
              </Card>
            )}

            <FormulaBreakdown
              formula="remaining = current_total_weight - empty_spool_weight"
              steps={[
                { label: "current total weight", value: `${currentWeight} g` },
                { label: "empty spool weight", value: `${emptySpoolWeight} g` },
                {
                  label: "remaining filament",
                  value: `${result.remainingGrams.toFixed(0)} g`,
                },
                {
                  label: "percent remaining",
                  value: `${result.percentRemaining.toFixed(1)}%`,
                },
              ]}
              note="Empty spool weight varies by manufacturer and spool revision (Bambu reusable spool with a refill core measured 245-260 g, Polymaker's 1 kg cardboard spool is specified at 140 ± 7 g, plastic spools commonly measure about 200-265 g). Weigh one empty spool of each type you use, write it on the spool, and you never have to guess again."
            />
          </>
        )}

        <ShareButton className="w-full" />
      </div>
    </div>
  );
}
