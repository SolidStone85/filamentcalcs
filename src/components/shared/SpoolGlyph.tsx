import { cn } from "@/lib/utils";

type Props = {
  size?: number;
  className?: string;
};

// Front view of a filament spool: a neutral flange, a band of wound filament
// in the current accent colour, and a hub. Pure SVG, coloured by --primary,
// so one component serves every calculator and guide section.
export function SpoolGlyph({ size = 40, className }: Props) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={cn("fc-spool shrink-0", className)}
    >
      <circle cx="24" cy="24" r="22.5" stroke="currentColor" strokeOpacity="0.28" strokeWidth="1.5" />
      <circle cx="24" cy="24" r="15" stroke="var(--primary)" strokeWidth="9" />
      <g stroke="var(--background)" strokeOpacity="0.38" strokeWidth="0.9">
        <circle cx="24" cy="24" r="12.4" />
        <circle cx="24" cy="24" r="15" />
        <circle cx="24" cy="24" r="17.6" />
      </g>
      <circle cx="24" cy="24" r="9.2" fill="var(--card)" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1.2" />
      <circle cx="24" cy="24" r="3" fill="var(--background)" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.2" />
      <g fill="currentColor" fillOpacity="0.4">
        <circle cx="24" cy="17.8" r="1.1" />
        <circle cx="29.4" cy="27.1" r="1.1" />
        <circle cx="18.6" cy="27.1" r="1.1" />
      </g>
    </svg>
  );
}
