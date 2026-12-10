import Link from "next/link";

import { USD_EXAMPLE_QUERY } from "@/app/tools/print-pricing-calculator/state";

import { AffiliatePicks } from "@/components/shared/AffiliatePicks";
import { ForumVoices } from "@/components/shared/ForumVoices";
import { GuideArt } from "@/components/shared/GuideArt";
import { GuideShell, type GuideFaq, type GuideSection } from "@/components/shared/GuideShell";
import { RelatedContent } from "@/components/shared/RelatedContent";
import { ToolCallout } from "@/components/shared/ToolCallout";
import { beginnerGuideMetadata } from "@/lib/beginnerGuides";
import { calculatePrintPricing } from "@/lib/formulas/printPricing";
import { getGuide } from "@/lib/guides";
import type { Source } from "@/lib/reference";

const SLUG = "how-much-to-charge-for-3d-prints";
const guide = getGuide(SLUG)!;
const CHECKED = "2026-12-05";

export const metadata = beginnerGuideMetadata(SLUG);

const PRICING_THREAD = "https://forum.bambulab.com/t/pricing-a-print-job-how-much-to-charge-for-a-print/256018";
const ETSY_FEES = "https://help.etsy.com/hc/en-us/articles/360035902374-Etsy-Fee-Basics";

const SOURCES: Source[] = [
  { label: "Bambu Lab Community Forum: Pricing a print job - how much to charge for a print", url: PRICING_THREAD, checked: CHECKED },
  { label: "Etsy Help: Etsy Fee Basics", url: ETSY_FEES, checked: CHECKED },
];

// The worked example runs through the same formula as the pricing
// calculator, so the article and the tool cannot drift apart.
const JOB = {
  materialCost: 2.5,
  electricityCost: 0.2,
  printHours: 6,
  printerPrice: 350,
  printerLifetimeHours: 5000,
  failureRatePercent: 8,
  laborHours: 0.5,
  laborRate: 15,
  markup: 3,
};
const RESULT = calculatePrintPricing(JOB);
const usd = (value: number) => `$${value.toFixed(2)}`;

// Etsy example: fees it publishes as fixed, on the item plus $5 shipping.
const SHIPPING = 5;
const ETSY_TRANSACTION = 0.065 * (RESULT.suggestedPrice + SHIPPING);
const ETSY_LISTING = 0.2;

const CONTENTS: GuideSection[] = [
  { id: "1-production-cost", label: "1. Production cost" },
  { id: "2-failed-prints", label: "2. Failed prints" },
  { id: "3-your-time", label: "3. Your time" },
  { id: "4-margin", label: "4. Margin" },
  { id: "5-the-market", label: "5. The market" },
  { id: "6-marketplace-fees", label: "6. Marketplace fees" },
  { id: "three-situations", label: "Three situations" },
  { id: "check-the-license", label: "Check the license" },
];

const FAQ: GuideFaq[] = [
  {
    q: "Should I charge by the hour of print time?",
    a: "Machine time and your own time are different costs. The printer running unattended costs a little electricity and wear per hour. Your time loading, removing supports, packing and talking to the customer is labor and should be charged at a real hourly rate.",
  },
  {
    q: "What markup should I use?",
    a: "There is no standard figure. The pricing calculator starts at 3 times the production cost as an editable example. Set it so the result covers your risk and effort, then check it against what similar items actually sell for.",
  },
  {
    q: "Can I sell prints of a model I downloaded?",
    a: "Only if its license allows commercial use. Many free models are shared for personal use only. Read the license on the model's page before you quote a price, and ask the designer if it is unclear.",
  },
  {
    q: "What do I charge a friend?",
    a: "A common approach is the cost floor: filament, electricity, wear and an allowance for failures, with no markup and little or no labor. Tell them the number is at cost so the next request starts from the right expectation.",
  },
];

