import type { Metadata } from "next";
import { DnaServiceRouteView } from "@/components/dna/DnaServiceRouteView";
import { buildServiceMetadata } from "@/lib/seo";

const SLUG = "employment-verification";

export const metadata: Metadata = buildServiceMetadata(SLUG);

export default function EmploymentVerificationPage() {
  return <DnaServiceRouteView slug={SLUG} />;
}
