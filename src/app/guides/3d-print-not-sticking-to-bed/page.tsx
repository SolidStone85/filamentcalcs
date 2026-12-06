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

const SLUG = "3d-print-not-sticking-to-bed";
const guide = getGuide(SLUG)!;
const CHECKED = "2026-12-05";

export const metadata = beginnerGuideMetadata(SLUG);

const PRUSA_FIRST_LAYER = "https://help.prusa3d.com/article/first-layer-issues_1804";
const PRUSA_SURFACE = "https://help.prusa3d.com/article/print-surface-preparation_686951";
const PRUSA_SMOOTH_SHEET = "https://help.prusa3d.com/article/smooth-steel-sheet_196550";
const BAMBU_PLATES = "https://wiki.bambulab.com/en/filament-acc/acc/plates";
const BAMBU_PETG_THREAD = "https://forum.bambulab.com/t/constant-petg-failures-on-a-new-x1c/156706";

const SOURCES: Source[] = [
  { label: "Prusa Knowledge Base: First layer issues", url: PRUSA_FIRST_LAYER, checked: CHECKED },
  { label: "Prusa Knowledge Base: Print surface preparation", url: PRUSA_SURFACE, checked: CHECKED },
  { label: "Prusa Knowledge Base: Smooth steel sheet", url: PRUSA_SMOOTH_SHEET, checked: "2026-12-06" },
  { label: "Bambu Lab Wiki: Build plates", url: BAMBU_PLATES, checked: CHECKED },
  { label: "Bambu Lab Community Forum: Constant PETG failures on a new X1C", url: BAMBU_PETG_THREAD, checked: CHECKED },
];

const CONTENTS: GuideSection[] = [
  { id: "1-clean-the-plate", label: "1. Clean the plate" },
  { id: "2-plate-and-profile", label: "2. Plate and profile" },
  { id: "3-first-layer-height", label: "3. First-layer height" },
  { id: "4-speed-and-bed-heat", label: "4. Speed and bed heat" },
  { id: "5-brim", label: "5. Brim" },
  { id: "6-glue", label: "6. Glue" },
  { id: "7-worn-surface", label: "7. Worn surface" },
  { id: "sticks-too-well", label: "Sticks too well" },
  { id: "what-it-costs", label: "What it costs" },
];

const FAQ: GuideFaq[] = [
  {
    q: "Why did my prints stop sticking when nothing changed?",
    a: "The plate usually changed. Skin oil, dust and glue build up with use. Prusa's guidance is to clean with isopropyl alcohol first and, if adhesion keeps dropping, wash the sheet with dish soap and warm water. Follow the cleaning instructions for your own plate.",
  },
  {
    q: "Should I lower the nozzle to squash the first layer harder?",
    a: "Not as a fix for poor adhesion. Prusa warns that lowering the nozzle to compensate can damage the sheet. Run the printer's own first-layer calibration, then deal with cleaning, speed and temperature.",
  },
  {
    q: "Do I need glue stick for PLA?",
    a: "It depends on the plate. Prusa says a glue stick is not needed for PLA on its sheets. Bambu Lab says its Cool Plate needs glue for PLA, while its Textured PEI plate often needs none. Check the plate maker's page for your exact plate.",
  },
  {
    q: "How do I get a print off when it is stuck?",
    a: "Wait until the plate has cooled completely, then flex a removable sheet. Prusa advises against spatulas and knives. If a material keeps bonding too hard, use the separation layer the plate maker recommends before the next print.",
  },
];

