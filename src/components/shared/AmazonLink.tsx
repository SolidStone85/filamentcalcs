import type { ReactNode } from "react";

type Props = {
  /** Words typed into Amazon.com search, for example "Anycubic Kobra X 3D printer". */
  search: string;
  children?: ReactNode;
};

// Inline Amazon.com search link for tables and lists. It carries the
// Associates tag when one is configured, and is always marked as sponsored.
// Search links are used on purpose: a search stays valid when a single
// listing is renamed, replaced or goes out of stock.
export function AmazonLink({ search, children = "Search Amazon" }: Props) {
  const tag = process.env.NEXT_PUBLIC_AMZN_TAG?.trim();
  const url = new URL("https://www.amazon.com/s");
  url.searchParams.set("k", search);
  if (tag) url.searchParams.set("tag", tag);

  return (
    <a
      href={url.toString()}
      target="_blank"
      rel="sponsored nofollow noopener noreferrer"
      className="whitespace-nowrap font-medium text-primary underline underline-offset-4"
    >
      {children}
    </a>
  );
}

// One line that sits under any table using AmazonLink.
export function AmazonLinkNote({ short = false }: { short?: boolean }) {
  if (short) {
    return (
      <p className="text-xs leading-5 text-muted-foreground">
        Amazon links are affiliate links (as an Amazon Associate I earn from
        qualifying purchases).
      </p>
    );
  }
  return (
    <p className="text-xs leading-5 text-muted-foreground">
      Amazon links are affiliate links and open a search on Amazon.com. As an
      Amazon Associate I earn from qualifying purchases. Check the exact
      model, seller and delivered price before buying.
    </p>
  );
}
