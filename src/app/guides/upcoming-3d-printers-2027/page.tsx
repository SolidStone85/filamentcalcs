import Link from "next/link";

import { AffiliatePicks } from "@/components/shared/AffiliatePicks";
import { GuideArt } from "@/components/shared/GuideArt";
import { GuideShell, type GuideFaq, type GuideSection } from "@/components/shared/GuideShell";
import { RelatedContent } from "@/components/shared/RelatedContent";
import { ToolCallout } from "@/components/shared/ToolCallout";
import { beginnerGuideMetadata } from "@/lib/beginnerGuides";
import { getGuide } from "@/lib/guides";
import type { Source } from "@/lib/reference";

const SLUG = "upcoming-3d-printers-2027";
const guide = getGuide(SLUG)!;
const CHECKED = "2026-12-05";

export const metadata = beginnerGuideMetadata(SLUG);

const TRACKER = "https://www.tinkersignal.com/upcoming-printers/";
const FABBALOO_P3C = "https://www.fabbaloo.com/?p=242344";
const CREALITY_K3 = "https://3dprint.com/334925/creality-k3-opens-for-pre-order-at-849-advancing-multi-color-3d-printing/";
const QIDI_Q3D = "https://3dprinting.com/news/qidi-launches-q3d-dual-nozzle-filament-3d-printer-with-a-70c-heated-chamber-at-formnext-2026/";
const ALL3DP_INDX = "https://all3dp.com/6/prusas-core-one-gen-2-with-indx-is-available-assembled-now/";
const ELEGOO_X_ULTRA = "https://makers101.com/elegoo-saturn-5-ultra-centauri-x-ultra/";
const TH_P3C = "https://www.tomshardware.com/3d-printing/bambu-lab-p3c-review";
const TH_K3 = "https://www.tomshardware.com/3d-printing/creality-k3-review";
const TH_INDX = "https://www.tomshardware.com/3d-printing/prusa-core-one-plus-indx-review";
const BAMBU_P3C = "https://blog.bambulab.com/bambu-lab-p3c-brings-home-its-h3c-technology-at-half-the-price/";
const FLASHFORGE_COMPARE = "https://www.flashforge.com/pages/compare-3d-printers";
const TH_BEST = "https://www.tomshardware.com/best-picks/best-3d-printers";

const SOURCES: Source[] = [
  { label: "TinkerSignal: Coming Soon, upcoming 3D printers tracker (updated December 4, 2026)", url: TRACKER, checked: CHECKED },
  { label: "Fabbaloo: Bambu Lab Actually Announces the P3C 3D Printer (November 25, 2026)", url: FABBALOO_P3C, checked: CHECKED },
  { label: "3DPrint.com: Creality K3 Opens for Pre-Order at $849 (sponsored by Creality, October 16, 2026)", url: CREALITY_K3, checked: CHECKED },
  { label: "3DPrinting.com: QIDI launches Q3D dual-nozzle printer at Formnext 2026 (November 17, 2026)", url: QIDI_Q3D, checked: CHECKED },
  { label: "All3DP: Prusa's Core One Gen 2 with INDX is available assembled now (August 25, 2026)", url: ALL3DP_INDX, checked: CHECKED },
  { label: "Makers101: Elegoo previews four-head Centauri X Ultra and Saturn 5 Ultra (November 19, 2026)", url: ELEGOO_X_ULTRA, checked: CHECKED },
  { label: "Bambu Lab blog: P3C launch post with bundle prices (November 24, 2026)", url: BAMBU_P3C, checked: "2026-12-06" },
  { label: "Tom's Hardware: Bambu Lab P3C review (November 24, 2026)", url: TH_P3C, checked: "2026-12-06" },
  { label: "Tom's Hardware: Creality K3 review", url: TH_K3, checked: "2026-12-06" },
  { label: "Tom's Hardware: Prusa CORE One+ INDX review (September 20, 2026)", url: TH_INDX, checked: "2026-12-06" },
  { label: "Flashforge: printer comparison page with Creator 5 price", url: FLASHFORGE_COMPARE, checked: "2026-12-06" },
  { label: "Tom's Hardware: The Best 3D Printers for Home, Workshop or Business in 2026 (updated November 23, 2026)", url: TH_BEST, checked: CHECKED },
];

