import { permanentRedirect } from "next/navigation";

export default function LegacyProcessRedirectPage() {
  permanentRedirect("/investigation-process");
}