export default function GuidePage() {
  return (
    <GuideShell
      guide={guide}
      reviewedLabel="Published December 5, 2026 (UTC)"
      shortAnswer={[
        "Work out your cost floor first: filament, electricity, printer wear, an allowance for failed prints, and your hands-on time.",
        "Add a margin to the production cost. Then compare the result with what similar items sell for.",
        "Cost tells you the lowest price you can accept. It does not tell you what a buyer will pay.",
        "If you sell through a marketplace, subtract its fees before you call the remainder profit.",
      ]}
      contents={CONTENTS}
      faq={FAQ}
      sources={SOURCES}
      art={<GuideArt kind="pricing" caption="The worked example from this guide, split into its parts. Illustration of calculated figures." />}
      picks={<AffiliatePicks pagePath={`/guides/${SLUG}`} className="my-10" />}
      related={<RelatedContent pagePath={`/guides/${SLUG}`} className="mt-10" />}
    >
      <p>
        Sooner or later someone sees your printer and asks what you would
        charge to make them something. Most people guess, and most guesses
        are too low because they count the filament and nothing else. A
        price you can defend takes about five minutes and a handful of numbers you already have.
      </p>

      <ForumVoices
        voices={[
          {
            quote: "i sometimes sell prints to ppl but have come across to quite different methods on how to determine cost.",
            who: "neocrisis",
            where: "Bambu Lab Community Forum",
            when: "July 2026",
            url: PRICING_THREAD,
          },
          {
            quote: "A cost calculation gives you the floor; the market determines the selling price.",
            who: "user_1050028252, replying in the same thread",
            where: "Bambu Lab Community Forum",
            when: "August 2026",
            url: `${PRICING_THREAD}/9`,
          },
        ]}
      />

      <h2 id="1-production-cost">Step 1: Find the production cost</h2>
      <p>Three things are used up every time the printer runs.</p>
      <ul>
        <li>
          <strong>Filament.</strong>{" "}The slicer&apos;s grams, including
          supports, times your price per gram.
        </li>
        <li>
          <strong>Electricity.</strong>{" "}Usually cents per print, but worth
          entering once so it stops being a guess.
        </li>
        <li>
          <strong>Printer wear.</strong>{" "}The printer&apos;s price spread over
          the hours you expect it to last, times the hours this job takes.
        </li>
      </ul>
      <p>
        For the worked example: {usd(JOB.materialCost)} of filament,{" "}
        {usd(JOB.electricityCost)} of electricity, and a {usd(JOB.printerPrice).replace(".00", "")}{" "}
        printer assumed to last {JOB.printerLifetimeHours.toLocaleString("en-US")} hours
        on a {JOB.printHours} hour print, which is {usd(RESULT.machineCost)} of
        wear. Production cost: {usd(RESULT.productionCost)}. The lifetime
        figure is an assumption you should replace with your own.
      </p>

      <h2 id="2-failed-prints">Step 2: Allow for failed prints</h2>
      <p>
        Some prints fail, and the good ones have to pay for them. At an{" "}
        {JOB.failureRatePercent}% failure rate the example&apos;s{" "}
        {usd(RESULT.productionCost)} becomes {usd(RESULT.failureAdjustedCost)}.
        The calculator divides by the share of prints that succeed, so the
        allowance grows quickly as the failure rate climbs. Use your own
        rate if you track it.
      </p>
      <ToolCallout slug="failure-rate-calculator">
        Turn a count of good and failed prints into a failure rate you can
        use in a quote.
      </ToolCallout>

      <h2 id="3-your-time">Step 3: Charge for your time</h2>
      <p>
        Count the minutes you actually spend: slicing, starting the job,
        removing supports, cleaning up, packing, messaging the customer.
        Do not count the hours the printer runs by itself. A reply in the{" "}
        <a href={PRICING_THREAD} rel="noopener noreferrer" target="_blank">forum thread</a>{" "}
        quoted above makes the distinction: &ldquo;active labour and machine
        time are different costs.&rdquo;
      </p>
      <p>
        In the example, {JOB.laborHours * 60} minutes at {usd(JOB.laborRate).replace(".00", "")} an
        hour is {usd(RESULT.laborCost)}. Added to the failure-adjusted cost,
        that gives a floor of {usd(RESULT.floorPrice)}. Below that price you
        are paying to do the job.
      </p>

      <h2 id="4-margin">Step 4: Add a margin</h2>
      <p>
        The margin pays for risk, the customer who changes their mind, and
        the reason to bother. This site&apos;s calculator applies the markup
        to production cost after the failure allowance and leaves labor as it is. With the example
        markup of {JOB.markup} times, the suggested price is{" "}
        {usd(RESULT.suggestedPrice)}: {usd(RESULT.profit)} above the floor, a
        margin of about {Math.round(RESULT.marginPercent)}%.
      </p>
      <ToolCallout slug="print-pricing-calculator" query={USD_EXAMPLE_QUERY}>
        Open this example with the numbers filled in, then replace them with
        your own job.
      </ToolCallout>

      <h2 id="5-the-market">Step 5: Check the market</h2>
      <p>
        Your cost sets the minimum. It does not set the price. Look at what
        comparable items sell for, and be honest about the comparison: a
        custom part designed to fit one machine is not competing with a
        mass-listed figurine. The thread&apos;s original poster said it
        directly: &ldquo;I dont expect anyone will pay be $80 for a 3d print
        i randomly download.&rdquo;
      </p>
      <ul>
        <li>
          If the market price is above your suggested price, charge the
          market price.
        </li>
        <li>
          If it is between your floor and your suggested price, decide
          whether the smaller margin is worth your time.
        </li>
        <li>
          If it is below your floor, do not make that item for sale. Find a
          faster design, a cheaper material, or a different product.
        </li>
      </ul>

      <h2 id="6-marketplace-fees">Step 6: Subtract marketplace fees</h2>
      <p>
        Selling through a platform adds costs that come out of every order.
        As one example,{" "}
        <a href={ETSY_FEES} rel="noopener noreferrer" target="_blank">Etsy&apos;s fee page</a>{" "}
        lists a flat {usd(ETSY_LISTING)} listing fee and a transaction fee of
        6.5% of the total order amount, which includes shipping and gift
        wrap if you charge for them. Payment processing is charged on top at
        a rate Etsy says varies by country.
      </p>
      <p>
        On the example item at {usd(RESULT.suggestedPrice)} with{" "}
        {usd(SHIPPING)} shipping, the transaction fee is{" "}
        {usd(ETSY_TRANSACTION)} and the listing fee is {usd(ETSY_LISTING)},
        which is {usd(ETSY_TRANSACTION + ETSY_LISTING)} before payment
        processing. Fees change, so read the platform&apos;s current page
        before you set a price.
      </p>

      <h2 id="three-situations">Three situations, three prices</h2>
      <h3>A friend or family member</h3>
      <p>
        Charge the floor without the markup, drop the labor if you like, or
        charge just the materials. Say that it is at cost.
      </p>
      <h3>A one-off custom job</h3>
      <p>
        Charge the full suggested price and add design time if you had to
        model anything. One-offs carry the most back-and-forth and the
        highest chance of a reprint.
      </p>
      <h3>A product you will make repeatedly</h3>
      <p>
        Let the market set the price and use your floor to decide whether
        the product is worth making. Printing several per plate and cutting
        failures both lower the floor. The{" "}
        <Link href="/guides/start-3d-printing-business">guide to starting a printing business</Link>{" "}
        covers what else changes when it stops being a favor.
      </p>

      <h2 id="check-the-license">Before you quote: check the license</h2>
      <p>
        If you did not design the model, check that its license allows
        selling prints. Many models are shared for personal use only, and
        some designers sell a separate commercial license. A cost-plus
        formula posted in the same forum thread includes a line for exactly
        that: the license cost per unit.
      </p>
    </GuideShell>
  );
}
