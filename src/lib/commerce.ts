export const AMAZON_DISCLOSURE =
  "As an Amazon Associate I earn from qualifying purchases.";

export type AffiliateProduct = {
  id: string;
  title: string;
  eyebrow: string;
  reason: string;
  url: string;
};

export type RelatedLink = {
  href: string;
  label: string;
  description: string;
};

const AFFILIATE_PRODUCTS: Record<string, AffiliateProduct> = {
  "bambu-a1-mini": {
    id: "bambu-a1-mini",
    title: "Bambu Lab A1 mini 3D printer",
    eyebrow: "Starter printer",
    reason: "A 180 mm build cube for smaller parts. Compare the delivered base-printer price and bundle contents.",
    url: "https://www.amazon.com/s?k=Bambu+Lab+A1+mini+3D+printer",
  },
  "bambu-a1": {
    id: "bambu-a1",
    title: "Bambu Lab A1 3D printer",
    eyebrow: "Bigger build plate",
    reason: "A 256 mm build cube for larger parts. Check the delivered price; a base printer and a Combo are different purchases.",
    url: "https://www.amazon.com/s?k=Bambu+Lab+A1+3D+printer",
  },
  "creality-ender-v3-ke": {
    id: "creality-ender-v3-ke",
    title: "Creality Ender 3 V3 KE",
    eyebrow: "Tinkerer pick",
    reason: "A budget Klipper-style machine for people who want to tune and learn.",
    url: "https://www.amazon.com/s?k=Creality+Ender+3+V3+KE+3D+printer",
  },
  "elegoo-neptune-4-plus": {
    id: "elegoo-neptune-4-plus",
    title: "Elegoo Neptune 4 Plus",
    eyebrow: "Large-format pick",
    reason: "A budget route to a much larger build volume for helmets and terrain.",
    url: "https://www.amazon.com/s?k=Elegoo+Neptune+4+Plus+3D+printer",
  },
  "bambu-ams-lite": {
    id: "bambu-ams-lite",
    title: "Bambu AMS lite",
    eyebrow: "Multi-color upgrade",
    reason: "The common four-color add-on for A1 owners, useful when the purge math works.",
    url: "https://www.amazon.com/s?k=Bambu+AMS+lite",
  },
  "ams-purge-bucket": {
    id: "ams-purge-bucket",
    title: "AMS purge bucket or poop chute",
    eyebrow: "Waste control",
    reason: "Keeps flushed filament contained during high-swap multi-color prints.",
    url: "https://www.amazon.com/s?k=Bambu+AMS+purge+bucket+poop+chute",
  },
  "sunlu-s4": {
    id: "sunlu-s4",
    title: "SUNLU S4 filament dryer",
    eyebrow: "Drying",
    reason: "Four-spool dryer with a 70°C maximum. Check your exact filament and spool limits; it cannot meet an 80°C drying setting such as Bambu ABS or ASA.",
    url: "https://www.amazon.com/SUNLU-Filament-Dryer-S4-Temperature/dp/B0FFGXJXQ5",
  },
  "filament-storage-bags": {
    id: "filament-storage-bags",
    title: "Filament storage bags",
    eyebrow: "Storage",
    reason: "Compare bag dimensions and whether a pump or desiccant is included. Sealed storage limits moisture exposure; it does not dry an already wet spool.",
    url: "https://www.amazon.com/s?k=filament+vacuum+storage+bags+1kg",
  },
  desiccant: {
    id: "desiccant",
    title: "Rechargeable desiccant packs",
    eyebrow: "Moisture control",
    reason: "Cheap insurance for filament bins, dry boxes, and vacuum bags.",
    url: "https://www.amazon.com/s?k=rechargeable+desiccant+packs+filament",
  },
  hygrometer: {
    id: "hygrometer",
    title: "Mini digital hygrometers",
    eyebrow: "Dry-box check",
    reason: "Lets you see whether storage is actually staying dry.",
    url: "https://www.amazon.com/s?k=mini+digital+hygrometer+filament+storage",
  },
  "overture-pla": {
    id: "overture-pla",
    title: "Ordinary PLA filament, 1.75 mm",
    eyebrow: "Baseline PLA",
    reason: "Search for ordinary, unfilled PLA. Confirm your printer's filament diameter, net quantity and a complete spool rather than a refill before buying.",
    url: "https://www.amazon.com/s?k=PLA+filament+1.75mm+1kg",
  },
  "petg-filament": {
    id: "petg-filament",
    title: "PETG filament, 1.75 mm",
    eyebrow: "Tougher material",
    reason: "The common next step when PLA is too brittle or heat-sensitive.",
    url: "https://www.amazon.com/s?k=PETG+filament+1.75mm+1kg",
  },
  "tpu-filament": {
    id: "tpu-filament",
    title: "TPU filament, 95A",
    eyebrow: "Flexible material",
    reason: "A practical flexible-filament starting point for direct-drive printers.",
    url: "https://www.amazon.com/s?k=TPU+filament+95A+1.75mm",
  },
  "digital-scale": {
    id: "digital-scale",
    title: "Digital scale for filament",
    eyebrow: "Spool weighing",
    reason: "Choose capacity above the loaded spool's combined filament and empty-spool weight. Check platform size and accuracy as well as displayed resolution.",
    url: "https://www.amazon.com/filament-scale/s?k=filament+scale",
  },
  "digital-calipers": {
    id: "digital-calipers",
    title: "6 inch digital calipers",
    eyebrow: "Part measuring",
    reason: "Useful for calibration cubes, tolerances, and quick dimensional checks. Compare stated accuracy, a metal body and whether a battery is included.",
    url: "https://www.amazon.com/s?k=6+inch+digital+calipers+stainless+steel",
  },
  "kill-a-watt": {
    id: "kill-a-watt",
    title: "P3 Kill A Watt power meter",
    eyebrow: "Electricity use",
    reason: "Read whole-job kWh to price a print. Check outlet voltage, plug type and load rating before buying.",
    url: "https://www.amazon.com/P3-P4400-Electricity-Usage-Monitor/dp/B00009MDBU",
  },
  "smart-energy-plug": {
    id: "smart-energy-plug",
    title: "Smart plug with energy monitoring",
    eyebrow: "Longer tracking",
    reason: "Compare job energy over time. Confirm that the model records kWh and matches your outlet voltage, plug type and load.",
    url: "https://www.amazon.com/s?k=smart+plug+energy+monitoring",
  },
  "nozzle-cleaning-kit": {
    id: "nozzle-cleaning-kit",
    title: "3D printer nozzle cleaning kit",
    eyebrow: "Failure fixes",
    reason: "This listing includes 0.4 mm cleaning needles. Match your nozzle bore and follow the hotend maker's cleaning procedure; it is not universal.",
    url: "https://www.amazon.com/Printer-Nozzle-Cleaning-Kit-Alternative/dp/B0797XV8ZK",
  },
  "isopropyl-alcohol": {
    id: "isopropyl-alcohol",
    title: "Isopropyl alcohol, 90% or stronger",
    eyebrow: "Plate cleaning",
    reason: "Prusa's surface-preparation guide specifies isopropyl alcohol at 90% or stronger on a cold sheet. Check your own plate maker's cleaning instructions first; some coatings have different rules.",
    url: "https://www.amazon.com/s?k=isopropyl+alcohol+99%25",
  },
  "pva-glue-stick": {
    id: "pva-glue-stick",
    title: "Washable PVA glue stick",
    eyebrow: "Adhesion or release layer",
    reason: "A plain PVA glue stick is the separation layer Prusa describes for materials such as PETG on smooth PEI. Some plate makers require their own glue, so check before using it on a coated plate.",
    url: "https://www.amazon.com/s?k=washable+PVA+glue+stick",
  },
  "pei-build-plate": {
    id: "pei-build-plate",
    title: "Textured PEI build plate",
    eyebrow: "Bed adhesion",
    reason: "Match the printer, plate dimensions and material/surface pairing. Follow the maker's instructions; a plate does not fix every adhesion problem.",
    url: "https://www.amazon.com/s?k=textured+PEI+build+plate+3D+printer",
  },
  "anycubic-kobra-x": {
    id: "anycubic-kobra-x",
    title: "Anycubic Kobra X",
    eyebrow: "Budget four-color printer",
    reason: "A 260 mm open-frame printer with four-color printing built in. Compare the delivered price with Anycubic's own store and check which bundle the listing is.",
    url: "https://www.amazon.com/s?k=Anycubic+Kobra+X+3D+printer",
  },
  "creality-sparkx-i7": {
    id: "creality-sparkx-i7",
    title: "Creality SPARKX i7 Color Combo",
    eyebrow: "Beginner four-color printer",
    reason: "Tom's Hardware's beginner pick. Check that the listing is the Color Combo with the CFS Lite unit, not the printer alone.",
    url: "https://www.amazon.com/s?k=Creality+SPARKX+i7+3D+printer",
  },
  "elegoo-centauri-2-combo": {
    id: "elegoo-centauri-2-combo",
    title: "Elegoo Centauri 2 Combo",
    eyebrow: "Budget Core XY printer",
    reason: "Open-frame Core XY with four-color printing. It has no camera, lighting or enclosure; check stock and the ship date before ordering.",
    url: "https://www.amazon.com/s?k=Elegoo+Centauri+2+Combo+3D+printer",
  },
  "bambu-x2d": {
    id: "bambu-x2d",
    title: "Bambu Lab X2D",
    eyebrow: "Mid-range all-rounder",
    reason: "Enclosed dual-nozzle printer with a heated chamber. The standalone printer and the Combo with AMS 2 Pro are different purchases.",
    url: "https://www.amazon.com/s?k=Bambu+Lab+X2D+3D+printer",
  },
  "qidi-plus5": {
    id: "qidi-plus5",
    title: "QIDI Plus5",
    eyebrow: "Large enclosed printer",
    reason: "A 320 mm bed with a heated chamber for ABS, ASA and nylon. Single color as supplied; confirm the multi-spool box works with it before paying for one.",
    url: "https://www.amazon.com/s?k=QIDI+Plus5+3D+printer",
  },
  "snapmaker-u1": {
    id: "snapmaker-u1",
    title: "Snapmaker U1",
    eyebrow: "Four-toolhead color printer",
    reason: "A tool changer with four toolheads, built to cut purge waste on color prints. The top cover is a separate purchase.",
    url: "https://www.amazon.com/s?k=Snapmaker+U1+3D+printer",
  },
  "elegoo-pla-plus": {
    id: "elegoo-pla-plus",
    title: "Elegoo PLA Plus, 1.75 mm",
    eyebrow: "Budget PLA",
    reason: "Tom's Hardware's budget PLA pick on Amazon. Confirm 1.75 mm, a 1 kg net weight and the spool type if you feed from a multi-spool unit.",
    url: "https://www.amazon.com/s?k=Elegoo+PLA+Plus+filament+1.75mm+1kg",
  },
  "polymaker-polylite-petg": {
    id: "polymaker-polylite-petg",
    title: "Polymaker PolyLite PETG, 1.75 mm",
    eyebrow: "Budget PETG",
    reason: "Tom's Hardware's budget PETG pick on Amazon. Keep it sealed between prints; PETG takes on moisture.",
    url: "https://www.amazon.com/s?k=Polymaker+PolyLite+PETG+1.75mm+1kg",
  },
  "flush-cutters": {
    id: "flush-cutters",
    title: "Flush cutters",
    eyebrow: "Cutting tool",
    reason: "For trimming filament ends and snipping supports close to the part. Most printers ship with a basic pair; a sharper spare is a welcome upgrade.",
    url: "https://www.amazon.com/s?k=flush+cutters+precision+side+cutters",
  },
  "deburring-tool": {
    id: "deburring-tool",
    title: "Deburring tool with spare blades",
    eyebrow: "Edge cleanup",
    reason: "A swivel blade that scrapes the flared first-layer edge and brim remains off a print. Works with any printer and any filament.",
    url: "https://www.amazon.com/s?k=deburring+tool+with+spare+blades",
  },
  "indicating-silica-gel": {
    id: "indicating-silica-gel",
    title: "Color-indicating silica gel packets",
    eyebrow: "Dry storage",
    reason: "Beads change color when they are saturated, and can be dried and reused. Useful in any filament bin or bag.",
    url: "https://www.amazon.com/s?k=indicating+silica+gel+packets+rechargeable",
  },
  "printer-enclosure-tent": {
    id: "printer-enclosure-tent",
    title: "3D printer enclosure tent",
    eyebrow: "Add-on enclosure",
    reason: "A fabric or panel box that goes over an open-frame printer. Compare the inside dimensions with your printer at full bed travel, and check where the spool and cables go.",
    url: "https://www.amazon.com/s?k=3D+printer+enclosure+tent",
  },
  "heat-set-insert-kit": {
    id: "heat-set-insert-kit",
    title: "Heat-set threaded insert kit",
    eyebrow: "Stronger assemblies",
    reason: "Brass inserts that melt into a printed hole so parts can be bolted together repeatedly. Check the thread sizes included.",
    url: "https://www.amazon.com/s?k=heat+set+insert+kit+M3+brass+3D+printing",
  },
};

