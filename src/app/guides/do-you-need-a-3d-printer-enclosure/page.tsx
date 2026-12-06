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

const SLUG = "do-you-need-a-3d-printer-enclosure";
const guide = getGuide(SLUG)!;
const CHECKED = "2026-12-05";

export const metadata = beginnerGuideMetadata(SLUG);

const PRUSA_ABS = "https://help.prusa3d.com/article/abs_2058";
const PRUSA_ASA = "https://help.prusa3d.com/article/asa_1809";
const PRUSA_DIY = "https://blog.prusa3d.com/cheap-simple-3d-printer-enclosure_7785/";
const BAMBU_WARPING = "https://wiki.bambulab.com/en/filament-acc/filament/print-quality/warping-falling-off-collapsing";
const BAMBU_X2D = "https://blog.bambulab.com/xcellence-made-simple-bambu-lab-presents-the-x2d/";
const EPA = "https://www.epa.gov/chemical-research/3d-printing-research-epa";
const FORUM_P1P = "https://forum.bambulab.com/t/p1p-now-enclosed-terrible-overhangs-pla/84459";

const SOURCES: Source[] = [
  { label: "Prusa Knowledge Base: ABS", url: PRUSA_ABS, checked: CHECKED },
  { label: "Prusa Knowledge Base: ASA", url: PRUSA_ASA, checked: CHECKED },
  { label: "Prusa blog: How to build a simple, cheap enclosure for your 3D printer", url: PRUSA_DIY, checked: CHECKED },
  { label: "Bambu Lab Wiki: Model warping, falling off, or collapsing", url: BAMBU_WARPING, checked: CHECKED },
  { label: "Bambu Lab blog: Bambu Lab presents the X2D (April 14, 2026)", url: BAMBU_X2D, checked: CHECKED },
  { label: "US EPA: 3D Printing Research at EPA (page updated December 12, 2025)", url: EPA, checked: CHECKED },
  { label: "Bambu Lab Community Forum: P1P now enclosed, terrible overhangs (PLA)", url: FORUM_P1P, checked: CHECKED },
];

const CONTENTS: GuideSection[] = [
  { id: "by-material", label: "By material" },
  { id: "pla", label: "When a box hurts" },
  { id: "abs-asa", label: "ABS and ASA" },
  { id: "air", label: "Air quality" },
  { id: "options", label: "Three ways to get one" },
];

const MATERIALS = [
  { material: "PLA", need: "No", note: "Prints well in the open. A closed, warm chamber can make overhangs worse." },
  { material: "PETG", need: "No", note: "Prints in the open. Keep it out of a cold draft." },
  { material: "ABS", need: "Yes", note: "Prusa lists “Requires printer enclosure” among its drawbacks." },
  { material: "ASA", need: "Yes for large parts", note: "Prusa: “An enclosure is necessary for printing large parts”." },
  { material: "Nylon", need: "Usually", note: "Bambu groups it with ABS and ASA as a material for its heated-chamber mode." },
];

const FAQ: GuideFaq[] = [
  {
    q: "Can I print PLA in an enclosed printer?",
    a: "Yes, but let the heat out. Owners of enclosed Bambu Lab printers quote the maker's advice to print PLA with the front door open or the top cover removed. In a closed warm chamber PLA cools too slowly and overhangs suffer.",
  },
  {
    q: "Will an enclosure stop warping?",
    a: "It helps with the cause. Warping comes from the part cooling unevenly, and an enclosure keeps the surrounding air warmer and still. Prusa also suggests a draft shield in the slicer when no enclosure is available. Bed adhesion still has to be right.",
  },
  {
    q: "Does an enclosure make 3D printing safe to breathe around?",
    a: "It is one of the controls health agencies recommend, not a complete answer. The US EPA page on 3D printing cites NIOSH's recommendation to use enclosures and ventilation to capture emissions, choose lower-emission materials and spend less time near a running printer.",
  },
  {
    q: "Is a heated chamber the same as an enclosure?",
    a: "No. An enclosure is a box that traps the bed's heat. A heated chamber has its own heater and holds a set temperature; the Bambu Lab X2D and QIDI Plus5, for example, are specified at 65 °C. Large ABS, ASA and nylon parts benefit most from it.",
  },
  {
    q: "Can I add an enclosure to an open printer later?",
    a: "Yes. A tent-style enclosure or a home-built box goes over many open-frame printers. Measure the printer at full bed travel, and check the maker's guidance on electronics inside a warm box before printing hot materials.",
  },
];

