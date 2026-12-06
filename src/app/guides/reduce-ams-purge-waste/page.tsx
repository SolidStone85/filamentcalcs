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

const SLUG = "reduce-ams-purge-waste";
const guide = getGuide(SLUG)!;
const CHECKED = "2026-12-05";

export const metadata = beginnerGuideMetadata(SLUG);

const BAMBU_REDUCE = "https://wiki.bambulab.com/en/software/bambu-studio/reduce-wasting-during-filament-change";
const PURGE_THREAD = "https://forum.bambulab.com/t/excessive-purging-on-a1-and-other-models/217048";
const MULTIPLIER_THREAD = "https://forum.bambulab.com/t/the-new-purge-reduction/74912";

const SOURCES: Source[] = [
  { label: "Bambu Lab Wiki: Reduce wasting during filament change", url: BAMBU_REDUCE, checked: CHECKED },
  { label: "Bambu Lab Community Forum: Excessive Purging on A1 (and other models)", url: PURGE_THREAD, checked: CHECKED },
  { label: "Bambu Lab Community Forum: The new purge reduction", url: MULTIPLIER_THREAD, checked: CHECKED },
];

const CONTENTS: GuideSection[] = [
  { id: "1-more-copies", label: "1. More copies" },
  { id: "2-fewer-changes", label: "2. Fewer changes" },
  { id: "3-into-infill", label: "3. Into infill" },
  { id: "4-into-supports", label: "4. Into supports" },
  { id: "5-spare-object", label: "5. Spare object" },
  { id: "6-flushing-volumes", label: "6. Flushing volumes" },
  { id: "7-weigh-it", label: "7. Weigh it" },
  { id: "when-to-skip-color", label: "When to skip color" },
];

const FAQ: GuideFaq[] = [
  {
    q: "Can I turn purging off completely?",
    a: "Not on a printer that feeds every color through one nozzle. The old color has to be pushed out before the new one prints cleanly. What you can do is send that transition filament somewhere useful, such as infill, supports or a spare object, and make fewer changes.",
  },
  {
    q: "Is going from a light color to a dark one cheaper than dark to light?",
    a: "Yes. Bambu Lab's wiki says the flushing volume required from a black to a white filament is several times the amount from white to black. A dark color hides traces of a light one far better than the reverse.",
  },
  {
    q: "Should I copy a flushing multiplier from a forum post?",
    a: "Treat it as a starting point to test, not a setting to trust. The same forum user who ran 0.4 for months later saw color bleed at 0.5 with a different pair of filaments. Test your own color pairs on a small part first.",
  },
  {
    q: "Does the prime tower count as waste?",
    a: "Yes. It is printed and then thrown away, so it belongs in the total with the flushed filament. The AMS Purge Waste Calculator has separate fields for flush and tower so both are counted.",
  },
];

