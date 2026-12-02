import type { Metadata } from "next";
import { DnaServiceRouteView } from "@/components/dna/DnaServiceRouteView";
import { buildServiceMetadata } from "@/lib/seo";

const SLUG = "hospital-verification";

export const metadata: Metadata = buildServiceMetadata(SLUG);

export default function HospitalVerificationPage() {
  return <DnaServiceRouteView slug={SLUG} />;
}
