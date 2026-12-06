import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export type GuideArtKind =
  | "first-layer"
  | "petg"
  | "runout"
  | "spool-length"
  | "purge"
  | "pricing"
  | "printer-tiers"
  | "filament-tiers"
  | "release-stages"
  | "gift-sizes"
  | "enclosure";

type Props = {
  kind: GuideArtKind;
  /** Says what the drawing shows. Always states that it is an illustration. */
  caption: string;
  className?: string;
};

const INK = "currentColor";
const ACCENT = "var(--primary)";
const LABEL = { fill: INK, fontSize: 13, fontWeight: 600 } as const;
const NOTE = { fill: INK, fillOpacity: 0.62, fontSize: 12.5 } as const;

function Plate({ x, width, y = 140 }: { x: number; width: number; y?: number }) {
  return <rect x={x} y={y} width={width} height={7} rx={3.5} fill={INK} fillOpacity={0.22} />;
}

function Nozzle({ cx, tipY }: { cx: number; tipY: number }) {
  return (
    <g stroke={INK} strokeOpacity={0.7} strokeWidth={1.5} strokeLinejoin="round" fill="var(--card)">
      <rect x={cx - 17} y={tipY - 50} width={34} height={28} rx={3} />
      <path d={`M${cx - 13} ${tipY - 22} L${cx - 4} ${tipY} L${cx + 4} ${tipY} L${cx + 13} ${tipY - 22} Z`} />
    </g>
  );
}

function FirstLayer() {
  const panels = [
    { cx: 80, tipY: 106, label: "Too high", note: "bead sits on top", bead: <circle cx={80} cy={131} r={9} fill={ACCENT} /> },
    { cx: 240, tipY: 126, label: "About right", note: "lightly pressed", bead: <rect x={222} y={127} width={36} height={13} rx={6} fill={ACCENT} /> },
    { cx: 400, tipY: 136, label: "Too low", note: "little plastic gets out", bead: <rect x={376} y={136} width={48} height={4} rx={2} fill={ACCENT} /> },
  ];
  return (
    <>
      {panels.map((panel) => (
        <g key={panel.label}>
          <Nozzle cx={panel.cx} tipY={panel.tipY} />
          {panel.bead}
          <Plate x={panel.cx - 60} width={120} />
          <text x={panel.cx} y={168} textAnchor="middle" {...LABEL}>{panel.label}</text>
          <text x={panel.cx} y={184} textAnchor="middle" {...NOTE}>{panel.note}</text>
        </g>
      ))}
    </>
  );
}

function Towers({ x, strings }: { x: number; strings: boolean }) {
  return (
    <g>
      <rect x={x} y={56} width={24} height={84} rx={3} fill={ACCENT} fillOpacity={0.24} stroke={ACCENT} strokeWidth={1.5} />
      <rect x={x + 96} y={56} width={24} height={84} rx={3} fill={ACCENT} fillOpacity={0.24} stroke={ACCENT} strokeWidth={1.5} />
      {strings ? (
        <g stroke={ACCENT} strokeWidth={1} strokeLinecap="round" fill="none" strokeOpacity={0.85}>
          <path d={`M${x + 24} 66 Q${x + 60} 74 ${x + 96} 64`} />
          <path d={`M${x + 24} 84 Q${x + 62} 96 ${x + 96} 86`} />
          <path d={`M${x + 24} 101 Q${x + 56} 106 ${x + 96} 104`} />
          <path d={`M${x + 24} 120 Q${x + 60} 131 ${x + 96} 122`} />
          <circle cx={x + 26} cy={92} r={3.4} fill={ACCENT} stroke="none" />
          <circle cx={x + 95} cy={74} r={2.8} fill={ACCENT} stroke="none" />
          <circle cx={x + 95} cy={112} r={3.2} fill={ACCENT} stroke="none" />
        </g>
      ) : null}
      <Plate x={x - 30} width={180} />
    </g>
  );
}

