import type { Metadata } from "next";
import Link from "next/link";

import { GuideTile } from "@/components/shared/GuideTile";
import { SpoolGlyph } from "@/components/shared/SpoolGlyph";
import { GUIDE_CATEGORIES } from "@/lib/accents";
import { GUIDES, BEGINNER_GUIDE_SLUGS } from "@/lib/guides";
import { SITE } from "@/lib/tools";

export const metadata: Metadata = {
  title: "Guides",
  description:
    "Practical guides for FDM 3D printing: cost, materials, reliability, electricity, and more.",
  alternates: { canonical: `${SITE.url}/guides` },
};

export default function GuidesIndexPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 lg:py-14">
      <header className="mb-8 max-w-2xl">
        <h1 className="text-3xl font-semibold tracking-tight lg:text-4xl">
          Guides
        </h1>
        <p className="mt-3 text-sm leading-7 text-muted-foreground">
          Start with the four beginner guides, then explore filament choice,
          printer cost, reliability and practical business questions. Every guide links
          to the calculators on this site that apply, with product links only
          where they are useful to the topic.
        </p>
      </header>

      <nav aria-label="Guide sections" className="mb-8">
        <ul className="flex flex-wrap gap-2.5">
          {GUIDE_CATEGORIES.map((category) => (
            <li key={category.id} data-accent={category.accent}>
              <a href={`#${category.id}`} className="fc-chip fc-glow-soft min-h-9 px-3.5 text-[0.72rem]">
                {category.title}
                <span className="font-mono text-[0.7rem] tabular-nums opacity-70">{GUIDES.filter((guide) => guide.category === category.id).length}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <nav aria-label="Beginner guide sequence" className="mb-12 rounded-xl border border-border bg-card p-5">
        <h2 className="font-semibold">Start here</h2>
        <ol className="mt-3 grid list-decimal gap-x-8 gap-y-3 pl-5 text-sm sm:grid-cols-2">
          {BEGINNER_GUIDE_SLUGS.map((slug) => <li key={slug}><Link href={`/guides/${slug}`} className="text-primary underline underline-offset-4">{GUIDES.find((guide) => guide.slug === slug)!.shortTitle}</Link></li>)}
        </ol>
      </nav>

      <div className="space-y-14">
        {GUIDE_CATEGORIES.map((category) => {
          const guides = GUIDES.filter((guide) => guide.category === category.id);
          if (guides.length === 0) return null;
          return (
            <section key={category.id} id={category.id} data-accent={category.accent} aria-labelledby={`${category.id}-heading`} className="scroll-mt-24">
              <div className="flex items-center gap-3 border-b border-primary/35 pb-3">
                <SpoolGlyph size={30} className="text-foreground" />
                <div>
                  <h2 id={`${category.id}-heading`} className="text-xl font-semibold tracking-tight text-primary">{category.title}</h2>
                  <p className="text-sm text-muted-foreground">{category.blurb}</p>
                </div>
              </div>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {guides.map((guide) => (
                  <GuideTile key={guide.slug} guide={guide} hideCategory />
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
