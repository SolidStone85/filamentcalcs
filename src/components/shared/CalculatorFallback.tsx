// Space reserved for a calculator while it loads. Calculators read the URL, so
// they render on the client; a placeholder that is shorter than the real
// calculator makes everything below it jump (layout shift).
//
// Heights are the rendered calculator heights measured on 2026-12-05 at
// 390 px (phone), 768 px (tablet) and 1024 px and wider (desktop). If a
// calculator gains or loses inputs, re-measure and update its row.
const HEIGHTS: Record<string, string> = {
  "filament-cost-calculator": "h-[1329px] md:h-[1155px] lg:h-[851px]",
  "print-pricing-calculator": "h-[1473px] md:h-[1357px] lg:h-[1037px]",
  "print-time-estimator": "h-[805px] md:h-[741px] lg:h-[461px]",
  "material-comparison": "h-[2454px] md:h-[998px] lg:h-[930px]",
  "electricity-cost-calculator": "h-[1033px] md:h-[953px] lg:h-[681px]",
  "failure-rate-calculator": "h-[1143px] md:h-[1047px] lg:h-[759px]",
  "ams-purge-waste-calculator": "h-[1281px] md:h-[1129px] lg:h-[921px]",
  "remaining-spool-calculator": "h-[1265px] md:h-[1137px] lg:h-[849px]",
  "enough-filament-calculator": "h-[910px] md:h-[842px] lg:h-[534px]",
  "filament-length-converter": "h-[1363px] md:h-[1259px] lg:h-[971px]",
};

export function CalculatorFallback({ slug }: { slug: string }) {
  return <div aria-hidden="true" className={HEIGHTS[slug] ?? "h-[400px]"} />;
}