export default function GuidePage() {
  return (
    <GuideShell
      guide={guide}
      reviewedLabel="Published December 5, 2026 (UTC)"
      shortAnswer={[
        "Most first-layer failures come from the plate surface, not the printer. Clean it the way its maker says before changing any setting.",
        "Then check, in order: the plate and profile match, the first-layer height, first-layer speed and bed temperature, a brim, and only then glue.",
        "Do not push the nozzle lower to force adhesion. Prusa says that can damage the sheet.",
        "A print that sticks too well is the same problem in reverse. Let the plate cool fully and use a separation layer where the maker calls for one.",
      ]}
      contents={CONTENTS}
      faq={FAQ}
      sources={SOURCES}
      art={<GuideArt kind="first-layer" caption="A first layer needs a clean plate, the right gap and a slow start. Illustration, not a photo." />}
      picks={<AffiliatePicks pagePath={`/guides/${SLUG}`} className="my-10" />}
      related={<RelatedContent pagePath={`/guides/${SLUG}`} className="mt-10" />}
    >
      <p>
        A print that lets go of the bed is the failure almost every new owner
        meets first. It is also one of the cheapest to fix, because it usually
        shows in the first few minutes. The trap is changing five settings at
        once. Work down this list in order and stop when the first layer holds.
      </p>

      <ForumVoices
        voices={[
          {
            quote: "I have a 75% failure rate with PETG, either from first layer adhesion to spontaneous spaghetti.",
            who: "Garth",
            where: "Bambu Lab Community Forum",
            when: "March 2025",
            url: BAMBU_PETG_THREAD,
          },
          {
            quote: "Clean your build plate!",
            who: "RandomKhaos, replying in the same thread",
            where: "Bambu Lab Community Forum",
            when: "March 2025",
            url: BAMBU_PETG_THREAD,
          },
        ]}
      />

      <h2 id="1-clean-the-plate">1. Clean the plate the way its maker says</h2>
      <p>
        Fingerprints are enough to stop a first layer bonding. Prusa&apos;s{" "}
        <a href={PRUSA_SURFACE} rel="noopener noreferrer" target="_blank">surface preparation guide</a>{" "}
        says to degrease the cold sheet with isopropyl alcohol at 90% or
        stronger and an unscented paper towel, and to keep skin-care products
        away from the surface. If adhesion keeps dropping, its{" "}
        <a href={PRUSA_FIRST_LAYER} rel="noopener noreferrer" target="_blank">first layer guide</a>{" "}
        moves to dish soap and warm water, not hot, without submerging the
        sheet.
      </p>
      <p>
        Cleaning rules differ by coating. Prusa allows acetone only on its
        smooth PEI sheet, at most about once a month, and never on textured or
        satin sheets. Several owners in the{" "}
        <a href={BAMBU_PETG_THREAD} rel="noopener noreferrer" target="_blank">Bambu Lab forum thread quoted above</a>{" "}
        recommend washing a textured plate with dish soap and warm water
        between prints. Use the
        instructions for the plate you own rather than a rule from another
        brand.
      </p>

      <h2 id="2-plate-and-profile">2. Match the plate, the material and the slicer profile</h2>
      <p>
        Plates are not interchangeable. Bambu Lab&apos;s{" "}
        <a href={BAMBU_PLATES} rel="noopener noreferrer" target="_blank">build plate page</a>{" "}
        says its Cool Plate is designed for PLA and needs glue, that PETG or
        ABS on it can bubble and stick, and that its Textured PEI plate often
        holds without any adhesive. Prusa publishes a material table that
        marks each sheet and material pair as fine, needing a separation
        layer, or not to be printed at all.
      </p>
      <p>
        Check that the plate selected in your slicer is the plate on the
        printer. A profile written for one surface can set a bed temperature
        that does not suit another.
      </p>

      <h2 id="3-first-layer-height">3. Set the first-layer height with the printer&apos;s own routine</h2>
      <p>
        If the nozzle is too high, the line sits on the plate like a loose
        thread. If it is too low, little or no plastic comes out because the
        nozzle blocks its own opening. Run the calibration your printer
        provides and follow its manual. Prusa is direct about the shortcut
        many people try: lowering the nozzle to make up for poor adhesion can
        damage the sheet.
      </p>

      <h2 id="4-speed-and-bed-heat">4. Slow the first layers and check bed temperature</h2>
      <p>
        Prusa suggests reducing print speed to about 75% for the first three
        layers when adhesion is marginal, and raising the heatbed by 5 to
        10 °C for materials that do not stick well. Start from the
        temperature in the filament maker&apos;s profile and change one thing
        at a time, so you can tell which change helped.
      </p>

      <h2 id="5-brim">5. Add a brim before you add glue</h2>
      <p>
        A brim prints a flat ring around the part, which Prusa describes as
        increasing the surface area of the first layer. It suits tall thin
        parts, sharp corners and anything with a small footprint. It costs a
        little filament and a minute of cleanup, and it leaves the plate
        surface alone.
      </p>

      <h2 id="6-glue">6. Use glue for the job it actually does</h2>
      <p>
        Glue stick has two opposite uses. On some plates it helps a material
        hold. On others it is a separation layer that stops a material bonding
        so hard it damages the coating. Prusa lists a plain PVA glue stick as
        useful for nylon, PETG, PC, ABS, ASA and flexible materials, applied
        thinly to a cold sheet, and warns that skipping a required separation
        layer can damage the sheet. Bambu Lab says third-party glue is
        strongly discouraged on its Cool Plate. Check before you apply
        anything.
      </p>

      <h2 id="7-worn-surface">7. Look for a worn or damaged surface</h2>
      <p>
        If one patch of the plate never holds after cleaning, inspect it.
        Coatings wear, and a dented or bent sheet will not sit flat. Prusa
        notes that light marks do not affect adhesion, so a scuff is not a
        reason to replace a sheet. Small bubbles under a smooth PEI sheet are
        not a reason either:{" "}
        <a href={PRUSA_SMOOTH_SHEET} rel="noopener noreferrer" target="_blank">Prusa says</a>{" "}
        they usually do not affect print quality and disappear after a few
        days or weeks, sooner if you flip the sheet and stop printing in the
        same spot. A peeled coating, a bend, or a defect that keeps spoiling
        the first layer is a reason to replace it.
      </p>

      <h2 id="sticks-too-well">When the print sticks too well</h2>
      <p>
        Wait. Prusa&apos;s guidance is to remove prints only after they have
        cooled, then flex the sheet, and not to use spatulas or knives. Most
        parts release on their own as the plate contracts.
      </p>
      <p>
        If a material keeps welding itself down, treat it as a pairing
        problem. PETG on a smooth PEI sheet is the well-known case, covered in
        the{" "}
        <Link href="/guides/petg-stringing-blobs-sticking">PETG guide</Link>.
        Use the separation layer the plate maker recommends, or switch to the
        surface it recommends for that material.
      </p>

      <h2 id="what-it-costs">What a failed first layer really costs</h2>
      <p>
        A failure in the first five minutes wastes a few grams. The expensive
        failures are the ones that let go at hour ten, after most of the
        filament is down. That is why it is worth watching the first layer
        finish before you walk away, and why a recorded failure rate is more
        useful than a feeling.
      </p>
      <ToolCallout slug="failure-rate-calculator">
        Log attempts and failures for a month. You will see whether cleaning
        the plate changed anything, and how much filament failed prints used.
      </ToolCallout>
    </GuideShell>
  );
}
