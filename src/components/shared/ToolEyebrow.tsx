import Link from "next/link";

import { SpoolGlyph } from "@/components/shared/SpoolGlyph";
import { TOOL_KINDS } from "@/lib/accents";

type Props = {
  slug: string;
};

// Sits above a calculator's title: its spool in the page colour and the kind
// of job it does. Links back to the full list.
export function ToolEyebrow({ slug }: Props) {
  return (
    <p className="mb-3 flex items-center gap-2.5">
      <SpoolGlyph size={30} className="text-foreground" />
      <Link href="/tools" className="fc-chip">
        {TOOL_KINDS[slug] ?? "Calculator"} calculator
      </Link>
    </p>
  );
}
