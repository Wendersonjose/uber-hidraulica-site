/**
 * Tipos e interfaces do projeto
 */

// ============= App Types =============
export interface Company {
  name: string;
  description: string;
  address: string;
  phone: string;
  phoneRaw: string;
  email: string;
  hours: string;
  whatsappLink: string;
  phoneLink: string;
  mapsLink: string;
}

export interface SEO {
  title: string;
  description: string;
  keywords: string;
  ogImage: string;
  twitterHandle: string;
}

export interface NavLink {
  label: string;
  href: string;
}

// ============= Service Types =============
export type ServiceIconType =
  | "Steering"
  | "Package"
  | "Cog"
  | "Sliders"
  | "Zap"
  | "Wrench"
  | "Truck"
  | "Tools"
  | "Flame"
  | "TrendingUp"
  | "Lift";

export interface Service {
  id: number;
  title: string;
  description: string;
  icon: ServiceIconType;
}

// ============= Differential Types =============
export interface Differential {
  id: number;
  title: string;
  description: string;
}

// ============= Testimonial Types =============
export interface Testimonial {
  id: number;
  name: string;
  role: string;
  text: string;
  rating: number;
}

// ============= Component Props =============
export interface ServiceCardProps {
  title: string;
  description: string;
  icon: ServiceIconType;
}

export interface TestimonialCardProps {
  name: string;
  role: string;
  text: string;
  rating: number;
}
