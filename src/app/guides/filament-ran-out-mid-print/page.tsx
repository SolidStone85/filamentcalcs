import Link from "next/link";

import { AffiliatePicks } from "@/components/shared/AffiliatePicks";
import { ForumVoices } from "@/components/shared/ForumVoices";
import { GuideArt } from "@/components/shared/GuideArt";
import { GuideShell, type GuideFaq, type GuideSection } from "@/components/shared/GuideShell";
import { RelatedContent } from "@/components/shared/RelatedContent";
import { ToolCallout } from "@/components/shared/ToolCallout";
import { beginnerGuideMetadata } from "@/lib/beginnerGuides";
import { getGuide } from "@/lib/guides";
import type { Source } from "@/lib/reference";

const SLUG = "filament-ran-out-mid-print";
const guide = getGuide(SLUG)!;
const CHECKED = "2026-12-05";

export const metadata = beginnerGuideMetadata(SLUG);

const POLYMAKER_RUNOUT = "https://wiki.polymaker.com/printing-tips/common-printing-issues/running-out-of-filament";
const PRUSA_RUNOUT = "https://help.prusa3d.com/article/filament-runout-31829-core-one-17829-xl-26829-mk4s-13829-mk4-27829-mk3-9s-21829-mk3-9-28829-mk3-5s-23829-mk3-5-12829-mini_916077";
const BAMBU_AMS = "https://wiki.bambulab.com/en/ams/manual/ams-function-introduction";
const PRUSA_THREAD = "https://forum.prusa3d.com/forum/prusa-core-one-general-discussion-announcements-and-releases/silly-question-re-remaining-filament-on-roll-before-printing/";

const SOURCES: Source[] = [
  { label: "Polymaker Wiki: Running out of filament", url: POLYMAKER_RUNOUT, checked: CHECKED },
  { label: "Prusa Knowledge Base: Filament runout", url: PRUSA_RUNOUT, checked: CHECKED },
  { label: "Bambu Lab Wiki: AMS function introduction", url: BAMBU_AMS, checked: CHECKED },
  { label: "Prusa Forum: Silly question re remaining filament on roll before printing?", url: PRUSA_THREAD, checked: CHECKED },
];

const CONTENTS: GuideSection[] = [
  { id: "what-the-printer-does", label: "What the printer does" },
  { id: "if-it-just-happened", label: "If it just happened" },
  { id: "check-before-a-long-print", label: "Check before a long print" },
  { id: "when-the-spool-is-short", label: "When the spool is short" },
  { id: "a-simple-habit", label: "A simple habit" },
];

const FAQ: GuideFaq[] = [
  {
    q: "Will my printer stop by itself when the filament runs out?",
    a: "Only if it has a working filament runout sensor and the sensor is switched on. Prusa describes its printers pausing and waiting for new filament. Polymaker notes that many printers now include a sensor and that one can be added to others. Check your own printer's manual before you rely on it.",
  },
  {
    q: "Can I swap to a different color when the spool runs out?",
    a: "Yes, if the material is the same type and prints at the same settings. The print carries on in the new color from that layer, which can look deliberate or can look like a mistake. Automatic switching on a Bambu Lab AMS only uses a spool with the same filament properties.",
  },
  {
    q: "How accurate is weighing a spool?",
    a: "It is as accurate as the empty spool weight you subtract. Empty spools differ by brand and by spool design, so use the maker's stated weight or weigh an empty one of the same type. Polymaker suggests a buffer of at least 20 grams to cover spool tolerances.",
  },
  {
    q: "Is it safe to use the last few meters of a spool?",
    a: "Usually, but stay near the printer. The end of the filament may be taped or bent into the spool, and tight inner coils feed less smoothly. This is another reason a small buffer is worth keeping.",
  },
];