function Petg() {
  return (
    <>
      <Towers x={60} strings />
      <text x={120} y={168} textAnchor="middle" {...LABEL}>Damp or too hot</text>
      <text x={120} y={184} textAnchor="middle" {...NOTE}>strings and blobs between parts</text>
      <Towers x={300} strings={false} />
      <text x={360} y={168} textAnchor="middle" {...LABEL}>Dry and tuned</text>
      <text x={360} y={184} textAnchor="middle" {...NOTE}>clean travel moves</text>
    </>
  );
}

function Runout() {
  // 148 g on the spool against a 165 g print, at 2 px per gram.
  return (
    <>
      <text x={40} y={44} {...LABEL}>The print needs 165 g</text>
      <rect x={40} y={54} width={330} height={22} rx={6} fill={INK} fillOpacity={0.2} />
      <text x={40} y={114} {...LABEL}>The spool holds 148 g</text>
      <rect x={40} y={124} width={296} height={22} rx={6} fill={ACCENT} />
      <rect x={338} y={124} width={32} height={22} rx={6} fill="none" stroke={ACCENT} strokeWidth={1.5} strokeDasharray="4 3" />
      <path d="M354 150 L354 160" stroke={ACCENT} strokeWidth={1.5} />
      <text x={354} y={176} textAnchor="middle" {...LABEL}>17 g short</text>
      <text x={40} y={176} {...NOTE}>Example numbers from this guide.</text>
    </>
  );
}

function SpoolLength() {
  return (
    <>
      <g transform="translate(96 96)">
        <circle r={68} stroke={INK} strokeOpacity={0.3} strokeWidth={1.5} fill="none" />
        <circle r={45} stroke={ACCENT} strokeWidth={28} fill="none" />
        <g stroke="var(--card)" strokeOpacity={0.45} strokeWidth={1} fill="none">
          <circle r={38} />
          <circle r={45} />
          <circle r={52} />
        </g>
        <circle r={27} fill="var(--card)" stroke={INK} strokeOpacity={0.3} strokeWidth={1.5} />
        <circle r={8} fill="none" stroke={INK} strokeOpacity={0.4} strokeWidth={1.5} />
      </g>
      <path
        d="M150 60 C190 30 210 150 250 120 S300 40 340 70 S400 150 452 96"
        stroke={ACCENT}
        strokeWidth={3}
        strokeLinecap="round"
        fill="none"
      />
      <text x={196} y={166} {...LABEL} fontSize={15}>1 kg of 1.75 mm PLA is about 335 m</text>
      <text x={196} y={184} {...NOTE}>At 1.24 g/cm³. Density varies by brand.</text>
    </>
  );
}

function Swatch({ x, y, dark }: { x: number; y: number; dark: boolean }) {
  return (
    <rect
      x={x}
      y={y}
      width={30}
      height={30}
      rx={7}
      // Real filament colours: fixed, so "dark" stays dark in every theme.
      fill={dark ? "#26282c" : "#f1f1ee"}
      stroke={INK}
      strokeOpacity={0.45}
      strokeWidth={1.5}
    />
  );
}

