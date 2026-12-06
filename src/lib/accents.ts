// Colour system: every calculator owns one filament colour, and every guide
// category borrows the colour of the calculators it leads to. The values live
// in globals.css under [data-accent] / [data-page-accent]; this file only
// decides which key a route gets.

export type Accent =
  | "lime"
  | "gold"
  | "blue"
  | "orange"
  | "emerald"
  | "rose"
  | "magenta"
  | "violet"
  | "cyan"
  | "coral";

export const TOOL_ACCENTS: Record<string, Accent> = {
  "filament-cost-calculator": "lime",
  "print-pricing-calculator": "gold",
  "electricity-cost-calculator": "blue",
  "remaining-spool-calculator": "orange",
  "enough-filament-calculator": "emerald",
  "filament-length-converter": "rose",
  "ams-purge-waste-calculator": "magenta",
  "material-comparison": "violet",
  "print-time-estimator": "cyan",
  "failure-rate-calculator": "coral",
};

export const TOOL_KINDS: Record<string, string> = {
  "filament-cost-calculator": "Cost",
  "print-pricing-calculator": "Cost",
  "electricity-cost-calculator": "Cost",
  "remaining-spool-calculator": "Filament",
  "enough-filament-calculator": "Filament",
  "filament-length-converter": "Filament",
  "ams-purge-waste-calculator": "Multi-color",
  "material-comparison": "Planning",
  "print-time-estimator": "Planning",
  "failure-rate-calculator": "Planning",
};

export type GuideCategoryId =
  | "start"
  | "buying"
  | "cost"
  | "filament"
  | "fixes"
  | "multicolor"
  | "projects";

export type GuideCategory = {
  id: GuideCategoryId;
  title: string;
  blurb: string;
  accent: Accent;
};

// Order here is the order of sections on /guides.
export const GUIDE_CATEGORIES: GuideCategory[] = [
  {
    id: "start",
    title: "Getting started",
    blurb: "First printer, first print, and what to buy later.",
    accent: "cyan",
  },
  {
    id: "buying",
    title: "Buying guides",
    blurb: "Printers, filament, tools and gifts, with dated prices and named sources.",
    accent: "gold",
  },
  {
    id: "fixes",
    title: "Fix a problem",
    blurb: "Prints that fail, stick, string or stop halfway.",
    accent: "coral",
  },
  {
    id: "cost",
    title: "Cost and pricing",
    blurb: "What a print really costs and what to charge for it.",
    accent: "lime",
  },
  {
    id: "filament",
    title: "Filament and materials",
    blurb: "Choosing, drying, storing and measuring filament.",
    accent: "orange",
  },
  {
    id: "multicolor",
    title: "Multi-color printing",
    blurb: "AMS purge, colour swaps and the waste they add.",
    accent: "magenta",
  },
  {
    id: "projects",
    title: "Projects and design",
    blurb: "Parts that fit, big builds and planning long jobs.",
    accent: "violet",
  },
];

export function getGuideCategory(id: GuideCategoryId): GuideCategory {
  return GUIDE_CATEGORIES.find((category) => category.id === id)!;
}

export function toolAccent(slug: string): Accent {
  return TOOL_ACCENTS[slug] ?? "cyan";
}

// Colour of the page a link leads to, so a related-content card can show
// where it goes before it is clicked. Guide colours are passed in to keep
// this file free of the guide registry.
export function accentForHref(href: string, guideAccents: Record<string, Accent>): Accent {
  const [, section, slug] = href.split("?")[0].split("/");
  if (section === "tools" && slug) return toolAccent(slug);
  if (section === "guides" && slug) return guideAccents[slug] ?? "cyan";
  return "cyan";
}
