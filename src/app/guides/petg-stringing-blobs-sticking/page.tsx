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

const SLUG = "petg-stringing-blobs-sticking";
const guide = getGuide(SLUG)!;
const CHECKED = "2026-12-05";

export const metadata = beginnerGuideMetadata(SLUG);

const PRUSA_PETG = "https://help.prusa3d.com/article/petg_2059";
const PRUSA_STRINGING = "https://help.prusa3d.com/article/stringing-and-oozing_1805";
const BAMBU_DRY = "https://wiki.bambulab.com/en/filament-acc/filament/dry-filament";
const BAMBU_PLATES = "https://wiki.bambulab.com/en/filament-acc/acc/plates";
const BAMBU_RETRACTION = "https://wiki.bambulab.com/en/software/bambu-studio/parameter/retraction";
const BAMBU_FAILURES_THREAD = "https://forum.bambulab.com/t/constant-petg-failures-on-a-new-x1c/156706";
const BAMBU_STICK_THREAD = "https://forum.bambulab.com/t/bambu-petg-s-stick-to-plate-too-well-and-leave-residue/101563";

const SOURCES: Source[] = [
  { label: "Prusa Knowledge Base: PETG", url: PRUSA_PETG, checked: CHECKED },
  { label: "Prusa Knowledge Base: Stringing and oozing", url: PRUSA_STRINGING, checked: CHECKED },
  { label: "Bambu Lab Wiki: Filament drying", url: BAMBU_DRY, checked: CHECKED },
  { label: "Bambu Lab Wiki: Build plates", url: BAMBU_PLATES, checked: CHECKED },
  { label: "Bambu Lab Wiki: Retraction settings in Bambu Studio", url: BAMBU_RETRACTION, checked: CHECKED },
  { label: "Bambu Lab Community Forum: Constant PETG failures on a new X1C", url: BAMBU_FAILURES_THREAD, checked: CHECKED },
  { label: "Bambu Lab Community Forum: Bambu PETG(s) stick to plate too well and leave residue", url: BAMBU_STICK_THREAD, checked: CHECKED },
];

const CONTENTS: GuideSection[] = [
  { id: "1-dry-the-spool", label: "1. Dry the spool" },
  { id: "2-nozzle-temperature", label: "2. Nozzle temperature" },
  { id: "3-retraction", label: "3. Retraction" },
  { id: "4-fan", label: "4. Fan" },
  { id: "5-blobs", label: "5. Blobs" },
  { id: "6-sticks-too-hard", label: "6. Sticks too hard" },
  { id: "7-will-not-stick", label: "7. Will not stick" },
  { id: "is-petg-worth-it", label: "Is PETG worth it?" },
];

const FAQ: GuideFaq[] = [
  {
    q: "Does PETG need to be dried if the spool is new?",
    a: "It can. A sealed bag is not proof of a dry spool, and forum users report new PETG that printed badly until it was dried. If a new spool strings heavily on a profile that normally works, dry it at the maker's stated temperature and time before changing settings.",
  },
  {
    q: "What temperature should I print PETG at?",
    a: "Start with the temperature range printed on the spool or in the maker's slicer profile. As one manufacturer example, Prusa recommends 230 °C for the first layer and 240 °C after that for its PETG, with the bed at 85 to 90 °C. Other brands and printers differ.",
  },
  {
    q: "Why does PETG stick so hard to a smooth PEI sheet?",
    a: "PETG bonds strongly to smooth PEI. Prusa tells users not to print PETG on its smooth PEI sheet because adhesion may be too strong, and to apply glue stick as a separation layer if they use it anyway. A textured or satin sheet is its recommended surface.",
  },
  {
    q: "Can I remove PETG strings after printing?",
    a: "Yes. Fine strings pull or brush off. Prusa suggests a heat gun at around 200 °C aimed at the strings for one or two seconds. Keep it moving, because the same heat will soften thin parts of the print.",
  },
];

