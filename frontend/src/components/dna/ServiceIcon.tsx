import {
  BriefcaseBusiness,
  Building2,
  CarFront,
  Compass,
  FileCheck2,
  FileHeart,
  HeartPulse,
  MapPin,
  TriangleAlert,
} from "lucide-react";
import type { ServiceIconKey } from "@/data/dna/servicesData";

const iconMap = {
  medical: HeartPulse,
  hospital: Building2,
  motor: CarFront,
  accident: TriangleAlert,
  death: FileHeart,
  field: Compass,
  address: MapPin,
  employment: BriefcaseBusiness,
  document: FileCheck2,
} as const;

export function ServiceIcon({
  iconKey,
  className = "h-5 w-5",
}: {
  iconKey: ServiceIconKey;
  className?: string;
}) {
  const Icon = iconMap[iconKey] ?? Compass;
  return <Icon className={className} />;
}
