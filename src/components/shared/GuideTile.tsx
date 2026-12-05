import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { getGuideCategory } from "@/lib/accents";
import type { Guide } from "@/lib/guides";
import { cn } from "@/lib/utils";

type Props = {
  guide: Guide;
  /** Use the short title on compact cards. */
  compact?: boolean;
  /** Leave the section chip off when the tile already sits under that section's heading. */
  hideCategory?: boolean;
  className?: string;
};

// A guide link tagged with its colour-coded section.
export function GuideTile({ guide, compact, hideCategory, className }: Props) {
  const category = getGuideCategory(guide.category);
  return (
    <Link
      href={`/guides/${guide.slug}`}
      data-accent={category.accent}
      className={cn("fc-tile group flex-col gap-2.5 p-4 sm:p-5", className)}
    >
      <span className="flex items-center justify-between gap-3">
        {hideCategory ? null : <span className="fc-chip">{category.title}</span>}
        <span className="text-xs tabular-nums text-muted-foreground">{guide.readMinutes} min read</span>
      </span>
      <span className="font-heading text-base font-semibold leading-6 tracking-tight text-foreground">
        {compact ? guide.shortTitle : guide.title}
      </span>
      <span className="text-sm leading-6 text-muted-foreground">{guide.description}</span>
      <span className="mt-auto inline-flex items-center gap-1.5 pt-1 text-sm font-medium text-primary">
        Read the guide <ArrowRight className="fc-tile-arrow size-4" aria-hidden="true" />
      </span>
    </Link>
  );
}