function PurgeRow({ y, fromDark, width, label }: { y: number; fromDark: boolean; width: number; label: string }) {
  return (
    <g>
      <Swatch x={40} y={y} dark={fromDark} />
      <path d={`M80 ${y + 15} L100 ${y + 15} M94 ${y + 9} L100 ${y + 15} L94 ${y + 21}`} stroke={INK} strokeOpacity={0.6} strokeWidth={1.5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <Swatch x={110} y={y} dark={!fromDark} />
      <rect x={164} y={y + 4} width={width} height={22} rx={6} fill={ACCENT} />
      <text x={164} y={y + 46} {...LABEL}>{label}</text>
    </g>
  );
}

function Purge() {
  return (
    <>
      <text x={164} y={26} {...NOTE}>Flush needed to clear the old color (not to scale)</text>
      <PurgeRow y={36} fromDark width={276} label="Dark to light: the most flush" />
      <PurgeRow y={112} fromDark={false} width={84} label="Light to dark: far less" />
    </>
  );
}

function Pricing() {
  // Worked example from the guide: $17.67 price at 24 px per dollar.
  const parts = [
    { label: "Material $2.50", value: 2.5, opacity: 1 },
    { label: "Power and wear $0.62", value: 0.62, opacity: 0.75 },
    { label: "Failed prints $0.27", value: 0.27, opacity: 0.55 },
    { label: "Your time $7.50", value: 7.5, opacity: 0.38 },
    { label: "Profit $6.78", value: 6.78, opacity: 0.2 },
  ];
  const scale = 400 / 17.67;
  let x = 40;
  return (
    <>
      <text x={40} y={34} {...LABEL} fontSize={15}>Where a $17.67 price goes</text>
      {parts.map((part) => {
        const width = part.value * scale;
        const rect = (
          <rect key={part.label} x={x} y={48} width={Math.max(width - 2, 2)} height={30} rx={4} fill={ACCENT} fillOpacity={part.opacity} />
        );
        x += width;
        return rect;
      })}
      {parts.map((part, index) => {
        const column = index % 2;
        const row = Math.floor(index / 2);
        const lx = 40 + column * 210;
        const ly = 108 + row * 24;
        return (
          <g key={part.label}>
            <rect x={lx} y={ly - 10} width={12} height={12} rx={3} fill={ACCENT} fillOpacity={part.opacity} />
            <text x={lx + 20} y={ly} {...NOTE} fillOpacity={0.85} fontSize={12.5}>{part.label}</text>
          </g>
        );
      })}
    </>
  );
}

function PrinterGlyph({ x, size, enclosed }: { x: number; size: number; enclosed: boolean }) {
  const top = 128 - size;
  return (
    <g>
      <rect x={x} y={top} width={size} height={size} rx={6} fill={enclosed ? ACCENT : "none"} fillOpacity={enclosed ? 0.12 : 0} stroke={ACCENT} strokeWidth={1.75} />
      <rect x={x + size * 0.18} y={128 - size * 0.24} width={size * 0.64} height={4} rx={2} fill={INK} fillOpacity={0.45} />
      <rect x={x + size * 0.14} y={top + size * 0.2} width={size * 0.72} height={3} rx={1.5} fill={INK} fillOpacity={0.3} />
      <path d={`M${x + size * 0.44} ${top + size * 0.2} h${size * 0.12} l-${size * 0.03} ${size * 0.13} h-${size * 0.06} Z`} fill={ACCENT} />
    </g>
  );
}

function PrinterTiers() {
  const tiers = [
    { cx: 82, size: 52, enclosed: false, label: "Budget", note: "$200 to $320", extra: "levels itself, 4 colors" },
    { cx: 240, size: 70, enclosed: true, label: "Mid-range", note: "$650 to $900", extra: "enclosure or tool changer" },
    { cx: 398, size: 88, enclosed: true, label: "Premium", note: "$1,100 and up", extra: "bigger build, more tools" },
  ];
  return (
    <>
      <rect x={24} y={128} width={432} height={3} rx={1.5} fill={INK} fillOpacity={0.18} />
      {tiers.map((tier) => (
        <g key={tier.label}>
          <PrinterGlyph x={tier.cx - tier.size / 2} size={tier.size} enclosed={tier.enclosed} />
          <text x={tier.cx} y={152} textAnchor="middle" {...LABEL}>{tier.label}</text>
          <text x={tier.cx} y={168} textAnchor="middle" {...NOTE} fillOpacity={0.85}>{tier.note}</text>
          <text x={tier.cx} y={183} textAnchor="middle" {...NOTE}>{tier.extra}</text>
        </g>
      ))}
    </>
  );
}

function SpoolFace({ cx, cy, fillOpacity }: { cx: number; cy: number; fillOpacity: number }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={44} fill={ACCENT} fillOpacity={fillOpacity} stroke={ACCENT} strokeWidth={1.75} />
      <circle cx={cx} cy={cy} r={30} fill="none" stroke={ACCENT} strokeOpacity={0.5} strokeWidth={1} />
      <circle cx={cx} cy={cy} r={15} fill="var(--card)" stroke={INK} strokeOpacity={0.5} strokeWidth={1.5} />
    </g>
  );
}