export const AFFILIATE_PICKS: Record<string, string[]> = {
  "/guides/which-3d-printer-to-buy": ["bambu-a1-mini", "anycubic-kobra-x", "bambu-x2d", "qidi-plus5"],
  "/guides/cheap-vs-premium-filament": ["elegoo-pla-plus", "polymaker-polylite-petg", "filament-storage-bags", "digital-scale"],
  "/guides/upcoming-3d-printers-2027": ["anycubic-kobra-x", "bambu-x2d", "snapmaker-u1"],
  "/guides/do-you-need-a-3d-printer-enclosure": ["printer-enclosure-tent", "bambu-x2d", "qidi-plus5"],
  "/guides/gifts-for-3d-printing-hobbyists": [
    "flush-cutters",
    "deburring-tool",
    "digital-calipers",
    "digital-scale",
    "sunlu-s4",
    "indicating-silica-gel",
  ],
  "/guides/3d-print-not-sticking-to-bed": ["isopropyl-alcohol", "pva-glue-stick", "pei-build-plate"],
  "/guides/petg-stringing-blobs-sticking": ["sunlu-s4", "pva-glue-stick", "filament-storage-bags"],
  "/guides/filament-ran-out-mid-print": ["digital-scale", "filament-storage-bags"],
  "/guides/how-long-does-1kg-filament-last": ["digital-scale", "overture-pla", "petg-filament"],
  "/guides/reduce-ams-purge-waste": ["digital-scale", "ams-purge-bucket"],
  "/guides/how-much-to-charge-for-3d-prints": ["digital-scale", "kill-a-watt"],
  "/guides/how-to-start-3d-printing": ["overture-pla"],
  "/guides/3d-printing-beginner-equipment": ["overture-pla", "digital-scale", "filament-storage-bags"],
  "/guides/useful-3d-prints-save-money": ["digital-calipers", "digital-scale"],
  "/guides/start-3d-printing-business": ["digital-scale", "kill-a-watt"],
  "/guides/best-3d-printer-under-300": ["bambu-a1-mini", "bambu-a1"],
  "/guides/multi-color-printing-ams-worth-it": [
    "bambu-ams-lite",
    "ams-purge-bucket",
    "sunlu-s4",
    "filament-storage-bags",
  ],
  "/tools/ams-purge-waste-calculator": ["digital-scale", "ams-purge-bucket"],
  "/tools/filament-cost-calculator": [
    "overture-pla",
    "digital-scale",
    "sunlu-s4",
  ],
  "/tools/print-pricing-calculator": [
    "digital-scale",
    "kill-a-watt",
    "nozzle-cleaning-kit",
  ],
  "/tools/enough-filament-calculator": [
    "digital-scale",
    "filament-storage-bags",
    "overture-pla",
  ],
  "/tools/print-time-estimator": ["digital-scale"],
  "/tools/material-comparison": [
    "overture-pla",
    "petg-filament",
    "tpu-filament",
    "sunlu-s4",
  ],
  "/tools/electricity-cost-calculator": ["kill-a-watt", "smart-energy-plug"],
  "/tools/failure-rate-calculator": [
    "nozzle-cleaning-kit",
    "sunlu-s4",
    "pei-build-plate",
    "filament-storage-bags",
  ],
  "/tools/remaining-spool-calculator": [
    "digital-scale",
    "filament-storage-bags",
    "sunlu-s4",
  ],
  "/spools/bambu-lab": ["digital-scale", "filament-storage-bags"],
  "/spools/polymaker": ["digital-scale", "sunlu-s4"],
  "/spools/esun": ["digital-scale", "filament-storage-bags"],
  "/spools/prusament": ["digital-scale", "sunlu-s4"],
  "/guides/3d-printing-cost-breakdown": [
    "digital-scale",
    "kill-a-watt",
    "overture-pla",
  ],
  "/guides/why-3d-prints-fail": [
    "nozzle-cleaning-kit",
    "sunlu-s4",
    "pei-build-plate",
    "filament-storage-bags",
  ],
  "/guides/3d-printer-electricity-usage": ["kill-a-watt", "smart-energy-plug"],
  "/guides/slicer-settings-that-waste-filament": [
    "digital-scale",
    "overture-pla",
    "bambu-ams-lite",
  ],
  "/guides/3d-print-time-expectations": [
    "digital-calipers",
    "bambu-a1-mini",
    "creality-ender-v3-ke",
  ],
  "/guides/pla-vs-petg-vs-abs-vs-tpu": [
    "overture-pla",
    "petg-filament",
    "tpu-filament",
    "sunlu-s4",
  ],
  "/guides/how-to-dry-filament": [
    "sunlu-s4",
    "filament-storage-bags",
    "desiccant",
    "hygrometer",
  ],
};

