import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { SpoolGlyph } from "@/components/shared/SpoolGlyph";
import { toolAccent } from "@/lib/accents";
import type { Tool } from "@/lib/tools";
import { cn } from "@/lib/utils";

type Props = {
  tool: Tool;
  className?: string;
};

// A calculator link in its own filament colour.
export function ToolTile({ tool, className }: Props) {
  const slug = tool.slug;
  return (
    <Link
      href={`/tools/${slug}`}
      data-accent={toolAccent(slug)}
      className={cn("fc-tile group items-center gap-3.5 p-3.5 sm:p-4", className)}
    >
      <SpoolGlyph size={42} className="text-foreground" />
      <span className="min-w-0 flex-1">
        <span className="block font-heading text-[0.95rem] font-semibold leading-5 tracking-tight text-foreground">
          {tool.shortTitle}
        </span>
        <span className="mt-1 block text-[0.8rem] leading-5 text-muted-foreground">
          {tool.description}
        </span>
      </span>
      <ArrowRight className="fc-tile-arrow size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
    </Link>
  );
}
