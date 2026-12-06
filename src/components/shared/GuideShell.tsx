import type { ReactNode } from "react";

import { AuthorBio } from "@/components/shared/AuthorBio";
import { AuthorByline } from "@/components/shared/AuthorByline";
import { GuideEyebrow } from "@/components/shared/GuideEyebrow";
import { Highlight3D } from "@/components/shared/Highlight3D";
import { AUTHOR_JSONLD } from "@/lib/author";
import type { Guide } from "@/lib/guides";
import type { Source } from "@/lib/reference";
import { SITE } from "@/lib/tools";

export type GuideFaq = { q: string; a: string };
export type GuideSection = { id: string; label: string };

type Props = {
  guide: Guide;
  /** Byline text, for example "Reviewed December 5, 2026 (UTC)". */
  reviewedLabel: string;
  /** Three or four plain sentences that answer the question before the detail. */
  shortAnswer: string[];
  faq: GuideFaq[];
  /** Every external page the guide relies on, with the date it was last read. */
  sources: Source[];
  /** Jump links to the main headings. Each id must match an h2 id in the body. */
  contents?: GuideSection[];
  /** Article art rendered between the short answer and the text. */
  art?: ReactNode;
  /** Product block and related links, rendered by the page so each keeps its own pagePath. */
  picks?: ReactNode;
  related?: ReactNode;
  children: ReactNode;
};

// Shared frame for problem-led guides: short answer first, sourced body,
// visible FAQ that matches its structured data, then a dated source list.
export function GuideShell({
  guide,
  reviewedLabel,
  shortAnswer,
  faq,
  sources,
  contents,
  art,
  picks,
  related,
  children,
}: Props) {
  const pageUrl = `${SITE.url}/guides/${guide.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: guide.title,
        description: guide.description,
        datePublished: guide.publishedAt,
        dateModified: guide.updatedAt ?? guide.publishedAt,
        author: AUTHOR_JSONLD,
        publisher: { "@type": "Organization", name: SITE.name },
        mainEntityOfPage: { "@type": "WebPage", "@id": pageUrl },
      },
      {
        "@type": "FAQPage",
        mainEntity: faq.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ],
  };

  return (
    <article className="mx-auto max-w-3xl px-4 py-10 lg:py-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <header className="space-y-3">
        <GuideEyebrow guide={guide} />
        <h1 className="text-3xl font-semibold tracking-tight lg:text-4xl">
          <Highlight3D>{guide.title}</Highlight3D>
        </h1>
        <AuthorByline updatedLabel={reviewedLabel} />
      </header>

      <section aria-labelledby="short-answer-heading" className="mt-8 rounded-xl border border-primary/35 bg-primary/5 p-5">
        <h2 id="short-answer-heading" className="text-sm font-semibold uppercase tracking-wider text-primary">
          Short answer
        </h2>
        <ul className="mt-3 space-y-2 text-sm leading-6">
          {shortAnswer.map((line) => (
            <li key={line} className="flex gap-3">
              <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary" />
              <span>{line}</span>
            </li>
          ))}
        </ul>
      </section>

      {contents && contents.length > 0 ? (
        <nav aria-labelledby="guide-contents-heading" className="mt-6">
          <h2 id="guide-contents-heading" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            On this page
          </h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {contents.map((section) => (
              <li key={section.id}>
                <a href={`#${section.id}`} className="fc-chip min-h-9 px-3 text-[0.72rem]">
                  {section.label}
                </a>
              </li>
            ))}
            <li>
              <a href="#guide-faq-heading" className="fc-chip min-h-9 px-3 text-[0.72rem]">Questions</a>
            </li>
            <li>
              <a href="#guide-sources-heading" className="fc-chip min-h-9 px-3 text-[0.72rem]">Sources</a>
            </li>
          </ul>
        </nav>
      ) : null}

      {art ? <div className="mt-8">{art}</div> : null}

      <div className="fc-guide-body mt-8 max-w-none space-y-5 text-[0.9375rem] leading-7">
        {children}
      </div>

      {picks}

      <section aria-labelledby="guide-faq-heading" className="mt-10 rounded-xl border bg-muted/20 p-5">
        <h2 id="guide-faq-heading" className="scroll-mt-24 text-lg font-semibold tracking-tight">
          Frequently asked
        </h2>
        <dl className="mt-5 space-y-5">
          {faq.map((item) => (
            <div key={item.q}>
              <dt className="font-medium">{item.q}</dt>
              <dd className="mt-2 text-sm leading-6 text-muted-foreground">{item.a}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="guide-sources-heading" className="mt-10">
        <h2 id="guide-sources-heading" className="scroll-mt-24 text-lg font-semibold tracking-tight">
          Sources
        </h2>
        <ol className="mt-4 list-decimal space-y-2 pl-5 text-xs leading-5 text-muted-foreground marker:text-primary">
          {sources.map((source) => (
            <li key={source.url}>
              <a href={source.url} className="underline underline-offset-4 hover:text-primary" rel="noopener noreferrer" target="_blank">
                {source.label}
              </a>
              . Checked {source.checked}.
            </li>
          ))}
        </ol>
        <p className="mt-3 text-xs leading-5 text-muted-foreground">
          Forum and Reddit posts are individual reports. They show what people run into; they are not tests by this site or by a manufacturer.
        </p>
      </section>

      {related}
      <AuthorBio />
    </article>
  );
}
