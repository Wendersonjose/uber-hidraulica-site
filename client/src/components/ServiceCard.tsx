import { memo } from "react";
import {
  Gauge,
  Box,
  Cog,
  Sliders,
  Zap,
  Wrench,
  Truck,
  Hammer,
  Flame,
  TrendingUp,
  Lightbulb,
  type LucideIcon,
} from "lucide-react";
import type { ServiceCardProps, ServiceIconType } from "@/types";

const iconMap: Record<ServiceIconType, LucideIcon> = {
  Steering: Gauge,
  Package: Box,
  Cog: Cog,
  Sliders: Sliders,
  Zap: Zap,
  Wrench: Wrench,
  Truck: Truck,
  Tools: Hammer,
  Flame: Flame,
  TrendingUp: TrendingUp,
  Lift: Lightbulb,
};

function ServiceCard({ title, description, icon }: ServiceCardProps) {
  const Icon = iconMap[icon] || Lightbulb;
  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-6 border border-gray-200">
      <div className="text-blue-600 mb-4">
        <Icon className="w-8 h-8" />
      </div>
      <h3 className="text-lg font-semibold text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
    </div>
  );
}

export default memo(ServiceCard);
