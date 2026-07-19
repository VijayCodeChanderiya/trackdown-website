// Thin wrappers over lucide-react (MIT licensed stock icon set) so every
// page keeps importing the same Icon* names regardless of which underlying
// icon we pick.
import {
  MapPin,
  Camera,
  LayoutGrid,
  ShieldCheck,
  Zap,
  Clock,
  Truck,
  Bus,
  Briefcase,
  KeyRound,
  TrafficCone,
  Car,
  Check,
  ArrowRight,
  Radar,
  Siren,
  Lock,
  Gauge,
  BatteryCharging,
  CloudUpload,
  Eye,
  Wrench,
  FileText,
  Droplet,
  Smartphone,
  Webhook,
  Users,
  type LucideIcon,
} from "lucide-react";

type IconProps = { className?: string };

function wrap(Icon: LucideIcon) {
  return function WrappedIcon({ className }: IconProps) {
    return <Icon className={className} strokeWidth={1.6} aria-hidden="true" />;
  };
}

export const IconPin = wrap(MapPin);
export const IconCam = wrap(Camera);
export const IconGrid = wrap(LayoutGrid);
export const IconShield = wrap(ShieldCheck);
export const IconBolt = wrap(Zap);
export const IconClock = wrap(Clock);
export const IconTruck = wrap(Truck);
export const IconBus = wrap(Bus);
export const IconBriefcase = wrap(Briefcase);
export const IconKey = wrap(KeyRound);
export const IconCone = wrap(TrafficCone);
export const IconCar = wrap(Car);
export const IconCheck = wrap(Check);
export const IconArrow = wrap(ArrowRight);
export const IconGeofence = wrap(Radar);
export const IconSiren = wrap(Siren);
export const IconLock = wrap(Lock);
export const IconGauge = wrap(Gauge);
export const IconBattery = wrap(BatteryCharging);
export const IconCloud = wrap(CloudUpload);
export const IconEye = wrap(Eye);
export const IconWrench = wrap(Wrench);
export const IconDoc = wrap(FileText);
export const IconDroplet = wrap(Droplet);
export const IconPhoneApp = wrap(Smartphone);
export const IconApi = wrap(Webhook);
export const IconUsers = wrap(Users);
