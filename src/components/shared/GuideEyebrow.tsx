import Link from "next/link";

import { getGuideCategory } from "@/lib/accents";
import type { Guide } from "@/lib/guides";

type Props = {
  guide: Pick<Guide, "category" | "readMinutes">;
};

// Sits above a guide's title: its colour-coded section and reading time.
export function GuideEyebrow({ guide }: Props) {
  const category = getGuideCategory(guide.category);
  return (
    <p className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
      <Link href={`/guides#${category.id}`} className="fc-chip">
        {category.title}
      </Link>
      <span className="uppercase tracking-wide">Guide · {guide.readMinutes} min read</span>
    </p>
  );
}
