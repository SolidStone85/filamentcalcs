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

const SLUG = "gifts-for-3d-printing-hobbyists";
const guide = getGuide(SLUG)!;
const CHECKED = "2026-12-05";

export const metadata = beginnerGuideMetadata(SLUG);

const TH_GIFTS = "https://www.tomshardware.com/3d-printing/3d-printing-holiday-gift-guide-what-to-buy-for-makers-in-2025";
const FORUM_MUST_HAVES = "https://forum.bambulab.com/t/x1c-new-user-must-haves/68149";
const FORUM_A1_MINI = "https://forum.bambulab.com/t/essential-accessories-for-a-first-time-a1-mini-user/253939";
const PRUSA_TOOLS = "https://forum.prusa3d.com/forum/english-forum-general-discussion-announcements-and-releases/tools-what-do-you-recommend/";

const SOURCES: Source[] = [
  { label: "Tom's Hardware: 3D Printing Holiday Gift Guide (Denise Bertacchi, December 9, 2025)", url: TH_GIFTS, checked: CHECKED },
  { label: "Bambu Lab Community Forum: X1C new user must haves", url: FORUM_MUST_HAVES, checked: CHECKED },
  { label: "Bambu Lab Community Forum: Essential accessories for a first time A1 mini user?", url: FORUM_A1_MINI, checked: CHECKED },
  { label: "Prusa Forum: Tools: What do you recommend?", url: PRUSA_TOOLS, checked: CHECKED },
];

const CONTENTS: GuideSection[] = [
  { id: "first", label: "Three things to find out" },
  { id: "small", label: "Small gifts" },
  { id: "medium", label: "Medium gifts" },
  { id: "larger", label: "Larger gifts" },
  { id: "filament", label: "Giving filament" },
  { id: "skip", label: "What to skip" },
];

type Gift = {
  name: string;
  why: string;
  check: string;
  amazon: string;
};

const SMALL: Gift[] = [
  {
    name: "Flush cutters",
    why: "Trim filament ends cleanly and snip supports close to the part.",
    check: "Nothing. They suit every printer.",
    amazon: "flush cutters precision side cutters",
  },
  {
    name: "Deburring tool",
    why: "A swivel blade that scrapes the flared bottom edge and brim remains off a print.",
    check: "Nothing. Spare blades are a nice extra.",
    amazon: "deburring tool with spare blades",
  },
  {
    name: "Color-indicating silica gel",
    why: "Keeps stored filament dry. The beads change color when they need drying out.",
    check: "Nothing. Tom's Hardware listed Dry & Dry packets at $8.99.",
    amazon: "indicating silica gel packets rechargeable",
  },
  {
    name: "Glue made for printed plastic",
    why: "Bonds printed parts by partly melting them. Tom's Hardware listed 3D Gloop from $14.99.",
    check: "The material they print. Formulas differ for PLA, PETG and ABS or ASA.",
    amazon: "3D Gloop PLA",
  },
];

const MEDIUM: Gift[] = [
  {
    name: "Digital calipers",
    why: "Measures a part to a fraction of a millimeter, which is how printed parts are made to fit real objects.",
    check: "Whether they already own a pair.",
    amazon: "6 inch digital calipers stainless steel",
  },
  {
    name: "Digital scale",
    why: "Weighing a spool tells them how much filament is left before a long print.",
    check: "Capacity above 1.5 kg, so a full spool fits.",
    amazon: "digital kitchen scale 5kg 1g",
  },
  {
    name: "Vacuum storage bags with a pump",
    why: "Reusable bags sized for 1 kg spools. Tom's Hardware listed an EIBOS set with a USB pump at $38.99.",
    check: "Nothing. Filament storage is always short.",
    amazon: "filament vacuum storage bags pump",
  },
  {
    name: "Nozzle maintenance kit",
    why: "Wrenches, cleaning tools and cleaning filament in one box. Tom's Hardware listed a Wham Bam kit at $17 and describes it as brand-agnostic.",
    check: "Nothing for a general kit. Do not buy spare nozzles on a guess.",
    amazon: "Wham Bam nozzle maintenance kit",
  },
];