function FilamentTiers() {
  return (
    <>
      <SpoolFace cx={96} cy={84} fillOpacity={0.14} />
      <SpoolFace cx={384} cy={84} fillOpacity={0.34} />
      <text x={96} y={152} textAnchor="middle" {...LABEL}>$15 spool</text>
      <text x={96} y={168} textAnchor="middle" {...NOTE}>75 cents for a 50 g print</text>
      <text x={384} y={152} textAnchor="middle" {...LABEL}>$30 spool</text>
      <text x={384} y={168} textAnchor="middle" {...NOTE}>$1.50 for a 50 g print</text>
      <path d="M160 84 H320" stroke={INK} strokeOpacity={0.35} strokeWidth={1.5} strokeDasharray="4 5" />
      <rect x={176} y={66} width={128} height={36} rx={18} fill="var(--card)" stroke={ACCENT} strokeWidth={1.5} />
      <text x={240} y={89} textAnchor="middle" {...LABEL}>75 cents apart</text>
    </>
  );
}

function ReleaseStages() {
  const stages = [
    { cx: 66, label: "Filing or leak", note: "no promise", solid: false },
    { cx: 182, label: "Announced", note: "price may change", solid: false },
    { cx: 298, label: "Pre-order", note: "dates can slip", solid: false },
    { cx: 414, label: "Shipping, reviewed", note: "safest time to buy", solid: true },
  ];
  return (
    <>
      <path d="M66 74 H414" stroke={INK} strokeOpacity={0.3} strokeWidth={2} />
      {stages.map((stage, index) => (
        <g key={stage.label}>
          <circle cx={stage.cx} cy={74} r={stage.solid ? 15 : 12} fill={stage.solid ? ACCENT : "var(--card)"} stroke={ACCENT} strokeWidth={2} />
          <text x={stage.cx} y={79} textAnchor="middle" fontSize={12} fontWeight={700} fill={stage.solid ? "var(--card)" : ACCENT}>{index + 1}</text>
          <text x={stage.cx} y={116} textAnchor="middle" {...LABEL} fontSize={12.5}>{stage.label}</text>
          <text x={stage.cx} y={133} textAnchor="middle" {...NOTE}>{stage.note}</text>
        </g>
      ))}
    </>
  );
}

function GiftTag({ x, width, label, items }: { x: number; width: number; label: string; items: string[] }) {
  return (
    <g>
      <path d={`M${x + 16} 46 H${x + width} V150 H${x + 16} L${x} 134 V62 Z`} fill={ACCENT} fillOpacity={0.1} stroke={ACCENT} strokeWidth={1.5} strokeLinejoin="round" />
      <circle cx={x + 16} cy={62} r={4} fill="var(--card)" stroke={ACCENT} strokeWidth={1.5} />
      <text x={x + 30} y={70} {...LABEL}>{label}</text>
      {items.map((item, index) => (
        <text key={item} x={x + 30} y={92 + index * 18} {...NOTE} fillOpacity={0.85} fontSize={12}>{item}</text>
      ))}
    </g>
  );
}

function GiftSizes() {
  return (
    <>
      <GiftTag x={18} width={134} label="Small" items={["flush cutters", "deburring tool", "silica gel"]} />
      <GiftTag x={170} width={134} label="Medium" items={["calipers", "spool scale", "storage bags"]} />
      <GiftTag x={322} width={140} label="Larger" items={["filament dryer", "insert press", "a few spools"]} />
      <text x={240} y={178} textAnchor="middle" {...NOTE}>All of these work with any filament printer.</text>
    </>
  );
}

