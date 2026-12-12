"use client";

import { useMemo, useRef } from "react";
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
import { Slider } from "@/components/ui/slider";
import { CURRENCIES, formatCurrency, type CurrencyCode } from "@/lib/currency";
import { applyMaterialPreset } from "@/lib/currencyPresetState";
import { calculateFilamentCost } from "@/lib/formulas/filamentCost";
import {
  MATERIAL_PRESETS,
  getMaterialPreset,
  type MaterialPreset,
} from "@/lib/presets/materials";

// --- URL state helpers ---------------------------------------------------
// State lives in query params so results are shareable. Keys kept short:
//   g = grams, p = price per kg, w = waste (decimal), c = currency, m = material preset

type State = {
  grams: number | "";
  pricePerKg: number | "";
  guidePrice: boolean;
  wasteFactor: number; // 0..0.25
  currency: CurrencyCode;
  materialId: MaterialPreset["id"];
  priceMode: "spool" | "kg";
  spoolPrice: number | "";
  spoolWeight: number | "";
};

const DEFAULT_STATE: State = {
  grams: "",
  pricePerKg: 20,
  guidePrice: false,
  wasteFactor: 0.05,
  currency: "USD",
  materialId: "pla",
  priceMode: "spool",
  spoolPrice: 20,
  spoolWeight: 1000,
};

function parseStateFromParams(params: URLSearchParams): State {
  const g = params.get("g");
  const p = params.get("p");
  const w = params.get("w");
  const c = params.get("c") as CurrencyCode | null;
  const m = params.get("m") as MaterialPreset["id"] | null;

  const toNumOrEmpty = (s: string | null): number | "" => {
    if (s === null || s === "") return "";
    const n = Number(s);
    return Number.isFinite(n) ? n : "";
  };

  const currency = c && CURRENCIES.some((x) => x.code === c) ? c : DEFAULT_STATE.currency;
  const pricePerKg = p === null ? DEFAULT_STATE.pricePerKg : toNumOrEmpty(p);
  const guidePrice = params.get("ex") === "p" && params.get("pm") === "kg" && Number(p) > 0;
  // Switching price modes must not resurrect the sample behind an empty field.
  const defaultSpoolPrice = guidePrice || pricePerKg === "" ? "" : DEFAULT_STATE.spoolPrice;
  return {
    grams: toNumOrEmpty(g),
    priceMode: params.get("pm") === "kg" || (!params.has("pm") && params.has("p")) ? "kg" : "spool",
    spoolPrice: params.has("sp") ? toNumOrEmpty(params.get("sp")) : defaultSpoolPrice,
    spoolWeight: params.has("sw") ? toNumOrEmpty(params.get("sw")) : DEFAULT_STATE.spoolWeight,
    pricePerKg: guidePrice && currency !== "USD" ? "" : pricePerKg,
    guidePrice: guidePrice && currency === "USD",
    wasteFactor:
      w === null ? DEFAULT_STATE.wasteFactor : Number.isFinite(Number(w)) && w !== "" ? Number(w) : -1,
    currency,
    materialId:
      m && MATERIAL_PRESETS.some((x) => x.id === m)
        ? m
        : DEFAULT_STATE.materialId,
  };
}

function encodeState(state: State): string {
  const p = new URLSearchParams();
  p.set("g", String(state.grams));
  const price = state.priceMode === "spool" && typeof state.spoolPrice === "number" && typeof state.spoolWeight === "number" && state.spoolWeight > 0
    ? state.spoolPrice * 1000 / state.spoolWeight : state.pricePerKg;
  p.set("p", String(price));
  if (state.guidePrice) p.set("ex", "p");
  p.set("w", String(state.wasteFactor));
  p.set("c", state.currency);
  p.set("m", state.materialId);
  p.set("pm", state.priceMode);
  p.set("sp", String(state.spoolPrice));
  p.set("sw", String(state.spoolWeight));
  return p.toString();
}

// -----------------------------------------------------------------------

const MATERIAL_ITEMS = MATERIAL_PRESETS.map((m) => ({
  value: m.id,
  label: m.label,
}));

const CURRENCY_ITEMS = CURRENCIES.map((c) => ({
  value: c.code,
  label: `${c.symbol} ${c.code}`,
}));

