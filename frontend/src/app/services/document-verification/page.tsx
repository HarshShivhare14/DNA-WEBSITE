import type { Metadata } from "next";
import { DnaServiceRouteView } from "@/components/dna/DnaServiceRouteView";
import { buildServiceMetadata } from "@/lib/seo";

const SLUG = "document-verification";

export const metadata: Metadata = buildServiceMetadata(SLUG);

export default function DocumentVerificationPage() {
  return <DnaServiceRouteView slug={SLUG} />;
}
