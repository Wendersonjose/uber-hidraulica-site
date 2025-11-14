import { Button } from "@/components/ui/button";
import { COMPANY } from "@/const";
import { Phone, MessageCircle } from "lucide-react";

export default function HeroSection() {
  return (
    <section
      className="relative min-h-screen flex items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=1920&h=1080&fit=crop')",
      }}
      aria-label="Seção Hero - Bem-vindo à Uber-Hidráulica"
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center text-white">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
          Uber-Hidráulica: A Sua Especialista em Sistemas Hidráulicos de Alta Performance
        </h1>

        <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto leading-relaxed">
          Diagnóstico preciso, manutenção completa e atendimento transparente para direções, caixas, cilindros e bombas hidráulicas em Uberlândia.
        </p>

        {/* Trust Badges */}
        <div className="flex flex-wrap justify-center gap-4 mb-8 text-sm">
          <div className="bg-white/20 backdrop-blur px-4 py-2 rounded-full">
            ✓ Profissionais Especializados
          </div>
          <div className="bg-white/20 backdrop-blur px-4 py-2 rounded-full">
            ✓ Atendimento Transparente
          </div>
          <div className="bg-white/20 backdrop-blur px-4 py-2 rounded-full">
            ✓ Soluções Rápidas
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href={COMPANY.whatsappLink} target="_blank" rel="noopener noreferrer">
            <Button
              size="lg"
              className="bg-green-500 hover:bg-green-600 text-white w-full sm:w-auto"
            >
              <MessageCircle className="w-5 h-5 mr-2" />
              Chamar no WhatsApp
            </Button>
          </a>
          <a href={COMPANY.phoneLink}>
            <Button
              size="lg"
              variant="outline"
              className="bg-white/20 hover:bg-white/30 text-white border-white w-full sm:w-auto"
            >
              <Phone className="w-5 h-5 mr-2" />
              Ligar Agora
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
}