const CONTENTS: GuideSection[] = [
  { id: "stages", label: "Announced is not shipping" },
  { id: "list", label: "The list" },
  { id: "details", label: "Each printer" },
  { id: "filings", label: "Filings only" },
  { id: "trend", label: "The trend" },
  { id: "wait", label: "Wait or buy now" },
];

type Row = {
  name: string;
  source: string;
  status: string;
  price: string;
  when: string;
};

const ROWS: Row[] = [
  {
    name: "Bambu Lab P3C",
    source: FABBALOO_P3C,
    status: "Announced November 24, 2026; orders open; reviewed by Tom's Hardware",
    price: "From $1,149",
    when: "No ship date published",
  },
  {
    name: "Creality K3",
    source: CREALITY_K3,
    status: "Pre-order; reviewed by Tom's Hardware",
    price: "$849 (US)",
    when: "Early January 2027 for new US orders, per the tracker",
  },
  {
    name: "QIDI Q3D",
    source: QIDI_Q3D,
    status: "Pre-order",
    price: "$599 list; $529 with deposit, per the tracker",
    when: "About three months after payment, per the tracker",
  },
  {
    name: "Prusa CORE One+ with INDX",
    source: ALL3DP_INDX,
    status: "Orders open; reviewed by Tom's Hardware",
    price: "From $1,999 assembled",
    when: "New orders ship after February 2027, per the tracker",
  },
  {
    name: "Elegoo Centauri X Ultra",
    source: ELEGOO_X_ULTRA,
    status: "Previewed at Formnext, November 2026",
    price: "Not announced",
    when: "Not announced",
  },
];

const FAQ: GuideFaq[] = [
  {
    q: "Should I wait for a 2027 printer?",
    a: "Wait if the thing you need is exactly what a new model adds, such as a heated chamber with two nozzles under $600, and you can go without a printer until it has shipped and been reviewed. Otherwise buy a current, reviewed printer. There is always a newer model a few months out.",
  },
  {
    q: "Is it safe to pre-order a 3D printer?",
    a: "A pre-order from an established maker's own store is lower risk than a crowdfunding pledge, but both mean paying before independent reviews exist, and ship dates can move. Read the refund terms first and use a payment method with buyer protection.",
  },
  {
    q: "Will current printers drop in price when new ones ship?",
    a: "Sometimes, and it cannot be predicted from here. The Bambu Lab A1 mini went from $219 to $199 on Bambu's US store between early October and December 2026, according to a third-party price tracker. Makers also raise prices, so a possible discount is a weak reason to hold off a purchase you need.",
  },
  {
    q: "What is a tool changer and why does it matter?",
    a: "A tool changer keeps a separate nozzle or whole toolhead for each filament and swaps between them. A single-nozzle color printer has to flush the old color out at every change, which wastes filament and time. Fewer flushes is the main reason new printers are moving this way.",
  },
  {
    q: "How current is this page?",
    a: "Every entry was read on December 5 or 6, 2026 and links to its source. Launch plans change quickly. If a date here has passed, check the maker's store before relying on it.",
  },
];

