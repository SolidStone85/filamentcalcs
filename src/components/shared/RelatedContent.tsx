import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { accentForHref, getGuideCategory } from "@/lib/accents";
import { getRelatedLinks } from "@/lib/commerce";
import { GUIDES } from "@/lib/guides";
import { cn } from "@/lib/utils";

type Props = {
  pagePath: string;
  className?: string;
};

const GUIDE_ACCENTS = Object.fromEntries(
  GUIDES.map((guide) => [guide.slug, getGuideCategory(guide.category).accent]),
);

export function RelatedContent({ pagePath, className }: Props) {
  const links = getRelatedLinks(pagePath);

  if (links.length === 0) return null;

  return (
    <nav
      aria-label="Related tools and guides"
      className={cn("rounded-xl border bg-muted/20 p-4", className)}
    >
      <p className="mb-4 text-xs font-medium uppercase tracking-wide text-muted-foreground">
        Related tools and guides
      </p>
      <div className="grid gap-3 sm:grid-cols-3">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            data-accent={accentForHref(link.href, GUIDE_ACCENTS)}
            className="fc-tile group flex-col gap-1.5 p-4"
          >
            <span className="flex items-start justify-between gap-2 font-heading text-sm font-semibold leading-5 text-foreground">
              <span className="border-l-2 border-primary pl-2.5">{link.label}</span>
              <ArrowRight className="fc-tile-arrow mt-0.5 size-3.5 shrink-0 text-muted-foreground" aria-hidden="true" />
            </span>
            <span className="pl-3 text-xs leading-5 text-muted-foreground">
              {link.description}
            </span>
          </Link>
        ))}
      </div>
    </nav>
  );
}
