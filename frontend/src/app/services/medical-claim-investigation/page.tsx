import type { Metadata } from "next";
import { DnaServiceRouteView } from "@/components/dna/DnaServiceRouteView";
import { buildServiceMetadata } from "@/lib/seo";

const SLUG = "medical-claim-investigation";

export const metadata: Metadata = buildServiceMetadata(SLUG);

export default function MedicalClaimInvestigationPage() {
  return <DnaServiceRouteView slug={SLUG} />;
}
