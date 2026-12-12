import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { SpoolGlyph } from "@/components/shared/SpoolGlyph";
import { toolAccent } from "@/lib/accents";
import { TOOLS } from "@/lib/tools";
import { cn } from "@/lib/utils";

type Props = {
  slug: string;
  /** One sentence on what to do with the calculator at this point in the guide. */
  children: React.ReactNode;
  /** Optional query string that opens the calculator with example inputs. */
  query?: string;
  className?: string;
};

// In-article bridge from a guide to the calculator that finishes the job.
// Takes the calculator's own colour so it stands out from the section colour.
export function ToolCallout({ slug, children, query, className }: Props) {
  const tool = TOOLS.find((item) => item.slug === slug);
  if (!tool) throw new Error(`Unknown tool in ToolCallout: ${slug}`);
  const example = slug === "filament-cost-calculator" && query ? "&ex=p" : "";
  const href = `/tools/${slug}${query ? `?${query}${example}` : ""}`;

  return (
    <aside data-accent={toolAccent(slug)} className={cn("not-prose", className)}>
      <Link href={href} className="fc-tile group items-center gap-4 border-primary/35 p-4 sm:p-5">
        <SpoolGlyph size={46} className="text-foreground" />
        <span className="min-w-0 flex-1">
          <span className="block text-[0.7rem] font-semibold uppercase tracking-wider text-primary">Run the numbers</span>
          <span className="mt-0.5 block font-heading text-base font-semibold leading-6 tracking-tight text-foreground">{tool.title}</span>
          <span className="mt-1 block text-sm leading-6 text-muted-foreground">{children}</span>
        </span>
        <ArrowRight className="fc-tile-arrow size-5 shrink-0 text-muted-foreground" aria-hidden="true" />
      </Link>
    </aside>
  );
}