export default function GuidePage() {
  return (
    <GuideShell
      guide={guide}
      reviewedLabel="Published December 5, 2026 (UTC)"
      shortAnswer={[
        "If the printer has a working runout sensor, it pauses and waits. Load a new spool of the same material and resume.",
        "If it has no sensor, the nozzle keeps moving with nothing coming out and the print is usually lost.",
        "Before a long print, weigh the spool, subtract the empty spool weight and compare the result with the slicer's filament estimate.",
        "Keep a buffer. Polymaker suggests at least 20 grams, because empty spool weights vary.",
      ]}
      contents={CONTENTS}
      faq={FAQ}
      sources={SOURCES}
      art={<GuideArt kind="runout" caption="The check that prevents most runouts: what the print needs against what the spool holds. Illustration." />}
      picks={<AffiliatePicks pagePath={`/guides/${SLUG}`} className="my-10" />}
      related={<RelatedContent pagePath={`/guides/${SLUG}`} className="mt-10" />}
    >
      <p>
        Running out of filament is rarely a surprise in hindsight. The spool
        looked a bit thin, the print was long, and nobody did the sum.
        Polymaker&apos;s{" "}
        <a href={POLYMAKER_RUNOUT} rel="noopener noreferrer" target="_blank">troubleshooting page</a>{" "}
        describes the worst version: assuming there is enough for a 400 gram
        print, only to run out of material 20 hours in, with just a few
        layers remaining. This guide covers what to do when it happens and
        the two-minute check that stops it happening again.
      </p>

      <ForumVoices
        voices={[
          {
            quote: "Before starting to print a 5 or 10 hour print job, how do you typically estimate if there will be enough left",
            who: "Neal",
            where: "Prusa Forum",
            when: "March 2026",
            url: PRUSA_THREAD,
          },
          {
            quote: "I'd get a second roll of filament before you even start the long print job.",
            who: "iftibashir, replying in the same thread",
            where: "Prusa Forum",
            when: "March 2026",
            url: PRUSA_THREAD,
          },
        ]}
      />

      <h2 id="what-the-printer-does">What the printer does when the spool runs out</h2>
      <p>
        It depends on one part: the filament runout sensor. Prusa&apos;s{" "}
        <a href={PRUSA_RUNOUT} rel="noopener noreferrer" target="_blank">runout article</a>{" "}
        describes the normal case on its current printers. The sensor
        triggers a pause, and the printer waits for new filament to be
        inserted. You load a fresh spool and the print continues.
      </p>
      <p>
        Without a sensor, or with the sensor switched off, the printer has no
        idea the filament is gone. It keeps running the file with an empty
        nozzle. By the time you notice, the layers that were skipped cannot be
        put back.
      </p>
      <p>
        Multi-spool systems add a third case. Bambu Lab&apos;s{" "}
        <a href={BAMBU_AMS} rel="noopener noreferrer" target="_blank">AMS page</a>{" "}
        says that with AMS Auto-Refill switched on, the AMS will switch to
        another spool with the same filament properties automatically when
        the current filament runs out. A second matching spool in the unit
        turns a runout into a non-event.
      </p>

      <h2 id="if-it-just-happened">If it has just happened</h2>
      <ol>
        <li>
          If the printer has paused, leave the print where it is. Load a
          spool of the same material, purge until the new filament flows
          cleanly, and resume.
        </li>
        <li>
          If you are changing brand or color, expect a visible line at that
          layer. Use the same material type and the same temperatures.
        </li>
        <li>
          If the printer kept moving with no filament, stop it. Whether the
          part can be rescued depends on your printer and how far it ran, and
          a restart from that height is an advanced repair, not a routine
          one. For most prints, reprinting is the honest answer.
        </li>
        <li>
          Log it as a failed print with the grams used, so the cost shows up
          in your numbers.
        </li>
      </ol>

      <h2 id="check-before-a-long-print">The check to run before every long print</h2>
      <p>
        Polymaker&apos;s method is three steps. Read the filament the print
        needs from your slicer. Weigh the spool you plan to use and subtract
        the weight of the empty spool. Then allow a buffer of at least
        20 grams to account for spool tolerances.
      </p>
      <p>
        A worked example. The scale reads 368 g. The spool is a generic
        plastic one, which this site&apos;s spool table lists at about 220 g
        empty, so roughly 148 g of filament is left. The slicer says the
        print needs 165 g. That is 17 g short before any buffer, so this
        print should not start on this spool alone.
      </p>
      <ToolCallout slug="remaining-spool-calculator" query="c=368&e=220&o=1000">
        Enter the scale reading and pick your spool brand. It subtracts the
        empty spool weight and shows the grams and percent left.
      </ToolCallout>
      <ToolCallout slug="enough-filament-calculator" query="r=148&g=165&w=0&pg=0">
        Compare what is left with what the print needs. It tells you whether
        the spool fits, is cutting it close, or falls short.
      </ToolCallout>
      <p>
        The weak point is the empty spool weight. It changes by brand and
        sometimes between spool designs from the same brand. A forum reply to
        the question above put it simply: some manufacturers list the weight
        of an empty spool in their data sheets, and with a good set of scales
        you can make a reasonable estimate. The{" "}
        <Link href="/spools">spool weight pages</Link> list the figures this
        site has sources for.
      </p>

      <h2 id="when-the-spool-is-short">When the spool is short: three options</h2>
      <h3>Plan the swap</h3>
      <p>
        If you have a second spool of the same filament, you do not need to
        avoid the runout. Polymaker describes setting a pause in the slicer:
        select the layer or height where the printer should stop, then change
        spools there. With a runout sensor you can also let the first spool
        finish and load the second when the printer asks.
      </p>
      <h3>Shrink the job</h3>
      <p>
        Fewer walls, lower infill or a smaller scale all cut the grams.
        Re-slice and compare the new estimate with what is on the spool. The{" "}
        <Link href="/guides/slicer-settings-that-waste-filament">slicer settings guide</Link>{" "}
        covers which changes save the most.
      </p>
      <h3>Use the short spool for something else</h3>
      <p>
        Put the nearly empty spool aside for small parts and start the long
        print on a full one. Write the remaining grams on the spool with a
        marker so you do not have to weigh it again.
      </p>

      <h2 id="a-simple-habit">A habit that removes the guesswork</h2>
      <p>
        One Prusa forum user&apos;s routine is to weigh each new roll and log
        it in a spreadsheet. A lighter version works too: weigh the spool
        when it comes off the printer and write the filament weight on the
        side. Bambu Lab spools with RFID tags get an automatic estimate in
        the AMS, which its wiki says is worked out from the length of
        filament fed out. The estimate relies on the tag, so for a spool
        without one the scale is still the tool.
      </p>
      <p>
        Slicer estimates and real use differ a little, and multi-color
        prints use extra filament for flushing that is easy to forget. If a
        print changes color, include the flush in the amount it needs.
      </p>
      <ToolCallout slug="ams-purge-waste-calculator">
        For multi-color prints, add up the flush and tower filament so the
        spool check uses the real total.
      </ToolCallout>
    </GuideShell>
  );
}
