import Link from "next/link";

import { AffiliatePicks } from "@/components/shared/AffiliatePicks";
import { AmazonLink, AmazonLinkNote } from "@/components/shared/AmazonLink";
import { ForumVoices } from "@/components/shared/ForumVoices";
import { GuideArt } from "@/components/shared/GuideArt";
import { GuideShell, type GuideFaq, type GuideSection } from "@/components/shared/GuideShell";
import { RelatedContent } from "@/components/shared/RelatedContent";
import { ToolCallout } from "@/components/shared/ToolCallout";
import { beginnerGuideMetadata } from "@/lib/beginnerGuides";
import { getGuide } from "@/lib/guides";
import type { Source } from "@/lib/reference";

const SLUG = "cheap-vs-premium-filament";
const guide = getGuide(SLUG)!;
const CHECKED = "2026-12-05";

export const metadata = beginnerGuideMetadata(SLUG);

const TH_FILAMENT = "https://www.tomshardware.com/best-picks/best-filaments-for-3d-printing";
const PRUSAMENT = "https://www.prusa3d.com/product/prusament-pla-best-sellers-pack-4-1-free-t/";
const ELEGOO_PLA = "https://us.elegoo.com/products/elegoo-pla-plus-3d-printer-filament-1-75mm-colored-1kg";
const POLYMAKER_PLA = "https://shop.polymaker.com/products/pla";
const MH_BAMBU_PLA = "https://www.matterhackers.com/store/l/bambu-lab-pla-filament-175mm-1kg";
const FORUM_BRANDS = "https://forum.bambulab.com/t/question-for-the-group-why-buy-bambu-filament-over-amazon-vendors/33642";

const SOURCES: Source[] = [
  { label: "Tom's Hardware: Best Filaments for 3D Printing 2026 (updated June 18, 2026)", url: TH_FILAMENT, checked: CHECKED },
  { label: "Prusa Research: Prusament PLA product page (tolerance guarantee and per-spool data)", url: PRUSAMENT, checked: CHECKED },
  { label: "Elegoo US store: PLA Plus filament, 1.75 mm, 1 kg", url: ELEGOO_PLA, checked: "2026-12-06" },
  { label: "Polymaker store: Panchroma Basic PLA", url: POLYMAKER_PLA, checked: CHECKED },
  { label: "MatterHackers: Bambu Lab PLA filament listing (RFID note)", url: MH_BAMBU_PLA, checked: CHECKED },
  { label: "Bambu Lab Community Forum: Why buy Bambu filament over Amazon vendors", url: FORUM_BRANDS, checked: CHECKED },
];

const CONTENTS: GuideSection[] = [
  { id: "math", label: "The price gap per print" },
  { id: "spools", label: "Named spools by price" },
  { id: "premium-buys", label: "What more money buys" },
  { id: "budget-fine", label: "When budget is fine" },
  { id: "pay-more", label: "When to pay more" },
  { id: "matters-more", label: "What matters more" },
];

const PRINT_GRAMS = 50;

type Spool = {
  name: string;
  material: string;
  price: number;
  priceNote: string;
  source: string;
  verdict: string;
  amazon?: string;
};