export default function GuidePage() {
  return (
    <GuideShell
      guide={guide}
      reviewedLabel="Published December 5, 2026 (UTC)"
      shortAnswer={[
        "Purge waste follows the number of filament changes, not the size of the model. Fewer changes is the biggest saving.",
        "Print several copies on one plate. They share the same changes, so the waste per part drops.",
        "Send the transition filament into infill, supports or a spare object instead of the waste chute.",
        "Lower flushing volumes last, in small steps, and test each color pair. Then weigh the real waste, because the slicer's estimate can be off.",
      ]}
      contents={CONTENTS}
      faq={FAQ}
      sources={SOURCES}
      art={<GuideArt kind="purge" caption="Clearing a dark color before a light one takes the most filament. Illustration, not to scale." />}
      picks={<AffiliatePicks pagePath={`/guides/${SLUG}`} className="my-10" />}
      related={<RelatedContent pagePath={`/guides/${SLUG}`} className="mt-10" />}
    >
      <p>
        On a single-nozzle multi-color printer, every color change pushes
        the old filament out before the new one prints. That flushed plastic
        is the pile behind the printer. On a small model with hundreds of
        changes it can weigh more than the part. The seven changes below are
        ordered from least effort to most, and the first two cost nothing in
        print quality.
      </p>

      <ForumVoices
        voices={[
          {
            quote: "I first observed this issue when I was printing a plate with 209 swaps, and a calculated flush of 16.69g.",
            who: "KITTYx",
            where: "Bambu Lab Community Forum",
            when: "December 2025",
            url: PURGE_THREAD,
          },
          {
            quote: "The poop bucket seemed to be much more than that, and it weighed 44g.",
            who: "KITTYx, in the same post",
            where: "Bambu Lab Community Forum",
            when: "December 2025",
            url: PURGE_THREAD,
          },
        ]}
      />

      <h2 id="1-more-copies">1. Print more copies on one plate</h2>
      <p>
        When the printer works layer by layer across the whole plate, a
        filament change serves every part on that layer. Four copies of a
        keychain need the same number of changes as one. The total flush
        stays about the same and the waste per part falls to a quarter. If
        you will ever want a second copy, print it now.
      </p>

      <h2 id="2-fewer-changes">2. Make fewer changes</h2>
      <p>
        The count that matters is changes, which the slicer shows after
        slicing. It grows with every layer that contains more than one
        color. Three ways to bring it down:
      </p>
      <ul>
        <li>
          Arrange the design so colors change with height. A color that
          starts at one layer and continues upward costs a single change. The
          same color dotted across every layer costs one change per layer.
        </li>
        <li>
          Drop colors that appear in only a few spots. Paint or a marker
          after printing can be cheaper than a fourth filament.
        </li>
        <li>
          Print single-color pieces separately and assemble them. This takes
          design work, and it removes the changes entirely.
        </li>
      </ul>

      <h2 id="3-into-infill">3. Flush into the infill</h2>
      <p>
        Bambu Lab&apos;s{" "}
        <a href={BAMBU_REDUCE} rel="noopener noreferrer" target="_blank">waste reduction page</a>{" "}
        explains the idea: most of the time, the inside of a model is not
        visible and can be printed with transition extrusions. The mixed
        color ends up hidden inside the part instead of in the chute.
      </p>
      <p>
        The same page says this is not recommended when an object is printed
        with a transparent filament, because the mixed color shows through.
        Thin walls in light colors deserve a test print for the same reason.
      </p>

      <h2 id="4-into-supports">4. Flush into the supports</h2>
      <p>
        Supports get thrown away anyway, so Bambu Lab lets the slicer print
        them with transition filament. The wiki notes this option will not
        take effect unless the prime tower is enabled. It only helps on
        models that need supports in the first place.
      </p>

      <h2 id="5-spare-object">5. Flush into a spare object</h2>
      <p>
        You can also name an object on the plate to take the transition
        filament. It comes out in mixed, streaky colors, so choose something
        where that does not matter: a storage bin, a spool clip, a test
        piece. This also needs the prime tower enabled. It turns waste into a
        part, as long as it is a part you would have printed anyway.
      </p>

      <h2 id="6-flushing-volumes">6. Lower flushing volumes, carefully</h2>
      <p>
        The slicer sets a flush amount for each pair of colors, and a
        multiplier scales them all. Bambu Lab&apos;s wiki gives the reason the
        pairs differ: the flushing volume required from a black to a white
        filament is several times the amount from white to black.
      </p>
      <p>
        Lowering the multiplier saves filament until colors start to bleed.
        One long-running{" "}
        <a href={MULTIPLIER_THREAD} rel="noopener noreferrer" target="_blank">forum thread</a>{" "}
        shows both halves. Its author wrote in May 2024 that an earlier
        method &ldquo;worked fine with a flushing multiplier of 0.4 (saving
        60% of the waste)&rdquo; for months, and then that a newer setup
        produced bleeding between black and silk silver &ldquo;despite a
        multiplier of 0.5.&rdquo; The safe amount depends on the two
        filaments involved.
      </p>
      <p>
        Change it in small steps. Print a small two-color test with your
        worst pair, usually the darkest color followed by the lightest, and
        stop reducing when you see tinting in the first lines after a change.
      </p>

      <h2 id="7-weigh-it">7. Weigh what actually comes out</h2>
      <p>
        The slicer&apos;s flush figure is an estimate. The forum post quoted
        above measured 44 g in the bucket against a calculated 16.69 g over
        209 changes. In a later test, the same user reported that one
        retraction setting roughly doubled their waste, 12.65 g against
        6.77 g. That is one person&apos;s result on one printer, and it is a
        good reason to weigh your own.
      </p>
      <p>
        Empty the waste bin, run a multi-color print, and put the pile on a
        gram scale. Compare it with the slicer&apos;s number. If they differ a
        lot, use the measured figure when you cost a job, and test one
        setting at a time to see what moves it.
      </p>
      <ToolCallout slug="ams-purge-waste-calculator">
        Enter the slicer&apos;s model, support, flush and tower grams to see
        what share of the filament is thrown away and what it costs.
      </ToolCallout>

      <h2 id="when-to-skip-color">When multi-color is not worth it</h2>
      <p>
        Some prints will always be wasteful: small, many colors, changes on
        every layer. That can still be fine for a gift or a product with the
        margin to carry it. It is a poor fit for a low-price item you sell
        in volume. The{" "}
        <Link href="/guides/multi-color-printing-ams-worth-it">multi-color cost guide</Link>{" "}
        works through when the extra filament pays for itself.
      </p>
    </GuideShell>
  );
}
