import type { Metadata } from "next";
import { DnaServiceRouteView } from "@/components/dna/DnaServiceRouteView";
import { buildServiceMetadata } from "@/lib/seo";

const SLUG = "accident-investigation";

export const metadata: Metadata = buildServiceMetadata(SLUG);

export default function AccidentInvestigationPage() {
  return <DnaServiceRouteView slug={SLUG} />;
}