const LARGER: Gift[] = [
  {
    name: "Filament dryer",
    why: "Damp filament strings and pops. A dryer fixes that and doubles as storage. Tom's Hardware listed a Polymaker dryer with a storage box at $63.99.",
    check: "Whether they already have one, and the materials they print. Many dryers top out at 70 °C.",
    amazon: "filament dryer box",
  },
  {
    name: "Heat-set insert press",
    why: "Presses brass threaded inserts into prints so parts can be bolted together. Tom's Hardware listed a Mintion kit with an iron, stand and 30 inserts at $56.99.",
    check: "Best for someone who designs or builds functional parts.",
    amazon: "heat set insert press kit",
  },
  {
    name: "Filament connector",
    why: "Joins the end of one spool to the start of the next, so leftovers get used. Tom's Hardware listed a Sunlu unit at $42.99.",
    check: "Useful for anyone with a shelf of nearly empty spools.",
    amazon: "Sunlu filament connector",
  },
  {
    name: "Plug-in power meter",
    why: "Shows what a print really costs in electricity, which matters to anyone selling prints.",
    check: "Their outlet type and voltage.",
    amazon: "plug in power meter kWh",
  },
];

function GiftTable({ gifts, caption }: { gifts: Gift[]; caption: string }) {
  return (
    <div className="fc-wide-table overflow-x-auto rounded-xl border">
      <table className="min-w-[42rem]">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr>
            <th>Gift</th>
            <th>Why it helps</th>
            <th>Check first</th>
            <th>Amazon</th>
          </tr>
        </thead>
        <tbody>
          {gifts.map((gift) => (
            <tr key={gift.name}>
              <td className="font-medium">{gift.name}</td>
              <td>{gift.why}</td>
              <td>{gift.check}</td>
              <td><AmazonLink search={gift.amazon} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const FAQ: GuideFaq[] = [
  {
    q: "What is a safe gift if I know nothing about their printer?",
    a: "Hand tools and dry storage. Flush cutters, a deburring tool, digital calipers, a scale and silica gel work with every filament printer and every material, and a spare is still useful if they already own one.",
  },
  {
    q: "Is filament a good gift?",
    a: "Yes, if you check two things: the diameter, which is 1.75 mm for nearly all current hobby printers, and the material they normally print. Plain PLA in a color they do not have is the safe choice.",
  },
  {
    q: "Should I buy a build plate or nozzles as a gift?",
    a: "Only if you know the exact printer model. Plates and nozzles are made for specific machines, and the wrong one cannot be used. A second plate for the right model is a gift owners do recommend.",
  },
  {
    q: "What about giving a 3D printer itself?",
    a: "A printer is a bigger decision about space, noise and what the person wants to make. The printer buying guide on this site sorts current models into three budgets, starting around $200.",
  },
  {
    q: "Are the prices on this page current?",
    a: "The dollar figures are the prices Tom's Hardware listed in its December 9, 2025 gift guide. They show roughly what each kind of gift costs. Check the listing for today's price.",
  },
];

export default function GuidePage() {
  return (
    <GuideShell
      guide={guide}
      reviewedLabel="Published December 5, 2026 (UTC); dollar figures are the prices Tom's Hardware listed in December 2025"
      shortAnswer={[
        "Safest gifts: hand tools and dry storage. Flush cutters, a deburring tool, calipers, a scale and silica gel work with every filament printer.",
        "Before buying anything that touches the printer, find out the exact model. Plates, nozzles and color units only fit the machine they were made for.",
        "Filament is welcome if it is 1.75 mm and a material they already print. Plain PLA in a new color is the safe pick.",
        "Bigger gifts that get used: a filament dryer, a heat-set insert press, or a power meter for someone who sells prints.",
      ]}
      contents={CONTENTS}
      faq={FAQ}
      sources={SOURCES}
      art={<GuideArt kind="gift-sizes" caption="Gift ideas in three sizes. Illustration." />}
      picks={<AffiliatePicks pagePath={`/guides/${SLUG}`} className="my-10" />}
      related={<RelatedContent pagePath={`/guides/${SLUG}`} className="mt-10" />}
    >
      <p>
        Buying for someone with a 3D printer is tricky because so much of the
        hobby is specific to one machine. The gifts that land are the ones
        that work with any printer: tools for cleaning up prints, ways to
        keep filament dry and things that measure.
      </p>

      <ForumVoices
        title="What owners say they use"
        voices={[
          {
            quote: "Flush cutters, hobby knives (Xacto), needle nose pliers, small files will all help.",
            who: "lkraus, answering a new owner",
            where: "Bambu Lab Community Forum",
            when: "April 2024",
            url: FORUM_MUST_HAVES,
          },
          {
            quote: "It lets you continue printing while you wait for the earlier print to cool.",
            who: "dirkhaun, on why a second build plate is worth having",
            where: "Bambu Lab Community Forum",
            when: "May 2026",
            url: FORUM_A1_MINI,
          },
        ]}
      />

      <h2 id="first">Three things to find out first</h2>
      <ol>
        <li>
          <strong>The printer&apos;s make and model.</strong>{" "}It is usually
          printed on the machine. You need it for anything that attaches to
          the printer.
        </li>
        <li>
          <strong>The filament they use.</strong>{" "}Look at a spool label for
          the material, such as PLA or PETG, and the diameter, almost always
          1.75 mm.
        </li>
        <li>
          <strong>What they make.</strong>{" "}Someone printing figures wants
          colors. Someone printing brackets and repairs wants measuring tools
          and inserts.
        </li>
      </ol>
      <p>
        If you cannot find out any of these without spoiling the surprise,
        stay in the first table.
      </p>

      <h2 id="small">Small gifts that suit every printer</h2>
      <GiftTable gifts={SMALL} caption="Small gifts for 3D printing hobbyists" />
      <AmazonLinkNote />
      <p>
        Cutting and cleanup tools come up in nearly every &ldquo;what should
        I buy&rdquo; thread. Most printers ship with a few basic tools, and a sharper
        pair of cutters or a proper deburring tool is the kind of upgrade
        people rarely buy for themselves.
      </p>

      <h2 id="medium">Medium gifts: measuring and storing</h2>
      <GiftTable gifts={MEDIUM} caption="Medium gifts for 3D printing hobbyists" />
      <AmazonLinkNote short />
      <p>
        On the{" "}
        <a href={PRUSA_TOOLS} rel="noopener noreferrer" target="_blank">Prusa forum</a>,
        the owner who started a tools thread in June 2020 wrote that
        &ldquo;nothing is as useful for a 3d designer and printer fanatic as
        a pair of digital calipers&rdquo;. A scale is
        nearly as useful, because weighing a spool is the only reliable way
        to know how much is left on it.
      </p>
      <ToolCallout slug="remaining-spool-calculator">
        This is what the scale is for: weigh the spool, pick the maker and
        see the grams left before starting a long print.
      </ToolCallout>

      <h2 id="larger">Larger gifts</h2>
      <GiftTable gifts={LARGER} caption="Larger gifts for 3D printing hobbyists" />
      <AmazonLinkNote short />
      <p>
        A dryer is the most broadly useful of these. Check the temperature it
        reaches against the materials they print; the{" "}
        <Link href="/guides/how-to-dry-filament">drying guide</Link> lists
        maker settings. A power meter pairs with the{" "}
        <Link href="/tools/electricity-cost-calculator">electricity cost calculator</Link>{" "}
        for anyone pricing prints to sell.
      </p>

      <h2 id="filament">Giving filament</h2>
      <p>
        Filament always gets used. Match the diameter and the material they
        already print, and choose a color or finish they would not buy for
        themselves: silk, matte or a gradient. Two spools of plain PLA is a
        generous gift for less than the price of a dryer. The{" "}
        <Link href="/guides/cheap-vs-premium-filament">filament buying guide</Link>{" "}
        names spools that reviewers rate at each price.
      </p>
      <ToolCallout slug="filament-cost-calculator" query="g=50&p=18&w=0&pm=kg">
        Curious how far a spool goes? A 1 kg spool makes about twenty 50 g
        prints. Enter a weight and a price to see the cost of each.
      </ToolCallout>

      <h2 id="skip">What to skip</h2>
      <ul>
        <li>
          <strong>Nozzles, build plates and color units bought on a guess.</strong>{" "}
          They are made for specific models. Buy them only when you know the
          exact printer.
        </li>
        <li>
          <strong>Resin or resin tools for a filament printer.</strong>{" "}Resin
          printers are a different kind of machine, and the supplies do not
          cross over.
        </li>
        <li>
          <strong>Exotic filament for a beginner.</strong>{" "}Carbon-fiber or
          glass-filled filament needs a hardened nozzle, and nylon needs
          careful drying. Plain PLA is the
          friendlier choice.
        </li>
      </ul>
      <p>
        If nothing here fits, a gift card for the store of the company that
        made their printer lets them pick the exact part they have been
        putting off.
      </p>
    </GuideShell>
  );
}
