"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

type Props = {
  /** slug -> accent key for the routes under this layout. */
  accents: Record<string, string>;
  children: ReactNode;
};

// Marks a calculator or guide page with its filament colour. The attribute is
// in the prerendered HTML, so the colour is right on first paint.
export function AccentScope({ accents, children }: Props) {
  const slug = usePathname().split("/")[2] ?? "";
  return <div data-page-accent={accents[slug] ?? "cyan"}>{children}</div>;
}
