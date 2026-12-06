// Central registry of published guides. Used by the index page, sitemap,
// and internal links between calculators and guides.

import type { GuideCategoryId } from "@/lib/accents";

export type Guide = {
  slug: string;
  category: GuideCategoryId; // drives the colour-coded section on /guides
  title: string;
  shortTitle: string;
  description: string;
  publishedAt: string; // ISO date
  updatedAt?: string; // ISO date of the last substantive content change
  readMinutes: number;
  relatedToolSlugs: string[]; // calculator slugs linked from this article
};

export const GUIDES: Guide[] = [
  {
    slug: "which-3d-printer-to-buy",
    category: "buying",
    title: "Which 3D Printer Should You Buy? Budget, Mid-Range and Premium",
    shortTitle: "Which printer to buy, by budget",
    description: "Fourteen filament printers in three price tiers, from about $200 to $2,500, with dated prices, build sizes, what reviewers liked and the drawbacks they named.",
    publishedAt: "2026-12-05", updatedAt: "2026-12-05", readMinutes: 10,
    relatedToolSlugs: ["filament-cost-calculator", "ams-purge-waste-calculator", "electricity-cost-calculator"],
  },
  {
    slug: "cheap-vs-premium-filament",
    category: "buying",
    title: "Cheap vs Premium Filament: What to Buy and When to Pay More",
    shortTitle: "Cheap vs premium filament",
    description: "A $15 spool and a $30 spool differ by about 75 cents on a 50 g print. See what the extra money buys, where budget PLA is fine and which named spools reviewers rate.",
    publishedAt: "2026-12-05", updatedAt: "2026-12-05", readMinutes: 8,
    relatedToolSlugs: ["filament-cost-calculator", "material-comparison", "remaining-spool-calculator"],
  },
  {
    slug: "upcoming-3d-printers-2027",
    category: "buying",
    title: "Upcoming 3D Printers for 2027: Announced, Priced or Only Rumored",
    shortTitle: "Upcoming printers for 2027",
    description: "What is announced for early 2027 and what is only a filing: Bambu Lab P3C, Creality K3, QIDI Q3D, Prusa INDX and Elegoo Centauri X Ultra, with prices, dates and sources.",
    publishedAt: "2026-12-05", updatedAt: "2026-12-05", readMinutes: 7,
    relatedToolSlugs: ["ams-purge-waste-calculator", "filament-cost-calculator"],
  },
  {
    slug: "do-you-need-a-3d-printer-enclosure",
    category: "buying",
    title: "Do You Need an Enclosure for Your 3D Printer?",
    shortTitle: "Do you need an enclosure?",
    description: "PLA and PETG print fine in the open, and a closed box can make PLA worse. ABS and ASA need one. See what makers say by material, plus air quality and cheaper options.",
    publishedAt: "2026-12-05", updatedAt: "2026-12-05", readMinutes: 6,
    relatedToolSlugs: ["material-comparison", "failure-rate-calculator", "electricity-cost-calculator"],
  },
  {
    slug: "gifts-for-3d-printing-hobbyists",
    category: "buying",
    title: "Gifts for Someone Who 3D Prints: Ideas From $9 to $70",
    shortTitle: "Gifts for a 3D printing hobbyist",
    description: "Gift ideas that work with any filament printer, sorted by price: cutters, calipers, a scale, dry storage, a dryer and filament. Includes what to check first and what to skip.",
    publishedAt: "2026-12-05", updatedAt: "2026-12-05", readMinutes: 7,
    relatedToolSlugs: ["remaining-spool-calculator", "filament-cost-calculator", "electricity-cost-calculator"],
  },
  {
    slug: "3d-print-not-sticking-to-bed",
    category: "fixes",
    title: "3D Print Not Sticking to the Bed? Seven Checks in Order",
    shortTitle: "Prints that will not stick",
    description: "Work through first-layer adhesion in order: plate cleaning, plate and profile match, nozzle height, speed, brim and glue. Includes what to do when a print sticks too well.",
    publishedAt: "2026-12-05", updatedAt: "2026-12-05", readMinutes: 8,
    relatedToolSlugs: ["failure-rate-calculator", "filament-cost-calculator"],
  },
  {
    slug: "petg-stringing-blobs-sticking",
    category: "fixes",
    title: "PETG Stringing, Blobs and Stuck Prints: What to Check First",
    shortTitle: "PETG problems, in order",
    description: "PETG strings, collects on the nozzle and can weld itself to the plate. Check moisture, temperature, cooling and the build surface in order, with maker settings and sources.",
    publishedAt: "2026-12-05", updatedAt: "2026-12-05", readMinutes: 8,
    relatedToolSlugs: ["material-comparison", "failure-rate-calculator"],
  },
  {
    slug: "filament-ran-out-mid-print",
    category: "filament",
    title: "Will the Spool Finish the Print? Check Before You Start",
    shortTitle: "Will the spool finish the print?",
    description: "Weigh the spool, subtract the empty-spool weight and compare it with the sliced job before a long print. Covers runout sensors, AMS auto-refill and planned spool changes.",
    publishedAt: "2026-12-05", updatedAt: "2026-12-05", readMinutes: 7,
    relatedToolSlugs: ["remaining-spool-calculator", "enough-filament-calculator", "filament-length-converter"],
  },
  {
    slug: "how-long-does-1kg-filament-last",
    category: "filament",
    title: "How Long Does a 1 kg Spool of Filament Last?",
    shortTitle: "How long 1 kg lasts",
    description: "A 1 kg spool of 1.75 mm PLA is about 335 m. See meters by material, how many prints that covers and how many printing hours, with every assumption shown.",
    publishedAt: "2026-12-05", updatedAt: "2026-12-05", readMinutes: 6,
    relatedToolSlugs: ["filament-length-converter", "enough-filament-calculator", "filament-cost-calculator", "print-time-estimator"],
  },
  {
    slug: "reduce-ams-purge-waste",
    category: "multicolor",
    title: "How to Cut AMS Purge Waste: Seven Changes, Easiest First",
    shortTitle: "Cut AMS purge waste",
    description: "Reduce multi-color purge waste without ruining the print: more copies per plate, fewer swaps, flushing into infill, supports or a spare object, and careful flush-volume changes.",
    publishedAt: "2026-12-05", updatedAt: "2026-12-05", readMinutes: 8,
    relatedToolSlugs: ["ams-purge-waste-calculator", "filament-cost-calculator"],
  },
  {
    slug: "how-much-to-charge-for-3d-prints",
    category: "cost",
    title: "What to Charge When Someone Asks You to Print Something",
    shortTitle: "What to charge for a print",
    description: "Price a 3D print for a friend, a one-off job or a repeat product. Start from a cost floor, add hands-on time and a margin, then check marketplace fees. Worked example included.",
    publishedAt: "2026-12-05", updatedAt: "2026-12-05", readMinutes: 8,
    relatedToolSlugs: ["print-pricing-calculator", "filament-cost-calculator", "failure-rate-calculator", "electricity-cost-calculator"],
  },
  {
    slug: "how-to-start-3d-printing",
    category: "start",
    title: "How to Start 3D Printing and Finish Your First Useful Print",
    shortTitle: "Your first useful print",
    description: "Learn how to start 3D printing, choose a first model, prepare it in a slicer, check costs and avoid the mistakes that can spoil a first print.",
    publishedAt: "2026-11-06", updatedAt: "2026-11-06", readMinutes: 8,
    relatedToolSlugs: ["filament-cost-calculator", "remaining-spool-calculator"],
  },
  {
    slug: "3d-printing-beginner-equipment",
    category: "start",
    title: "What You Need for 3D Printing and How to Choose a First Printer",
    shortTitle: "Choose a beginner setup",
    description: "Build a sensible beginner 3D printing setup. Compare printer features, choose your first filament and separate essential tools from upgrades that can wait.",
    publishedAt: "2026-11-06", updatedAt: "2026-11-06", readMinutes: 8,
    relatedToolSlugs: ["material-comparison", "electricity-cost-calculator"],
  },
  {
    slug: "useful-3d-prints-save-money",
    category: "cost",
    title: "Useful Things to 3D Print and When They Actually Save Money",
    shortTitle: "Useful prints and real costs",
    description: "Find practical 3D printing projects for your home and hobbies, then compare real costs with buying. Includes clear examples and sensible safety limits.",
    publishedAt: "2026-11-06", updatedAt: "2026-11-06", readMinutes: 8,
    relatedToolSlugs: ["filament-cost-calculator", "electricity-cost-calculator"],
  },
  {
    slug: "start-3d-printing-business",
    category: "cost",
    title: "Starting a 3D Printing Business With Products People Need",
    shortTitle: "Test a printing business idea",
    description: "Explore practical 3D printing business ideas, test demand before expanding and price work properly. Includes licensing, marketplace rules and a founder example.",
    publishedAt: "2026-11-06", updatedAt: "2026-11-06", readMinutes: 10,
    relatedToolSlugs: ["print-pricing-calculator", "failure-rate-calculator"],
  },
  {
    "slug": "3d-print-cosplay-helmet-size-cost",
    category: "projects",
    "title": "3D Printing a Cosplay Helmet: Size, Splits and Real Cost",
    "shortTitle": "Cosplay helmet fit and cost",
    "description": "Plan a 3D printed cosplay helmet: check head and printer fit, compare whole versus split prints, and budget filament, finishing and reprints.",
    "publishedAt": "2026-10-23",
    "readMinutes": 10,
    "relatedToolSlugs": [
      "filament-cost-calculator",
      "enough-filament-calculator",
      "electricity-cost-calculator",
      "print-pricing-calculator",
      "print-time-estimator",
      "material-comparison"
    ],
    "updatedAt": "2026-10-23"
  },
  {
    slug: "3d-printing-cost-breakdown",
    category: "cost",
    title: "How much does it really cost to 3D print? Full breakdown for 2026",
    shortTitle: "True cost of a 3D print",
    description:
      "Filament, electricity, printer wear, failures, and time. The real per-print cost, not the marketing number.",
    publishedAt: "2026-04-23",
    readMinutes: 8,
    relatedToolSlugs: [
      "filament-cost-calculator",
      "electricity-cost-calculator",
      "failure-rate-calculator",
    ],
  },
  {
    slug: "pla-vs-petg-vs-abs-vs-tpu",
    category: "filament",
    title: "PLA vs PETG vs ABS vs TPU: real use cases and which to pick",
    shortTitle: "Pick the right filament",
    description:
      "Plain-English comparison of the four common filaments: strength, temperature, food safety, and what each is actually good for, job by job.",
    publishedAt: "2026-04-23",
    readMinutes: 8,
    relatedToolSlugs: ["material-comparison", "filament-cost-calculator"],
  },
  {
    slug: "why-3d-prints-fail",
    category: "fixes",
    title: "Why Do 3D Prints Fail? 12 Checks by Symptom",
    shortTitle: "Print failure fixes",
    description:
      "Troubleshoot first-layer problems, warping, stringing and other symptoms with manufacturer guidance, consistent failure records and clear material-loss examples.",
    publishedAt: "2026-04-23",
    updatedAt: "2026-11-06",
    readMinutes: 9,
    relatedToolSlugs: ["failure-rate-calculator", "filament-cost-calculator"],
  },
  {
    slug: "3d-printer-electricity-usage",
    category: "cost",
    title: "3D Printer Electricity Cost: Watts, kWh and Examples",
    shortTitle: "3D printer electricity use",
    description:
      "Work out 3D printer electricity cost per hour, print or month. See labeled watt/kWh examples, measure your Bambu or Prusa, and use the free calculator.",
    publishedAt: "2026-04-23",
    updatedAt: "2026-10-13",
    readMinutes: 5,
    relatedToolSlugs: [
      "electricity-cost-calculator",
      "filament-cost-calculator",
    ],
  },
  {
    slug: "3d-print-time-expectations",
    category: "projects",
    title: "How Long Does a 3D Print Take? Estimates and Worked Examples",
    shortTitle: "How long prints take",
    description:
      "Estimate print time from grams and an explicit average rate, compare with your slicer, and plan long jobs. Worked examples are assumptions, not printer benchmarks.",
    publishedAt: "2026-04-23",
    updatedAt: "2026-11-17",
    readMinutes: 10,
    relatedToolSlugs: ["print-time-estimator", "filament-cost-calculator"],
  },
  {
    slug: "fit-and-clearance-3d-printed-parts",
    category: "projects",
    title: "Fit and Clearance for 3D-Printed Parts",
    shortTitle: "Fit and clearance",
    description: "Learn what clearance, accuracy, press fits and snap fits mean, compare sourced starting points, and plan a small test print for your own printer.",
    publishedAt: "2026-11-17",
    updatedAt: "2026-11-17",
    readMinutes: 7,
    relatedToolSlugs: ["filament-cost-calculator", "material-comparison"],
  },
  {
    slug: "best-3d-printer-under-300",
    category: "buying",
    title: "3D Printers Under $300: A1 mini vs A1",
    shortTitle: "Printers on a $300 budget",
    description:
      "Compare A1 mini and A1 build sizes, dated US base prices and setup costs. See which alternatives exceed $300 and why multicolor costs extra.",
    publishedAt: "2026-04-29",
    updatedAt: "2026-10-13",
    readMinutes: 6,
    relatedToolSlugs: [
      "filament-cost-calculator",
      "print-time-estimator",
      "electricity-cost-calculator",
    ],
  },
  {
    slug: "multi-color-printing-ams-worth-it",
    category: "multicolor",
    title: "Is multi-color 3D printing actually worth it? The real math on AMS purge waste",
    shortTitle: "Multi-color AMS economics",
    description:
      "Use slicer totals to compare multi-color material costs, avoid counting purge twice, and weigh the extra filament and print time against the result you want.",
    publishedAt: "2026-04-24",
    readMinutes: 6,
    relatedToolSlugs: [
      "ams-purge-waste-calculator",
      "filament-cost-calculator",
      "material-comparison",
    ],
  },
  {
    slug: "how-to-dry-filament",
    category: "filament",
    title: "How to dry filament: 5 methods compared, with temperatures and times",
    shortTitle: "How to dry filament",
    description:
      "Wet filament causes more print failures than people realize. Drying settings from Prusa, Bambu Lab and Polymaker by named product, spool and dryer temperature limits, and which methods to skip.",
    publishedAt: "2026-05-03",
    updatedAt: "2026-10-10",
    readMinutes: 9,
    relatedToolSlugs: [
      "failure-rate-calculator",
      "filament-cost-calculator",
      "material-comparison",
    ],
  },
  {
    slug: "slicer-settings-that-waste-filament",
    category: "cost",
    title: "Slicer settings that secretly waste filament (fix these first)",
    shortTitle: "Slicer settings that waste filament",
    description:
      "Most cost calculators ignore the slicer settings quietly inflating your filament use. Infill type, support style, brim, retraction, and the purge multiplier explained, with the dollar impact of each.",
    publishedAt: "2026-05-03",
    readMinutes: 8,
    relatedToolSlugs: [
      "filament-cost-calculator",
      "ams-purge-waste-calculator",
      "failure-rate-calculator",
    ],
  },
];

export function getGuide(slug: string): Guide | undefined {
  return GUIDES.find((g) => g.slug === slug);
}

export const BEGINNER_GUIDE_SLUGS = [
  "how-to-start-3d-printing", "3d-printing-beginner-equipment",
  "useful-3d-prints-save-money", "start-3d-printing-business",
] as const;

