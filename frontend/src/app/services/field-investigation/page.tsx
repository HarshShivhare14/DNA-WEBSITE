import type { Metadata } from "next";
import { DnaServiceRouteView } from "@/components/dna/DnaServiceRouteView";
import { buildServiceMetadata } from "@/lib/seo";

const SLUG = "field-investigation";

export const metadata: Metadata = buildServiceMetadata(SLUG);

export default function FieldInvestigationPage() {
  return <DnaServiceRouteView slug={SLUG} />;
}
