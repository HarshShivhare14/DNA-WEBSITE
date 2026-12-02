import type { Metadata } from "next";
import { DnaServiceRouteView } from "@/components/dna/DnaServiceRouteView";
import { buildServiceMetadata } from "@/lib/seo";

const SLUG = "motor-claim-investigation";

export const metadata: Metadata = buildServiceMetadata(SLUG);

export default function MotorClaimInvestigationPage() {
  return <DnaServiceRouteView slug={SLUG} />;
}
