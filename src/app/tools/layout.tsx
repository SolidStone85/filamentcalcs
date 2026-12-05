import { AccentScope } from "@/components/shared/AccentScope";
import { TOOL_ACCENTS } from "@/lib/accents";

export default function ToolsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AccentScope accents={TOOL_ACCENTS}>{children}</AccentScope>;
}