export function Calculator() {
  const wasteInputRef = useRef<HTMLInputElement>(null);
  const { state, setState, settings } = useCalculatorState(parseStateFromParams, encodeState, {
    c: "currency", p: "filamentPricePerKg", pm: "priceMode", sp: "spoolPrice", sw: "pricedSpoolWeight",
  }, [["c", "p", "pm", "sp", "sw"]]);

  // When material preset changes, apply its defaults unless "custom".
  function applyMaterial(id: MaterialPreset["id"]) {
    const preset = getMaterialPreset(id);
    setState((s) => applyMaterialPreset({ ...s, guidePrice: s.guidePrice && id === "custom" }, id, preset));
  }

  const gramsNum = typeof state.grams === "number" ? state.grams : 0;
  const priceNum = state.priceMode === "spool"
    ? typeof state.spoolPrice === "number" && typeof state.spoolWeight === "number" && state.spoolWeight > 0
      ? state.spoolPrice * 1000 / state.spoolWeight : 0
    : typeof state.pricePerKg === "number" ? state.pricePerKg : 0;
  const validPrice = state.priceMode === "spool"
    ? state.spoolPrice !== "" && state.spoolPrice >= 0 && state.spoolWeight !== "" && state.spoolWeight > 0
    : state.pricePerKg !== "" && state.pricePerKg >= 0;
  const validInputs = gramsNum > 0 && validPrice && Number.isFinite(priceNum) && Number.isFinite(gramsNum) && state.wasteFactor >= 0 && state.wasteFactor <= 0.25;

  const result = useMemo(
    () =>
      calculateFilamentCost({
        gramsUsed: gramsNum,
        pricePerKg: priceNum,
        wasteFactor: state.wasteFactor,
      }),
    [gramsNum, priceNum, state.wasteFactor],
  );
  const hasInput = validInputs && Object.values(result).every((value) => typeof value !== "number" || Number.isFinite(value));

  const priceIsExample = state.priceMode === "spool"
    ? state.spoolPrice === DEFAULT_STATE.spoolPrice && state.spoolWeight === DEFAULT_STATE.spoolWeight
    : state.materialId !== "custom" && state.pricePerKg === DEFAULT_STATE.pricePerKg;
  const needsPrice = gramsNum > 0 && (state.priceMode === "kg" ? state.pricePerKg : state.spoolPrice) === "";
  const pricePrompt = state.priceMode === "kg" ? "Enter price per kg" : "Enter spool price";
  const currencySymbol =
    CURRENCIES.find((c) => c.code === state.currency)?.symbol ?? "$";
  const wasteSummary = state.wasteFactor < 0 || state.wasteFactor > 0.25
    ? "Check extra waste"
    : state.wasteFactor === 0
      ? "No extra waste added"
      : `Includes ${new Intl.NumberFormat("en", { maximumSignificantDigits: 15 }).format(state.wasteFactor * 100)}% extra waste`;

  return (
    <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
      <CalculatorSummary
        label={state.guidePrice ? "Example cost (USD)" : "Material cost"}
        value={hasInput ? formatCurrency(result.cost, state.currency) : needsPrice ? pricePrompt : "Enter print weight"}
        detail={<>
          {wasteSummary} {"\u00b7"} <a
            href="#extra-waste"
            aria-label="Edit extra waste allowance"
            className="inline-flex min-h-8 items-center rounded px-1 font-medium text-primary underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            onClick={(event) => {
              const input = wasteInputRef.current;
              if (input) {
                event.preventDefault();
                input.focus({ preventScroll: true });
                document.getElementById("extra-waste")?.scrollIntoView({ block: "center" });
              }
            }}
          >Edit</a>
        </>}
      />
      {/* ----- Inputs ----- */}
      <Card className="glass-card">
        <CardHeader>
          <CardTitle>Inputs</CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <InputWithUnit
            id="grams"
            label="Print weight"
            value={state.grams}
            onValueChange={(v) => setState((s) => ({ ...s, grams: v }))}
            unit="g"
            min={0}
            step={1}
            placeholder="100"
            hint="Copy the weight from your slicer."
          />

          <div id="extra-waste" className="space-y-2">
            <div className="flex items-center justify-between">
              <Label>Extra waste allowance</Label>
              <span className="font-mono text-sm tabular-nums text-muted-foreground">
                {Math.round(state.wasteFactor * 100)}%
              </span>
            </div>
            <Slider
              aria-label="Extra waste allowance"
              thumbProps={{
                "aria-label": "Extra waste allowance",
                inputRef: wasteInputRef,
                className: "focus-within:ring-3",
              }}
              value={[state.wasteFactor * 100]}
              min={0}
              max={25}
              step={1}
              onValueChange={(vals) => {
                const next = Array.isArray(vals) ? vals[0] : vals;
                setState((s) => ({
                  ...s,
                  wasteFactor: next / 100,
                  materialId: "custom",
                }));
              }}
            />
            <p className="text-xs text-muted-foreground">
              Add this only if your weight leaves out supports, purge or the prime tower. If you copied the slicer's total, set 0%.
            </p>
            {(state.wasteFactor < 0 || state.wasteFactor > 0.25) && <p className="text-xs text-destructive">Choose an extra waste allowance from 0% to 25%.</p>}
          </div>

          <fieldset className="space-y-3">
            <legend className="mb-2 text-sm font-medium">Filament price</legend>
            <div className="flex flex-wrap gap-4 text-sm">
              <label className="flex items-center gap-2"><input type="radio" name="price-mode" checked={state.priceMode === "spool"} onChange={() => setState((s) => ({ ...s, priceMode: "spool", guidePrice: false }))} className="accent-primary" />Spool price</label>
              <label className="flex items-center gap-2"><input type="radio" name="price-mode" checked={state.priceMode === "kg"} onChange={() => setState((s) => ({ ...s, priceMode: "kg", pricePerKg: validPrice ? priceNum : "" }))} className="accent-primary" />Price per kg</label>
            </div>
            {state.priceMode === "spool" ? <>
              <div className="grid gap-4 sm:grid-cols-2">
                <InputWithUnit id="spool-price" label={`Price paid (${currencySymbol})`} value={state.spoolPrice} notice={savedAmountNotice(settings.withheld, "sp")} onValueChange={(v) => setState((s) => ({ ...s, spoolPrice: v, materialId: "custom" }))} min={0} step={0.01} />
                <InputWithUnit id="spool-weight" label="Filament in new spool" value={state.spoolWeight} onValueChange={(v) => setState((s) => ({ ...s, spoolWeight: v, materialId: "custom" }))} unit="g" min={1} step={1} hint="Net filament weight, without the spool." />
              </div>
              <div className="flex flex-wrap gap-2" aria-label="Common spool weights">
                {[250, 500, 750, 1000].map((weight) => <button key={weight} type="button" aria-pressed={state.spoolWeight === weight} onClick={() => setState((s) => ({ ...s, spoolWeight: weight }))} className="rounded-md border px-3 py-2 text-xs hover:bg-accent aria-pressed:border-primary aria-pressed:bg-accent">{weight.toLocaleString()} g</button>)}
              </div>
              {validPrice && <p className="text-xs text-muted-foreground">Equivalent to {formatCurrency(priceNum, state.currency, { maximumFractionDigits: 4 })}/kg. Calculations use the unrounded value.</p>}
            </> : <InputWithUnit id="price" label={`Price per kg (${currencySymbol})`} value={state.pricePerKg} notice={savedAmountNotice(settings.withheld, "p")} onValueChange={(v) => setState((s) => ({ ...s, pricePerKg: v, materialId: "custom", guidePrice: false }))} min={0} step={0.01} />}
            {state.currency !== "USD" && priceIsExample && <p className="text-xs text-muted-foreground">The example price is a US-dollar figure. Replace it with yours.</p>}
          </fieldset>

          <details className="space-y-3 rounded-lg border p-3">
            <summary className="cursor-pointer text-sm font-medium">Material price presets (optional)</summary>
          <div className="space-y-2">
            <Label htmlFor="material">Material</Label>
            <Select
              value={state.materialId}
              items={MATERIAL_ITEMS}
              onValueChange={(v) => applyMaterial(v as MaterialPreset["id"])}
            >
              <SelectTrigger id="material" className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {MATERIAL_PRESETS.map((m) => (
                  <SelectItem key={m.id} value={m.id}>
                    {m.label}
                    {m.id !== "custom" && (
                      <span className="ml-2 text-xs text-muted-foreground">
                        USD
                        {m.pricePerKg}/kg · {Math.round(m.wasteFactor * 100)}%
                        waste
                      </span>
                    )}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <p className="text-xs text-muted-foreground">
              Reference prices are illustrative USD assumptions, not current market prices. Choosing one sets USD; changing currency only changes the label and does not convert. Your actual spool price is more useful.
            </p>
          </div>
          </details>

          <div className="space-y-2">
            <Label htmlFor="currency">Currency</Label>
            <Select
              value={state.currency}
              items={CURRENCY_ITEMS}
              onValueChange={(v) => {
                if (v !== null && v !== state.currency)
                  setState((s) => ({
                    ...s, currency: v as CurrencyCode,
                    pricePerKg: s.guidePrice ? "" : s.pricePerKg, guidePrice: false,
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

      {/* ----- Results ----- */}
      <div id="calculator-results" tabIndex={-1} className="scroll-mt-40 space-y-4 lg:sticky lg:top-24 lg:self-start">
        <ResultDisplay
          prominent
          label={state.guidePrice ? "Example cost for this print (USD)" : "Total cost for this print"}
          value={
            hasInput ? formatCurrency(result.cost, state.currency) : "-"
          }
          sublabel={
            hasInput
              ? `${gramsNum.toLocaleString()} g × ${formatCurrency(priceNum, state.currency)}/kg × ${(1 + state.wasteFactor).toFixed(2)} (${Math.round(state.wasteFactor * 100)}% waste)`
              : needsPrice ? `${pricePrompt} to calculate.` : "Enter filament weight and price to calculate."
          }
          copyValue={
            hasInput
              ? formatCurrency(result.cost, state.currency)
              : undefined
          }
        />

        {hasInput && (
          <>
            <div className="grid grid-cols-2 gap-3">
              <ResultDisplay
                label={state.wasteFactor > 0 ? "Cost per gram (with waste)" : "Cost per gram"}
                value={formatCurrency(result.costPerGram, state.currency, {
                  minimumFractionDigits: 4,
                  maximumFractionDigits: 4,
                })}
                sublabel={state.wasteFactor > 0
                  ? `Filament price alone: ${formatCurrency(priceNum / 1000, state.currency, { minimumFractionDigits: 4, maximumFractionDigits: 4 })}/g`
                  : undefined}
              />
              <ResultDisplay
                label="Filament used (incl. waste)"
                value={result.effectiveGrams.toFixed(1)}
                unit="g"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border bg-card/70 px-3 py-1 text-xs">
                <span className="text-muted-foreground">Complete prints per kg (with waste)</span>
                <span className="font-mono font-medium tabular-nums text-foreground">
                  {result.completePrintsPerKg.toLocaleString()}
                </span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border bg-card/70 px-3 py-1 text-xs">
                <span className="text-muted-foreground">Cost for 10 prints</span>
                <span className="font-mono font-medium tabular-nums text-foreground">
                  {formatCurrency(result.cost * 10, state.currency)}
                </span>
              </span>
            </div>

            <Link href={`/tools/print-pricing-calculator?${new URLSearchParams({ m: String(result.cost), c: state.currency })}`} className="flex min-h-11 items-center justify-center fc-glow-strong rounded-lg bg-primary px-4 py-3 text-center text-sm font-semibold text-primary-foreground">Use this in print pricing</Link>

            <FormulaBreakdown
              formula="cost = (grams ÷ 1000) × price_per_kg × (1 + waste_factor)"
              steps={[
                { label: "grams used", value: `${gramsNum} g` },
                { label: "÷ 1000", value: `${(gramsNum / 1000).toFixed(3)} kg` },
                {
                  label: "× price/kg",
                  value: formatCurrency(
                    (gramsNum / 1000) * priceNum,
                    state.currency,
                  ),
                },
                {
                  label: `× (1 + ${Math.round(state.wasteFactor * 100)}% waste)`,
                  value: formatCurrency(result.cost, state.currency),
                },
              ]}
              note="Waste factor covers purges, skirts, and small-scale failures. It does not include full-print failures. Use the Failure Rate Calculator for that."
            />
          </>
        )}

        <ShareButton className="w-full" />
      </div>
    </div>
  );
}