export default function GuidePage() {
  return (
    <GuideShell
      guide={guide}
      reviewedLabel="Published December 5, 2026 (UTC)"
      shortAnswer={[
        "Dry the spool first. Damp filament causes stringing that no retraction setting will fix, and a new spool is not always a dry one.",
        "Then lower the nozzle temperature in small steps and check retraction against your printer's own profile.",
        "Keep the part-cooling fan on for PETG unless you need maximum strength. Prusa says cooling keeps detail and prevents stringing and oozing.",
        "If the print welds itself to the plate, change the surface or add a separation layer. Do not pry it off a warm plate.",
      ]}
      contents={CONTENTS}
      faq={FAQ}
      sources={SOURCES}
      art={<GuideArt kind="petg" caption="Strings and blobs form on travel moves between parts. Illustration, not a photo." />}
      picks={<AffiliatePicks pagePath={`/guides/${SLUG}`} className="my-10" />}
      related={<RelatedContent pagePath={`/guides/${SLUG}`} className="mt-10" />}
    >
      <p>
        PETG is tougher than PLA and handles more heat, which is why it is the
        usual second material people buy. It is also where a lot of people
        hit their first run of ugly prints. Prusa&apos;s own{" "}
        <a href={PRUSA_PETG} rel="noopener noreferrer" target="_blank">PETG page</a>{" "}
        lists the trade-offs plainly: possibility of stringing, poor bridging
        and overhangs, and a strong bond to the print surface. None of that
        means your printer is broken. Work through the causes in this order.
      </p>

      <ForumVoices
        voices={[
          {
            quote: "Do not trust that your filament is dry when you receive it.",
            who: "Marvelicious",
            where: "Bambu Lab Community Forum",
            when: "March 2025",
            url: BAMBU_FAILURES_THREAD,
          },
          {
            quote: "It doesn’t just pop off like PLA or ABS once the plate is cooled.",
            who: "colonel0000, on PETG and a textured PEI plate",
            where: "Bambu Lab Community Forum",
            when: "September 2024",
            url: BAMBU_STICK_THREAD,
          },
        ]}
      />

      <h2 id="1-dry-the-spool">1. Dry the spool before you touch a setting</h2>
      <p>
        Bambu Lab&apos;s{" "}
        <a href={BAMBU_DRY} rel="noopener noreferrer" target="_blank">drying page</a>{" "}
        lists what damp filament does to a print: stringing, lack of
        material, holes, rough surfaces and reduced strength. Prusa&apos;s{" "}
        <a href={PRUSA_STRINGING} rel="noopener noreferrer" target="_blank">stringing guide</a>{" "}
        says the same thing from the other side: filament that has gathered
        moisture causes a lot of stringing.
      </p>
      <p>
        Makers do not agree on one PETG drying setting, so use the number for
        the spool you own. Prusa lists 55 °C for 6 hours for Prusament PETG.
        Bambu Lab&apos;s data sheet lists 65 °C for 8 hours for PETG Basic in a
        forced-air oven. Polymaker lists 60 °C for 6 hours. The{" "}
        <Link href="/guides/how-to-dry-filament">drying guide</Link> has the
        full table with each source.
      </p>

      <h2 id="2-nozzle-temperature">2. Lower the nozzle temperature in small steps</h2>
      <p>
        Prusa&apos;s advice for stringing is to drop the nozzle temperature by
        5 to 10 °C and check whether it improves. Stay inside the range the
        filament maker prints on the spool. Going too cold trades strings for
        weak layers, so change one step at a time and print the same small
        test each time.
      </p>

      <h2 id="3-retraction">3. Check retraction against your printer&apos;s profile</h2>
      <p>
        Prusa&apos;s PETG page says stringing can be moderated with higher
        retraction and a lower nozzle temperature. Retraction limits depend on
        the extruder. Prusa caps its MK3-family printers at 2 mm, for example,
        and Bambu Lab&apos;s{" "}
        <a href={BAMBU_RETRACTION} rel="noopener noreferrer" target="_blank">retraction page</a>{" "}
        warns that retracting too
        much or too often can lead to under-extrusion and clogs. Start from
        the stock profile for your printer and filament. If someone
        else&apos;s numbers come from a different machine, they do not
        transfer.
      </p>

      <h2 id="4-fan">4. Use the fan PETG actually needs</h2>
      <p>
        Prusa says it is important to cool a PETG print because cooling keeps
        the model detailed and prevents stringing and oozing. Its suggested
        pattern is the first few layers with the fan off to prevent
        deformation, then the fan at about half power. Turn the fan off only
        when you want maximum toughness and can accept a rougher surface.
      </p>

      <h2 id="5-blobs">5. Deal with blobs at the nozzle</h2>
      <p>
        PETG oozes, and Prusa notes it can leave a thin layer in the nozzle.
        Plastic that collects on the nozzle can drop onto the part as a blob. Start each print with a
        clean nozzle, fix the stringing causes above, and the blobs usually
        go with them. If one spool keeps doing it after drying, Prusa&apos;s
        last suggestion is the simplest test: try a different spool.
      </p>

      <h2 id="6-sticks-too-hard">6. When PETG sticks too hard to the plate</h2>
      <p>
        This is a surface problem, not a settings problem. Prusa&apos;s
        instruction is direct: do not print PETG on the smooth PEI sheet,
        because adhesion may be too strong, and apply a glue stick first if
        you do. Bambu Lab&apos;s{" "}
        <a href={BAMBU_PLATES} rel="noopener noreferrer" target="_blank">build plate page</a>{" "}
        warns that PETG on its Cool Plate can bubble and stick.
      </p>
      <p>
        If it is already stuck, let the plate cool completely before you flex
        it. Users in the{" "}
        <a href={BAMBU_STICK_THREAD} rel="noopener noreferrer" target="_blank">Bambu Lab forum thread</a>{" "}
        on this problem report two things that helped them. One lowered the
        bed from the 70 °C default to 60 °C and found removal much easier.
        Another puts the plate in a freezer for a couple of minutes and pops
        the parts off while it is still cold. Those are individual reports,
        not manufacturer instructions, so check what your plate maker allows.
      </p>

      <h2 id="7-will-not-stick">7. When PETG will not stick at all</h2>
      <p>
        The usual cause is a plate that needs washing, followed by a first
        layer that is too fast or too cold. The steps are the same as for any
        material and are in the{" "}
        <Link href="/guides/3d-print-not-sticking-to-bed">bed adhesion guide</Link>.
        The one PETG-specific trap is over-correcting: pressing the first
        layer harder into a surface PETG already bonds to is how plates get
        damaged.
      </p>

      <h2 id="is-petg-worth-it">Is PETG worth the trouble?</h2>
      <p>
        For parts that hold a load, get warm or live outdoors, usually yes.
        A dashboard in summer sun can get hot enough to soften PETG too, so
        use ASA or ABS there. For display pieces and fine detail, PLA is easier and
        Prusa itself lists PETG as not great for detailed parts. Pick by what
        the part has to survive, not by which material is newer.
      </p>
      <ToolCallout slug="material-comparison">
        Compare PETG with PLA, ABS and TPU on heat resistance, strength and
        price before you buy another spool.
      </ToolCallout>
    </GuideShell>
  );
}