export const RELATED_CONTENT: { path: string; links: RelatedLink[] }[] = [
  {
    path: "/guides/which-3d-printer-to-buy",
    links: [
      related("/guides/best-3d-printer-under-300", "On a $300 budget", "A1 mini and A1 compared in detail."),
      related("/guides/upcoming-3d-printers-2027", "Wait for a new model?", "What is announced for early 2027."),
      related("/tools/filament-cost-calculator", "Cost per print", "Add filament to the first-year budget."),
    ],
  },
  {
    path: "/guides/cheap-vs-premium-filament",
    links: [
      related("/tools/filament-cost-calculator", "Price a print at both spools", "Enter each spool price and the sliced grams."),
      related("/guides/how-to-dry-filament", "Dry filament properly", "Moisture matters more than the brand."),
      related("/guides/pla-vs-petg-vs-abs-vs-tpu", "Pick the material first", "PLA, PETG, ABS and TPU side by side."),
    ],
  },
  {
    path: "/guides/upcoming-3d-printers-2027",
    links: [
      related("/guides/which-3d-printer-to-buy", "What to buy today", "Tested printers in three price tiers."),
      related("/tools/ams-purge-waste-calculator", "Measure purge waste", "See what a tool changer would save you."),
      related("/guides/reduce-ams-purge-waste", "Cut purge waste now", "Seven changes for the printer you have."),
    ],
  },
  {
    path: "/guides/do-you-need-a-3d-printer-enclosure",
    links: [
      related("/guides/pla-vs-petg-vs-abs-vs-tpu", "Pick the material first", "The material decides whether you need a box."),
      related("/guides/which-3d-printer-to-buy", "Enclosed printers by budget", "Which current models heat the chamber."),
      related("/tools/material-comparison", "Compare heat limits", "See when PLA or PETG is not enough."),
    ],
  },
  {
    path: "/guides/gifts-for-3d-printing-hobbyists",
    links: [
      related("/guides/3d-printing-beginner-equipment", "What a beginner needs", "Essentials first, upgrades later."),
      related("/guides/which-3d-printer-to-buy", "Buying the printer itself", "Budget, mid-range and premium picks."),
      related("/tools/remaining-spool-calculator", "What a scale is for", "Weigh a spool to see how much is left."),
    ],
  },
  {
    path: "/guides/3d-print-not-sticking-to-bed",
    links: [
      related("/tools/failure-rate-calculator", "Track failed first layers", "See whether a fix actually lowers your failure rate."),
      related("/guides/petg-stringing-blobs-sticking", "PETG problems", "PETG has its own sticking and stringing rules."),
      related("/guides/why-3d-prints-fail", "Twelve checks by symptom", "Warping, stringing, clogs and the rest."),
    ],
  },
  {
    path: "/guides/petg-stringing-blobs-sticking",
    links: [
      related("/guides/how-to-dry-filament", "Dry filament properly", "Maker drying settings and dryer limits."),
      related("/tools/material-comparison", "Compare materials", "PETG beside PLA, ABS and ASA on heat and strength."),
      related("/guides/3d-print-not-sticking-to-bed", "First-layer checks", "The adhesion checklist for any material."),
    ],
  },
  {
    path: "/guides/filament-ran-out-mid-print",
    links: [
      related("/tools/remaining-spool-calculator", "Weigh what is left", "Scale weight minus the empty spool."),
      related("/tools/enough-filament-calculator", "Check it against the job", "Compare remaining grams with the sliced total."),
      related("/guides/how-long-does-1kg-filament-last", "How long 1 kg lasts", "Meters, prints and hours per spool."),
    ],
  },
  {
    path: "/guides/how-long-does-1kg-filament-last",
    links: [
      related("/tools/filament-length-converter", "Grams to meters", "Use your product's own density."),
      related("/tools/filament-cost-calculator", "Cost per print", "Turn grams into money."),
      related("/guides/filament-ran-out-mid-print", "Will the spool finish?", "Check a partly used spool before a long job."),
    ],
  },
  {
    path: "/guides/reduce-ams-purge-waste",
    links: [
      related("/tools/ams-purge-waste-calculator", "Measure your purge", "Separate model, flush, supports and tower."),
      related("/guides/multi-color-printing-ams-worth-it", "Is multi-color worth it?", "The cost side of the same question."),
      related("/guides/slicer-settings-that-waste-filament", "Other slicer waste", "Infill, supports and brims add up too."),
    ],
  },
  {
    path: "/guides/how-much-to-charge-for-3d-prints",
    links: [
      related("/tools/print-pricing-calculator", "Build the price", "Floor, labor, markup and margin in one place."),
      related("/guides/start-3d-printing-business", "Test a business idea", "Licensing, marketplace rules and demand."),
      related("/guides/3d-printing-cost-breakdown", "Every cost line", "What goes into the floor price."),
    ],
  },
  {
    path: "/guides/how-to-start-3d-printing",
    links: [
      related("/guides/3d-printing-beginner-equipment", "Plan a beginner setup", "Separate essential equipment from upgrades."),
      related("/tools/filament-cost-calculator", "Cost your first attempt", "Use the whole-job grams from your slicer."),
      related("/tools/remaining-spool-calculator", "Check the remaining spool", "Subtract the matching empty-spool weight."),
    ],
  },
  {
    path: "/guides/3d-printing-beginner-equipment",
    links: [
      related("/guides/how-to-start-3d-printing", "Make a first useful print", "Follow the model-to-slicer-to-printer workflow."),
      related("/guides/best-3d-printer-under-300", "Compare a dated budget shortlist", "Check current regional prices and full checkout costs."),
      related("/tools/material-comparison", "Check material limits", "Read named-product data rather than family promises."),
    ],
  },
  {
    path: "/guides/useful-3d-prints-save-money",
    links: [
      related("/tools/filament-cost-calculator", "Price the material", "Include supports and purge only once."),
      related("/tools/electricity-cost-calculator", "Add measured energy", "Use your tariff and a whole-job measurement."),
      related("/guides/3d-printing-cost-breakdown", "Review the complete cost", "Keep equipment, failed attempts and labor visible."),
    ],
  },
  {
    path: "/guides/start-3d-printing-business",
    links: [
      related("/tools/print-pricing-calculator", "Build a production estimate", "Then add packaging, fees and excluded overhead."),
      related("/tools/failure-rate-calculator", "Track rejected attempts", "Record actual consumed grams and comparable jobs."),
      related("/guides/useful-3d-prints-save-money", "Evaluate a useful product", "Start with the customer's actual alternative."),
    ],
  },
  {
    path: "/guides/3d-print-cosplay-helmet-size-cost",
    links: [
      related("/tools/filament-cost-calculator", "Cost the sliced job", "Include supports, brims and connectors once."),
      related("/tools/enough-filament-calculator", "Check the spool", "Compare remaining filament with the whole job."),
      related("/tools/print-pricing-calculator", "Budget finishing time", "Keep machine time and hands-on work separate."),
    ],
  },
  {
    path: "/guides/best-3d-printer-under-300",
    links: [
      related("/tools/filament-cost-calculator", "Estimate filament cost", "Price the first spools before you buy."),
      related("/tools/print-time-estimator", "Estimate print time", "Set realistic expectations for different printer classes."),
      related("/guides/3d-printer-electricity-usage", "Printer electricity use", "See what a printer adds to the power bill."),
    ],
  },
  {
    path: "/guides/multi-color-printing-ams-worth-it",
    links: [
      related("/tools/ams-purge-waste-calculator", "Run the AMS purge math", "Calculate waste before buying or slicing."),
      related("/tools/filament-cost-calculator", "Price the filament", "Convert grams of purge into dollars."),
      related("/guides/slicer-settings-that-waste-filament", "Find slicer waste", "Cut the quiet settings that inflate filament use."),
    ],
  },
  {
    path: "/tools/ams-purge-waste-calculator",
    links: [
      related("/guides/multi-color-printing-ams-worth-it", "Is AMS worth it?", "Read the full multi-color economics guide."),
      related("/tools/filament-cost-calculator", "Filament cost calculator", "Convert total grams into real material cost."),
      related("/guides/slicer-settings-that-waste-filament", "Slicer waste settings", "Fix the settings that make purge worse."),
    ],
  },
  {
    path: "/tools/filament-cost-calculator",
    links: [
      related("/tools/print-pricing-calculator", "Turn cost into a price", "Markup, wear, failures, and your time."),
      related("/tools/remaining-spool-calculator", "Remaining spool calculator", "Weigh a spool before starting the print."),
      related("/guides/3d-printing-cost-breakdown", "True cost breakdown", "Add electricity, failure rate, and wear."),
    ],
  },
  {
    path: "/tools/print-pricing-calculator",
    links: [
      related("/tools/filament-cost-calculator", "Start with material cost", "Grams and spool price, waste included."),
      related("/tools/failure-rate-calculator", "Measure your failure rate", "Most people guess low. Track it instead."),
      related("/guides/3d-printing-cost-breakdown", "Every cost line explained", "The full per-print economics, written out."),
    ],
  },
  {
    path: "/tools/enough-filament-calculator",
    links: [
      related("/tools/remaining-spool-calculator", "Weigh what's left first", "Scale weight minus the empty spool weight."),
      related("/tools/ams-purge-waste-calculator", "Multi-color? Count the purge", "Color swaps eat filament the model never sees."),
      related("/tools/filament-cost-calculator", "Price the same print", "Convert the grams into real money."),
    ],
  },
  {
    path: "/tools/print-time-estimator",
    links: [
      related("/guides/3d-print-time-expectations", "Realistic print times", "Understand why slicer time estimates drift."),
      related("/tools/filament-cost-calculator", "Material cost", "Estimate the material side of the same print."),
      related("/guides/best-3d-printer-under-300", "Budget printer guide", "Compare speed expectations before buying."),
    ],
  },
  {
    path: "/tools/material-comparison",
    links: [
      related("/guides/pla-vs-petg-vs-abs-vs-tpu", "Material guide", "Pick the right material for the job."),
      related("/tools/filament-cost-calculator", "Filament cost", "Compare material price per print."),
      related("/guides/how-to-dry-filament", "Dry filament properly", "Match drying method to material type."),
    ],
  },
  {
    path: "/tools/electricity-cost-calculator",
    links: [
      related("/guides/3d-printer-electricity-usage", "Electricity guide", "See realistic watts and kWh by printer class."),
      related("/guides/3d-printing-cost-breakdown", "Full cost breakdown", "Put power cost in context."),
      related("/tools/print-time-estimator", "Print time estimator", "Longer prints drive more power use."),
    ],
  },
  {
    path: "/tools/failure-rate-calculator",
    links: [
      related("/guides/why-3d-prints-fail", "Why prints fail", "Work through the most common failure fixes."),
      related("/guides/how-to-dry-filament", "Dry wet filament", "Moisture is a common hidden failure source."),
      related("/tools/print-pricing-calculator", "Price prints properly", "Your failure rate belongs in every price."),
    ],
  },
  {
    path: "/tools/remaining-spool-calculator",
    links: [
      related("/tools/enough-filament-calculator", "Will it cover the next print?", "Check the spool against the slicer estimate."),
      related("/tools/filament-cost-calculator", "Filament cost calculator", "Use remaining grams in your cost math."),
      related("/tools/filament-length-converter", "Grams to meters", "See how much length is left on the spool."),
    ],
  },
  {
    path: "/tools/filament-length-converter",
    links: [
      related("/tools/remaining-spool-calculator", "Weigh what's left first", "Scale weight minus the empty spool weight."),
      related("/tools/filament-cost-calculator", "Filament cost calculator", "Price the grams with waste included."),
      related("/tools/material-comparison", "Material comparison", "Heat and strength data for the same products."),
    ],
  },
  {
    path: "/guides/3d-printing-cost-breakdown",
    links: [
      related("/tools/filament-cost-calculator", "Filament cost calculator", "Start with the material number."),
      related("/tools/electricity-cost-calculator", "Electricity cost calculator", "Add power use for long jobs."),
      related("/tools/failure-rate-calculator", "Failure rate calculator", "Account for failed prints over time."),
    ],
  },
  {
    path: "/guides/why-3d-prints-fail",
    links: [
      related("/tools/failure-rate-calculator", "Track failures", "Measure whether fixes are actually working."),
      related("/guides/how-to-dry-filament", "Dry filament guide", "Fix moisture before blaming the printer."),
      related("/tools/material-comparison", "Compare materials", "Some failures are material-choice problems."),
    ],
  },
  {
    path: "/guides/fit-and-clearance-3d-printed-parts",
    links: [
      related("/tools/material-comparison", "Compare materials", "Review material properties before choosing filament for a fit test or final part."),
      related("/tools/filament-cost-calculator", "Estimate filament cost", "Compare the material cost for test pieces and a final part."),
    ],
  },
  {
    path: "/guides/3d-printer-electricity-usage",
    links: [
      related("/tools/electricity-cost-calculator", "Electricity calculator", "Convert watts and hours into dollars."),
      related("/tools/print-time-estimator", "Print time estimator", "Longer jobs change the power math."),
      related("/guides/3d-printing-cost-breakdown", "Full cost breakdown", "See power cost beside material cost."),
    ],
  },
  {
    path: "/guides/slicer-settings-that-waste-filament",
    links: [
      related("/tools/filament-cost-calculator", "Material cost calculator", "Price the extra grams your slicer adds."),
      related("/tools/ams-purge-waste-calculator", "AMS purge calculator", "Model color-swap waste directly."),
      related("/guides/multi-color-printing-ams-worth-it", "AMS economics guide", "Decide when multi-color is worth it."),
    ],
  },
  {
    path: "/guides/3d-print-time-expectations",
    links: [
      related("/tools/print-time-estimator", "Print time estimator", "Get a quick time range before slicing."),
      related("/guides/best-3d-printer-under-300", "Budget printer guide", "Compare machine classes and tradeoffs."),
      related("/tools/electricity-cost-calculator", "Electricity cost calculator", "Long jobs add power cost."),
    ],
  },
  {
    path: "/guides/pla-vs-petg-vs-abs-vs-tpu",
    links: [
      related("/tools/material-comparison", "Material comparison", "Compare material properties side by side."),
      related("/tools/filament-cost-calculator", "Filament cost calculator", "Price each material per print."),
      related("/guides/how-to-dry-filament", "Filament drying guide", "See which materials need drying most."),
    ],
  },
  {
    path: "/guides/how-to-dry-filament",
    links: [
      related("/tools/material-comparison", "Material comparison", "Check which materials absorb moisture fastest."),
      related("/guides/why-3d-prints-fail", "Print failure guide", "Spot moisture-related symptoms."),
      related("/tools/failure-rate-calculator", "Failure rate calculator", "Track whether drying reduces failures."),
    ],
  },
];

export function getAffiliatePicks(pagePath: string): AffiliateProduct[] {
  return (AFFILIATE_PICKS[pagePath] ?? []).map((id) => AFFILIATE_PRODUCTS[id]);
}

export function getAmazonLinkLabel(rawUrl: string): string {
  return new URL(rawUrl).searchParams.has("k") ? "Search Amazon.com" : "View on Amazon.com";
}

export function getRelatedLinks(pagePath: string): RelatedLink[] {
  return RELATED_CONTENT.find((group) => group.path === pagePath)?.links ?? [];
}

function related(href: string, label: string, description: string): RelatedLink {
  return { href, label, description };
}
