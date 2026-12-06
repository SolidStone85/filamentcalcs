import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { GuideTile } from "@/components/shared/GuideTile";
import { QuickCost } from "@/components/shared/QuickCost";
import { ToolTile } from "@/components/shared/ToolTile";
import { buttonVariants } from "@/components/ui/button";
import { GUIDE_CATEGORIES } from "@/lib/accents";

import { ORGANIZATION_JSONLD } from "@/lib/author";
import { GUIDES, BEGINNER_GUIDE_SLUGS } from "@/lib/guides";
import { SITE, TOOLS } from "@/lib/tools";

export const metadata: Metadata = {
  alternates: { canonical: SITE.url },
};

const TOOL_GROUPS = [
  {
    title: "What will it cost?",
    description: "From a spool of filament to a selling price.",
    slugs: ["filament-cost-calculator", "print-pricing-calculator", "electricity-cost-calculator"],
  },
  {
    title: "Do I have enough filament?",
    description: "Plan your next print before loading the spool.",
    slugs: ["remaining-spool-calculator", "enough-filament-calculator", "filament-length-converter", "ams-purge-waste-calculator"],
  },
  {
    title: "What should I plan for?",
    description: "Compare materials, estimate time and count failures.",
    slugs: ["material-comparison", "print-time-estimator", "failure-rate-calculator"],
  },
];

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        name: SITE.name,
        url: SITE.url,
        description: SITE.description,
        publisher: { "@id": `${SITE.url}/#organization` },
      },
      { "@id": `${SITE.url}/#organization`, ...ORGANIZATION_JSONLD },
    ],
  };
  const BUYING_GUIDE_SLUGS = ["which-3d-printer-to-buy", "cheap-vs-premium-filament", "gifts-for-3d-printing-hobbyists", "upcoming-3d-printers-2027"];
  const guides = ["3d-printing-cost-breakdown", "best-3d-printer-under-300", "multi-color-printing-ams-worth-it"]
    .map((slug) => GUIDES.find((guide) => guide.slug === slug)!)
    .filter(Boolean);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 lg:py-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <header className="flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
        <div className="max-w-2xl flex-1">
          <p className="fc-chip">Free · No sign-up · Runs in your browser</p>
          <h1 className="mt-4 text-[2.1rem] font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.4rem]">
            A little math. <br />A better <span className="text-3d">3D</span> <span className="text-primary">print.</span>
          </h1>
          <p className="mt-3 max-w-xl text-[0.95rem] leading-7 text-muted-foreground sm:mt-4 sm:text-base">
            Work out print costs, set a price and check your remaining filament.
            <span className="hidden sm:inline"> Ten free calculators, ready when you are. No sign-up.</span>
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-3 sm:mt-6">
            <Link href="/tools/filament-cost-calculator" className={buttonVariants({ size: "lg", className: "h-11 px-5 text-[0.95rem]" })}>
              Filament cost calculator <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link href="/tools" className={buttonVariants({ variant: "outline", size: "lg", className: "h-11 px-5 text-[0.95rem] max-sm:hidden" })}>
              All ten calculators
            </Link>
          </div>
        </div>
        <QuickCost className="w-full shrink-0 sm:max-w-md lg:w-[22rem]" />
      </header>

      <section aria-label="Choose a calculator" className="mt-8 grid gap-8 lg:mt-14 lg:grid-cols-3 lg:gap-6">
        {TOOL_GROUPS.map((group) => (
          <div key={group.title}>
            <h2 className="text-lg font-semibold tracking-tight">{group.title}</h2>
            <p className="mt-1.5 text-sm leading-6 text-muted-foreground">{group.description}</p>
            <ul className="mt-4 grid gap-3">
              {group.slugs.map((slug) => {
                const tool = TOOLS.find((item) => item.slug === slug)!;
                return (
                  <li key={slug}>
                    <ToolTile tool={tool} className="h-full" />
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </section>

      <section className="mt-12 rounded-xl border border-border bg-card px-5 py-5 sm:flex sm:items-center sm:justify-between sm:gap-8">
        <div className="max-w-2xl">
          <h2 className="font-semibold">Your inputs. The math explained.</h2>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            Results update as you type. Edit the assumptions, check the formula,
            and bookmark or share a calculation. For a specific print, use your
            slicer&apos;s totals whenever you have them.
          </p>
        </div>
        <Link href="/methodology" className="mt-3 inline-flex min-h-11 shrink-0 items-center gap-2 text-sm font-medium text-primary underline underline-offset-4 sm:mt-0">
          How the calculators work <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </section>

      <section className="mt-16" aria-labelledby="guides-by-topic">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 id="guides-by-topic" className="text-2xl font-semibold tracking-tight">Guides for the problem in front of you</h2>
            <p className="mt-2 max-w-2xl text-sm leading-7 text-muted-foreground">Each section has its own color. Every guide ends at the calculator that finishes the job.</p>
          </div>
          <Link href="/guides" className="inline-flex min-h-11 items-center text-sm text-primary underline underline-offset-4">All guides</Link>
        </div>
        <ul className="mt-5 flex flex-wrap gap-2.5">
          {GUIDE_CATEGORIES.map((category) => (
            <li key={category.id} data-accent={category.accent}>
              <Link href={`/guides#${category.id}`} className="fc-chip fc-glow-soft min-h-9 px-3.5 text-[0.72rem]">{category.title}</Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-10" aria-labelledby="beginner-guidance">
        <h2 id="beginner-guidance" className="text-xl font-semibold tracking-tight">From your first print to a useful project</h2>
        <p className="mt-2 max-w-3xl text-sm leading-7 text-muted-foreground">Start with a small job, choose equipment for what you need, and work out the real costs before buying more.</p>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {BEGINNER_GUIDE_SLUGS.map((slug) => {
            const guide = GUIDES.find((item) => item.slug === slug)!;
            return <GuideTile key={slug} guide={guide} compact />;
          })}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-xl font-semibold tracking-tight">A bit more guidance</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          {guides.map((guide) => (
            <GuideTile key={guide.slug} guide={guide} />
          ))}
        </div>
      </section>

      <section className="mt-12" aria-labelledby="buying-guidance">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 id="buying-guidance" className="text-xl font-semibold tracking-tight">Buying something?</h2>
            <p className="mt-2 max-w-3xl text-sm leading-7 text-muted-foreground">Printers, filament and gifts, sorted by budget, with dated prices and the drawbacks reviewers named.</p>
          </div>
          <Link href="/guides#buying" className="inline-flex min-h-11 items-center text-sm text-primary underline underline-offset-4">All buying guides</Link>
        </div>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {BUYING_GUIDE_SLUGS.map((slug) => {
            const guide = GUIDES.find((item) => item.slug === slug)!;
            return <GuideTile key={slug} guide={guide} compact />;
          })}
        </div>
      </section>

      <section className="mt-14 max-w-3xl">
        <h2 className="text-xl font-semibold tracking-tight">Common questions</h2>
        <dl className="mt-6 space-y-6 text-sm leading-6">
          <div>
            <dt className="font-medium">Are the calculators free?</dt>
            <dd className="mt-1 text-muted-foreground">Yes. There is no account or paid tier. Some pages include relevant Amazon links that may earn a commission at no extra cost to you.</dd>
          </div>
          <div>
            <dt className="font-medium">How accurate are the results?</dt>
            <dd className="mt-1 text-muted-foreground">The formulas calculate from the values you enter. Prices, power use, waste and spool weights vary, so replace example defaults with your measurements. Print time is a rough estimate; your slicer is the better source for a particular file.</dd>
          </div>
          <div>
            <dt className="font-medium">Can I save a calculation?</dt>
            <dd className="mt-1 text-muted-foreground">Use Share this result or bookmark its URL. Some tools also offer optional settings saved on this device. Shared URLs contain your inputs, so share them only with people you intend to see those values. <Link href="/privacy" className="text-primary underline underline-offset-4">Privacy details</Link>.</dd>
          </div>
          <div>
            <dt className="font-medium">Found a problem or missing tool?</dt>
            <dd className="mt-1 text-muted-foreground">Send the calculator name, your inputs and the result you expected through the <Link href="/contact" className="text-primary underline underline-offset-4">contact page</Link>. That makes a correction much easier to check.</dd>
          </div>
        </dl>
      </section>
    </div>
  );
}
