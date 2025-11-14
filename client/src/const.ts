import type {
  Company,
  SEO,
  Service,
  Differential,
  Testimonial,
  NavLink,
} from "@/types";

// ============= App Configuration =============
export const APP_TITLE = import.meta.env.VITE_APP_TITLE || "Uber-Hidráulica";
export const APP_LOGO = import.meta.env.VITE_APP_LOGO || "/logo.svg";

// ============= Company Information =============
export const COMPANY: Readonly<Company> = {
  name: "Uber-Hidráulica",
  description: "Especialista em direções hidráulicas, caixas de direção, cilindros e componentes hidráulicos",
  address: "Rua Madri, 600 – Bairro Tibery – Uberlândia – MG",
  phone: "(34) 3212-2149",
  phoneRaw: "+553432122149",
  email: "uberhidraulica@hotmail.com",
  hours: "Segunda a sexta – horário comercial",
  whatsappLink: "https://wa.me/553432122149",
  phoneLink: "tel:+553432122149",
  mapsLink: "https://maps.app.goo.gl/Ac6iM2MY9sHsffZJ9",
} as const;

// ============= SEO Configuration =============
export const SEO: Readonly<SEO> = {
  title: "Uber-Hidráulica | Direções Hidráulicas, Cilindros e Bombas em Uberlândia - MG",
  description: "Oficina especializada em direções hidráulicas, caixas de direção, cilindros e bombas hidráulicas em Uberlândia - MG. Diagnóstico preciso, manutenção completa e atendimento transparente. Solicite seu orçamento pelo WhatsApp!",
  keywords: "direcao hidraulica uberlandia, oficina hidraulica uberlandia, cilindro hidraulico uberlandia, bomba hidraulica manutencao, servico de direcao pesada, conserto de caixa de direcao",
  ogImage: "/og-image.jpg",
  twitterHandle: "@UberHidraulica",
} as const;

// ============= Services =============
export const SERVICES: readonly Service[] = [
  {
    id: 1,
    title: "Direções Hidráulicas",
    description: "Manutenção e reparo especializados em direções hidráulicas, garantindo leveza e precisão no controle do seu veículo.",
    icon: "Steering",
  },
  {
    id: 2,
    title: "Caixas de Direção",
    description: "Conserto e substituição de caixas de direção com foco na eliminação de folgas e vazamentos, restaurando a segurança.",
    icon: "Package",
  },
  {
    id: 3,
    title: "Cilindros Hidráulicos",
    description: "Reparo e manutenção de cilindros hidráulicos para máquinas e equipamentos pesados, assegurando força e funcionalidade.",
    icon: "Cog",
  },
  {
    id: 4,
    title: "Comandos Hidráulicos",
    description: "Diagnóstico e ajuste de comandos hidráulicos, essenciais para o controle eficiente de sistemas complexos.",
    icon: "Sliders",
  },
  {
    id: 5,
    title: "Bombas Hidráulicas",
    description: "Serviços completos em bombas hidráulicas, desde o reparo de vazamentos até a restauração da pressão ideal de trabalho.",
    icon: "Zap",
  },
  {
    id: 6,
    title: "Pistões Hidráulicos",
    description: "Manutenção detalhada em pistões hidráulicos, crucial para o movimento e a força em aplicações industriais e veiculares.",
    icon: "Wrench",
  },
  {
    id: 7,
    title: "Macaco Hidráulico",
    description: "Reparo e revisão de macacos hidráulicos de todos os portes, garantindo a capacidade de elevação com total segurança.",
    icon: "Lift",
  },
  {
    id: 8,
    title: "Munk e Componentes Hidráulicos",
    description: "Especialistas em manutenção de sistemas hidráulicos de caminhões Munk e seus componentes associados.",
    icon: "Truck",
  },
  {
    id: 9,
    title: "Manutenção de Sistemas Hidráulicos",
    description: "Manutenção preventiva e corretiva completa para todo o sistema hidráulico, prolongando a vida útil dos componentes.",
    icon: "Tools",
  },
  {
    id: 10,
    title: "Serviços de Torno e Solda",
    description: "Suporte técnico com serviços de torno e solda de precisão para a recuperação e fabricação de peças hidráulicas.",
    icon: "Flame",
  },
  {
    id: 11,
    title: "Revisão de Direção Pesada",
    description: "Revisão e manutenção especializada em sistemas de direção de veículos pesados, como caminhões e ônibus.",
    icon: "TrendingUp",
  },
];

// ============= Differentials =============
export const DIFFERENTIALS: readonly Differential[] = [
  {
    id: 1,
    title: "Profissionais Especializados",
    description: "Equipe altamente qualificada com anos de experiência em sistemas hidráulicos.",
  },
  {
    id: 2,
    title: "Atendimento Transparente",
    description: "Comunicação clara e honesta sobre diagnósticos, orçamentos e prazos.",
  },
  {
    id: 3,
    title: "Peças de Qualidade",
    description: "Utilizamos componentes de primeira linha para garantir durabilidade e performance.",
  },
  {
    id: 4,
    title: "Localização Estratégica",
    description: "Fácil acesso no Bairro Tibery, Uberlândia, com estacionamento disponível.",
  },
  {
    id: 5,
    title: "Soluções Rápidas",
    description: "Diagnóstico e execução de serviços em prazos reduzidos, minimizando seu tempo parado.",
  },
  {
    id: 6,
    title: "Segurança e Conforto",
    description: "Garantimos que sua direção funcione com segurança e conforto máximos.",
  },
];

// ============= Testimonials =============
export const TESTIMONIALS: readonly Testimonial[] = [
  {
    id: 1,
    name: "Carlos A.",
    role: "Caminhoneiro",
    text: "Serviço impecável e rápido! Minha direção estava com folga e vazamento, e a equipe da Uber-Hidráulica resolveu o problema em tempo recorde, com total transparência no orçamento. Recomendo a todos em Uberlândia.",
    rating: 5,
  },
  {
    id: 2,
    name: "Mariana S.",
    role: "Empresária",
    text: "Confiança e qualidade. Levei meu equipamento pesado para manutenção dos cilindros e o diagnóstico foi muito preciso. O atendimento é honesto e o preço justo. Virei cliente!",
    rating: 5,
  },
  {
    id: 3,
    name: "João P.",
    role: "Transportador",
    text: "Excelentes profissionais. A revisão da direção do meu ônibus ficou perfeita. Fui atendido com muita atenção e o serviço foi de altíssima qualidade. O melhor da região.",
    rating: 5,
  },
];

// ============= Navigation Links =============
export const NAV_LINKS: readonly NavLink[] = [
  { label: "Sobre", href: "#sobre" },
  { label: "Serviços", href: "#servicos" },
  { label: "Diferenciais", href: "#diferenciais" },
  { label: "Depoimentos", href: "#depoimentos" },
  { label: "Localização", href: "#localizacao" },
  { label: "Contato", href: "#contato" },
];
