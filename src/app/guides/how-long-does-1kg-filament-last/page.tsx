import Link from "next/link";

import { AffiliatePicks } from "@/components/shared/AffiliatePicks";
import { GuideArt } from "@/components/shared/GuideArt";
import { GuideShell, type GuideFaq, type GuideSection } from "@/components/shared/GuideShell";
import { RelatedContent } from "@/components/shared/RelatedContent";
import { ToolCallout } from "@/components/shared/ToolCallout";
import { beginnerGuideMetadata } from "@/lib/beginnerGuides";
import { calculateFilamentLength } from "@/lib/formulas/filamentLength";
import { getGuide } from "@/lib/guides";
import { getMaterialDatasheet } from "@/lib/presets/materialDatasheets";
import { PRINTER_PRESETS } from "@/lib/presets/printers";

const SLUG = "how-long-does-1kg-filament-last";
const guide = getGuide(SLUG)!;

export const metadata = beginnerGuideMetadata(SLUG);

// Every number on this page comes from the site's own formula and the
// datasheet densities the material pages already cite. Nothing is typed in.
const ROWS = ["pla", "petg", "abs", "asa", "tpu"].map((id) => {
  const sheet = getMaterialDatasheet(id)!;
  const perMeter = calculateFilamentLength({
    amount: 1000,
    direction: "g",
    diameterMm: 1.75,
    densityGPerCm3: sheet.densityGPerCm3,
    pricePerKg: 0,
  });
  const thick = calculateFilamentLength({
    amount: 1000,
    direction: "g",
    diameterMm: 2.85,
    densityGPerCm3: sheet.densityGPerCm3,
    pricePerKg: 0,
  });
  return { id, sheet, meters175: perMeter.meters, gramsPerMeter: perMeter.gramsPerMeter, meters285: thick.meters };
});

const PLA = ROWS[0];
const PRINT_SIZES = [10, 25, 50, 100, 250, 500];
const RATES = PRINTER_PRESETS.filter((preset) => preset.id !== "custom").sort(
  (a, b) => a.throughputGramsPerHour - b.throughputGramsPerHour,
);

const round = (value: number) => Math.round(value).toLocaleString("en-US");

const CONTENTS: GuideSection[] = [
  { id: "in-meters", label: "In meters" },
  { id: "in-prints", label: "In prints" },
  { id: "in-hours", label: "In hours" },
  { id: "what-uses-up-a-spool", label: "What uses up a spool" },
  { id: "cost-per-print", label: "Cost per print" },
];

const FAQ: GuideFaq[] = [
  {
    q: "How many meters are in a 1 kg spool of PLA?",
    a: `About ${round(PLA.meters175)} m for 1.75 mm filament at a density of ${PLA.sheet.densityGPerCm3} g/cm³, and about ${round(PLA.meters285)} m for 2.85 mm. The exact length changes with the product's density and its real diameter.`,
  },
  {
    q: "Does 1 kg include the weight of the spool?",
    a: "No. A spool sold as 1 kg holds 1 kg of filament. The empty spool adds its own weight on top, and that weight differs by brand, which is why you subtract it when weighing a part-used spool.",
  },
  {
    q: "Why does a 1 kg spool of ABS have more meters than PLA?",
    a: "ABS is less dense. A kilogram of a lighter plastic takes up more volume, so at the same diameter it makes a longer strand. The same model also weighs less in ABS, about 15 percent less than in PLA, so a kilogram of ABS makes roughly 15 to 20 percent more copies.",
  },
  {
    q: "How do I know how much is left on a part-used spool?",
    a: "Weigh the spool and subtract the empty spool weight for that brand. The Remaining Filament Calculator does the subtraction and shows grams and percent left.",
  },
];