const SPOOLS: Spool[] = [
  {
    name: "Elegoo PLA Plus",
    material: "PLA",
    price: 14.99,
    priceNote: "Elegoo US store, Dec 6",
    source: ELEGOO_PLA,
    verdict: "Tom's Hardware's best budget PLA on Amazon: strong, smooth prints. Limited colors.",
    amazon: "Elegoo PLA Plus filament 1.75mm 1kg",
  },
  {
    name: "VoxelPLA PLA+",
    material: "PLA",
    price: 16.99,
    priceNote: "Tom's Hardware, June 2026",
    source: TH_FILAMENT,
    verdict: "Tom's Hardware's best budget PLA. Basic colors only.",
  },
  {
    name: "Polymaker Panchroma Basic PLA",
    material: "PLA",
    price: 18.99,
    priceNote: "Polymaker store",
    source: POLYMAKER_PLA,
    verdict: "Tom's Hardware picks the Panchroma range for its color and finish selection. Cardboard spools.",
    amazon: "Polymaker Panchroma PLA 1.75mm 1kg",
  },
  {
    name: "Prusament PLA",
    material: "PLA",
    price: 29.99,
    priceNote: "Tom's Hardware, June 2026",
    source: TH_FILAMENT,
    verdict: "Tom's Hardware's best premium PLA: tight quality control and rich colors.",
  },
  {
    name: "Polymaker PolyLite PETG",
    material: "PETG",
    price: 21.99,
    priceNote: "Tom's Hardware, June 2026",
    source: TH_FILAMENT,
    verdict: "Tom's Hardware's best budget PETG on Amazon: easy to print with minimal stringing.",
    amazon: "Polymaker PolyLite PETG 1.75mm 1kg",
  },
  {
    name: "Prusament PETG",
    material: "PETG",
    price: 29.99,
    priceNote: "Tom's Hardware, June 2026",
    source: TH_FILAMENT,
    verdict: "Tom's Hardware's best premium PETG: little stringing, 20 colors. Shipping can get expensive.",
  },
];

const usd = (value: number) => `$${value.toFixed(2)}`;
const perPrint = (pricePerKg: number) => (pricePerKg * PRINT_GRAMS) / 1000;

const CHEAPEST = SPOOLS[0].price;
const DEAREST = 29.99;

const FAQ: GuideFaq[] = [
  {
    q: "Is cheap PLA bad for my printer?",
    a: "Not because of its price. A spool from a known budget brand prints fine on current machines. The risks with any spool are moisture, tangles and a diameter that wanders, and a low price makes none of those certain. Buy one spool of a brand before you buy ten.",
  },
  {
    q: "Is PLA+ better than PLA?",
    a: "PLA+ is a marketing name, not a standard. Each maker blends it differently, usually aiming for less brittleness. Compare the maker's own data sheet for the exact product rather than the label.",
  },
  {
    q: "Do I have to use my printer brand's filament?",
    a: "No. Most hobby printers take 1.75 mm filament from any maker; a few take 2.85 mm, so match the diameter printed on a spool you already use, and check that the spool itself fits your printer's holder or color unit. A printer brand's own spools can add convenience, such as automatic recognition by its multi-spool unit, and the slicer already has a profile for them.",
  },
  {
    q: "How much does filament add to the cost of a print?",
    a: "Multiply the sliced weight by the spool price per gram. A 50 g print is about 75 cents from a $14.99 spool and $1.50 from a $29.99 spool. The filament cost calculator does this for any weight and price, and adds waste.",
  },
  {
    q: "Are cardboard spools a problem?",
    a: "They can be in multi-spool feeders that roll the spool on its rims. Tom's Hardware notes that corrugated cardboard spools wear quickly and that a cardboard spool is not the best for AMS-style machines. Many owners print rim adapters for them.",
  },
];

