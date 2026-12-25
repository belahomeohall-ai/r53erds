import {
  CalendarCheck,
  ClipboardList,
  FileSearch,
  FlaskConical,
  HeartHandshake,
  Stethoscope,
  Truck,
  Video,
} from 'lucide-react';
import type { ServiceItem } from '../types/site';

interface ServiceIconProps {
  name: ServiceItem['iconName'];
  className?: string;
}

export function ServiceIcon({ name, className = 'w-5 h-5' }: ServiceIconProps) {
  switch (name) {
    case 'stethoscope':
      return <Stethoscope className={className} strokeWidth={1.65} />;
    case 'fileSearch':
      return <FileSearch className={className} strokeWidth={1.65} />;
    case 'clipboardList':
      return <ClipboardList className={className} strokeWidth={1.65} />;
    case 'calendarCheck':
      return <CalendarCheck className={className} strokeWidth={1.65} />;
    case 'video':
      return <Video className={className} strokeWidth={1.65} />;
    case 'flaskConical':
      return <FlaskConical className={className} strokeWidth={1.65} />;
    case 'truck':
      return <Truck className={className} strokeWidth={1.65} />;
    case 'heartHandshake':
      return <HeartHandshake className={className} strokeWidth={1.65} />;
  }
}