export default function GuidePage() {
  const sources = ROWS.filter((row, index) => ROWS.findIndex((other) => other.sheet.source.url === row.sheet.source.url) === index).map((row) => row.sheet.source);

  return (
    <GuideShell
      guide={guide}
      reviewedLabel="Published December 5, 2026 (UTC)"
      shortAnswer={[
        `A 1 kg spool of 1.75 mm PLA holds about ${round(PLA.meters175)} m of filament.`,
        "In prints, divide 1,000 g by what your slicer says one print uses. A 50 g part is about 20 prints. A 250 g part is 4.",
        "In hours, it depends on how fast your printer lays plastic down. The table below shows the arithmetic for four assumed rates.",
        "Supports, purge, failed prints and the last few grams you cannot use all come out of the same kilogram.",
      ]}
      contents={CONTENTS}
      faq={FAQ}
      sources={sources}
      art={<GuideArt kind="spool-length" caption="Length comes from weight, density and diameter. Illustration with a calculated figure." />}
      picks={<AffiliatePicks pagePath={`/guides/${SLUG}`} className="my-10" />}
      related={<RelatedContent pagePath={`/guides/${SLUG}`} className="mt-10" />}
    >
      <p>
        There are three honest answers to this question, because people mean
        three different things by it: how many meters, how many prints, and
        how many hours of printing. All three are simple arithmetic once you
        know the weight your slicer reports, plus your printing speed for the
        hours.
      </p>

      <h2 id="in-meters">In meters</h2>
      <p>
        Filament is a long cylinder, so its length comes from weight, density
        and diameter. The table uses the density on each maker&apos;s
        technical data sheet and the same formula as the{" "}
        <Link href="/tools/filament-length-converter">length converter</Link>.
      </p>
      <div className="overflow-x-auto rounded-xl border">
        <table>
          <thead>
            <tr>
              <th>Material</th>
              <th className="num">Density</th>
              <th className="num">1.75 mm</th>
              <th className="num">2.85 mm</th>
              <th className="num">Grams per meter (1.75)</th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map((row) => (
              <tr key={row.id}>
                <td>{row.sheet.product.replace(/ \(.*\)$/, "")}</td>
                <td className="num">{row.sheet.densityGPerCm3.toFixed(2)} g/cm³</td>
                <td className="num">{round(row.meters175)} m</td>
                <td className="num">{round(row.meters285)} m</td>
                <td className="num">{row.gramsPerMeter.toFixed(2)} g</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        These are calculated lengths for named products, not measurements of
        a spool. Another brand&apos;s PLA with a different density will come
        out a few meters either way. If your filament&apos;s data sheet gives
        a density, use that.
      </p>
      <ToolCallout slug="filament-length-converter" query="d=g&a=1000">
        Convert any weight to meters, or meters back to grams, for your
        material and diameter.
      </ToolCallout>

      <h2 id="in-prints">In prints</h2>
      <p>
        Your slicer shows the filament each job uses in grams. Divide 1,000
        by that number. This is the count if every gram went into finished
        parts, so treat it as the ceiling.
      </p>
      <div className="overflow-x-auto rounded-xl border">
        <table>
          <thead>
            <tr>
              <th>Filament per print</th>
              <th className="num">Prints from 1 kg</th>
            </tr>
          </thead>
          <tbody>
            {PRINT_SIZES.map((grams) => (
              <tr key={grams}>
                <td>{grams} g</td>
                <td className="num">{Math.floor(1000 / grams)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        The grams figure should be the slicer&apos;s total, including
        supports, brim and any purge tower. Those are part of what leaves the
        spool even though they end up in the bin.
      </p>

      <h2 id="in-hours">In hours of printing</h2>
      <p>
        A printer turns filament into parts at some average rate in grams per
        hour. That rate depends on the printer, the nozzle, the material and
        the model, so there is no single figure. The rows below use the
        starting assumptions from this site&apos;s{" "}
        <Link href="/tools/print-time-estimator">print time estimator</Link>.
        They are arithmetic scenarios, not measured speeds for any printer.
      </p>
      <div className="overflow-x-auto rounded-xl border">
        <table>
          <thead>
            <tr>
              <th>Assumed average rate</th>
              <th className="num">Hours to use 1 kg</th>
            </tr>
          </thead>
          <tbody>
            {RATES.map((preset) => (
              <tr key={preset.id}>
                <td>{preset.throughputGramsPerHour} g/hour (estimator preset: {preset.label})</td>
                <td className="num">{round(1000 / preset.throughputGramsPerHour)} h</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        To get your own rate, take a finished print, divide the grams it used
        by the hours it took, and use that. Someone who prints for two hours
        most evenings at 20 g/hour goes through a kilogram in about 25
        sessions. Someone who prints one small part a week can have the same
        spool for a year.
      </p>

      <h2 id="what-uses-up-a-spool">What quietly uses up a spool</h2>
      <ul>
        <li>
          <strong>Failed prints.</strong>{" "}A failure late in a long job can
          take a large share of a spool with it. Tracking your failure rate
          shows how much.
        </li>
        <li>
          <strong>Supports, brims and skirts.</strong>{" "}They are in the
          slicer&apos;s total. Orientation changes how much support a model
          needs.
        </li>
        <li>
          <strong>Purge on multi-color prints.</strong>{" "}Every color change
          flushes filament. On small models with many changes, the flush can
          outweigh the part.
        </li>
        <li>
          <strong>The tail of the spool.</strong>{" "}The last few grams are
          often not enough for the next job, so they sit on the shelf.
        </li>
      </ul>
      <ToolCallout slug="enough-filament-calculator">
        Before the next long print, check whether what is left on the spool
        covers it.
      </ToolCallout>

      <h2 id="cost-per-print">What a kilogram costs per print</h2>
      <p>
        Once you know grams per print, cost follows the same way: the spool
        price divided by 1,000, times the grams. A 50 g part from a $20
        spool uses $1.00 of filament before waste.
      </p>
      <ToolCallout slug="filament-cost-calculator" query="g=50&p=20&w=0&pm=kg">
        Enter the grams and your spool price to get the filament cost of one
        print.
      </ToolCallout>
    </GuideShell>
  );
}