export default function GuidePage() {
  return (
    <GuideShell
      guide={guide}
      reviewedLabel="Published December 5, 2026 (UTC); corrected December 6, 2026; entries read December 5 and 6, 2026"
      shortAnswer={[
        "Five consumer filament printers are worth watching for early 2027. Four are announced or on pre-order: Bambu Lab P3C, Creality K3, QIDI Q3D and Elegoo's Centauri X Ultra. Prusa's INDX tool changer has been on sale since August 2026, with a wait on new orders.",
        "The common thread is more nozzles or toolheads per printer, which cuts the filament wasted on color changes. In this list that runs from $599 for the two-nozzle QIDI Q3D to about $2,000 for Prusa's tool changer.",
        "Announced is not the same as shipping, and shipping is not the same as reviewed. Three of the five have a hands-on Tom's Hardware review: the P3C, the K3 and the Prusa. The QIDI and the Elegoo do not yet.",
        "If you need a printer now, buy a current reviewed one. Waiting only pays when a new model adds the exact thing you need.",
      ]}
      contents={CONTENTS}
      faq={FAQ}
      sources={SOURCES}
      art={<GuideArt kind="release-stages" caption="The four stages a new printer goes through. Illustration." />}
      picks={<AffiliatePicks pagePath={`/guides/${SLUG}`} className="my-10" />}
      related={<RelatedContent pagePath={`/guides/${SLUG}`} className="mt-10" />}
    >
      <p>
        Every autumn the big makers announce next year&apos;s printers, many
        of them around the Formnext trade show in November, and every December
        people ask whether to buy now or wait. This page separates what has actually been announced, with a
        price and a date, from what is only a regulatory filing or a preview.
      </p>

      <h2 id="stages">Announced is not shipping</h2>
      <p>
        A new printer passes through four stages: a filing or leak, an
        announcement, a pre-order, and finally shipping units that
        independent reviewers have tested. Risk falls at each step. The
        printers below sit at different stages, and the table says which
        have been reviewed.
      </p>
      <p>
        Dates and several prices here come from{" "}
        <a href={TRACKER} rel="noopener noreferrer" target="_blank">TinkerSignal&apos;s upcoming printers tracker</a>,
        updated December 4, 2026, which cites maker stores, press releases
        and filings for each entry. Where a row says &ldquo;per the
        tracker&rdquo;, that figure was not confirmed against a second source
        for this page.
      </p>

      <h2 id="list">What is announced, with price and date</h2>
      <div className="fc-wide-table overflow-x-auto rounded-xl border">
        <table className="min-w-[42rem]">
          <caption className="sr-only">Upcoming 3D printers with status, price and expected shipping</caption>
          <thead>
            <tr>
              <th>Printer and source</th>
              <th>Status</th>
              <th>Price</th>
              <th>Expected</th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map((row) => (
              <tr key={row.name}>
                <td>
                  <a href={row.source} rel="noopener noreferrer" target="_blank" className="font-medium underline underline-offset-4">
                    {row.name}
                  </a>
                </td>
                <td>{row.status}</td>
                <td>{row.price}</td>
                <td>{row.when}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 id="details">What each one is</h2>
      <p>
        <strong>Bambu Lab P3C.</strong>{" "}A smaller sibling to the H3C tool
        changer.{" "}
        <a href={BAMBU_P3C} rel="noopener noreferrer" target="_blank">Bambu Lab&apos;s launch post</a>{" "}
        lists $1,149 with five tools, $1,299 with seven, and $1,319 with a
        2.85 mm tool for flexible filament. Those are the prices after
        December 3, 2026; the two larger bundles were $30 and $20 cheaper
        during the launch week. The build volume is 256 × 256 × 260 mm.
        Compared with the H3C, the chamber is not actively heated.{" "}
        <a href={TH_P3C} rel="noopener noreferrer" target="_blank">Tom&apos;s Hardware&apos;s hands-on review</a>{" "}
        (November 24, 2026) concludes that &ldquo;if you want an upgradable
        tool changer on a more manageable budget, the P3C is a great place to
        start&rdquo;, and lists three drawbacks: it is really tall, loading
        filament is tedious and changing tools is a pain.{" "}
        <a href={FABBALOO_P3C} rel="noopener noreferrer" target="_blank">Fabbaloo</a>{" "}
        recommends ordering the configuration you want up front, because
        adding tools later was difficult on the H3C.
      </p>
      <p>
        <strong>Creality K3.</strong>{" "}Four nozzles that swap in about five
        seconds, in a 260 mm cube, at $849 in the US. Those details come from{" "}
        <a href={CREALITY_K3} rel="noopener noreferrer" target="_blank">an article sponsored by Creality</a>,
        and its speed and waste figures are from Creality&apos;s internal
        testing.{" "}
        <a href={TH_K3} rel="noopener noreferrer" target="_blank">Tom&apos;s Hardware has since tested one</a>{" "}
        and called it &ldquo;a solid entry into the swelling tool changer
        market&rdquo;. Its listed drawbacks are only four colors, noise, a top
        cover and flexible-filament kit that were not available at launch, and
        spool holders that are &ldquo;too large for many 3rd party
        spools&rdquo;. Check that the filament brand you use fits before
        ordering. Creality expected European availability in December 2026.
      </p>
      <p>
        <strong>QIDI Q3D.</strong>{" "}A dual-nozzle printer with a chamber
        heated to 70 °C and a 350 °C main hotend, shown at Formnext and
        open for pre-order on QIDI&apos;s store. The{" "}
        <a href={QIDI_Q3D} rel="noopener noreferrer" target="_blank">launch report</a>{" "}
        gave no build volume or ship date.
      </p>
      <p>
        <strong>Prusa CORE One+ with INDX.</strong>{" "}Already orderable and
        already reviewed: the{" "}
        <a href={TH_INDX} rel="noopener noreferrer" target="_blank">Tom&apos;s Hardware reviewer</a>{" "}
        wrote that it &ldquo;was faster and less wasteful than any other
        toolchanger in the workshop&rdquo;. It is on this list because of
        the wait. All3DP reported assembled units from $1,999 with four tools
        and $2,249 with eight.
      </p>
      <p>
        <strong>Elegoo Centauri X Ultra.</strong>{" "}A four-toolhead printer
        previewed at Formnext. According to{" "}
        <a href={ELEGOO_X_ULTRA} rel="noopener noreferrer" target="_blank">Makers101&apos;s report</a>,
        Elegoo&apos;s announcement gave no price, build volume or launch
        date. Elegoo&apos;s current budget printers sell for around $300, so
        this is the one to watch if you want a tool changer at a low price,
        but nothing is promised yet.
      </p>

      <h2 id="filings">Seen only in filings</h2>
      <p>
        The same tracker lists a Bambu Lab &ldquo;X2D Pro&rdquo; and a
        Snapmaker &ldquo;U1A&rdquo; that appear only in US FCC filings, dated
        September 11 and November 30, 2026. A filing shows that a product
        with that name exists on paper. It says nothing about price, features
        or whether it will be sold. Do not plan a purchase around either.
      </p>

      <h2 id="trend">The trend: more nozzles, less waste</h2>
      <p>
        Nearly everything on this list adds nozzles or toolheads. The reason
        is waste. A single-nozzle color printer flushes the old color at
        every change, and on a small multi-color model the flushed filament
        can outweigh the part. A printer with a tool per color skips most of
        that.
      </p>
      <p>
        Tool changers you can buy and read reviews of today already cost less
        than most of this list. The Flashforge Creator 5 was $699 when
        reviewed and{" "}
        <a href={FLASHFORGE_COMPARE} rel="noopener noreferrer" target="_blank">Flashforge&apos;s own site</a>{" "}
        advertised it from $499 in a sale ending December 25, 2026. The
        Snapmaker U1 was $699 on sale when checked. They are in the{" "}
        <Link href="/guides/which-3d-printer-to-buy">printer buying guide</Link>.
      </p>
      <ToolCallout slug="ams-purge-waste-calculator">
        Already print in color? Enter the flush and tower grams from a recent
        project to see what your current printer throws away, and what a
        tool changer could save you.
      </ToolCallout>

      <h2 id="wait">Wait or buy now?</h2>
      <ul>
        <li>
          <strong>Buy now</strong>{" "}if you have no printer and want to start.
          A reviewed $200 to $320 printer today beats a better one in four
          months. You can sell or keep it as a second machine later.
        </li>
        <li>
          <strong>Wait</strong>{" "}if you already own a working printer and the
          new model fixes a real cost for you, such as heavy purge waste.
          Then wait for reviews, not just for shipping.
        </li>
        <li>
          <strong>Be careful with crowdfunding.</strong>{" "}Several lesser-known
          printers on the tracker are Kickstarter campaigns. The tracker
          itself notes that crowdfunding ship dates often slip.
        </li>
      </ul>
      <p>
        If you are cutting purge waste on the printer you already have, the{" "}
        <Link href="/guides/reduce-ams-purge-waste">purge waste guide</Link>{" "}
        lists seven changes, starting with the ones that cost nothing.
      </p>
    </GuideShell>
  );
}