function Enclosure() {
  const frame = (x: number, closed: boolean) => (
    <g>
      {closed ? <rect x={x - 12} y={38} width={164} height={104} rx={8} fill={ACCENT} fillOpacity={0.1} stroke={ACCENT} strokeWidth={1.75} /> : null}
      <path d={`M${x + 12} 132 V56 H${x + 128} V132`} fill="none" stroke={INK} strokeOpacity={0.55} strokeWidth={2} strokeLinejoin="round" />
      <rect x={x + 12} y={64} width={116} height={4} rx={2} fill={INK} fillOpacity={0.3} />
      <path d={`M${x + 62} 68 h16 l-4 14 h-8 Z`} fill={ACCENT} />
      <rect x={x + 44} y={98} width={52} height={22} rx={3} fill={ACCENT} fillOpacity={0.35} stroke={ACCENT} strokeWidth={1.25} />
      <rect x={x + 22} y={120} width={96} height={6} rx={3} fill={INK} fillOpacity={0.4} />
      {closed ? null : (
        <g stroke={INK} strokeOpacity={0.4} strokeWidth={1.5} strokeLinecap="round" fill="none">
          <path d={`M${x - 16} 84 h20`} />
          <path d={`M${x - 22} 100 h24`} />
          <path d={`M${x - 16} 116 h20`} />
        </g>
      )}
    </g>
  );
  return (
    <>
      {frame(50, false)}
      {frame(290, true)}
      <text x={120} y={164} textAnchor="middle" {...LABEL}>Open frame</text>
      <text x={120} y={180} textAnchor="middle" {...NOTE}>fine for PLA and PETG</text>
      <text x={360} y={164} textAnchor="middle" {...LABEL}>Enclosed</text>
      <text x={360} y={180} textAnchor="middle" {...NOTE}>needed for ABS and ASA</text>
    </>
  );
}

const ART: Record<GuideArtKind, { label: string; box?: string; draw: () => ReactNode }> = {
  "first-layer": { box: "0 34 480 162", label: "Three nozzle heights over a build plate: too high, about right and too low.", draw: FirstLayer },
  petg: { box: "0 34 480 162", label: "Two pairs of printed towers: one with strings and blobs between them, one clean.", draw: Petg },
  runout: { label: "Two bars comparing a 165 gram print with 148 grams left on a spool, 17 grams short.", draw: Runout },
  "spool-length": { label: "A filament spool with a line unwinding from it, labeled about 335 meters per kilogram of 1.75 mm PLA.", draw: SpoolLength },
  purge: { label: "Two color changes: dark to light needs a long flush, light to dark a short one.", draw: Purge },
  "printer-tiers": { box: "0 26 480 170", label: "Three printers growing in size: budget from 200 to 320 dollars, mid-range from 650 to 900 dollars, premium from 1,100 dollars.", draw: PrinterTiers },
  "filament-tiers": { box: "0 26 480 156", label: "A 15 dollar spool and a 30 dollar spool. A 50 gram print costs 75 cents from one and 1 dollar 50 from the other, 75 cents apart.", draw: FilamentTiers },
  "release-stages": { box: "0 40 480 108", label: "Four stages of a printer launch: filing or leak, announced, pre-order, then shipping and reviewed, the safest time to buy.", draw: ReleaseStages },
  "gift-sizes": { box: "0 32 480 160", label: "Three gift tags: small gifts such as flush cutters, medium gifts such as calipers and a scale, larger gifts such as a filament dryer.", draw: GiftSizes },
  enclosure: { box: "0 26 480 166", label: "Two printers: an open-frame printer, fine for PLA and PETG, and an enclosed printer, needed for ABS and ASA.", draw: Enclosure },
  pricing: { box: "0 6 480 166", label: "A bar splitting a 17 dollar 67 cent price into material, power and wear, failed prints, time and profit.", draw: Pricing },
};

// Line drawings for the problem-led guides. Pure inline SVG in the page's
// accent color: no image request, no layout shift, readable in every theme.
export function GuideArt({ kind, caption, className }: Props) {
  const art = ART[kind];
  return (
    <figure className={cn("overflow-hidden rounded-xl border bg-card text-foreground", className)}>
      <svg viewBox={art.box ?? "0 0 480 196"} role="img" aria-label={art.label} className="block h-auto w-full">
        {art.draw()}
      </svg>
      <figcaption className="border-t px-4 py-2.5 text-xs leading-5 text-muted-foreground">{caption}</figcaption>
    </figure>
  );
}
