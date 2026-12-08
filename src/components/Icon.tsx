import type { ComponentType, SVGProps } from "react";
import {
  Anchor,
  BadgeCheck,
  Boxes,
  Building2,
  ClipboardCheck,
  Compass,
  Container,
  Factory,
  FileCheck2,
  Globe2,
  Handshake,
  Headset,
  MessagesSquare,
  Package,
  Plane,
  Route,
  Ship,
  ShieldCheck,
  Target,
  Truck,
  Users,
  Warehouse,
  Clock,
} from "lucide-react";
import type { IconName } from "@/lib/types";

const map: Record<IconName, ComponentType<SVGProps<SVGSVGElement>>> = {
  ship: Ship,
  anchor: Anchor,
  building: Building2,
  clipboard: ClipboardCheck,
  factory: Factory,
  headset: Headset,
  messages: MessagesSquare,
  globe: Globe2,
  route: Route,
  package: Package,
  plane: Plane,
  boxes: Boxes,
  container: Container,
  warehouse: Warehouse,
  truck: Truck,
  shield: ShieldCheck,
  clock: Clock,
  users: Users,
  handshake: Handshake,
  target: Target,
  compass: Compass,
  fileCheck: FileCheck2,
  badge: BadgeCheck,
};

export function Icon({
  name,
  className = "h-5 w-5",
  strokeWidth = 1.7,
  ...rest
}: { name: IconName; strokeWidth?: number } & SVGProps<SVGSVGElement>) {
  const Component = map[name] ?? Ship;
  return <Component className={className} strokeWidth={strokeWidth} aria-hidden="true" {...rest} />;
}
