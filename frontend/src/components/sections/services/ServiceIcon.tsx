import {
  AlertTriangle,
  Briefcase,
  Building2,
  CarFront,
  Compass,
  FileCheck2,
  FileHeart,
  HeartPulse,
  MapPin,
} from 'lucide-react';
import type { ServiceIconKey } from '@/data/servicesData';

const iconMap = {
  medical: HeartPulse,
  hospital: Building2,
  motor: CarFront,
  accident: AlertTriangle,
  death: FileHeart,
  field: Compass,
  address: MapPin,
  employment: Briefcase,
  document: FileCheck2,
} satisfies Record<ServiceIconKey, typeof HeartPulse>;

export function ServiceIcon({
  iconKey,
  className = 'h-5 w-5',
}: {
  iconKey: ServiceIconKey;
  className?: string;
}) {
  const Icon = iconMap[iconKey];
  return <Icon className={className} />;
}
