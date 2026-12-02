import type { Metadata } from "next";
import { DnaServiceRouteView } from "@/components/dna/DnaServiceRouteView";
import { buildServiceMetadata } from "@/lib/seo";

const SLUG = "address-verification";

export const metadata: Metadata = buildServiceMetadata(SLUG);

export default function AddressVerificationPage() {
  return <DnaServiceRouteView slug={SLUG} />;
}
