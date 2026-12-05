import { AccentScope } from "@/components/shared/AccentScope";
import { ScrollProgress } from "@/components/shared/ScrollProgress";
import { getGuideCategory } from "@/lib/accents";
import { GUIDES } from "@/lib/guides";

const GUIDE_ACCENTS = Object.fromEntries(
  GUIDES.map((guide) => [guide.slug, getGuideCategory(guide.category).accent]),
);

export default function GuidesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AccentScope accents={GUIDE_ACCENTS}>
      <ScrollProgress />
      {children}
    </AccentScope>
  );
}