export default function GuidePage() {
  return (
    <GuideShell
      guide={guide}
      reviewedLabel="Published December 5, 2026 (UTC)"
      shortAnswer={[
        "For PLA and PETG, no. They print well on an open printer, and a closed warm box can make PLA overhangs worse.",
        "For ABS and ASA, yes. Prusa lists an enclosure as a requirement for ABS and as necessary for large ASA parts.",
        "An enclosure also helps in a cold or drafty room, and it is one of the controls health agencies recommend for printer emissions, together with ventilation.",
        "You can buy an enclosed printer, put a tent over the one you have, or use a draft shield in the slicer as a stopgap. Before enclosing a printer you own, check that its maker supports it: some need the power supply or electronics kept outside the warm space.",
      ]}
      contents={CONTENTS}
      faq={FAQ}
      sources={SOURCES}
      art={<GuideArt kind="enclosure" caption="An open printer and an enclosed one. Which you need depends on the material. Illustration." />}
      picks={<AffiliatePicks pagePath={`/guides/${SLUG}`} className="my-10" />}
      related={<RelatedContent pagePath={`/guides/${SLUG}`} className="mt-10" />}
    >
      <p>
        Enclosed printers cost more, so it is worth knowing whether you need
        one before you pay for it. The answer depends almost entirely on the
        material you plan to print.
      </p>

      <h2 id="by-material">The answer by material</h2>
      <div className="fc-wide-table overflow-x-auto rounded-xl border">
        <table className="min-w-[34rem]">
          <caption className="sr-only">Whether common filament materials need an enclosure</caption>
          <thead>
            <tr>
              <th>Material</th>
              <th>Enclosure needed?</th>
              <th>Why</th>
            </tr>
          </thead>
          <tbody>
            {MATERIALS.map((row) => (
              <tr key={row.material}>
                <td className="font-medium">{row.material}</td>
                <td>{row.need}</td>
                <td>{row.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        Maker guidance for the exact filament always wins over a general
        table. The{" "}
        <Link href="/tools/material-comparison">material comparison</Link>{" "}
        shows published heat and strength figures, which is usually what
        decides whether PLA or PETG is enough for the part.
      </p>

      <h2 id="pla">When an enclosure makes prints worse</h2>
      <ForumVoices
        title="What one owner found"
        voices={[
          {
            quote: "I assume this is because I now have everything enclosed and the temps are high and cooling is insufficient.",
            who: "Abulia, after enclosing a P1P and seeing poor PLA overhangs",
            where: "Bambu Lab Community Forum",
            when: "June 2024",
            url: FORUM_P1P,
          },
          {
            quote: "The chamber fan is needed to get the heated air out of the enclosure.",
            who: "print.in.3d, replying in the same thread",
            where: "Bambu Lab Community Forum",
            when: "July 2024",
            url: FORUM_P1P,
          },
        ]}
      />
      <p>
        PLA wants to cool quickly. In a closed chamber the air warms up, each
        layer stays soft for longer and overhangs droop. Replies in that
        thread quote Bambu Lab&apos;s advice to print PLA with the front door
        open or the top cover removed. If you own an enclosed printer and
        mostly print PLA, that is the habit to pick up.
      </p>

      <h2 id="abs-asa">Why ABS and ASA need one</h2>
      <p>
        These materials shrink as they cool, and when one side of a part
        cools faster than the other it warps or splits. Prusa&apos;s{" "}
        <a href={PRUSA_ABS} rel="noopener noreferrer" target="_blank">ABS page</a>{" "}
        says the printer &ldquo;should be inside an enclosure with a higher
        ambient temperature&rdquo; and names the main disadvantages as
        &ldquo;significant warping and toxic fumes&rdquo;. Its{" "}
        <a href={PRUSA_ASA} rel="noopener noreferrer" target="_blank">ASA page</a>{" "}
        describes ASA as warping less and smelling less than ABS, but still
        needing an enclosure for large parts.
      </p>
      <p>
        A cold room causes the same trouble on a smaller scale. Bambu
        Lab&apos;s{" "}
        <a href={BAMBU_WARPING} rel="noopener noreferrer" target="_blank">warping page</a>{" "}
        lists a chamber that is too cold with a fan that is too fast as a
        cause, and suggests closing the front door, covering the top and
        turning the fan down. Prusa adds the same caution on both of its
        pages: do not create a draft around the print.
      </p>
      <ToolCallout slug="failure-rate-calculator">
        Printing ABS or ASA without an enclosure? Log attempts and failures
        for a few weeks. The filament lost to warped parts is the real price
        of doing without one.
      </ToolCallout>

      <h2 id="air">Air quality</h2>
      <p>
        The{" "}
        <a href={EPA} rel="noopener noreferrer" target="_blank">US EPA&apos;s 3D printing research page</a>{" "}
        says filament printers release ultrafine particles and volatile
        organic compounds, and that different filaments release different
        amounts. It cites NIOSH&apos;s recommendations: use enclosures and
        ventilation to capture emissions, choose lower-emission materials
        and spend less time near a running printer.
      </p>
      <p>
        Prusa says plainly that ABS gives off &ldquo;potentially dangerous
        fumes (styrene)&rdquo; and should be printed in a well-ventilated
        room. Note that the agencies pair an enclosure with ventilation
        rather than treating either as enough alone. If you print ABS or
        ASA regularly, plan for both.
      </p>

      <h2 id="options">Three ways to get one</h2>
      <ol>
        <li>
          <strong>Buy an enclosed printer.</strong>{" "}
          The <Link href="/guides/which-3d-printer-to-buy">printer buying guide</Link>{" "}
          lists current models. Two in the mid-range tier, the Bambu Lab X2D
          and QIDI Plus5, also heat the chamber to 65 °C.
        </li>
        <li>
          <strong>Add a tent or build a box.</strong>{" "}
          A tent-style enclosure fits over many open-frame printers. Prusa
          has published{" "}
          <a href={PRUSA_DIY} rel="noopener noreferrer" target="_blank">a guide to a simple, cheap home-built enclosure</a>.
          Measure the printer with the bed at both ends of its travel.
        </li>
        <li>
          <strong>Use a draft shield.</strong>{" "}
          Prusa suggests enabling the slicer&apos;s draft shield when there
          is no enclosure. It prints a thin wall around the part to keep it
          slightly warmer. It uses extra filament and is a stopgap, not a
          substitute.
        </li>
      </ol>
      <ToolCallout slug="electricity-cost-calculator">
        A heated chamber and a 100 °C bed draw more power than a PLA print.
        Estimate what a long ABS job costs at your tariff.
      </ToolCallout>
    </GuideShell>
  );
}