export default function GuidePage() {
  return (
    <GuideShell
      guide={guide}
      reviewedLabel="Published December 5, 2026 (UTC); corrected December 6, 2026; store prices read December 5 and 6, 2026, others as listed by Tom's Hardware in June 2026"
      shortAnswer={[
        `On a ${PRINT_GRAMS} g print, a ${usd(CHEAPEST)} spool and a ${usd(DEAREST)} spool differ by about ${Math.round((perPrint(DEAREST) - perPrint(CHEAPEST)) * 100)} cents. The gap is real over many kilograms and small on any one part.`,
        "For everyday PLA prints, a budget spool from a known brand is fine. Reviewers rate several under $20 per kilogram.",
        "Pay more when you need a guaranteed diameter tolerance, a specific color or finish, or the convenience of spools your printer recognizes.",
        "Dry filament and a spool that fits your feeder matter more than the brand. A wet premium spool prints worse than a dry budget one.",
      ]}
      contents={CONTENTS}
      faq={FAQ}
      sources={SOURCES}
      art={<GuideArt kind="filament-tiers" caption="The same 50 g print from a $15 spool and a $30 spool. Illustration, using the prices in the table below rounded to the dollar." />}
      picks={<AffiliatePicks pagePath={`/guides/${SLUG}`} className="my-10" />}
      related={<RelatedContent pagePath={`/guides/${SLUG}`} className="mt-10" />}
    >
      <p>
        Filament is the cost that never stops, so it is natural to ask
        whether the $15 spool is as good as the $30 one. For most prints the
        answer is yes. The cases where it is not are specific, and you can
        tell in advance which kind of print you are making.
      </p>

      <ForumVoices
        title="Two owners, one thread"
        voices={[
          {
            quote: "I’ve been refunded for 3 spools in the last 90 days alone that I found unacceptable.",
            who: "Olias, on low-cost spools bought through Amazon",
            where: "Bambu Lab Community Forum",
            when: "November 2023",
            url: FORUM_BRANDS,
          },
          {
            quote: "I have had zero issues with any Bambu filament on my X1C.",
            who: "Bnut157, replying in the same thread",
            where: "Bambu Lab Community Forum",
            when: "November 2023",
            url: FORUM_BRANDS,
          },
        ]}
      />
      <p>
        Both posts can be true at once. The first owner still preferred the
        cheaper spools, because an easy return covered the bad ones. The
        second buys both and leans toward the dearer brand because it has
        not let them down. That is the real trade: money against the chance
        of a spool you have to send back.
      </p>

      <h2 id="math">The price gap, per print</h2>
      <p>
        Spool prices look far apart until you divide by what a print uses. A{" "}
        {PRINT_GRAMS} g part, which is a phone stand or a small organizer,
        costs {usd(perPrint(CHEAPEST))} in filament from a {usd(CHEAPEST)}{" "}
        spool and {usd(perPrint(DEAREST))} from a {usd(DEAREST)} spool. Across
        a whole kilogram the difference is {usd(DEAREST - CHEAPEST)}.
      </p>
      <ToolCallout slug="filament-cost-calculator" query={`g=${PRINT_GRAMS}&p=${CHEAPEST}&w=0&pm=kg&c=USD`}>
        Enter your own sliced weight and each spool price to see the gap for
        the prints you actually make.
      </ToolCallout>

      <h2 id="spools">Named spools at each price</h2>
      <p>
        These are picks from{" "}
        <a href={TH_FILAMENT} rel="noopener noreferrer" target="_blank">Tom&apos;s Hardware&apos;s filament list</a>,
        updated June 18, 2026. Its writers say every filament on the list ran
        through their own printers. This site has not tested them. Prices
        are for a 1 kg spool of 1.75 mm filament and were read where the
        second column says.
      </p>
      <div className="fc-wide-table overflow-x-auto rounded-xl border">
        <table className="min-w-[42rem]">
          <caption className="sr-only">Filament spools by price with cost for a 50 gram print</caption>
          <thead>
            <tr>
              <th>Spool</th>
              <th className="num">Price per kg</th>
              <th className="num">{PRINT_GRAMS} g print</th>
              <th>What the reviewer says</th>
              <th>Amazon</th>
            </tr>
          </thead>
          <tbody>
            {SPOOLS.map((spool) => (
              <tr key={spool.name}>
                <td>
                  <a href={spool.source} rel="noopener noreferrer" target="_blank" className="font-medium underline underline-offset-4">
                    {spool.name}
                  </a>
                  <span className="block text-muted-foreground">{spool.material}</span>
                </td>
                <td className="num">
                  {usd(spool.price)}
                  <span className="block font-sans text-muted-foreground">{spool.priceNote}</span>
                </td>
                <td className="num">{usd(perPrint(spool.price))}</td>
                <td>{spool.verdict}</td>
                <td>{spool.amazon ? <AmazonLink search={spool.amazon} /> : "Maker's store"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <AmazonLinkNote />
      <p>
        Prices move with sales and color. Tom&apos;s Hardware listed the
        Elegoo spool at $16.99 in June; Elegoo&apos;s US store showed $14.99
        on December 6, 2026.
      </p>

      <h2 id="premium-buys">What the extra money buys</h2>
      <ul>
        <li>
          <strong>Proof of the diameter, spool by spool.</strong>{" "}Prusa
          states that it guarantees ±0.02 mm on Prusament PLA, ±0.03 mm for
          blends, and prints a QR code on every spool that opens that
          spool&apos;s measured data. Elegoo&apos;s PLA Plus page states
          ±0.02 mm too, so the headline number is the same. What the premium
          spool adds is the measurement record for the exact spool in your
          hand.
        </li>
        <li>
          <strong>Color and finish.</strong>{" "}Specialty finishes often cost
          more than plain colors: the same list has a gradient PLA at $34.95
          and a tri-color at $26.99. Prusa also promises highly consistent
          colors from spool to spool.
        </li>
        <li>
          <strong>Convenience.</strong>{" "}Bambu Lab&apos;s spools carry an RFID
          tag that its multi-spool unit reads, so the printer knows the
          material and color without you entering them.
        </li>
      </ul>

      <h2 id="budget-fine">Where a budget spool is the right call</h2>
      <ul>
        <li>Prototypes and test fits you will reprint anyway.</li>
        <li>Large prints such as helmets and storage bins, where filament is most of the cost.</li>
        <li>Brackets, organizers and other functional parts in plain colors.</li>
        <li>Learning. Your first failed prints should be cheap ones.</li>
      </ul>

      <h2 id="pay-more">When paying more makes sense</h2>
      <ul>
        <li>
          Parts that must fit closely, where a steady diameter helps. See the{" "}
          <Link href="/guides/fit-and-clearance-3d-printed-parts">fit and clearance guide</Link>.
        </li>
        <li>A project that needs several spools in exactly the same color.</li>
        <li>Prints you sell or give away, where the surface is the product.</li>
        <li>
          Engineering materials. With nylon, ASA or filled filaments, follow
          the maker&apos;s data sheet and buy from a brand that publishes one.
          The <Link href="/tools/material-comparison">material comparison</Link>{" "}
          shows the published figures side by side.
        </li>
      </ul>

      <h2 id="matters-more">Three things that matter more than the brand</h2>
      <ol>
        <li>
          <strong>Dryness.</strong>{" "}Tom&apos;s Hardware&apos;s advice for
          PETG is to keep it &ldquo;in a sealed bag or airtight box to reduce
          moisture exposure&rdquo;. A damp spool strings and pops whatever it
          cost. The <Link href="/guides/how-to-dry-filament">drying guide</Link>{" "}
          has maker settings.
        </li>
        <li>
          <strong>Spool fit.</strong>{" "}Check the spool&apos;s width and rim
          against your feeder. The same reviewers note that a cardboard spool
          &ldquo;isn&apos;t the best for AMS style machines&rdquo;.
        </li>
        <li>
          <strong>The right profile.</strong>{" "}Start from the temperature
          range printed on the spool. Polymaker lists 190 to 230 °C for its
          Panchroma Basic PLA, which is a wide window; a temperature tower
          finds the best point for your printer.
        </li>
      </ol>
      <p>
        Spools from different makers also weigh different amounts when empty,
        which matters when you weigh a partly used one.
      </p>
      <ToolCallout slug="remaining-spool-calculator">
        Weigh the spool, pick its maker and see the grams left. Empty-spool
        weights for common brands are built in.
      </ToolCallout>
    </GuideShell>
  );
}
